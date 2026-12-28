#!/usr/bin/env node
"use strict";

// Runs whole classes through the real index.html code on a virtual clock. Reports every spoken line that is
// stopped before its clip ends, and every announcement, lead-in, first combo call or "Ten seconds" never spoken.
// No sound, no network.
//   node tools/check-speech-cuts.js [--html file] [--targets 30-90] [--runs 1] [--rate 1.05]
//                                   [--ids all|off|each] [--device] [--pace 0.55] [--new-rate 0.8] [--json file]
// --device removes the saved clips, so every line uses the device speech fallback. --pace is its seconds per word.
// --new-rate changes the speech rate after the class is planned.

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const key = process.argv[i].replace(/^--/, "");
  args[key] = process.argv[i + 1] && !process.argv[i + 1].startsWith("--") ? process.argv[++i] : true;
}
const html = fs.readFileSync(args.html || path.join(root, "index.html"), "utf8");
const source = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
const manifest = JSON.parse(fs.readFileSync(path.join(root, "cues/manifest.json"), "utf8"));
const [firstTarget, lastTarget] = String(args.targets || "30-90").split("-").map(Number);
const runs = Number(args.runs || 1);
const rate = Number(args.rate || 1.05);
const TICK_MS = 100;
Error.stackTraceLimit = 30;
const DEVICE_SECONDS_PER_WORD = Number(args.pace || 0.55);

function element() {
  return {
    hidden: false, textContent: "", value: "", checked: false, clientWidth: 300, scrollWidth: 100, offsetWidth: 100,
    style: { setProperty() {}, fontSize: "" },
    classList: { toggle() {}, add() {}, remove() {} },
    appendChild() {}, setAttribute() {}, removeAttribute() {}, addEventListener() {}, focus() {},
    querySelector() { return null; }, querySelectorAll() { return []; },
  };
}

function param() {
  return { value: 1, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, setTargetAtTime() {}, cancelScheduledValues() {} };
}

function stopCause() {
  const stack = new Error().stack;
  if (/cancelAnnounce/.test(stack)) return "stopped by a control";
  if (/\blineBusy\b/.test(stack)) return "watchdog";
  if (/\bspeak\b/.test(stack)) return /\btick\b/.test(stack) ? "next coaching call" : "segment change";
  if (/\bcancelSpeech\b/.test(stack)) return "countdown beep";
  return "other";
}

