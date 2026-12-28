## 2026-12-28 11:40 (EST) - Merge main into End class after exact class times

- **Request:** Merge current `main` into pull request `#20` after pull request `#22` landed. Keep both handoff log entries. Set the service worker cache one past `main`. Rerun the key checks, including that 30 to 90 minute classes still hit their target. Push. Do not merge the pull request. Leave pull request `#23` alone.
- **Result:** Merged `main` at `25217c2` (exact class times, live cache `heavy-bag-coach-v18`) into `cursor/end-class-history-f1b4`. End class and class history stay. The cache on this branch is `heavy-bag-coach-v19`. Both log entries are kept. The pull request was not merged. Pull request `#23` was not changed.
- **Files:**
  - `index.html` — auto-merged: End class and history from this branch, exact class-time planner from `#22`
  - `sw.js` — cache name `heavy-bag-coach-v19`, one past `v18` on `main`
  - `HANDOFF.md`, `handoff/LOG.md`, `handoff/STATUS.md`, `handoff/FILES.md` — both features, live `v18`, this branch `v19`
  - `handoff/archive/LOG-2026-12.md` — two oldest log entries moved to keep `LOG.md` at 25
- **Deviations from spec:** None. A few Advanced-only mixes still place that chapter in two bag blocks with cardio between them; that was already true on `main` after `#22`.
- **Tests:** `node --check` on the inline script and `sw.js`. All 2,048 routine mixes at 30, 45, 60, 75, and 90 minutes totaled the target (10,240 plans), with warm-up 5:00, stretch 3:00, jump rope 3:00, shadowboxing 10:00, and shake-out 30–90 seconds. Default all-on 60:00. A 90 minute all-on plan took 13 ms and totaled 90:00. History checks: under a minute is dropped, 50-item cap, 53:59 of 60:00 is skips, 54:00 is completed. Punch map unchanged. No API key. No mitt work. Headless Chrome at 390×844, 844×390, 820×1180, and 960×540: default 60:00, setting 90/75/60/30 updated the clock in under 200 ms, Start opened Warm-up, End class confirm Keep going and End class, under-a-minute class not saved, history list and clear, class screen one window tall, cache `heavy-bag-coach-v19`. No Google requests. No page errors.
- **Open questions / known issues:** Not checked on a physical iPhone, iPad, or Fire Stick. A class saved by the previous version has no trained time. Pull request `#23` still sits on the old `#20` head until it is restacked.
- **Suggested next step:** QC pull request `#20`. Do not merge it from this pass. Restack `#23` only after this head is confirmed.

## 2026-12-28 10:43 (EST) - Make every class length exact

- **Request:** Fix the long-class freeze and the classes that missed their target time. Combo lengths stay fixed. Warm-up, stretch, and shadowboxing stay. Chapters stay together in order.
- **Result:** Planning a 90 minute class no longer locks the page. The shake-out stays at least 30 seconds, so it shows up and the finisher keeps its full time. Every on/off mix from 30 to 90 minutes now totals that time exactly. A 60 minute class with every routine on is unchanged. Cache on this branch is `heavy-bag-coach-v18`. Not live until the pull request is merged.
- **Files:**
  - `index.html` — planner remembers failed splits, keeps the shake-out, and fits the leftover seconds onto it
  - `sw.js` — cache name `heavy-bag-coach-v18`
  - `HANDOFF.md`, `handoff/LOG.md`, `handoff/STATUS.md`, `handoff/FILES.md` — current class-time notes
  - `handoff/archive/LOG-2026-12.md` — oldest log entry moved here
- **Deviations from spec:** When every routine is off at 30 minutes, the built-in filler list is shortened from the end so the class can be 30:00. Without that, that one class was 36:20. A long class that is over time drops a cardio break before it drops a cool-down pose.
- **Tests:** The inline script parses. All 2,048 routine combinations at 30, 45, 60, 75, and 90 minutes totaled the target, with shake-out 30–90 seconds and the fixed intro unchanged. A 90 minute all-on plan took 13 ms and totaled 90:00. In headless Chrome at 390×844, setting 90, 75, 60, and 30 updated the clock in under 20 ms each, and Start with two routines off opened at 60:00 on Warm-up. No page errors.
- **Open questions / known issues:** A few short selections still put more than 180 seconds of combo work between cardio breaks. Lead-ins are still cut off by the countdown beeps, and long calls are still cut at 10 seconds. Not checked on a physical phone.
- **Suggested next step:** Merge, then reload the live site and confirm a 90 minute class opens immediately at 90:00.

## 2026-12-28 10:05 (EST) - Add End class and class history

- **Request:** In one pull request, add an End class control with a confirm step and a workout history kept on the device. Stop the clock while the confirm is open. Skipped moves must not count as time trained. Do not record starts of under a minute. Survive missing, corrupt, or full storage. No new spoken lines. Do not merge.
- **Result:** The class screen has an **End class** button. It stops the clock and asks `End this class?`, with **Keep going** and **End class**. Keep going returns to the running or paused class. Ending goes to a Done screen that says `Class ended.` and shows the time trained, and Resume no longer offers that class. Completed and ended classes of a minute or more are saved on the device. The start screen shows the last class under Start, and **Class history** opens the list, with **Clear history** behind a confirm. Ending a class plays no speech. The pull request was not merged.
- **Files:**
  - `index.html` — End class, the shared confirm, trained-time tracking, class history, and Done wording
  - `sw.js` — cache name `heavy-bag-coach-v18`, one past `main` after pull requests `#18` and `#21` merged
  - `HANDOFF.md`, `handoff/LOG.md`, `handoff/STATUS.md`, `handoff/FILES.md` — End class and history notes, and corrected lines that still called `v11` live or pull requests `#16`, `#17`, `#18`, and `#21` unmerged
  - `handoff/archive/LOG-2026-12.md` — oldest log entries moved out of `LOG.md`
- **Deviations from spec:**
  - The Done screen now shows time trained for completed classes too. Before, it showed the class position, which counted skipped moves. A full class with no skips still reads 60:00.
  - A class that reaches the end with less than 90% of its planned time trained is shown and saved as `Finished with skips`, with the real trained time. It plays no closing line, because the only recorded one says the class is complete. 90% or more is `Completed`.
  - A bag routine is listed once one of its combos has been worked for 10 seconds, or half the combo if that is shorter. Ending early also marks those combos as used in the rotation, so the next class moves on to others.
  - On short, wide screens, End class and Class plan share one row with the block buttons, so the clock keeps its room.
  - The list keeps the newest 50 classes.
- **Tests:** `node --check` on the inline script and `sw.js`. A headless Chrome script passed all 200 checks. At 390×844, 844×390, 820×1180, and 960×540 it covered complete, end early, cancel from running and paused, skip, reload, resume, reload during the confirm, history, and clear. It checked 53:59 (skips), 54:00, and 54:01 (completed) of 60:00, and a class saved by the previous version. It also covered keyboard only, corrupt history, corrupt saved class, full storage, and blocked storage. The class screen stayed one window tall in every size, and Start stayed visible at 390×844. 40 default plans stayed 60:00 with chapters together. The page reloaded offline from the new cache. All checks were run again after merging `main` with `#18` and `#21`.
- **Open questions / known issues:** Not checked on a physical iPhone, iPad, or Fire Stick. A class saved by the previous version has no trained time, so after an update it counts only from the moment it is resumed, and it can read `Finished with skips` even when nothing was skipped. A class that is left without ending it, then replaced with a new start, is not recorded. History stays on one browser and one device. With `?fast=`, history records class-clock time.
- **Suggested next step:** QC the pull request. If another pull request that changes `sw.js` merges first, raise this cache name to one past `main`.

