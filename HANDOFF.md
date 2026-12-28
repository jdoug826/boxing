# Heavy Bag Coach — handoff

Plain notes for any teammate or tool. The Claude-format log is `handoff/LOG.md`. Keep this file and the three files under `handoff/` in agreement.

## What the app does

Heavy Bag Coach is a solo, offline audio boxing class. One workout, **Heavy Bag Class**, runs **60:00** by default. The screen shows the current move and a countdown. The coach plays saved Charon cue audio and short beeps. If a saved file is missing, Safari speech speaks that line. There are no accounts, no server, and no live speech-service calls during class. After the first HTTPS load, the saved cues work offline.

The start screen keeps **Workout time**, from 30 to 90 minutes, default 60. **Start** sits above the combo list so a class can begin without scrolling. If an unfinished class is saved, **Resume** sits beside Start.

Under that, **Combos in today's class** lists every bag sub-routine as an on/off row. Everything is on when the app loads. The only start-screen choice is turning routines off. Each row shows the title, combo count, and difficulty mix. A YouTube source is a small **Source** link. **All on** and **All off** are available. A live summary reads like `11 of 11 routines on · about 16 of 38 combos in this class · the rest rotate into later classes`. Turning a routine off lasts until the app is reloaded. Old saved `subroutineIds` and `comboShuffle` values are ignored, so an old empty selection cannot override the new default. The Keep/Shuffle combo control is gone. **Shuffle cardio** stays in Settings.

A 60-minute class uses about 15 to 18 of the 38 unique library combos and rotates the rest into later classes. Easy, short combos come early. Longer or harder combos come later. Order is random within that progression. Each combo keeps its own work time. Before each combo there is a lead-in: 5 seconds for easy and medium, 8 seconds for hard, lengthened when the spoken clip is longer at the current speech rate. The screen shows the combo and **Get ready**, then the work clock starts. Coaching calls happen every 10 seconds during the work.

The app ships 11 built-in chapter sets from the Tony Jeffries 57-combo video, `https://www.youtube.com/watch?v=93r6lz1pbcw`. That is 43 library combos, 38 unique. If every routine is off, the class uses the built-in Heavy Bag Class combos. Newly captured bag routines default to on. Captured core, rope, stretch, and other non-bag routines never enter the bag section.

The start screen also has **Capture sub-routine**. Paste a combo list, optionally add a source URL, review the inferred steps, edit seconds and tier, and save. Capture does not download a video or fetch a web page.

During class the session screen shows elapsed class time, **Time left**, and a compact agenda. During bag rounds the screen shows the current cycle of the planned cycle count.

Target devices: **iPhone 16 and iPad in Safari**, **desktop Chrome**, and **Amazon Silk on a Fire Stick**. Home, Settings, and Capture scroll as the browser document when they are taller than the window. The class screen stays one window tall.

## Locked-in product rules

- Class order: moving warm-up (5:00), stretch (3:00), jump rope (3:00), shadowboxing (10:00), gloves-on break (2:00), bag cycles, finisher (4:00), core, cool-down (3:00).
- Default bag section: 5 cycles, 150 seconds of combo work, then 3 cardio moves of 25 seconds. Cycle 1 is easy. Cycle 2 mixes easy and medium. Cycle 3 is medium. Cycle 4 is medium and hard with exactly one hard combo. Cycle 5 is medium and hard with at least two hard combos.
- Advanced combos 1, 2, and 3 are a chain. They appear together, in order, as the whole last cycle, or not at all. When the chain is used, cycle 4 drops to 120 seconds and cycle 5 is 180 seconds, so work stays 750 seconds. The chain is offered only after two classes without it.
- Core plank is **120 seconds**. “One minute left” and “thirty seconds” are timed from the end of that plank.
- Shake-out is `140` minus the total lead-in seconds, and at least 30 seconds. If a mix would make the shake-out shorter, the planner chooses fewer combos.
- Punch numbers stay: 1 jab, 2 cross, 3 lead hook, 4 lead uppercut, 5 rear uppercut, 6 lead body hook, 7 rear body hook, 8 rear hook, 9 jab to body, 10 cross to body.
- Lead-in speech uses numbers and movements only, reusing the existing period-separated number clips. The first work call, 10 seconds in, speaks one fixed numbers-then-names line the first time that combo appears, otherwise “Again!”. Later calls alternate combo numbers and a coaching shout.
- Cardio breaks draw 3 moves from an 11-move pool. Shuffle cardio is a setting and applies on the next start.
- Beeps are generated in the page. No CDN and no external scripts.
- Class speech plays saved MP3 files in `cues/`, voice `en-GB-Chirp3-HD-Charon`. The class looks up the exact spoken line. Missing lines use Safari speech.
- The saved library still has 310 unique lines. `cues/manifest.json` now also stores each clip’s duration so a lead-in can grow when the clip is longer than 5 or 8 seconds.
- `?fast=10` runs the clock 10 times faster. Omit it for a real class.
- Offline: `manifest.webmanifest` plus `sw.js`. Live Pages currently serves cache `heavy-bag-coach-v11`. This planner branch uses cache `heavy-bag-coach-v12`.
- Settings use `hbcoach-settings`. An unfinished class uses `hbcoach-progress` version 2, which stores the full ordered plan. An old version 1 session is rejected without crashing. Saved sub-routines use `hbcoach-subroutines`. Combo rotation uses `hbcoach-rotation`.
- Capture uses the punch-and-movement timing table when the paste gives no time. Review can change seconds and tier before save.
- Opening Settings during a class pauses the clock. Closing Settings resumes the class if it was running.
- The Done screen shows the class-clock time that actually ran. A full default class still reads 60:00.

