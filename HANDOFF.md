# Heavy Bag Coach — handoff

Plain notes for any teammate or tool. The Claude-format log is `handoff/LOG.md`. Keep this file and the three files under `handoff/` in agreement.

## What the app does

Heavy Bag Coach is a solo, offline audio boxing class. One workout, **Heavy Bag Class**, runs **60:00** by default. The screen shows the current move and a countdown. The coach plays saved Charon cue audio and short beeps. If a saved file is missing, Safari speech speaks that line. There are no accounts, no server, and no live speech-service calls during class. After the first HTTPS load, the saved cues work offline.

The start screen keeps **Workout time**, from 30 to 90 minutes, default 60. **Start** sits above the combo list so a class can begin without scrolling. If an unfinished class is saved, **Resume** sits beside Start.

Under that, **Combos in today's class** lists every bag sub-routine as an on/off row. Everything is on when the app loads. The only start-screen choice is turning routines off. Each row shows the title, combo count, and difficulty mix. A YouTube source is a small **Source** link. **All on** and **All off** are available. A live summary reads like `11 of 11 routines on · about 16 of 38 combos in this class · the rest rotate into later classes`. Turning a routine off lasts until the app is reloaded. Old saved `subroutineIds` and `comboShuffle` values are ignored, so an old empty selection cannot override the new default. The Keep/Shuffle combo control is gone. **Shuffle cardio** stays in Settings.

A 60-minute class uses some chapters, not every chapter, and rotates the unused chapters into later classes. When a chapter is included, its combos stay together in that chapter’s order. Easier chapters come early. Harder chapters come later. Each combo keeps its own work time. A shorter or longer class changes how many combos are included. It does not change combo lengths. Before each combo there is a lead-in: 5 seconds for easy and medium, 8 seconds for hard, lengthened when the spoken clip is longer at the current speech rate. The screen shows the combo and **Get ready**, then the work clock starts. Coaching calls happen every 10 seconds during the work.

The app ships 11 built-in chapter sets from the Tony Jeffries 57-combo video, `https://www.youtube.com/watch?v=93r6lz1pbcw`. That is 43 library combos, 38 unique. If every routine is off, the class uses the built-in Heavy Bag Class combos. Newly captured bag routines default to on. Captured core, rope, stretch, and other non-bag routines never enter the bag section.

The start screen also has **Capture sub-routine**. Paste a combo list, optionally add a source URL, review the inferred steps, edit seconds and tier, and save. Capture does not download a video or fetch a web page.

During class the session screen shows elapsed class time, **Time left**, and a compact agenda. During bag rounds the screen shows the current cycle of the planned cycle count.

Target devices: **iPhone 16 and iPad in Safari**, **desktop Chrome**, and **Amazon Silk on a Fire Stick**. Home, Settings, and Capture scroll as the browser document when they are taller than the window. The class screen stays one window tall.

## Locked-in product rules

- Class order: moving warm-up (5:00), stretch (3:00), jump rope (3:00), shadowboxing (10:00), gloves-on break (2:00), bag cycles, finisher (4:00), core, cool-down (3:00).
- Default bag section: 5 cycles and 750 seconds of combo work, then 3 cardio moves of 25 seconds after each cycle. No cycle has more than 180 seconds of combo work. A chapter’s combos stay together. A long chapter may continue after a cardio break, and no other chapter is placed inside it.
- Advanced combos 1, 2, and 3 stay together in that chapter’s order. A fresh load has not used the chain, so the advanced chapter is available, including when it is the only routine on. The chain is withheld only when it was actually used in the last two classes. When it is used, it is placed last.
- Warm-up, stretch, jump rope, and shadowboxing stay at 5:00, 3:00, 3:00, and 10:00.
- Core plank is **120 seconds**. “One minute left” and “thirty seconds” are timed from the end of that plank.
- Shake-out is `140` minus the total lead-in seconds, and at least 30 seconds. Any seconds still needed to hit the class time go on the shake-out. If that would put it under 30 or far past 90, the planner adds or removes a cardio break or a cool-down pose, then fits the rest on the shake-out.
- Punch numbers stay: 1 jab, 2 cross, 3 lead hook, 4 lead uppercut, 5 rear uppercut, 6 lead body hook, 7 rear body hook, 8 rear hook, 9 jab to body, 10 cross to body.
- Lead-in speech uses numbers and movements only, reusing the existing period-separated number clips. The first work call, 10 seconds in, speaks one fixed numbers-then-names line the first time that combo appears, otherwise “Again!”. Later calls alternate combo numbers and a coaching shout.
- Cardio breaks draw 3 moves from an 11-move pool. Shuffle cardio is a setting and applies on the next start.
- Beeps are generated in the page. No CDN and no external scripts.
- Class speech plays saved MP3 files in `cues/`, voice `en-GB-Chirp3-HD-Charon`. The class looks up the exact spoken line. Missing lines use Safari speech.
- The saved library has 349 unique lines. `cues/manifest.json` also stores each clip’s duration so a lead-in can grow when the clip is longer than 5 or 8 seconds.
- `?fast=10` runs the clock 10 times faster. Omit it for a real class.
- Offline: `manifest.webmanifest` plus `sw.js`. `main` uses cache `heavy-bag-coach-v18`. Every change to a cached file raises that number by one. This branch uses `heavy-bag-coach-v19`.
- Settings use `hbcoach-settings`. An unfinished class uses `hbcoach-progress` version 2, which stores the full ordered plan. An old version 1 session is rejected without crashing. Saved sub-routines use `hbcoach-subroutines`. Combo rotation uses `hbcoach-rotation`.
- Capture uses the punch-and-movement timing table when the paste gives no time. Review can change seconds and tier before save.
- Opening Settings during a class pauses the clock. Closing Settings resumes the class if it was running.
- **End class** stops the clock and asks before ending. Keep going returns to the class as it was. An ended class shows `Class ended.`, plays no speech, and is not offered by Resume.
- The Done screen shows time trained, which grows only while the clock runs. Skip, Back, and Class plan jumps do not add to it. A full default class still reads 60:00. Reaching the end with less than 90% of the planned time trained reads `Finished with skips` instead of `Class complete.` and plays no closing line.
- Class history uses `hbcoach-history`, newest 50 classes, on this device only. Classes under a minute are not saved.