## 2026-12-28 09:40 (EST) - Render the 39 missing Charon cues

- **Request:** John approved one paid render of the 39 missing lines, 3,029 characters. Render each line once with `en-GB-Chirp3-HD-Charon`, add the clips, update the manifest and service worker, and open a pull request without merging it.
- **Result:** All 39 lines were rendered in 39 calls with no retries. 3,029 characters were sent. The library now has 349 lines and 349 MP3 files, and no spoken line is missing. The 310 earlier files were not changed. Local transcription heard jab as a word in every clip that says it. It also found three misreads. One was repaired without another paid call. Two remain, and the class does not reach them. The pull request was not merged.
- **Files:**
  - `cues/*.mp3` — 39 new saved Charon cue files
  - `cues/manifest.json` — 39 new lines and durations, now 349
  - `sw.js` — the 39 new files precached; cache name `heavy-bag-coach-v17`
  - `HANDOFF.md`, `handoff/LOG.md`, `handoff/STATUS.md`, `handoff/FILES.md` — cue notes
  - `handoff/archive/LOG-2026-12.md` — oldest log entry moved out of `LOG.md`
- **Deviations from spec:** The render of `One, two. Roll. Three, two.` left out “One, two.” `cues/73c2163048ed8be5.mp3` is therefore the first 4.20 seconds of `cues/dfac026a5351892d.mp3`, which opens with the same words in the same voice. It was cut without re-encoding.
- **Tests:** `node --check` on `sw.js`. Missing list 0. SHA-256 of the 310 earlier files unchanged. All new files decode as MP3, 24 kHz, mono, 32 kbps. Two local speech models transcribed the renders. Headless Chrome at 390×844: cache held 349 MP3 files, 400 default plans were all 60:00, all 39 new lines played from their own files, new lines played during a class, no Safari fallback, no requests to other sites, no JS exceptions. Punch numbers unchanged. The key is not in the repo.
- **Open questions / known issues:** No person has listened to the clips. `cues/a5e65792811a732c.mp3` says “Lead body hook” instead of “Lead hook” at 16.0 seconds, and `cues/81bb67569bd15bc0.mp3` does the same at 34.4 seconds. The class cuts both clips off before those points, so the wrong words are not heard in class. 11 of the 39 new clips run longer than 10 seconds. The next coaching call, 10 seconds later, cuts them off, so some or all of the punch names are not heard. The numbers are repeated by later calls. The 3, 2, 1 countdown beeps cancel speech, so a lead-in stops about 3 seconds before it ends, even when the lead-in was lengthened to fit its clip. This was already so before the new clips. Not checked on a physical phone. The billing console was not checked.
- **Suggested next step:** QC the pull request and listen to the new clips. Decide whether the long lines should be shortened or given more time.

## 2026-12-28 09:25 (EST) - Hide the extra voice names

- **Request:** Remove the voice picker from Settings. Keep Preview and make it clear there is one coach voice. Keep device speech as the silent fallback with an automatic English voice, and do not let an old saved voice choice break anything. Do not merge.
- **Result:** Settings shows one **Preview coach voice** button and no voice list. If a recorded clip is missing or fails, the app picks the best installed English voice. A saved voice choice is ignored and is dropped the next time settings are saved. Speech rate, volume, and beeps are unchanged. The class, punch numbers, and 60:00 default are unchanged. No speech was rendered. The pull request was not merged.
- **Files:**
  - `index.html` — voice menu, its helper text, and its code removed; Preview relabeled
  - `sw.js` — cache name `heavy-bag-coach-v16`, one past `main` after the icon pull request `#17` merged
  - `HANDOFF.md` — one status line for this change
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — one voice line and the updated time
  - `handoff/FILES.md` — branch cache `v16` and the new archive file
  - `handoff/archive/LOG-2026-12.md` — oldest log entry moved out of `LOG.md`
- **Deviations from spec:** The automatic choice no longer gives extra points to a voice because Preview once heard it say “jab” as a word. Those points could keep a poor voice that someone had previewed ahead of a better one, with no menu left to change it. Voices that spell out “jab” are still avoided. The app also asks for the voice list at load, which the menu used to do, because Chrome returns an empty list the first time.
- **Tests:** `node --check` on the inline script and `sw.js`. Headless Chrome at 390×844 and 960×540 with old saved settings: no voice list, Settings scrolled as the document, no sideways overflow, and Preview played the recorded clip at the saved rate and volume. With the Preview clip forced to fail as a 404 and as a corrupt file, and with five kinds of old saved voice, the line was spoken once by the best English voice. With every clip failing, the first class line also fell back. Beeps, sliders, class start, pause and resume from Settings, the 60:00 plan, cache `v16`, and an offline reload passed. After merging `main` with the icons, all checks were run again: the six icon files loaded online and offline, and there was no favicon 404. No page errors. The device voices were simulated, because the test browser has none installed.
- **Open questions / known issues:** Fallback speech was not heard on a real device. Not checked on a physical iPhone, iPad, or Fire Stick. Older lines in `HANDOFF.md` and `handoff/STATUS.md` still call pull request `#16` unmerged; they were left alone to keep this change separate.
- **Suggested next step:** QC this pull request before any merge.

## 2026-12-28 09:21 (EST) - Add the app icon set

- **Request:** The app had no icons and logged a favicon 404. Add an original glove or heavy bag icon set, wire it into the page, the manifest, and the service worker with relative paths, and open one pull request. Do not merge. Do not change class behavior or spoken lines.
- **Result:** The app now has an original boxing glove icon, `#ff9f1c` orange with a `#f7f7f5` cuff on `#09090b`, with no text. The page, manifest, and offline cache all use it, and the favicon 404 is gone. Class behavior, spoken lines, and cue audio did not change. The pull request was not merged.
- **Files:**
  - `icons/icon.svg` — icon source, also the SVG favicon
  - `icons/apple-touch-icon.png` — 180×180, opaque, square corners
  - `icons/icon-192.png`, `icons/icon-512.png` — manifest icons
  - `icons/icon-maskable-512.png` — manifest maskable icon, artwork at 90% scale
  - `favicon.ico` — 16, 32, and 48 px favicon
  - `index.html` — three icon links in the head
  - `manifest.webmanifest` — `icons` list
  - `sw.js` — six icon files precached; cache name `heavy-bag-coach-v15`
  - `HANDOFF.md`, `handoff/LOG.md`, `handoff/STATUS.md`, `handoff/FILES.md` — icon notes
  - `handoff/archive/LOG-2026-11.md` — oldest log entry moved out of `LOG.md`