function makeCoach() {
  let now = 0;
  let order = 0;
  const timers = [];
  const store = {};
  const lines = [];
  let beeps = 0;

  function later(fn, ms) {
    const id = ++order;
    timers.push({ id, at: now + (ms || 0), fn });
    return id;
  }
  function begin(text, seconds, onEnd) {
    const line = { text, start: now, seconds, played: null, cause: "" };
    const seg = context.session && context.session.segments[context.state.index];
    line.combo = !!(seg && seg.type === "bag" && (text === context.leadInSpeech(seg) || text === context.comboCallSpeech(seg)));
    line.lead = !!(seg && seg.lead);
    line.segment = context.state.index;
    lines.push(line);
    line.timer = later(() => { line.played = seconds; onEnd(); }, seconds * 1000);
    return line;
  }
  function halt(line) {
    if (!line || line.played != null) return;
    line.played = (now - line.start) / 1000;
    line.cause = stopCause();
    context.clearTimeout(line.timer);
  }

  class FakeAudio {
    constructor() { this.state = "running"; this.destination = {}; }
    get currentTime() { return now / 1000; }
    resume() { return Promise.resolve(); }
    createGain() { return { gain: param(), connect() {}, disconnect() {} }; }
    createOscillator() { return { frequency: param(), connect() {}, start() { beeps += 1; }, stop() {} }; }
    decodeAudioData(raw) { return Promise.resolve(raw); }
    createBufferSource() {
      return {
        playbackRate: { value: 1 }, connect() {}, disconnect() {},
        start() { this.line = begin(this.buffer.text, this.buffer.duration / this.playbackRate.value, () => this.onended && this.onended()); },
        stop() { halt(this.line); },
      };
    }
  }
  let deviceLine = null;
  const synth = {
    get speaking() { return !!deviceLine; }, pending: false,
    getVoices() { return []; }, resume() {},
    cancel() { halt(deviceLine); deviceLine = null; },
    speak(utter) {
      if (!utter.text.trim()) return;
      const words = utter.text.trim().split(/\s+/).length;
      deviceLine = begin(utter.text, words * DEVICE_SECONDS_PER_WORD / (utter.rate || 1), () => { deviceLine = null; if (utter.onend) utter.onend(); });
      if (utter.onstart) utter.onstart();
    },
  };
  const byUrl = {};
  if (!args.device) Object.keys(manifest.lines).forEach((text) => { byUrl[manifest.lines[text]] = { text, duration: manifest.durations[text] }; });

  const nodes = {};
  const context = {
    console, Math, Date, JSON, Set, Promise, URLSearchParams, URL,
    performance: { now: () => now },
    location: { search: "" },
    navigator: { userAgent: "node", platform: "node", maxTouchPoints: 0 },
    localStorage: {
      getItem: (key) => (key in store ? store[key] : null),
      setItem: (key, value) => { store[key] = String(value); },
      removeItem: (key) => { delete store[key]; },
    },
    document: {
      title: "", visibilityState: "visible", body: element(),
      getElementById: (id) => nodes[id] || (nodes[id] = element()),
      createElement: element, createTextNode: () => ({}), addEventListener() {},
      querySelector: () => null, querySelectorAll: () => [],
    },
    SpeechSynthesisUtterance: function (text) { this.text = text; },
    setTimeout: later,
    clearTimeout(id) { const i = timers.findIndex((t) => t.id === id); if (i >= 0) timers.splice(i, 1); },
    setInterval: () => 0, clearInterval() {}, requestAnimationFrame: () => 0, cancelAnimationFrame() {},
    fetch: (url) => Promise.resolve(url === "cues/manifest.json"
      ? { ok: true, json: async () => (args.device ? { lines: {}, durations: {} } : manifest) }
      : { ok: !!byUrl[url], arrayBuffer: async () => ({ slice: () => byUrl[url] }) }),
  };
  context.window = {
    speechSynthesis: synth, AudioContext: FakeAudio, localStorage: context.localStorage,
    addEventListener() {}, scrollTo() {}, matchMedia: () => ({ matches: false, addEventListener() {} }),
    getComputedStyle: () => ({ fontSize: "16px" }),
  };
  context.getComputedStyle = context.window.getComputedStyle;
  vm.createContext(context);
  vm.runInContext(source, context);

  const settle = async () => { for (let i = 0; i < 12; i++) await null; };
  async function advance(ms) {
    const end = now + ms;
    for (;;) {
      let next = null;
      for (const timer of timers) if (timer.at <= end && (!next || timer.at < next.at || (timer.at === next.at && timer.id < next.id))) next = timer;
      if (!next) break;
      timers.splice(timers.indexOf(next), 1);
      now = Math.max(now, next.at);
      next.fn();
      await settle();
    }
    now = end;
  }
  return { context, lines, advance, settle, beeps: () => beeps, now: () => now };
}

// Which lines each segment should have produced, and how far a line ran past its own segment.
function audit(context, result) {
  const missed = {};
  const seen = {};
  let startMs = 0;
  let leadOver = 0;
  let workOver = 0;
  let combosRepeated = 0;
  let emptySegments = 0;
  const miss = (kind) => { missed[kind] = (missed[kind] || 0) + 1; };
  result.segments.forEach((seg) => {
    if (seg.seconds <= 0) {
      emptySegments += 1;
      startMs += seg.seconds * 1000;
      return;
    }
    const endMs = startMs + seg.seconds * 1000;
    const from = result.lines.filter((line) => line.start >= startMs - 1 && line.start < endMs + (seg.lead ? 5200 : 0));
    const find = (text) => from.find((line) => line.text === text);
    const work = seg.type === "bag" && !seg.lead;
    if (!work) {
      const line = find(context.spokenLine(seg, new Set()));
      if (!line) miss(seg.lead ? "lead-in" : "announcement");
      else if (seg.lead) leadOver = Math.max(leadOver, line.start / 1000 + line.played - endMs / 1000);
    } else {
      const id = context.comboIdentity(seg);
      if (!seen[id] && seg.seconds > 24) {
        seen[id] = true;
        if (!find(context.comboCallSpeech(seg))) miss("first combo call");
      }
      from.filter((line) => line.combo).forEach((line) => {
        combosRepeated += 1;
        workOver = Math.max(workOver, line.start / 1000 + line.played - endMs / 1000);
      });
    }
    if (seg.seconds >= 20 && !find("Ten seconds")) miss("ten seconds");
    startMs = endMs;
  });
  return { missed, leadOver, workOver, combosRepeated, emptySegments };
}

