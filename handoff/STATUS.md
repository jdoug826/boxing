# Status

**Pages is live** with the all-on combo planner, cache `heavy-bag-coach-v14`. The custom domain `boxing.penguin-tower.org` is prepared but **not live**.

- Live URL: `https://jdoug826.github.io/boxing/`
- Old URL `https://jdoug826.github.io/boxing-coach/` returns HTTP 404
- Repo: public `https://github.com/jdoug826/boxing`
- Live branch: `main`, Pages folder `/` (root). Live cache is `heavy-bag-coach-v14`.
- Custom domain: the DNS record exists (CNAME `boxing` to `jdoug826.github.io`, DNS only). The hostname returns GitHub's 404 page until the `CNAME` file reaches `main`. Merging that file switches the live address, so it goes last.
- Planner pull request `#16` is merged and live. A fresh Advanced-only class plays the Advanced chapter.
- Workout: Heavy Bag Class — 3600 seconds (60:00) by default. Included chapters stay together. A class uses some chapters, not every chapter.
- Workout time: 30 to 90 minutes, default 60. Other lengths change combo count, not combo lengths, and land within 45 seconds of the target.
- Picker: 11 bag routines, all on at load. 43 library combos, 38 unique. Unused chapters rotate into later classes.
- Start screen: Start above the list, Resume beside Start when a class is saved, All on / All off, live summary.
- Plank: 120 seconds. Shake-out is 140 minus lead-in seconds, minimum 30.
- Speech: class plays saved `en-GB-Chirp3-HD-Charon` files when a line is in the 310-file library. 39 spoken lines have no clip and use Safari speech. No new audio was rendered.
- Known issues: Offline install needs HTTPS or localhost. iOS sound starts only after a tap. Missing Charon lines use Safari speech. Not checked on a physical iPhone, iPad, or Fire Stick. The chain is available on a fresh load and is withheld only after it was actually used in the last two classes. A home-screen copy may need one HTTPS reload after a later merge. At the domain switch, saved data stays with the old address, and already-installed copies stop updating. There is no export today.
- Last updated: 2026-12-28 09:25 (EST)
- Full notes: `HANDOFF.md`
