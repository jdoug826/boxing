# Heavy Bag Coach — handoff

Plain notes for any teammate or tool. The Claude-format log is `handoff/LOG.md`. Keep this file and the three files under `handoff/` in agreement.

## What the app does

Heavy Bag Coach is a solo, offline audio boxing class. One workout, **Heavy Bag Class**, runs **60:00** (3600 seconds, 92 segments). The screen shows the current move and a countdown. The coach speaks each cue and plays short beeps. There are no accounts, no server, and no network calls after the files are loaded.

The start screen also has **Capture sub-routine**. John pastes a combo list, optionally adds a YouTube or website URL as the source, reviews the inferred steps, and saves the sub-routine on that device. Capture does not download a video, scrape a channel, or fetch a web page. Saved sub-routines are not yet playable from the start picker.

Target devices: **iPhone 16 and iPad in Safari**, and **desktop Chrome**. The layout uses `vw`, `vh`, `clamp()`, and safe-area insets, in portrait and landscape. The theme is dark and high contrast.

## Locked-in product rules

- Class order: moving warm-up (5:00), stretch (3:00), jump rope (3:00), shadowboxing (10:00), gloves-on break (2:00), five bag cycles with dynamic cardio breaks (20:00 total, including a 75-second shake-out after cycle 5), finisher (4:00), core (10:00), cool-down (3:00).
- Core plank is **185 seconds** so the core block is exactly 10:00. “One minute left” and “thirty seconds” are timed from the end of that plank.
- Punch numbers: 1 jab, 2 cross, 3 lead hook, 4 lead uppercut, 5 rear uppercut, 6 lead body hook, 7 rear body hook, 8 rear hook, 9 jab to body, 10 cross to body. The first time a combo is spoken, numbers and punch names are both said. After that, numbers only.
- Cardio breaks draw 3 moves from an 11-move pool. No repeats inside a break, and no move repeats from the previous break. Shuffle is a setting and applies on the next start.
- Audio is generated in the page: sine beeps (segment chime 988 Hz then 1480 Hz; countdown beep 740 Hz). No audio files, no CDN, no external scripts.
- Speech uses the browser voice list. English GB is preferred, then English US, and Enhanced or Premium voices score higher. Settings has a Preview button that speaks a short coach line with the selected voice, rate, and volume. That tap also unlocks speech on iPhone and iPad. If no English UK or US Enhanced or Premium voice is installed, Settings shows how to download one on the iPad. If one is installed, Settings says so. iPhone and iPad still need a tap before sound and speech will play.
- `?fast=10` runs the clock 10 times faster for a skim test. Any positive number works. Omit it for a real class.
- Offline: `manifest.webmanifest` plus `sw.js` cache `index.html`, `manifest.webmanifest`, and `sw.js`. The cache name is `heavy-bag-coach-v3`. The service worker ignores the query string, so `?fast=10` still hits the cache. A service worker needs HTTPS or localhost. Plain HTTP on a home Wi-Fi address can run the class, but offline install is not reliable there.
- Settings and an unfinished class are stored in `localStorage` (`hbcoach-settings`, `hbcoach-progress`). Saved sub-routines use `hbcoach-subroutines`. The screen wake lock is requested during a session when the browser supports it.
- Capture defaults, used only when the paste does not state them: 40 seconds for a bag combo, 30 seconds for a light bag combo, one pass, and no rest between combos. If the paste says 3 rounds and gives no rest, capture inserts 15 seconds between rounds. Review can change title, category, date, source, order, labels, seconds, and type before save.
- The start picker still lists only **Heavy Bag Class**. Routines A–G are not built yet.

## Where the source of truth lives

Canonical app files, at the repo root:

- `index.html` — the whole app, CSS and JS inline, including capture
- `manifest.webmanifest`
- `sw.js`

This handoff set:

- `HANDOFF.md` — this file, tool-agnostic
- `handoff/LOG.md` — task log, newest first
- `handoff/STATUS.md` — current snapshot
- `handoff/FILES.md` — file tree