async function runClass(target, offIds) {
  const coach = makeCoach();
  const { context, lines } = coach;
  await coach.settle();
  context.settings.targetMinutes = target;
  context.settings.rate = rate;
  context.settings.comboOffIds = offIds(context);
  context.beginFresh(0);
  for (let i = 0; i < 40; i++) await coach.settle();
  if (args["new-rate"]) context.settings.rate = Number(args["new-rate"]);
  const segments = context.session.segments;
  const planned = context.session.totalMs / 1000;
  while (context.state.screen === "session" && coach.now() < planned * 1000 + 5000) {
    await coach.advance(TICK_MS);
    const before = lines.length;
    context.tick();
    if (before !== lines.length || context.state.running) await null;
    await coach.settle();
  }
  await coach.advance(20000);
  const result = { target, planned, segments, lines, beeps: coach.beeps() };
  return Object.assign(result, audit(context, result));
}

(async () => {
  const each = args.ids === "each";
  const routines = each ? makeCoach().context.defaultOnIds() : [null];
  const total = { classes: 0, lines: 0, comboLines: 0, cut: {}, comboCut: {}, overlaps: 0, beeps: 0, badTotal: 0, missed: {}, comboCalls: 0, leadOver: 0, workOver: 0, emptySegments: 0 };
  const cuts = [];
  const heard = {};
  for (let target = firstTarget; target <= lastTarget; target++) {
    for (let run = 0; run < runs; run++) {
      for (const only of routines) {
        const result = await runClass(target, (context) => {
          const ids = context.defaultOnIds();
          if (args.ids === "off") return ids;
          return only ? ids.filter((id) => id !== only) : [];
        });
        total.classes += 1;
        total.beeps += result.beeps;
        total.comboCalls += result.combosRepeated;
        total.emptySegments += result.emptySegments;
        total.leadOver = Math.max(total.leadOver, result.leadOver);
        total.workOver = Math.max(total.workOver, result.workOver);
        for (const kind in result.missed) total.missed[kind] = (total.missed[kind] || 0) + result.missed[kind];
        if (target === 60 && result.planned !== 3600) total.badTotal += 1;
        result.lines.forEach((line, index) => {
          total.lines += 1;
          if (line.combo) total.comboLines += 1;
          const kind = line.combo ? (line.lead ? "lead-in" : "combo call") : "other";
          heard[kind] = (heard[kind] || 0) + 1;
          const next = result.lines[index + 1];
          if (next && next.start < line.start + line.played * 1000 - 1) total.overlaps += 1;
          if (!line.cause) return;
          total.cut[line.cause] = (total.cut[line.cause] || 0) + 1;
          if (line.combo) total.comboCut[line.cause] = (total.comboCut[line.cause] || 0) + 1;
          cuts.push({ target, kind, text: line.text, cause: line.cause, played: +line.played.toFixed(2), seconds: +line.seconds.toFixed(2) });
        });
      }
    }
  }
  const sum = (counts) => Object.values(counts).reduce((a, b) => a + b, 0);
  console.log("classes:", total.classes, "rate:", rate, args.device ? "device speech" : "saved clips");
  console.log("lines spoken:", total.lines, JSON.stringify(heard));
  console.log("lines cut:", sum(total.cut), JSON.stringify(total.cut));
  console.log("combo lines cut:", sum(total.comboCut), "of", total.comboLines, JSON.stringify(total.comboCut));
  console.log("lines overlapping:", total.overlaps, "beeps and chimes:", total.beeps, "60-minute classes off 60:00:", total.badTotal);
  console.log("never spoken:", JSON.stringify(total.missed), "combo calls during work:", total.comboCalls);
  if (total.emptySegments) console.log("segments planned with no time, so never reached:", total.emptySegments);
  console.log("longest lead-in tail into work:", total.leadOver.toFixed(2) + "s", "longest combo call tail past its work:", total.workOver.toFixed(2) + "s");
  if (args.json) fs.writeFileSync(args.json, JSON.stringify({ total, heard, cuts }));
  process.exitCode = sum(total.cut) || sum(total.missed) || total.overlaps || total.badTotal ? 1 : 0;
})();