## Where the source of truth lives

Canonical app files, at the repo root:

- `index.html` — the whole app, CSS and JS inline
- `cues/manifest.json` and `cues/*.mp3` — saved Charon cue audio and clip durations
- `manifest.webmanifest`
- `sw.js`
- `tools/list-missing-cues.js` — lists spoken lines with no saved clip

This handoff set:

- `HANDOFF.md` — this file, tool-agnostic
- `handoff/LOG.md` — task log, newest first
- `handoff/STATUS.md` — current snapshot
- `handoff/FILES.md` — file tree

Rules: `.cursor/rules/claude-handoff.mdc` and `.cursor/rules/project-handoff.mdc`.

## Deployment

Live public site: `https://jdoug826.github.io/boxing/`

- GitHub repo: public `jdoug826/boxing` (renamed from `jdoug826/boxing-coach`)
- Pages source: branch `main`, folder `/` (root)
- The old URL `https://jdoug826.github.io/boxing-coach/` returns HTTP 404
- Raw log, once this branch is on `main`: `https://raw.githubusercontent.com/jdoug826/boxing/main/handoff/LOG.md`

Pages is live and currently serves the previous app, cache `heavy-bag-coach-v11`. The all-on combo planner is in pull request `#16` on branch `cursor/combo-planner-db77` and is not live until that pull request is merged.

Local test, from the folder that contains `index.html`:

```text
python -m http.server 8080 --bind 0.0.0.0
```

Open `http://127.0.0.1:8080/` on the same computer. Add `?fast=10` to skim the hour.

## Current status

- This planner branch turns every bag routine on at load, plans each combo by its own time and tier, adds lead-ins, and keeps a default class at exactly 60:00.
- Seeded tests: 500 all-on classes stayed 60:00 with 750 seconds of work, no duplicate combo, and no more than 180 seconds of work between cardio breaks. The tier table held. Rotation used all 38 unique combos in 4.32 classes on average, max 6. Each routine alone, and all off, stayed valid. 30, 45, 75, and 90 minute classes landed within 45 seconds. The chain stayed together in the last cycle. Resume restored the same plan. An old empty selection still loaded with everything on.
- At 390 px wide, Start is visible without scrolling. Resume sits beside Start. The first bag lead-in shows the combo and **Get ready**.
- 39 spoken lines have no Charon clip. The speech-service secret was not available, so those lines keep the Safari fallback. No new audio was rendered.
- Live site: `https://jdoug826.github.io/boxing/`
- Live cache: `heavy-bag-coach-v11`. This branch: `heavy-bag-coach-v12`.
- Pull request `#16` is open at `https://github.com/jdoug826/boxing/pull/16`. It is not merged.

## Known limitations

- iOS will not speak or beep until the user taps Start or Preview.
- Over plain HTTP on the LAN, Add to Home Screen and offline caching may not stick. Use the HTTPS Pages site for that.
- Wake lock and the exact voice depend on the browser.
- Cardio shuffle and the bag plan are frozen for a class once it starts, including resume.
- `file://` is not a supported way to run the app.
- Capture needs a pasted list. A URL is stored as metadata only.
- Saved sub-routines and rotation stay on one browser and one device.
- After a Pages update, a home-screen copy may keep the old cache until the new service worker activates. Reload once on HTTPS.
- Newly captured combo lines, and the 39 missing numbers-then-names lines, use Safari speech until Charon clips are rendered.
- The chain is not offered in the first two classes, because it has not yet sat out two classes.
- Layout checks used Chrome at 390×844. They did not run on a physical iPhone or iPad.

## Next steps, in order

1. Review pull request `#16`. Do not merge it unless asked. Do not publish it to Pages unless asked.
2. If John wants the missing lines in the Charon voice, render the 39 listed lines after he approves that render. Do not put a speech-service key in the public page or repo.
3. After a merge, reload `https://jdoug826.github.io/boxing/` once, leave every routine on, start a 60-minute class, and confirm a lead-in says the numbers, the screen shows Get ready, and a saved clip plays.
4. On the iPhone and iPad, confirm Start is visible, routines can be turned off, Resume restores the same class, and airplane mode still works after one HTTPS load.
5. Leave punch numbering unchanged unless John asks. Leave the 70-combo mitt video out.
