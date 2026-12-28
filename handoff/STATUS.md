# Status

**Pages is live** at `https://jdoug826.github.io/boxing/` with cache `heavy-bag-coach-v20` after pull requests `#20`, `#22`, and `#23` merged. The custom domain `boxing.penguin-tower.org` is prepared but **not live**. John verified `penguin-tower.org` and chose to start fresh, with no data copy.

- Live URL: `https://jdoug826.github.io/boxing/`
- Old URL `https://jdoug826.github.io/boxing-coach/` returns HTTP 404
- Repo: public `https://github.com/jdoug826/boxing`
- Live branch: `main`, Pages folder `/` (root). Live cache `heavy-bag-coach-v20`.
- This branch: `cursor/custom-domain-7787`, cache `heavy-bag-coach-v20`, pull request `#19`. The cache was not bumped, because no cached file changed.
- Custom domain: the DNS record exists (CNAME `boxing` to `jdoug826.github.io`, DNS only). The hostname does not serve the app until the `CNAME` file reaches `main`. HTTP currently returns GitHub's 404 page. HTTPS does not yet have a matching certificate. DNS was not changed in this pass.
- Combo planner: merged in pull request `#16`. A fresh Advanced-only class plays the Advanced chapter.
- App icons: glove icon set, merged in pull request `#17`. Fixes the favicon 404.
- Exact class times: merged in pull request `#22`. Every routine mix from 30 to 90 minutes totals that time.
- End class and class history: merged in pull request `#20`. History keeps the newest 50 classes on the device.
- Playback: merged in pull request `#23`. A combo call can finish. Countdown beeps play with the voice.
- Workout: Heavy Bag Class. Default 60:00. Combo lengths stay fixed. Warm-up 5:00, stretch 3:00, jump rope 3:00, shadowboxing 10:00. Included chapters stay together. A class uses some chapters, not every chapter.
- Workout time: 30 to 90 minutes, default 60.
- Picker: 11 bag routines, all on at load. 43 library combos, 38 unique. Unused chapters rotate into later classes.
- Start screen: Start above the list, Resume beside Start when a class is saved, All on / All off, live summary.
- Shake-out: at least 30 seconds. It takes the leftover seconds after cardio or cool-down moves.
- Plank: 120 seconds.
- Speech: 349 saved Charon clips. Missing lines use device speech. No line is missing from the built-in class. Pull request `#21` added the 39 missing clips.
- Voice: one recorded coach voice. The voice menu is removed from Settings, merged in pull request `#18`.
- Known issues: a few short selections still run more than 180 seconds of combo work between cardio breaks. The two clips that misread “Lead hook” are spliced. No person has listened to the splices. No person has listened to the new clips. Not checked on a physical iPhone, iPad, or Fire Stick. A class saved by the previous version has no trained time. A home-screen copy needs one HTTPS reload after a later merge. At the domain switch, saved data stays with the old address, and already-installed copies stop updating. John chose to start fresh, with no data copy.
- Last updated: 2026-12-28 12:00 (EST)
- Full notes: `HANDOFF.md`