- **Deviations from spec:** `favicon.ico` sits at the repo root rather than in `icons/`, so a browser that asks for `/favicon.ico` on a custom domain also finds it.
- **Tests:** `node --check` on `sw.js`. Served from `/boxing/` and from the root, all six icon files returned 200. The manifest parsed with no Chrome errors, and image sizes matched. The maskable artwork stays within 38.5% of the width from center, inside the 40% safe zone. In headless Chrome at 390×844, the previous `main` requested `/favicon.ico` and got 404; this branch had no failed requests and no console errors. With the server stopped, the page reloaded from cache `heavy-bag-coach-v15`, all six icons loaded, and Start opened a class.
- **Open questions / known issues:** Not checked on a physical iPhone, iPad, or Fire Stick. An existing home-screen shortcut may keep its old picture until it is removed and added again. Live Pages served `heavy-bag-coach-v14` at the time of this entry; older lines in `HANDOFF.md` and `handoff/STATUS.md` still say `v11` and were left alone because other work is updating those notes.
- **Suggested next step:** QC the icon pull request. If another pull request that changes `sw.js` merges first, raise this cache name to one past `main`.

## 2026-12-28 00:49 (EST) - Offer the Advanced chain on a fresh load

- **Request:** Re-QC of pull request `#16` at `338f9e4`. With only Advanced Combos on, a fresh load dropped that chapter and played built-in combos while the start screen still showed Advanced as on. Offer the chain unless it was actually used in the last two classes. Keep chapter blocks together. Do not render speech. Do not merge.
- **Result:** A fresh Advanced-only class now plays the Advanced chapter in source order. The chain is available when it has never been used. It is withheld only for the two classes after it was actually played. Chapter blocks stay together. No speech was rendered. The pull request was not merged.
- **Files:**
  - `index.html` — chain availability treats a missing or zero use record as never used
  - `sw.js` — cache name `heavy-bag-coach-v14`
  - `HANDOFF.md` — fresh-load chain rule and branch cache
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — Advanced-only fresh class and cache `v14`
  - `handoff/FILES.md` — branch cache `v14` and the log archive
  - `handoff/archive/LOG-2026-11.md` — oldest log entry moved out of `LOG.md`
- **Deviations from spec:** When Advanced is the only routine on and the chain was used in the last two classes, the class uses built-in combos, because that chapter is withheld and no other library chapter is on.
- **Tests:** `node --check` on the inline script and `sw.js`. Fresh Advanced-only plan stayed 60:00 and played the three Advanced combos in source order, repeated as whole chapter blocks, with no built-in combos. After that class was recorded, the next two Advanced-only plans withheld the chapter, and the following plan played it again. 30 all-on classes stayed 60:00 with chapter blocks intact. Chrome fresh load, All off, then Advanced on, started a 60:00 class whose bag groups were only `advanced`, in source order. No JS exceptions.
- **Open questions / known issues:** 39 spoken lines still need Charon clips. Not checked on a physical phone. Live Pages still serves the previous picker.
- **Suggested next step:** Leave pull request `#16` unmerged unless asked.

## 2026-12-28 00:39 (EST) - Keep chapter combos together

- **Request:** Update pull request `#16` so shuffled bag work keeps each chapter’s combos together. A workout does not have to include every chapter. Keep all bag routines on by default, easy-to-hard order, per-combo times, lead-ins, default 60:00, and target-time changes that change combo count without changing combo lengths. Leave warm-up, stretch, and shadowboxing. Do not render speech. Do not merge.
- **Result:** Bag planning now chooses whole chapters, keeps each chosen chapter’s combos together in source order, and places easier chapters before harder ones. A 60-minute class still plans 60:00. Other lengths change how many combos are included. Warm-up, stretch, jump rope, and shadowboxing stayed 300, 180, 180, and 600 seconds. No speech was rendered. The pull request was not merged.
- **Files:**
  - `index.html` — chapter-block bag planner; unused individual-combo picker removed
  - `sw.js` — cache name `heavy-bag-coach-v13`
  - `HANDOFF.md` — chapter-together rule and branch cache
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — chapter grouping and cache `v13`
  - `handoff/FILES.md` — branch cache `v13`
- **Deviations from spec:** The uploaded prompt’s individual combo shuffle was not kept, because John chose the earlier chapter-together rule. Cycle lengths can differ from 150 seconds so a chapter is not split across other chapters. No cycle exceeds 180 seconds of combo work. When one chapter cannot fill the class, that chapter repeats as a whole block, then built-in filler stays in its own block.
- **Tests:** `node --check` on the inline script and `sw.js`. 40 all-on 60:00 classes kept chapter blocks and source order, 0 fail. Each routine alone and all off stayed 60:00, 0 fail. 30/45/75/90 minute classes stayed within 45 seconds, 0 fail. 10 rotation runs used all 11 chapters and all 38 unique combos in 4 classes. Resume restored the same plan. Old empty settings still loaded with everything on. Chrome start opened a 60:00 class with chapters beginners, footwork, sparring, body, and impossible, none split. No JS exceptions.
- **Open questions / known issues:** 39 spoken lines still need Charon clips. Not checked on a physical phone. Live Pages still serves the previous picker.
- **Suggested next step:** Leave pull request `#16` unmerged unless asked.

## 2026-12-27 23:31 (EST) - Open planner pull request 16

- **Request:** Open the pull request for branch `cursor/combo-planner-db77` against `main` on `https://github.com/jdoug826/boxing`. Do not merge and do not publish to Pages.
- **Result:** Pull request `#16` is open at `https://github.com/jdoug826/boxing/pull/16`. It was not merged. Live Pages was not updated and still serves `https://jdoug826.github.io/boxing/` with cache `heavy-bag-coach-v11`.
- **Files:**
  - `HANDOFF.md` — records pull request `#16` as open and unmerged
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — planner pull request URL and unmerged status
- **Deviations from spec:** None. The app files were not changed in this step.
- **Tests:** No new app tests. The pull request was created against `main`.
- **Open questions / known issues:** 39 spoken lines still need Charon clips. Live Pages still serves the previous picker.
- **Suggested next step:** Leave pull request `#16` unmerged unless asked.

## 2026-12-27 23:29 (EST) - Plan bag combos by time and difficulty

- **Request:** Turn every bag routine on at load, let the only start choice be turning routines off, give each combo its own time, progress from easy to hard, keep a default class at 60:00, add lead-ins and coaching calls, run the section 9 tests, and show the results before anything goes live.
- **Result:** The start screen now lists every bag routine as an on/off row, all on, with All on, All off, a live summary, Start above the list, and Resume beside Start. A 60-minute class plans 5 cycles of timed combos, easy to hard, with lead-ins and a shake-out that keeps the class at 60:00. Seeded tests 1 through 8 passed. At 390 px, Start is visible without scrolling, and the first bag lead-in shows Get ready. 39 spoken lines have no Charon clip. The speech-service secret was not available, so those lines keep the Safari fallback. The change is on a branch and is not live.
- **Files:**
  - `index.html` — all-on picker, combo times and tiers, bag planner, lead-ins, coaching calls, capture timing, progress version 2
  - `sw.js` — cache name `heavy-bag-coach-v12`
  - `cues/manifest.json` — clip durations used to lengthen a lead-in when speech would overrun
  - `tools/list-missing-cues.js` — lists spoken lines with no saved clip
  - `HANDOFF.md` — planner behavior, live `/boxing/` URL, test status, missing lines
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — planner branch snapshot
  - `handoff/FILES.md` — file tree, including the cue-check script
