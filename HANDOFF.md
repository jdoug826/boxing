# Heavy Bag Coach — handoff

Plain notes for any teammate or tool. The Claude-format log is `handoff/LOG.md`. Keep this file and the three files under `handoff/` in agreement.

## What the app does

Heavy Bag Coach is a solo, offline audio boxing class. One workout, **Heavy Bag Class**, runs **60:00** (3600 seconds, 92 segments) unless John picks sub-routines. The screen shows the current move and a countdown. The coach speaks each cue and plays short beeps. There are no accounts, no server, and no network calls after the files are loaded.

The start screen has a **Sub-routines** picker, similar to the Settings voice menu. It lists saved sub-routines. John can select one or more, keep that selected order, or shuffle the combos. The chosen combos fill the bag portion of the class he starts. Warm-up, stretch, jump rope, shadowboxing, gloves-on, cardio breaks, shake-out, finisher, core, and cool-down stay. If nothing is selected, Heavy Bag Class stays the locked 60:00 session.

The app ships one built-in set: **Tony Jeffries: 4 Realistic Boxing Combinations**, with the source URL `https://www.youtube.com/watch?v=lfNuwnRcVDg`. The 57-combo set and the 70-combo mitt video are not in the app.

The start screen also has **Capture sub-routine**. John pastes a combo list, optionally adds a YouTube or website URL as the source, reviews the inferred steps, and saves the sub-routine on that device. Capture does not download a video, scrape a channel, or fetch a web page. A captured item appears in the start picker after save.

During class the session screen shows elapsed class time, **Time left**, and a compact agenda of the nine blocks with planned times. The current block is marked. During bag rounds the screen also shows cycle `n of 5`. A tap on a block jumps there, same as Settings jumps.

Target devices: **iPhone 16 and iPad in Safari**, and **desktop Chrome**. The layout uses `vw`, `vh`, `clamp()`, and safe-area insets, in portrait and landscape. The theme is dark and high contrast. The start screen scrolls when it is taller than the phone. The countdown sizes from width as well as height so the last digit stays visible on a tall iPhone. On iPad and desktop the agenda sits on the empty right side. On iPhone the countdown stays the hero, with a short block strip and a **Class plan** list under it.

## Locked-in product rules

- Class order: moving warm-up (5:00), stretch (3:00), jump rope (3:00), shadowboxing (10:00), gloves-on break (2:00), five bag cycles with dynamic cardio breaks (20:00 total, including a 75-second shake-out after cycle 5), finisher (4:00), core (10:00), cool-down (3:00).
- Core plank is **185 seconds** so the core block is exactly 10:00. “One minute left” and “thirty seconds” are timed from the end of that plank.
- Punch numbers: 1 jab, 2 cross, 3 lead hook, 4 lead uppercut, 5 rear uppercut, 6 lead body hook, 7 rear body hook, 8 rear hook, 9 jab to body, 10 cross to body. The first time a combo is spoken, numbers and punch names are both said. After that, numbers only.
- Cardio breaks draw 3 moves from an 11-move pool. No repeats inside a break, and no move repeats from the previous break. Shuffle is a setting and applies on the next start.
- Audio is generated in the page: sine beeps (segment chime 988 Hz then 1480 Hz; countdown beep 740 Hz). No audio files, no CDN, no external scripts.
- Speech uses the browser voice list. Settings shows English voices only and hides other languages and novelty voices. Auto prefers a voice that says “jab” as a word, then English GB, then English US. Settings has a Preview button that speaks a short coach line with the selected voice, rate, and volume. That tap also unlocks speech on iPhone and iPad. Safari voices can still sound robotic, including a downloaded Enhanced or Premium voice. iPhone and iPad still need a tap before sound and speech will play.
- `?fast=10` runs the clock 10 times faster for a skim test. Any positive number works. Omit it for a real class.
- Offline: `manifest.webmanifest` plus `sw.js` cache `index.html`, `manifest.webmanifest`, and `sw.js`. The cache name is `heavy-bag-coach-v7`. The service worker ignores the query string, so `?fast=10` still hits the cache. A service worker needs HTTPS or localhost. Plain HTTP on a home Wi-Fi address can run the class, but offline install is not reliable there.
- Settings and an unfinished class are stored in `localStorage` (`hbcoach-settings`, `hbcoach-progress`). Saved sub-routines use `hbcoach-subroutines`. The picker selection and combo-order choice are stored with settings. The screen wake lock is requested during a session when the browser supports it.
- Capture defaults, used only when the paste does not state them: 40 seconds for a bag combo, 30 seconds for a light bag combo, one pass, and no rest between combos. If the paste says 3 rounds and gives no rest, capture inserts 15 seconds between rounds. Review can change title, category, date, source, order, labels, seconds, and type before save.
- The start picker still lists **Heavy Bag Class**. Routines A–G are not built yet. Sub-routines fill the bag portion of that class; they are not separate A–G workouts.
- With the Tony Jeffries set selected and nothing else, the class is **50:10** and **77 segments**, because those 4 combos replace the original bag combo slots and keep their 40-second clocks. Cardio breaks stay between the five bag cycles, so the 4 combos are spread one per cycle across the first four cycles. The agenda then shows Bag rounds as 10:10.
- Opening Settings during a class pauses the clock and says so. Closing Settings resumes the class if it was running. If the class was already paused, it stays paused.
- The Done screen shows the class-clock time that actually ran. A full default class still reads 60:00. Skipping out early shows the shorter elapsed time, with the planned length under it.
- Session agenda planned times come from the current class segments. Empty picker keeps the 60:00 plan. A selected Tony set shortens only the bag block.