Rules: `.cursor/rules/claude-handoff.mdc` and `.cursor/rules/project-handoff.mdc`.

On 2026-12-25 the cloud machine no longer had `/agent/boxing-coach` or its git history. The three app files were restored from the Project store copy at `docs/boxing-coach/`. That store copy is a download snapshot, not the place to edit. Edit the repo.

## Deployment

Intended public site: `https://jdoug826.github.io/boxing-coach/`

- GitHub repo: public `jdoug826/boxing-coach`
- Pages source: branch `main`, folder `/` (root)
- Raw log, once published: `https://raw.githubusercontent.com/jdoug826/boxing-coach/main/handoff/LOG.md`

Pages is live. The public repo is `https://github.com/jdoug826/boxing-coach`. Pages source is `main` / root. The site returned HTTP 200 with the Heavy Bag Coach page, and the raw log URL returned HTTP 200.

Local test, from the folder that contains `index.html`:

```text
python -m http.server 8080 --bind 0.0.0.0
```

Open `http://127.0.0.1:8080/` on the same computer. On a phone on the same Wi-Fi, use the computer’s Wi-Fi IPv4 address, not a VPN address. Add `?fast=10` to skim the hour. John already ran this successfully on his Windows PC and opened the class on the iPad.

## Current status

- The class app still runs Heavy Bag Class at 60:00 / 92 segments. Punch numbering is unchanged.
- Settings can preview the selected voice. If the device has no Enhanced or Premium English UK or US voice, Settings tells John how to download one on the iPad.
- Paste-first capture is in the app. A saved sub-routine stays in that browser’s `localStorage`.
- Video 3 from Tony Jeffries was captured for review as a combo list only. Videos 2 and 1 were not scraped. The public app does not ship that combo list.
- Public repo `jdoug826/boxing-coach` is on GitHub. `main` is pushed. Pages is built from `main` / root.
- Live site: `https://jdoug826.github.io/boxing-coach/`
- Raw log: `https://raw.githubusercontent.com/jdoug826/boxing-coach/main/handoff/LOG.md`
- The earlier local commits (`00727be`, `5bfff5e`) are gone with the old machine. This restore starts a new git history. The first published commit is `d0c1f89`.

## Known limitations

- iOS will not speak or beep until the user taps Start or Preview.
- Over plain HTTP on the LAN, Add to Home Screen and offline caching may not stick. Use the HTTPS Pages site for that.
- Wake lock and the exact voice depend on the browser. If wake lock is missing, the screen can sleep.
- Cardio shuffle is fixed for a class once it starts. Changing the setting mid-class does not reshuffle the current plan.
- `file://` is not a supported way to run the app. Use HTTP or HTTPS so the manifest and service worker can load.
- Capture needs a pasted list. A URL is stored as metadata only. YouTube captions and website text are not fetched.
- Saved sub-routines stay on one browser and one device. They are not in the start picker, and A–G slots are not built.
- After a Pages update, a home-screen copy may keep the old cache until the new service worker (`heavy-bag-coach-v3`) activates. Reload once on HTTPS if Preview or Capture is missing.
- Compact iOS voices still sound robotic until an Enhanced or Premium English voice is downloaded. The web app cannot download that voice.

## Next steps, in order

1. On the iPad, open `https://jdoug826.github.io/boxing-coach/`, open Settings, tap Preview, and confirm speech. If the hint asks for an Enhanced or Premium voice, download one, reopen the coach, and preview again. Then tap Start, confirm the class speaks, Add to Home Screen, and reopen in airplane mode.
2. On the same HTTPS page, open Capture sub-routine, paste a combo list, save it, reload, and confirm the saved item is still there.
3. John reviews the video 3 combo capture before any work on video 2 or video 1.
4. Later, if John asks, call saved sub-routines into routines A–G. Do not change the 60:00 total or the punch numbering without an explicit request.