- **Deviations from spec:** Lead-in speech reuses the existing period-separated number clips, such as `One, one, two. Step back. Step in. Two.`, rather than the comma example in the prompt. The Advanced chain is offered only after two classes without it, so the first classes do not use it. Missing Charon lines were listed and left on the Safari fallback because no speech-service secret was available. The live URL is `https://jdoug826.github.io/boxing/`; the old `/boxing-coach/` path returns 404. The planner pull request was not merged and was not published to Pages.
- **Tests:** `node --check` on the inline script, `sw.js`, and `tools/list-missing-cues.js`. Seeded planner tests: 500 all-on 60:00 classes, 0 fail; tier table and nothing after shake-out, 0 fail; 50 runs of 10 classes used all 38 unique combos, average 4.32 classes, max 6; each routine alone and all off, 0 fail; 30/45/75/90 minutes within 45 seconds, 0 fail; chain together in the last cycle, 80 of 80 seen, 0 fail; frozen resume plan identical; old empty selection ignored. Extra rate check at 0.80, 1.05, and 1.30 kept 60:00 classes valid, with shake-out never under 30 seconds. Headless Chrome at 390×844: Start visible without scrolling, no horizontal overflow, All off / All on / one routine off updated the summary, Start opened the class, reload showed Resume beside Start, Resume returned to the session, and the first bag lead-in showed the combo, Get ready, and 0:05. No JS exceptions. Not checked on a physical phone.
- **Open questions / known issues:** 39 spoken lines still need Charon clips. Not checked on a physical iPhone or iPad. Live Pages still serves `v11` and the previous picker.
- **Suggested next step:** Leave the planner pull request unmerged unless asked. If John wants the missing lines in Charon, render those 39 lines after he approves. After a later merge, reload the live site and confirm a lead-in and a saved clip.

## 2026-12-27 22:13 (EST) - Make tall coach screens scroll as the document

- **Request:** Make the boxing coach compatible with Fire Stick Silk hold-Down scrolling. Tall screens must scroll as the document so Home, the routine picker, Settings, and Capture are reachable. Keep class, agenda, Done, phone, and iPad working. Bump the service worker cache. Open a pull request and do not merge it.
- **Result:** Home, the sub-routine picker, Settings, and Capture now grow the browser document when they are taller than the window. Settings opens as a full page instead of a fixed inner-scrolling overlay. The class screen stays one window tall, the timer still runs, saved cues still play, and cache `heavy-bag-coach-v11` registered on localhost. Live Pages still serves `v10` until this pull request is merged. No audio was rendered. The pull request was not merged.
- **Files:**
  - `index.html` — document scrolling for tall screens; Settings in normal page flow; class screen still viewport-locked
  - `sw.js` — cache name `heavy-bag-coach-v11`
  - `HANDOFF.md` — document-scroll behavior, branch cache, and not-yet-live status
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — live `v10`, branch `v11`
  - `handoff/FILES.md` — cache description
- **Deviations from spec:** Settings is a full page rather than a dimmed overlay, because a fixed overlay cannot grow the document. The class screen stays locked to the window so the timer and controls remain on a TV-sized screen. The Class plan sheet still uses its own overlay; it already fits a 960×540 window.
- **Tests:** `node --check` on the inline script and `sw.js`. Headless Chrome on `http://127.0.0.1:8080/`: at 960×540, home scrollHeight 1833, Settings 1203, Capture 1680, all taller than 540; window scroll reached Start, Settings, Capture, Cool-down, and the saved capture list. Class scrollHeight stayed 540, Pause was visible, and the countdown moved. At 390×844 the same document-scroll checks passed and class stayed 844 tall. iPad 820×1180 and phone landscape 844×390 also reached Start by window scroll; class still fit. Start played saved cue files including `5d97a0d6707f088e.mp3`. Local cache keys were `heavy-bag-coach-v11`. Favicon 404 unchanged. No JS exceptions. Not checked on a physical Fire Stick.
- **Open questions / known issues:** Not checked on a physical Fire Stick, iPhone, or iPad. Live Pages still serves `v10` until merge. Pull requests `#4` and `#9` stay unmerged.
- **Suggested next step:** Leave pull request `#15` unmerged unless asked. After merge, reload Silk on the Fire Stick and confirm holding Down at the bottom of Home, Settings, and Capture moves the page.

## 2026-12-27 15:58 (EST) - Record chapter and word cues as merged and live

- **Request:** Pages is live with cache `heavy-bag-coach-v10` and 310 cue lines. Open a notes-only pull request that records pull request `#13` as merged and live. Do not change `index.html`, `sw.js`, or cue audio. Do not render audio, spend money, or merge the pull request.
- **Result:** Pull request `#13` is merged on `main` as `07ef2b0`. Live `https://jdoug826.github.io/boxing-coach/sw.js` now serves `heavy-bag-coach-v10` and lists 310 cue MP3 files. Live `cues/manifest.json` returned HTTP 200 with 310 lines. Sample chapter file `cues/8fb6ab808d69f6b3.mp3` returned HTTP 200 as `audio/mp3`. The handoff on `main` still described pull request `#13` as unmerged before this note. This update records the merge and live Pages status. App files were not changed. No audio was rendered. Nothing was merged.
- **Files:**
  - `HANDOFF.md` — chapter and word cues marked merged and live; cache `v10`
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — live chapter-cue snapshot
  - `handoff/FILES.md` — live cache description
- **Deviations from spec:** The handoff update is on branch `cursor/handoff-chapter-cues-live-2cc0` with a pull request, not pushed straight to `main`. The pull request is left unmerged.
- **Tests:** Live `sw.js` cache `heavy-bag-coach-v10`. Live manifest HTTP 200, 310 lines. Sample chapter MP3 HTTP 200. Pages build for `07ef2b0` completed successfully. App files were not changed.
- **Open questions / known issues:** Not checked on a physical iPhone or iPad. Newly captured lines outside the library still use Safari speech. A home-screen copy may need one HTTPS reload. Pull requests `#4` and `#9` stay unmerged.
- **Suggested next step:** Leave this notes pull request unmerged unless asked. On the iPad, reload the live URL once, select a chapter, and confirm a saved chapter cue plays.

## 2026-12-27 15:46 (EST) - Render chapter and word Charon cues

- **Request:** Render every missing 57-combo chapter line and a small reusable Charon word library, keep existing MP3s, update the cue manifest and service worker cache past `heavy-bag-coach-v9`, keep jab as a spoken word, and open a pull request without merging it.
- **Result:** 177 new `en-GB-Chirp3-HD-Charon` files were saved: 119 chapter combo lines and 58 reusable words and short phrases. The library now has 310 lines and 310 MP3 files. The 133 earlier MP3 files were kept and not re-rendered. `Jab.` was rendered first and spoken as a word, not as spelled letters. A beginners chapter line, `One, two, one, one, two. Jab, cross, jab, jab, cross.`, also spoke jab as a word and played from `cues/8fb6ab808d69f6b3.mp3`. The service worker cache on this branch is `heavy-bag-coach-v10`. Default empty selection still plans 60:00. The class still does not call Google. The API key was not written into the repo or the page. This pull request was not merged. Live Pages still serves cache `heavy-bag-coach-v9` until merge.
- **Files:**
  - `cues/*.mp3` — 177 new saved Charon cue files; the earlier 133 files stay
  - `cues/manifest.json` — spoken line to MP3 map, now 310 lines
  - `sw.js` — cache `heavy-bag-coach-v10` including the 310 cue files
  - `HANDOFF.md` — chapter cues, word library, branch cache, and not-yet-live status
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — branch snapshot; live cache still `v9`
  - `handoff/FILES.md` — cue file tree and `v10` cache