## Where the source of truth lives

Canonical app files, at the repo root:

- `index.html` — the whole app, CSS and JS inline, including capture, layout, the sub-routine picker, and the session agenda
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

The 2026-12-27 layout fixes are merged to `main` in pull request `#5` and are live on Pages. The sub-routine picker is merged to `main` in pull request `#3` and is live on Pages. The session agenda is merged to `main` in pull request `#7` as `b31c6fb` and is live on Pages. The live service worker cache is `heavy-bag-coach-v7`.

To roll the agenda back, revert that merge on `main` and restore the service worker cache name to `heavy-bag-coach-v6`. The 60:00 class, picker, punch numbers, and layout fixes stay.

Local test, from the folder that contains `index.html`:

```text
python -m http.server 8080 --bind 0.0.0.0
```

Open `http://127.0.0.1:8080/` on the same computer. On a phone on the same Wi-Fi, use the computer’s Wi-Fi IPv4 address, not a VPN address. Add `?fast=10` to skim the hour. John already ran this successfully on his Windows PC and opened the class on the iPad.

## Current status

- With no sub-routine selected, the class still runs Heavy Bag Class at 60:00 / 92 segments. Punch numbering is unchanged.
- The start screen lists saved sub-routines, including the shipped Tony Jeffries short set. John can select one or more, keep order or shuffle, and start. Those combos fill the bag portion. Pull request `#3` merged to `main` on 2026-12-27, and the picker is live on Pages.
- Layout fixes are merged and live: the tall-iPhone countdown keeps the last digit, iPhone landscape with Resume still shows Settings, Settings pauses the class, SHADOWBOXING stays clear of Settings, and Done shows elapsed class time. Pull request `#5` merged to `main` on 2026-12-27.
- The session agenda, elapsed class time, and bag cycle count are merged and live. Pull request `#7` merged to `main` on 2026-12-27 as `b31c6fb`.
- Settings lists English voices only, previews the selected voice, and avoids auto-selecting a voice that spells “jab.” The hint says Safari speech can still sound robotic.
- Paste-first capture is in the app. A saved sub-routine stays in that browser’s `localStorage` and then shows in the picker.
- The 57-combo set still has open flags and is not in the picker. The 70-combo mitt video is left out.
- Public repo `jdoug826/boxing-coach` is on GitHub. Pages is built from `main` / root.
- Live site: `https://jdoug826.github.io/boxing-coach/`
- Raw log: `https://raw.githubusercontent.com/jdoug826/boxing-coach/main/handoff/LOG.md`
- The earlier local commits (`00727be`, `5bfff5e`) are gone with the old machine. This restore starts a new git history. The first published commit is `d0c1f89`.
- Pull request `#4` stays open and unmerged. It only records a blocked Google voice render.
- A later Google cue render is also **INCOMPLETE**. On 2026-12-27 11:44 (EST) the runtime secret name `GOOGLE_TTS_API_KEY` was not present on the already-running agent, so no jab line was rendered, no audio was added, and the app still uses Safari speech. The key must stay off this public repo and the live page.

