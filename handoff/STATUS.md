# Status

**Pages is live.** The 2026-12-27 layout fixes are merged to `main` and live on the site.

- Live URL: `https://jdoug826.github.io/boxing-coach/`
- Raw log: `https://raw.githubusercontent.com/jdoug826/boxing-coach/main/handoff/LOG.md`
- Repo: public `https://github.com/jdoug826/boxing-coach`
- Branch: `main`, Pages folder `/` (root). Previous git history is gone; this is a restore.
- Layout fixes: pull request `#5` merged to `main` on 2026-12-27. Live Pages serves cache `heavy-bag-coach-v5`.
- Workout: Heavy Bag Class — 3600 seconds (60:00), 92 segments
- Settings: English-only voice list, Preview, speech rate, cue volume, beeps, cardio shuffle, jump to block. Other languages and novelty voices are hidden. Auto prefers a voice that says “jab” as a word. Preview speaks “Hands up. Jab, cross. Move your feet.” with the selected voice, rate, and volume, and the tap unlocks speech on iOS. The hint says Safari voices can still sound robotic. Opening Settings during a class pauses the clock.
- Capture: paste a combo list, review inferred steps, save to `localStorage` key `hbcoach-subroutines`. A YouTube or website URL is metadata only. Saved sub-routines are not on the start picker. A–G slots are not built.
- Done screen: elapsed class time, plus Planned 60:00.
- Video 3 capture is waiting on John’s review. Videos 2 and 1 have not been scraped.
- John has already opened the class on his iPad from a local Python server on his Windows PC.
- Known issues: Offline install needs HTTPS or localhost. iOS speech starts only after a tap. Safari speech can still sound robotic. The jab check is a timing guess, so Preview is the audible check. Capture does not fetch YouTube captions or web pages. A cached home-screen copy may need one HTTPS reload after the layout update (`heavy-bag-coach-v5`). Layout was checked in Chrome iPhone and iPad viewports, not on a physical device. On iPhone landscape with Resume, Capture can sit below the fold; the start screen scrolls.
- Last updated: 2026-12-27 00:32 (EST)
- Full notes: `HANDOFF.md`