- **Deviations from spec:** Chapter lines include first-time named calls, later numbers-only calls, and mixed lines the class can speak when an earlier combo already named a punch sequence. The word library is saved for later reuse. The class still looks up whole spoken lines and does not stitch the word clips. Round cues `Round one.` through `Round five.` were added even though the current class does not speak those exact lines. No extra accents or languages were added.
- **Tests:** Secret name present; key not written into the repo. `node --check` on the inline script and `sw.js`. The 133 original MP3 hashes were unchanged. Headless Chrome on `http://127.0.0.1:8080/`: default start showed 60:00; Start played Easy jog from a saved cue; selecting Combination for Beginners and jumping to Bag rounds played a saved chapter combo cue; cache `v10` stored 310 MP3 files; no Google speech requests. iPhone 390×844 start still showed 60:00, and Start was reachable by scrolling. Favicon 404 unchanged. No JS exceptions. Vosk heard `Jab.` as one word. The billing console was not checked. This render sent 6,964 characters. Chirp 3 HD list price is US$30 per million characters after 1 million free characters a month, so the list estimate is about US$0.21 if that free amount is already used.
- **Open questions / known issues:** Not checked on a physical iPhone or iPad. Live Pages still serves `v9` and the 133-file library until this pull request is merged. Newly captured lines outside the library still use Safari speech. Pull requests `#4` and `#9` stay unmerged.
- **Suggested next step:** Review the pull request and leave it unmerged unless asked. After merge, reload the HTTPS site once so cache `v10` can replace `v9`.

## 2026-12-27 12:22 (EST) - Record Charon cue audio as merged and live

- **Request:** Recheck GitHub Pages until it serves cache `heavy-bag-coach-v9` and the cue manifest plus one sample MP3. Do not render more audio, spend money, or merge anything. Note whether the handoff on `main` still describes pull request `#11` as unmerged. Open a handoff pull request only if Pages is confirmed live, and leave it unmerged.
- **Result:** Pull request `#11` is merged on `main` as `a62ac10`. Live `https://jdoug826.github.io/boxing-coach/sw.js` now serves `heavy-bag-coach-v9` and lists 133 cue MP3 files. Live `cues/manifest.json` returned HTTP 200 with 133 lines. Sample file `cues/5d97a0d6707f088e.mp3` returned HTTP 200 as `audio/mp3`. Headless Chrome on the live URL showed 60:00, 11 chapters, Workout time 60, played a saved cue for Easy jog, used Safari speech for a missing line, cached 133 MP3 files under `v9`, and made no Google requests. The handoff on `main` still described pull request `#11` as unmerged before this note. This update records the merge and live Pages status. App files were not changed. No audio was rendered. Nothing was merged.
- **Files:**
  - `HANDOFF.md` — cue audio marked merged and live; cache `v9`
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — live cue-audio snapshot
  - `handoff/FILES.md` — live cache description
- **Deviations from spec:** The handoff update is on branch `cursor/handoff-charon-live-423d` with a pull request, not pushed straight to `main`. The pull request is left unmerged.
- **Tests:** Live `sw.js` cache `heavy-bag-coach-v9`. Live manifest HTTP 200, 133 lines. Sample MP3 HTTP 200. Pages build for `a62ac10` completed successfully. Headless Chrome on the live URL: default 60:00, Start played Easy jog as a saved cue, missing line used Safari speech, cache `v9` stored 133 MP3 files. Favicon 404s unchanged. No JS exceptions.
- **Open questions / known issues:** Not checked on a physical iPhone or iPad. Many 57-combo chapter lines still use Safari speech. A home-screen copy may need one HTTPS reload. Pull requests `#4` and `#9` stay unmerged.
- **Suggested next step:** On the iPad, open the live URL, confirm the default class is still 60:00, tap Start, and listen for a saved cue. Reload once if a home-screen copy still shows an older cache.

## 2026-12-27 12:17 (EST) - Rebase Charon cues onto chapters and workout time

- **Request:** After pull request `#10` landed on `main`, rebase pull request `#11` onto current `main`. Keep the 57-combo chapters, Workout time, and the saved Charon cues. Set the service worker cache to `heavy-bag-coach-v9` and include the cue files. Do not call Google again. Do not put the API key in the repo or the page. Do not merge pull request `#4`, `#9`, or `#11`.
- **Result:** Pull request `#10` is on `main` as `85f8fc2`. Pull request `#11` was rebased onto that `main`. The 11 chapter sets, 43 combos, Workout time, and the 133 saved Charon cue files stay. The class still plays a saved cue when the line is in the library, and Safari speech is the fallback when a file is missing. Many 57-combo chapter lines are not in the earlier 133-file library, so those lines use Safari speech. Google was not called again. The service worker cache is `heavy-bag-coach-v9` and lists the cue files. Default empty selection at 60 minutes still plans 60:00. Pull requests `#4`, `#9`, and `#11` were not merged.
- **Files:**
  - `index.html` — chapter picker, workout time, saved-cue playback, and Safari fallback kept together
  - `cues/manifest.json` — existing spoken line to MP3 map
  - `cues/*.mp3` — existing 133 saved Charon cue files
  - `sw.js` — cache `heavy-bag-coach-v9` including cue files
  - `HANDOFF.md` — rebase status, cache, and fallback note
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — rebased snapshot
  - `handoff/FILES.md` — cue file tree and `v9` cache
- **Deviations from spec:** The earlier Charon render happened before the 57-combo chapters were in the app. Those new chapter lines were not rendered, because this pass was told not to call Google again.
- **Tests:** `node --check` on the inline script and `sw.js`. Default empty selection at 60 minutes still plans 60:00 / 92 segments. The picker still lists 11 chapters and 43 combos. Empty selection at 40 minutes still plans 40:16. Headless Chrome: Start showed 60:00, played a saved cue for Easy jog, a missing line used Safari speech, a 57-combo chapter line with no saved file used Safari speech, no Google requests, and cache `v9` stored 133 MP3 files. Favicon 404s unchanged. No JS exceptions. The API key is not in the repo.
- **Open questions / known issues:** Not checked on a physical iPhone or iPad. Live Pages still served cache `v7` when this rebase started. Pull request `#11` stays open.
- **Suggested next step:** Leave pull request `#11` open until John asks to merge it. After merge, reload the HTTPS site once so cache `v9` can replace the previous cache.

## 2026-12-27 11:52 (EST) - Render Charon cue audio and play saved files

- **Request:** Confirm the Google Text-to-Speech secret name is present. Render `Jab. Circle the bag.` first with `en-GB-Chirp3-HD-Charon`. Keep Charon only if jab is spoken as a word. If it passes, render the current class cue lines once, including Tony Jeffries chapter combos, play the saved files during class, keep Safari speech as fallback, and do not call Google during class. Open a pull request. Do not merge.
- **Result:** The secret name `GOOGLE_TTS_API_KEY` is present. The first line was rendered privately. Whisper heard “jab” as a word, and the isolated first word lasted about half a second. 133 unique cue lines were then saved as MP3 files, including default class cues, bag calls, cardio, finish, Preview, `Rest.`, and Tony Jeffries combo lines. The class plays those files. Safari speech is the fallback if a file is missing. The page does not call Google. Default class is still 60:00 / 92 segments. Tony-only class is still 50:10 / 77 segments. The service worker cache on this branch is `heavy-bag-coach-v8`. Live Pages still serves `v7` until this pull request is merged. Pull request `#4` stayed unmerged.
- **Files:**
  - `index.html` — play saved cue files, Safari fallback, Settings hint
  - `cues/manifest.json` — spoken line to MP3 map
  - `cues/*.mp3` — 133 saved Charon cue files
  - `sw.js` — cache `heavy-bag-coach-v8` including cue files
  - `HANDOFF.md` — saved-cue behavior, cache, and pull-request status
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — cue-audio snapshot
  - `handoff/FILES.md` — cue file tree