## Known limitations

- iOS will not speak or beep until the user taps Start or Preview.
- Over plain HTTP on the LAN, Add to Home Screen and offline caching may not stick. Use the HTTPS Pages site for that.
- Wake lock and the exact voice depend on the browser. If wake lock is missing, the screen can sleep.
- Cardio shuffle is fixed for a class once it starts. Changing the setting mid-class does not reshuffle the current plan. Combo shuffle is also frozen for that session, including resume.
- `file://` is not a supported way to run the app. Use HTTP or HTTPS so the manifest and service worker can load.
- Capture needs a pasted list. A URL is stored as metadata only. YouTube captions and website text are not fetched.
- Saved sub-routines stay on one browser and one device. The shipped Tony Jeffries set is in the app files, so it appears on every device. Captured extras stay local.
- After a Pages update, a home-screen copy may keep the old cache until the new service worker (`heavy-bag-coach-v7`) activates. Reload once on HTTPS if the agenda is missing.
- Safari voices can still sound robotic. A downloaded Enhanced or Premium voice is not a guarantee of natural speech. The web app cannot download a voice.
- The “jab” check uses how long the voice takes to say the word. It can miss a spelling voice, or mark a slow voice by mistake. Preview is the check John can hear.
- Combo 4 of the Tony Jeffries set is six counted punches, over the suggested 5-punch limit. It is included because John corrected that combo.
- Layout checks used Chrome viewports for iPhone and iPad. They did not run on a physical iPhone or iPad, so Safari safe-area insets and on-device fonts are still unchecked.
- On iPhone landscape with Resume showing, Capture sub-routine can sit just below the fold. The start screen scrolls, and Settings stays on screen.
- On iPhone landscape the Class plan sheet scrolls. The header and Close stay on screen.

## Next steps, in order

1. On the iPad, open `https://jdoug826.github.io/boxing-coach/`, leave the picker empty and confirm Heavy Bag Class is still 60:00, start, and confirm the right-side agenda, elapsed time, and bag cycle `n of 5`. Select the Tony set and confirm Bag rounds shows 10:10. Reload once if a home-screen copy still shows cache `v6`.
2. Open `https://jdoug826.github.io/boxing-coach/` on the iPhone and iPad, in portrait and landscape. Confirm the countdown, SHADOWBOXING, landscape Resume/Settings, Settings pause, Done elapsed time, and the iPhone block strip. Reload once if a home-screen copy still shows the previous layout.
3. On the iPad, open Settings, confirm the voice list is English only, tap Preview, and keep a voice that says jab as a word. Then tap Start, confirm the class speaks, Add to Home Screen, and reopen in airplane mode. If Safari still sounds too robotic, the next speech option is recorded cue lines, not a live paid voice.
4. Start a new cloud agent so it can see the saved Text-to-Speech secret, then render “Jab. Circle the bag.” first. Do not paste the key. Leave pull request `#4` unmerged until that render is done.
5. Do not add the 57-combo set until its open flags are cleared. Leave the 70-combo mitt video out.
6. Later, if John asks, call saved sub-routines into routines A–G. Do not change punch numbering without an explicit request.
