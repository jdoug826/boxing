#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const script = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
const manifest = JSON.parse(fs.readFileSync(path.join(root, "cues/manifest.json"), "utf8"));

function makeEl() {
  return {
    hidden: false,
    textContent: "",
    value: "",
    checked: false,
    style: { setProperty() {}, fontSize: "" },
    classList: { toggle() {} },
    appendChild() {},
    setAttribute() {},
    addEventListener() {},
  };
}

const store = {};
const context = {
  console,
  Math,
  Date,
  JSON,
  Set,
  Promise,
  URLSearchParams,
  performance: { now: () => 0 },
  location: { search: "" },
  navigator: { userAgent: "node", platform: "node", maxTouchPoints: 0 },
  localStorage: {
    getItem(key) { return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null; },
    setItem(key, value) { store[key] = String(value); },
    removeItem(key) { delete store[key]; },
  },
  document: {
    title: "",
    visibilityState: "visible",
    getElementById() { return makeEl(); },
    createElement() { return makeEl(); },
    addEventListener() {},
    body: makeEl(),
  },
  window: { speechSynthesis: null, addEventListener() {}, scrollTo() {}, getComputedStyle() { return { fontSize: "16px" }; } },
  setTimeout,
  clearTimeout,
  setInterval() { return 0; },
  fetch() { return Promise.resolve({ ok: false, json: async () => ({ lines: {} }) }); },
};
context.window.localStorage = context.localStorage;
vm.createContext(context);
vm.runInContext(script, context);

const lines = new Set();
function add(text) { if (text) lines.add(text); }

context.settings.targetMinutes = 60;
const ids = context.defaultOnIds();
const workout = context.plannedWorkout(ids, true, Math.random, null);
const plan = context.planCardio(Math.max(1, context.cardioBreakCount(workout)), 3, true, Math.random);
const segments = context.materialize(workout, plan);
for (const seg of segments) {
  add(context.spokenLine(seg, new Set()));
  if (seg.type === "bag" && !seg.lead) {
    add(context.leadInSpeech(seg));
    add(context.comboCallSpeech(seg));
  }
}
for (const combo of context.collectUniqueCombos(ids).concat(context.builtinBagPool())) {
  add(context.leadInSpeech(combo));
  add(context.comboCallSpeech(combo));
}
["Again!", "Faster!", "Power!", "Hands up!", "Move your feet!", "Ten seconds"].forEach(add);

const missing = [...lines].filter((line) => !manifest.lines[line]).sort();
console.log("spoken lines checked:", lines.size);
console.log("missing clips:", missing.length);
missing.forEach((line) => console.log(line));