- **Deviations from spec:** The earlier 111-line list did not include Tony Jeffries lines, mixed jump-ahead combo lines, bag calls `Power!` / `Hands up!` / `Move your feet!`, Preview, or `Rest.`. Those lines are in the current app, so they were rendered too. User-captured lines that are not in the library still use Safari speech. The work is on `cursor/charon-cue-audio-423d` with a pull request, not pushed to `main`.
- **Tests:** Secret name present; key not written into the repo. `node --check` on the inline script and `sw.js`. Default class 92 segments / 3600 seconds. Tony set 77 segments / 3010 seconds. Headless Chrome: Start played a saved cue for Easy jog; Tony bag jump played a saved combo cue; a missing line used Safari speech; no Google requests; cache `v8` stored 133 MP3 files; offline reload still played a saved cue. iPhone 390×844 start still showed Easy jog. Favicon 404s unchanged. No JS exceptions.
- **Open questions / known issues:** Not checked on a physical iPhone or iPad. Live Pages does not have the cue files until this pull request is merged. PR 4 stays unmerged.
- **Suggested next step:** Listen to the jab clip, review the pull request, and merge only if asked. After merge, reload the HTTPS site once and confirm class cues play offline.


## 2026-12-27 11:48 (EST) - Add 57-combo chapters and workout time

- **Request:** Continue the interrupted boxing app work: put the reviewed 57-combo Tony Jeffries chapters in the picker, keep chapter groups together, and add a target workout time such as 40 minutes. Leave individual combo clocks, warm-up, stretch, and shadowboxing alone. Ignore the Google cue-library render; that was handed to a new agent.
- **Result:** The picker now ships 11 chapter sub-routines and 43 reviewed combos from the 57-combo video, including the missed `1-2-1,5,6` combo and Advanced Part 3. Shuffle moves whole chapters. The start screen has a Workout time field from 30 to 90 minutes, default 60. Empty selection still plans 60:00. A 40-minute default class plans 40:16. Combo seconds stay the same. About two thirds of a time change comes from bag groups, and one third from cardio and cool-down. Warm-up, stretch, jump rope, shadowboxing, and gloves-on stay. A combo note shows on the session screen when that combo has one. The service worker cache is `heavy-bag-coach-v8`. This is not live on Pages until the pull request is merged.
- **Files:**
  - `index.html` — 11 chapter sub-routines, workout-time fit, combo notes
  - `sw.js` — cache name `heavy-bag-coach-v8`
  - `HANDOFF.md` — chapter picker, workout time, and not-yet-live status
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — branch snapshot
  - `handoff/FILES.md` — cache and picker descriptions
- **Deviations from spec:** A 40-minute class lands within about 40 seconds of the target, because combo clocks are not shortened. A 30-minute class can drop core so the protected opening still fits. The Google voice render was not part of this change.
- **Tests:** `node --check` on the inline script and `sw.js`. Logic checks: 11 chapters, 43 combos, corrected labels, default 60:00, shuffled chapter groups stay together. Fitted plans from 30 to 90 minutes stayed within 90 seconds, including all chapters at 40 and 60. Headless Chrome on `http://127.0.0.1:8080/`: start screen showed 60:00 and 11 chapters; Workout time 40 changed the plan to 40:16; one chapter at 40 minutes showed 40:36; Start opened warm-up; Bag rounds showed a combo note; iPhone 390×844 start screen scrolled and Start became visible. No console exceptions.
- **Open questions / known issues:** Not checked on a physical iPhone or iPad. Pages still serves the previous live app until this pull request is merged. A home-screen copy will need one HTTPS reload after merge to pick up `heavy-bag-coach-v8`.
- **Suggested next step:** Review the pull request, then on the iPad confirm the default class is still 60:00 and a 40-minute class keeps warm-up, stretch, and shadowboxing.

## 2026-12-27 00:41 (EST) - Record class agenda as merged and live

- **Request:** After merging the session agenda, record whether Pages has it. Keep the 60:00 default, picker, layout fixes, and rollback note. Do not merge PR 4.
- **Result:** Pull request `#7` merged to `main` as `b31c6fb101cb98d0048d04888fee30595c3cd4c8`. Pages rebuilt from that merge. `https://jdoug826.github.io/boxing-coach/` now serves the session agenda, elapsed class time, bag cycle count, and cache `heavy-bag-coach-v7`. Empty selection still shows 60:00. App files were not changed in this note. Pull request `#4` stayed open. Rollback remains: revert `#7` and restore cache `heavy-bag-coach-v6`.
- **Files:**
  - `HANDOFF.md` — agenda marked merged and live; rollback note kept
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — live agenda snapshot
- **Deviations from spec:** This update is on branch `cursor/handoff-agenda-live-ac39` with a pull request, not pushed straight to `main`.
- **Tests:** Live Pages HTTP 200, last-modified 2026-12-27 00:40 (EST). Live `sw.js` cache is `heavy-bag-coach-v7`. Live `index.html` contains `#agenda-strip`. Headless Chrome on the live URL: default 60:00, Start showed Elapsed 0:00, Time left 60:00, and a nine-block agenda with Warm-up 5:00 marked current. No JS console errors.
- **Open questions / known issues:** Physical iPhone and iPad Safari are still unchecked. A home-screen copy may need one HTTPS reload to pick up `heavy-bag-coach-v7`. PR 4 remains unmerged.
- **Suggested next step:** On the iPad and iPhone, open the live URL, confirm the default class is still 60:00, and check the agenda, elapsed time, and bag cycle.

## 2026-12-27 00:40 (EST) - Add class agenda, elapsed time, and bag cycle

- **Request:** Implement QC item 3: add a class agenda, elapsed time, and bag cycle on the session screen. Start from current main after PR 3, PR 5, and PR 6. Do not merge or include PR 4. Keep Heavy Bag Class at 60:00 and 92 segments when no sub-routine is selected. Keep gym punch numbers, the picker, and the layout fixes. Stay a web app. Bump the service worker cache. Log the change so it can be rolled back. Open a PR. If the change is clean and the default class is still 60:00, merge it.
- **Result:** The session screen now shows a compact agenda of the nine blocks with planned times, marks the current block, and shows elapsed class time plus Time left. During bag rounds it shows cycle `n of 5`. On iPad and desktop the agenda sits on the empty right side. On iPhone the countdown stays the hero, with a short block strip and a tap-to-open Class plan under it. A tap on a block jumps there, same as Settings jumps. Empty selection still starts Heavy Bag Class at 60:00 and 92 segments. Selecting only the Tony set still makes the class 50:10 and 77 segments, and the agenda then shows Bag rounds as 10:10. Punch numbering, the picker, and the layout fixes stay. The service worker cache is `heavy-bag-coach-v7`. Rollback is to revert this change and restore cache `heavy-bag-coach-v6`. PR 4 was left open.
- **Files:**
  - `index.html` — session agenda, elapsed time, bag cycle, iPhone strip and Class plan, tap-to-jump
  - `sw.js` — cache name `heavy-bag-coach-v7`
  - `HANDOFF.md` — agenda behavior, cache, rollback, and Pages note
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — agenda snapshot
  - `handoff/FILES.md` — `index.html` and status descriptions