## Where the source of truth lives

Canonical app files, at the repo root:

- `index.html` — the whole app, CSS and JS inline
- `cues/manifest.json` and `cues/*.mp3` — saved Charon cue audio and clip durations
- `manifest.webmanifest`
- `sw.js`
- `icons/icon.svg` — app icon source. The PNGs in `icons/` and the root `favicon.ico` are rendered from it. Icon paths are relative, so they work under `/boxing/` and at a domain root.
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

Pages is live and serves `main`. Cache `heavy-bag-coach-v18` is live after pull request `#22`. Pull requests `#16`, `#17`, `#18`, `#21`, and `#22` are merged. Pull request `#20` (this branch) is not live until it is merged.

Local test, from the folder that contains `index.html`:

```text
python -m http.server 8080 --bind 0.0.0.0
```

Open `http://127.0.0.1:8080/` on the same computer. Add `?fast=10` to skim the hour.

## Current status

- End class and class history are in pull request `#20`, cache `heavy-bag-coach-v19`. They go live when that pull request is merged.
- Settings no longer lists voice names. There is one recorded coach voice, and **Preview coach voice** plays it. If a clip is missing or fails, the app picks the best installed English voice by itself. Old saved voice choices are ignored. This is merged in pull request `#18`.
- The app icon set is merged in pull request `#17`. It fixes the favicon 404 and does not change the class.
- The combo planner is merged in pull request `#16`. It turns every bag routine on at load, keeps each included chapter’s combos together, plans by each combo’s own time, adds lead-ins, and keeps a default class at exactly 60:00.
- Chapter checks: 40 all-on classes stayed 60:00 with 750 seconds of work, kept each chapter in one block and in source order, used 3 to 5 chapters, and never ran more than 180 seconds of combo work without cardio. Each routine alone, and all off, stayed 60:00. Rotation used all 11 chapters and all 38 unique combos in 4 classes. Resume restored the same plan. An old empty selection still loaded with everything on.
- In Chrome, a fresh load with only Advanced Combos on started a 60:00 class that played that chapter in source order, with no built-in filler. After that class, the chain stayed withheld for the next two classes and returned on the class after that.
- In Chrome, Start opened a 60:00 class whose bag chapters stayed together. Warm-up, stretch, jump rope, and shadowboxing stayed 300, 180, 180, and 600 seconds.
- The 39 missing spoken lines now have Charon clips, merged in pull request `#21`. `tools/list-missing-cues.js` reports 0 missing. 400 default classes planned with the new clip durations all came to 60:00. The clips were checked by local transcription. No person has listened to them.
- Every routine mix from 30 to 90 minutes now totals that time exactly. A 90 minute plan finishes in a few milliseconds, and the shake-out stays at least 30 seconds. That work is merged in pull request `#22`, live cache `heavy-bag-coach-v18`.
- Live site: `https://jdoug826.github.io/boxing/`
- Live cache: `heavy-bag-coach-v18`. Pull request `#20` raises it to `heavy-bag-coach-v19`.

## Known limitations

- iOS will not speak or beep until the user taps Start or Preview.
- Over plain HTTP on the LAN, Add to Home Screen and offline caching may not stick. Use the HTTPS Pages site for that.
- Wake lock and the exact voice depend on the browser.
- Cardio shuffle and the bag plan are frozen for a class once it starts, including resume.
- `file://` is not a supported way to run the app.
- Capture needs a pasted list. A URL is stored as metadata only.
- Saved sub-routines, rotation, and class history stay on one browser and one device.
- After a Pages update, a home-screen copy may keep the old cache until the new service worker activates. Reload once on HTTPS.
- Newly captured combo lines use Safari speech until Charon clips are rendered.
- `cues/a5e65792811a732c.mp3` says “Lead body hook” instead of “Lead hook” at 16.0 seconds, and `cues/81bb67569bd15bc0.mp3` does the same at 34.4 seconds. The class cuts both clips off before those points, so the wrong words are not heard in class.
- 11 of the 39 new clips run longer than 10 seconds. The next coaching call, 10 seconds later, cuts them off, so some or all of the punch names are not heard. The numbers are repeated by later calls.
- The 3, 2, 1 countdown beeps cancel speech, so a lead-in stops about 3 seconds before it ends, even when the lead-in was lengthened to fit its clip. This was already so before the new clips.
- The chain is withheld for the two classes after it is actually played. A fresh load offers it.
- Layout checks used Chrome at 390×844. They did not run on a physical iPhone or iPad.

## Next steps, in order

1. QC pull request `#20`, End class and class history, now merged with exact class times from `#22`.
2. Listen to the 39 new Charon clips, starting with `cues/73c2163048ed8be5.mp3`. Rendering the two misread clips again needs John’s approval. Do not put a speech-service key in the public page or repo.
3. After a merge, reload `https://jdoug826.github.io/boxing/` once, leave every routine on, start a 60-minute class, and confirm a lead-in says the numbers, the screen shows Get ready, and a saved clip plays.
4. On the iPhone and iPad, confirm Start is visible, routines can be turned off, Resume restores the same class, and airplane mode still works after one HTTPS load.
5. Leave punch numbering unchanged unless John asks. Leave the 70-combo mitt video out.
