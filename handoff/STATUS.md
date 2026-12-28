# Status

**Pages is live** and serves `main`, cache `heavy-bag-coach-v17` on 2026-12-28. Pull requests `#16`, `#17`, `#18`, and `#21` are merged.

- Live URL: `https://jdoug826.github.io/boxing/`
- Old URL `https://jdoug826.github.io/boxing-coach/` returns HTTP 404
- Repo: public `https://github.com/jdoug826/boxing`
- Live branch: `main`, Pages folder `/` (root). Live cache is `heavy-bag-coach-v17`.
- Combo planner: merged in pull request `#16`. A fresh Advanced-only class plays the Advanced chapter.
- App icons: glove icon set, merged in pull request `#17`. Fixes the favicon 404.
- End class and class history: pull request `#20`, cache `heavy-bag-coach-v18`. Live when that pull request is merged. History keeps the newest 50 classes on the device.
- Workout: Heavy Bag Class — 3600 seconds (60:00) by default. Included chapters stay together. A class uses some chapters, not every chapter.
- Workout time: 30 to 90 minutes, default 60. Other lengths change combo count, not combo lengths, and land within 45 seconds of the target.
- Picker: 11 bag routines, all on at load. 43 library combos, 38 unique. Unused chapters rotate into later classes.
- Start screen: Start above the list, Resume beside Start when a class is saved, All on / All off, live summary.
- Plank: 120 seconds. Shake-out is 140 minus lead-in seconds, minimum 30.
- Speech: class plays saved `en-GB-Chirp3-HD-Charon` files when a line is in the library. Pull request `#21`, merged, added the 39 missing clips, for 349 files and 0 missing lines.
- Voice: one recorded coach voice. The voice menu is removed from Settings, merged in pull request `#18`.
- Known issues: Offline install needs HTTPS or localhost. iOS sound starts only after a tap. Newly captured lines use Safari speech. Two new clips misread one “Lead hook” each, past the point where the class cuts them off. 11 new clips are longer than 10 seconds and are cut off by the next call. Countdown beeps cut off the last 3 seconds of every lead-in, as before. No person has listened to the new clips. Not checked on a physical iPhone, iPad, or Fire Stick. The chain is available on a fresh load and is withheld only after it was actually used in the last two classes. A home-screen copy may need one HTTPS reload after a later merge.
- Last updated: 2026-12-28 10:05 (EST)
- Full notes: `HANDOFF.md`