- **Deviations from spec:** iPhone uses both a short block strip and a tap-to-open Class plan, so planned times stay readable without crowding the countdown. Agenda planned times follow the current session, so a Tony set shortens Bag rounds from 20:00 to 10:10. The work is on `cursor/session-agenda-ac39` with a pull request, not pushed straight to `main`. After `main` recorded the picker as live, this branch was rebased onto that handoff commit and kept the picker-live wording.
- **Tests:** `node --check` on the inline script and `sw.js`. Default class still 92 segments and 3600 seconds. Empty picker showed 60:00. Selecting the Tony set showed 50:10 and 77 segments; bag calls used the four corrected combos. Clearing the selection restored 60:00. Headless Chrome iPhone 390×844 and 844×390, iPad 820×1180 and 1180×820, and desktop 1280×800: elapsed time advanced, Time left stayed, bag jump showed Cycle 1 of 5, agenda or strip marked the current block, tap-to-jump and Settings jumps both worked, countdown stayed fully visible, SHADOWBOXING stayed clear of Settings. Favicon 404s are unchanged. No JS exceptions.
- **Open questions / known issues:** Not checked on a physical iPhone or iPad. Live Pages does not have the agenda until this pull request is merged. PR 4 stays unmerged.
- **Suggested next step:** Confirm the default class is still 60:00, then merge if the change is clean. After merge, recheck the Pages URL on iPhone, iPad, and desktop.

## 2026-12-27 00:36 (EST) - Record sub-routine picker as merged and live

- **Request:** After rebasing and merging PR 3, report the merge commit and whether the live site has the picker. Keep the layout-live wording. Do not merge PR 4.
- **Result:** Pull request `#3` merged to `main` as `787fb72803617fedf6d563275d1c83d2be40ab1f`. Pages rebuilt from that commit. `https://jdoug826.github.io/boxing-coach/` now serves the sub-routine picker, the Tony Jeffries short set, cache `heavy-bag-coach-v6`, and the layout fixes. Empty selection still shows 60:00. Selecting the Tony set shows 50:10. Pull request `#4` stayed open.
- **Files:**
  - `HANDOFF.md` — picker marked merged and live; layout-live wording kept
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — live picker snapshot
- **Deviations from spec:** App files were not changed in this note. The live cache moved from `v5` to `v6` with the picker merge.
- **Tests:** Live Pages HTTP 200, last-modified 2026-12-27 00:35 (EST). Live `sw.js` cache is `heavy-bag-coach-v6`. Live `index.html` contains `#subroutine-panel` and the Tony Jeffries title. Headless Chrome on the live URL: picker visible, default 60:00, Tony set 50:10, clearing the selection restored 60:00, Start showed Time left 60:00. Settings pause note still present. No JS console errors.
- **Open questions / known issues:** Physical iPhone and iPad Safari are still unchecked. A home-screen copy may need one HTTPS reload to pick up `heavy-bag-coach-v6`. PR 4 remains unmerged.
- **Suggested next step:** On the iPad, open the live URL, confirm empty picker still runs 60:00, then select the Tony set and confirm the bag calls.

## 2026-12-27 00:33 (EST) - Rebase sub-routine picker onto current main

- **Request:** PR 6 merged to main and only updates handoff files to say the layout fixes are live. Rebase PR 3 onto current main after that merge. Keep the layout-live wording and add the picker merge. Do not merge PR 4. If the rebase is clean and the default class is still 60:00, merge PR 3.
- **Result:** The picker branch was rebased onto `main` after pull request `#6`. Handoff notes keep the PR 6 wording that the 2026-12-27 layout fixes are merged to `main` in pull request `#5` and live on Pages, and they add the picker. Layout CSS and behavior stay in `index.html` with the picker. The service worker cache is `heavy-bag-coach-v6`. Empty selection still starts Heavy Bag Class at 60:00 and 92 segments. PR 4 was left open.
- **Files:**
  - `index.html` — layout fixes kept; picker markup and bag fill kept
  - `sw.js` — cache name `heavy-bag-coach-v6`
  - `HANDOFF.md` — layout-live wording kept; picker status added
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — layout-live snapshot plus picker
  - `handoff/FILES.md` — `index.html` description
- **Deviations from spec:** Both the layout-fix build and the earlier picker build used cache name `v5`, so this rebase uses `v6`.
- **Tests:** `node --check` on the inline script and `sw.js`. Default class still 92 segments and 3600 seconds. Empty picker showed 60:00. Selecting the Tony set showed 50:10 and 77 segments; bag calls used the four corrected combos. Clearing the selection restored 60:00. Headless Chrome iPhone 393×852: countdown `0:30` stayed fully visible; Settings paused the clock; SHADOWBOXING did not overlap Settings. iPhone landscape 852×393: picker visible and Settings reachable after scroll. iPad 820×1180: picker visible and default 60:00. No JS console errors.
- **Open questions / known issues:** At rebase time, live Pages had the layout fixes and did not yet have the picker. PR 4 stayed unmerged.
- **Suggested next step:** Confirm the default class is still 60:00, then merge PR 3 if the rebase is clean. PR 3 later merged as `787fb72`, and the picker is live.

## 2026-12-27 00:32 (EST) - Record layout fixes as merged and live

- **Request:** PR 5 is merged and live. Update the handoff files so they say the layout fixes are merged and live. Keep the change discrete. Do not change app behavior. If main cannot be pushed, open a PR and do not merge it.
- **Result:** `HANDOFF.md`, `handoff/STATUS.md`, and `handoff/LOG.md` now say the 2026-12-27 layout fixes are merged to `main` in pull request `#5` and live on Pages. The live site returned HTTP 200 with cache `heavy-bag-coach-v5`, the Settings pause note, the Done planned-time line, and the width-aware countdown. App files were not changed. Heavy Bag Class is still 60:00 and 92 segments.
- **Files:**
  - `HANDOFF.md` — layout fixes marked merged and live; next steps no longer ask to merge that pull request
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — live layout-fix snapshot
  - `handoff/FILES.md` — file tree unchanged; still lists the same repo files
- **Deviations from spec:** The update is on branch `cursor/handoff-layout-live-1445` with a pull request, not pushed to `main`. The pull request was not merged. The earlier layout-fix log entry still records that the work first landed on a pull request.
- **Tests:** Confirmed `https://jdoug826.github.io/boxing-coach/` HTTP 200, last-modified 2026-12-27 00:32 (EST). Live `sw.js` cache is `heavy-bag-coach-v5`. Live `index.html` contains the Settings pause note, Done planned-time line, and `min(26vh, 20vw)` countdown size. Raw `handoff/LOG.md` returned HTTP 200. No app code was edited, so no new browser layout run.
- **Open questions / known issues:** Physical iPhone and iPad Safari are still unchecked. A home-screen copy may need one HTTPS reload to pick up `heavy-bag-coach-v5`.
- **Suggested next step:** Recheck the live Pages URL on the iPhone and iPad in portrait and landscape.

## 2026-12-27 00:19 (EST) - Fix iPhone and iPad layout bugs

