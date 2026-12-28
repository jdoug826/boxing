# Status

**Pages is live** with the 57-combo chapters, Workout time, and the 310-file Charon cue library. Pull request `#13` merged to `main` as `07ef2b0`. Document scrolling for Fire Stick Silk is in pull request `#15` and is not live yet.

- Live URL: `https://jdoug826.github.io/boxing-coach/`
- Raw log: `https://raw.githubusercontent.com/jdoug826/boxing-coach/main/handoff/LOG.md`
- Repo: public `https://github.com/jdoug826/boxing-coach`
- Live branch: `main`, Pages folder `/` (root). Live cache is `heavy-bag-coach-v10`, including the cue files.
- Branch cache for the document-scroll change: `heavy-bag-coach-v11`. Not live until that pull request is merged.
- Workout: Heavy Bag Class — 3600 seconds (60:00), 92 segments, when no sub-routine is selected and Workout time is 60
- Workout time: 30 to 90 minutes, default 60. Empty selection at 40 minutes plans 40:16. Combo clocks stay the same. Warm-up, stretch, jump rope, shadowboxing, and gloves-on stay.
- Picker: 11 Tony Jeffries chapter sets, 43 combos, source `https://www.youtube.com/watch?v=93r6lz1pbcw`. Shuffle keeps chapter groups together.
- Speech: class plays saved `en-GB-Chirp3-HD-Charon` files when a line is in the 310-file library. Safari speech is the fallback if a file is missing. The class does not call Google. Live `cues/manifest.json` lists 310 lines.
- Word library: 58 reusable Charon clips for punch names, numbers one to ten, move cues, round cues, and short connectors. The class still looks up whole spoken lines. The word clips are saved for later reuse.
- Jab check: Charon spoke `Jab.` as a word, not as spelled letters. A chapter line that contains jab also spoke jab as a word.
- Session agenda, elapsed time, bag cycle, English voice list, Preview, and paste-first capture stay.
- Known issues: Offline install needs HTTPS or localhost. iOS sound starts only after a tap. Newly captured lines outside the library use Safari speech. Not checked on a physical iPhone, iPad, or Fire Stick. A 40-minute plan can land within about 40 seconds of the target. Pull requests `#4` and `#9` stay unmerged. A home-screen copy may need one HTTPS reload to pick up a new cache after merge. Live Pages still serves `v10`.
- Last updated: 2026-12-27 22:13 (EST)
- Full notes: `HANDOFF.md`
