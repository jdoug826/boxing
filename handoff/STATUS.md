# Status

**Pages is live.** The 2026-12-27 layout fixes, the sub-routine picker, and the session agenda are merged to `main` and live on the site.

- Live URL: `https://jdoug826.github.io/boxing-coach/`
- Raw log: `https://raw.githubusercontent.com/jdoug826/boxing-coach/main/handoff/LOG.md`
- Repo: public `https://github.com/jdoug826/boxing-coach`
- Branch: `main`, Pages folder `/` (root). Previous git history is gone; this is a restore.
- Layout fixes: pull request `#5` merged to `main` on 2026-12-27. The layout fixes are live on Pages.
- Picker merge: pull request `#3` merged to `main` on 2026-12-27 as `787fb72`. The picker is live on Pages.
- Agenda merge: pull request `#7` merged to `main` on 2026-12-27 as `b31c6fb`. Live Pages serves cache `heavy-bag-coach-v7`.
- Picker: lists saved sub-routines. John can select one or more, keep the selected order, or shuffle. Chosen combos fill the bag portion. Warm-up, cardio, core, and cool-down stay. Empty selection keeps the locked 60:00 class.
- Session agenda: nine blocks with planned times, current block marked, elapsed class time plus Time left, and cycle `n of 5` during bag rounds. iPad and desktop put the agenda on the right. iPhone keeps the countdown as the hero, with a short block strip and a tap-to-open Class plan. A tap on a block jumps there. Rollback is to revert pull request `#7` and restore cache `heavy-bag-coach-v6`.
- Workout: Heavy Bag Class — 3600 seconds (60:00), 92 segments, when no sub-routine is selected
- Shipped set: `Tony Jeffries: 4 Realistic Boxing Combinations`, source `https://www.youtube.com/watch?v=lfNuwnRcVDg`. Selecting only that set makes the class 50:10 and 77 segments. The agenda then shows Bag rounds as 10:10. The 57-combo set and the 70-combo mitt video are not included.
- Layout: countdown sizes from width as well as height. Start screen scrolls. Settings pauses a running class. Block names stay clear of Settings. Done shows elapsed class time plus the planned length.
- Settings: English-only voice list, Preview, speech rate, cue volume, beeps, cardio shuffle, jump to block. Other languages and novelty voices are hidden. Auto prefers a voice that says “jab” as a word. Preview speaks “Hands up. Jab, cross. Move your feet.” with the selected voice, rate, and volume, and the tap unlocks speech on iOS. The hint says Safari voices can still sound robotic. Opening Settings during a class pauses the clock.
- Capture: paste a combo list, review inferred steps, save to `localStorage` key `hbcoach-subroutines`. A YouTube or website URL is metadata only. Saved items appear in the start picker. A–G slots are not built.
- Done screen: elapsed class time, plus the planned length.
- John has already opened the class on his iPad from a local Python server on his Windows PC.
- Google voice render: **INCOMPLETE.** The secret name `GOOGLE_TTS_API_KEY` was not present on the already-running agent. No jab line was rendered, no audio was added, and cost is US$0. The live app still uses Safari speech. The key must stay off the public repo and the live page.
- Known issues: Offline install needs HTTPS or localhost. iOS speech starts only after a tap. Safari speech can still sound robotic. The jab check is a timing guess, so Preview is the audible check. Capture does not fetch YouTube captions or web pages. Combo 4 of the shipped set is over the suggested 5-punch limit and is included because John corrected it. A cached home-screen copy may need one HTTPS reload after this update (`heavy-bag-coach-v7`). Layout was checked in Chrome iPhone and iPad viewports, not on a physical device. On iPhone landscape with Resume, Capture can sit below the fold; the start screen scrolls. On iPhone landscape the Class plan sheet scrolls under a fixed header. Pull request `#4` stays unmerged. The Google render cannot start on an agent that was already running when the secret was saved.
- Last updated: 2026-12-27 11:44 (EST)
- Full notes: `HANDOFF.md`