- **Request:** Fix the UI-review layout bugs on current main: tall iPhone countdown clipping, iPhone landscape Resume hiding Settings, Settings not pausing the class, SHADOWBOXING overlapping Settings, and Done always showing 60:00. Check iPhone and iPad portrait and landscape. Do not merge. Do not change punch numbering, locked class content, Google voice, billing, or recorded audio. Do not add the 57-combo or 70-combo sets.
- **Result:** The countdown now sizes from width as well as height and shrinks if a clock such as 10:00 would overflow. The start screen can scroll, and short landscape tightens the title and buttons so Resume still leaves Settings on screen. Opening Settings during a class pauses the clock and says “Class paused while Settings is open.” Closing Settings resumes only if the class was running. The block chip stays clear of Settings, including SHADOWBOXING. Done shows elapsed class time and Planned 60:00. A full class still finishes at 60:00. Heavy Bag Class is still 60:00 and 92 segments. Punch numbering is unchanged.
- **Files:**
  - `index.html` — countdown fit, start-screen scroll, Settings pause, block chip spacing, elapsed Done time
  - `sw.js` — cache name `heavy-bag-coach-v5`
  - `HANDOFF.md` — layout behavior, cache, and pull-request status
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — layout-fix snapshot
  - `handoff/FILES.md` — `index.html` description
- **Deviations from spec:** Done uses class-clock elapsed time, not wall-clock time that includes pauses. Planned 60:00 stays as a second line. The work is on `cursor/layout-fixes-1445` with a pull request, not pushed to `main`, and the pull request was not merged. Live Pages still serves the previous `main` until merge.
- **Tests:** `node --check` on the inline script and `sw.js`. Class still 92 segments and 3600 seconds. Punch 1 is jab, punch 6 is lead body hook, plank is 185 seconds. Headless Chrome viewports 393×852, 390×844, 375×667, 852×393, 820×1180, and 1180×820: `0:30`, `1:30`, `3:05`, and `10:00` stayed fully visible; Settings paused the clock for 2.5s; closing Settings resumed a running class and left an already paused class paused; SHADOWBOXING did not overlap Settings; landscape Resume kept Settings on screen; skip-out from Cool-down showed 59:35 with Planned 60:00; a clock run-out from Cool-down showed 60:00. Favicon 404s are unchanged. No JS exceptions.
- **Open questions / known issues:** Not checked on a physical iPhone or iPad, so Safari safe-area insets and on-device fonts are unverified. On iPhone landscape with Resume, Capture can sit below the fold; the start screen scrolls. Live Pages does not have these fixes until merge.
- **Suggested next step:** Review the pull request. After merge, recheck the same screens on the iPhone and iPad against the Pages URL.

## 2026-12-26 23:22 (EST) - Add sub-routine picker and ship Tony Jeffries short set

- **Request:** Build a start-screen sub-routine picker similar to the voice menu. Ship the corrected Tony Jeffries short set with title `Tony Jeffries: 4 Realistic Boxing Combinations` and keep the source URL. Do not include the 70-combo mitt video or the 57-combo set. Let John select one or more saved sub-routines, keep order or shuffle, and fill the bag portion of a session. Keep Heavy Bag Class and the locked 60:00 default unless he picks sub-routines. Keep punch numbering and speech. Update handoff files. Push and open a PR if `main` cannot be pushed.
- **Result:** The start screen lists saved sub-routines, including the shipped Tony Jeffries set. John can select one or more, keep the selected order, or shuffle. Chosen combos replace the original bag combo slots and are spread across the five bag cycles so cardio breaks stay. Empty selection still starts Heavy Bag Class at 60:00 and 92 segments. Selecting only the Tony set makes the class 50:10 and 77 segments. Punch numbers and first-time names-plus-numbers speech are unchanged. The 57-combo set and the 70-combo mitt video are not in the app.
- **Files:**
  - `index.html` — shipped Tony Jeffries set, start-screen picker, bag-portion fill, resume of a filled session
  - `sw.js` — cache name `heavy-bag-coach-v5`
  - `HANDOFF.md` — picker behavior, shipped set, and Pages note
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — picker snapshot
  - `handoff/FILES.md` — `index.html` description
- **Deviations from spec:** The four Tony combos are spread across the five existing bag cycles, one combo in each of the first four cycles, so cardio still sits between cycles. Their 40-second clocks replace the original bag combo clocks, so the class is shorter than 60:00 when that set is selected. Combo 4 stays in the set even though it is over the suggested 5-punch limit, because John corrected it. The built-in set cannot be deleted from Capture.
- **Tests:** `node --check` on the inline script and `sw.js`. Default class still 92 segments and 3600 seconds. Logic tests: shipped title and URL, keep order, shuffle keeps the same four combos, two selected sets concatenate in selection order, first speech says numbers and names, later speech is numbers only. Headless Chrome on localhost: empty picker 60:00 and Easy jog; selecting the Tony set shows 50:10; bag calls used the four corrected combos in order; shuffle changed the first bag combo; capture added a second list item; clearing the selection restored 60:00; Settings still had the voice menu and Preview. iPhone, iPad, and landscape start screens showed the picker. Start screen scrolls so Settings stays reachable. No JS console errors.
- **Open questions / known issues:** The picker is on this branch and is not on the live Pages site until it is merged to `main`. Combo 4 is six counted punches. The 57-combo set still has open flags.
- **Suggested next step:** Merge the picker, then on the iPad confirm empty picker still runs 60:00 and the Tony set fills the bag calls.

## 2026-12-26 23:15 (EST) - Keep English voices and flag spelled jab

- **Request:** After John tried the voices, show only English voices, hide other languages and novelty voices, prefer a voice that says “jab” as a word, and stop claiming a downloaded Enhanced voice will sound natural. Write a note on more natural speech while staying a web app. Do not add a paid service or recorded files. Push if the app changes.
- **Result:** Settings now lists English voices only. Novelty voices such as Zarvox and Whisper are hidden. Auto skips a voice that takes too long to say “jab,” and Preview checks the selected voice. The hint says Safari voices can still sound robotic and asks John to keep a voice that says jab as a word. Heavy Bag Class is still 60:00 and 92 segments. Capture is unchanged. No recorded files or speech service were added.
- **Files:**
  - `index.html` — English voice filter, novelty hide list, jab timing check, and honest Safari hint
  - `sw.js` — cache name `heavy-bag-coach-v4`
  - `HANDOFF.md` — English-only voices, jab check, and robotic Safari limit
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — voice-list snapshot
  - `handoff/FILES.md` — `index.html` description
- **Deviations from spec:** The app cannot hear the spoken audio, so it treats a slow “jab” as spelling. A voice John picks can still spell jab; Auto will not choose that voice once the check has marked it. The natural-speech note lives in the Project store, not in this public repo.
- **Tests:** `node --check` on the inline script and `sw.js`. Class still 92 segments and 3600 seconds. Headless Chrome with a fake voice list hid French, Zarvox, and Organ, kept Eddy, Flo, Samantha, and Daniel, marked Daniel as spelling jab, ranked Samantha first for Auto, and Preview still spoke the coach line. Capture and the 60:00 picker stayed in place. iPhone Settings showed Preview and the hint.
- **Open questions / known issues:** Safari speech can still sound robotic. The jab timing check is not a hearing test. A home-screen copy may need one reload after the `v4` cache.
- **Suggested next step:** John previews the English voices on the iPad. If he still wants smoother speech, record the cue lines.

