## 2026-12-26 23:39 (EST) - Google cue render **INCOMPLETE**

- **Request:** John approved one Google Text-to-Speech render of the current cue list. First render “Jab. Circle the bag.” with `en-GB-Chirp3-HD-Charon`. Keep Charon only if jab is a word. If jab passes, render the 111 cue lines once, save the audio, and play those files with Safari speech as fallback. Do not put an API key in the public page. Do not spend beyond this one render. If Google needs John to sign in or enter payment, stop and say what he must do.
- **Result:** **INCOMPLETE.** No cue was rendered. The Google Cloud console on this machine redirected to a Google sign-in page. An unauthenticated Text-to-Speech request returned HTTP 403, permission denied. No account was created, no payment was entered, and no money was spent. The app was not changed. Safari speech is still the coach voice. Jab was not checked, because no Charon audio was made.
- **Files:**
  - `HANDOFF.md` — recorded that the Google render is blocked on John’s sign-in
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — same blocked status
  - `handoff/FILES.md` — no app file change
- **Deviations from spec:** The render and the cached-audio wiring did not start. The public Text-to-Speech demo was not used as a substitute, because it is not John’s approved billed render and it previously stopped on a CAPTCHA.
- **Tests:** `https://console.cloud.google.com/` showed a Google sign-in form. `POST https://texttospeech.googleapis.com/v1/text:synthesize` without credentials returned HTTP 403. No audio file was written. The live Pages site was not changed.
- **Open questions / known issues:** Google Cloud is not signed in on this machine. Billing, the Text-to-Speech API, and a private render credential are still missing. Cost incurred: US$0. Jab: not tested.
- **Suggested next step:** John signs in to Google Cloud, turns on billing for Text-to-Speech if it is not already on, enables the API, and provides a private way to run the one approved render. Do not paste an API key into chat or the public page.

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

## 2026-12-26 23:06 (EST) - Add voice preview and better-voice hint

- **Request:** Add a Settings Preview button and a hint for a clearer Enhanced or Premium English voice. Keep the coach a web app. Do not add recorded audio or a native app. Do not change the 60:00 class, punch numbering, or capture. Push so GitHub Pages updates.
- **Result:** Settings now has Preview under the voice list. Preview unlocks speech, then speaks “Hands up. Jab, cross. Move your feet.” with the selected voice, rate, and volume. Auto still prefers an English UK or US Enhanced or Premium voice. If none is installed, Settings shows the iPad download path. If one is installed, Settings says a clearer voice is present. Heavy Bag Class is still 60:00 and 92 segments. Capture is unchanged.
- **Files:**
  - `index.html` — Preview button, voice hint, and iOS unlock on the Preview tap
  - `sw.js` — cache name `heavy-bag-coach-v3`
  - `HANDOFF.md` — Settings preview, hint, cache, and iPad check
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — preview and hint in the snapshot
  - `handoff/FILES.md` — `index.html` now mentions voice preview
- **Deviations from spec:** The hint treats a better voice as an English UK or US voice whose name contains Enhanced or Premium, matching the existing Auto preference. The voice list was not filtered to English only.
- **Tests:** `node --check` on the inline script and `sw.js`. Class still 92 segments and 3600 seconds. Punch map unchanged. Headless Chrome: start screen 60:00, Settings Preview and hint, Preview used rate 1.2 and volume 0.4, fake Enhanced UK voice flipped the hint, capture review still produced 2 steps, Start still opened Easy jog with Time left 60:00. iPhone and iPad viewports showed Preview and the hint without clipping. No JS console errors.
- **Open questions / known issues:** Compact iOS voices stay robotic until John downloads an Enhanced or Premium voice. The iPad HTTPS check is still open. A home-screen copy may need one reload after the `v3` cache.
- **Suggested next step:** On the iPad, open the Pages URL, tap Preview, install a better voice if the hint asks, then Start the class.

## 2026-12-26 11:26 (EST) - Capture Tony Jeffries video 3

- **Request:** Finish paste-first capture if needed, then capture only video 3 (`https://www.youtube.com/watch?v=lfNuwnRcVDg`). Do not scrape videos 2 or 1. Do not download the video. Store the combo list, not a transcript. Push capture to `main` if the UI is ready. Stop after video 3 for review.
- **Result:** Capture UI was already in the working tree and is included in this push. Video 3 description and chapters were read. yt-dlp and the YouTube player API hit a bot check, so captions came from the public watch-page transcript instead. Four combos were mapped to the locked punch numbers and saved as a file for review, not into the public app. Videos 2 and 1 were not opened for capture.
- **Files:**
  - `index.html` — paste-first capture screen, parser, review, and `localStorage` save; `feint` added as a cue word
  - `sw.js` — cache name `heavy-bag-coach-v2`
  - `HANDOFF.md` — capture notes and video 3 review stop
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — capture status and video 3 review
  - `handoff/FILES.md` — capture noted on `index.html`
- **Deviations from spec:** yt-dlp could not pull captions. The combo list was saved as a review file, not into John’s browser library, because `localStorage` is per device. Combo 3’s hook side was left as text. Combo 4’s six straight punches were inferred as `1-2-1-2-1-2`.
- **Tests:** `node --check` on the inline script. Heavy Bag Class still 92 segments and 3600 seconds. Capture parser produced 4 bag steps at 40 seconds. Browser save of the video 3 list kept the start picker on Heavy Bag Class 60:00.
- **Open questions / known issues:** John still needs to review combo 3’s hook and combo 4’s 8-punch length. Captions were auto-captions and noisy. The iPad HTTPS check is still open.
- **Suggested next step:** John reviews the video 3 combos. Do not start video 2 until he says so.

## 2026-12-26 11:24 (EST) - Add paste-first sub-routine capture

- **Request:** Add paste-first capture: paste text, optional YouTube or website URL as metadata, parse combos into current segment fields, infer missing timing, review before save, store date/source/title/category. Leave Heavy Bag Class, 60:00, punch numbering, and the start picker unchanged. Do not build A–G slots.
- **Result:** The start screen has Capture sub-routine. Paste is parsed into draft segments, missing clocks use 40 seconds (30 if light), one pass, and no rest unless the paste says otherwise. Review can edit title, category, date, source, order, labels, and seconds. Save writes `hbcoach-subroutines`. The picker still lists only Heavy Bag Class.
- **Files:**
  - `index.html` — capture screen and save path
  - `sw.js` — cache bump so the new screen can replace the old cache
- **Deviations from spec:** Capture does not fetch YouTube captions or web pages. A URL is metadata only.
- **Tests:** Parser checks for the 8-combo example. Browser flow on localhost: empty paste error, 8×40s review, edit seconds, save, reload, picker still 60:00.
- **Open questions / known issues:** Saved sub-routines are not playable yet.
- **Suggested next step:** Use capture on a real combo list.

## 2026-12-25 16:00 (EST) - Publish public repo and Pages

- **Request:** After GitHub login, create public `jdoug826/boxing-coach`, push `main`, enable Pages from `main` / root, and report the live URL and the raw `handoff/LOG.md` URL.
- **Result:** Login succeeded. The public repo was created and `main` was pushed. Pages was enabled from `main` / root and finished building. `https://jdoug826.github.io/boxing-coach/` returned HTTP 200 with the Heavy Bag Coach page. `https://raw.githubusercontent.com/jdoug826/boxing-coach/main/handoff/LOG.md` returned HTTP 200. Handoff notes were then updated to say the site is live.
- **Files:**
  - `HANDOFF.md` — status changed from unpublished to live
  - `handoff/LOG.md` — this entry
  - `handoff/STATUS.md` — live URL and raw log URL
- **Deviations from spec:** `gh auth login` rejected the token because it lacked `read:org`. The same token, which has `repo` scope, was used through `GH_TOKEN` instead. No workout content was changed.
- **Tests:** Pages API status `built`. Site HTTP 200, title `Heavy Bag Coach`. Raw log HTTP 200. Remote `main` contains `HANDOFF.md`, `handoff/LOG.md`, `handoff/STATUS.md`, and `handoff/FILES.md`.
- **Open questions / known issues:** The iPad has not yet been rechecked on the HTTPS Pages URL. Offline install still needs that HTTPS visit.
- **Suggested next step:** Open the Pages URL on the iPad, tap Start, confirm speech, then Add to Home Screen and retry in airplane mode.

## 2026-12-25 15:54 (EST) - Restore repo and write handoff

- **Request:** Create `HANDOFF.md`, keep `handoff/LOG.md`, `handoff/STATUS.md`, and `handoff/FILES.md` in sync, update `.cursor/rules` so later sessions refresh those notes in both Claude format and tool-agnostic notes, commit to `main`, then publish a public GitHub repo and Pages.
- **Result:** `/agent/boxing-coach` and its git history were missing on this machine. The three app files were restored from the Project store copy. `HANDOFF.md` was written, the three handoff files were synced to it, and both rules were saved. GitHub Pages is not live. The public repo has not been pushed.
- **Files:**
  - `index.html` — restored coach app
  - `manifest.webmanifest` — restored manifest
  - `sw.js` — restored offline cache
  - `HANDOFF.md` — tool-agnostic project handoff
  - `handoff/LOG.md` — this log
  - `handoff/STATUS.md` — current snapshot
  - `handoff/FILES.md` — file tree
  - `.cursor/rules/claude-handoff.mdc` — Claude log rule, restored
  - `.cursor/rules/project-handoff.mdc` — rule to keep `HANDOFF.md` and the handoff files current, in tool-agnostic language
- **Deviations from spec:** Git history could not be restored. Commits `00727be` and `5bfff5e` are gone. The app bytes match the Project store copies from 2026-11-21. No workout content was changed.
- **Tests:** Extracted the workout builder and counted 92 segments and 3600 seconds. Block totals: warm-up 300, stretch 180, jump rope 180, shadowboxing 600, gloves-on 120, bag rounds 1200, finisher 240, core 600, cool-down 180. No browser run in this restore.
- **Open questions / known issues:** Pages URL and the raw log URL are not live until GitHub login, push, and Pages enable succeed.
- **Suggested next step:** Approve the GitHub device login for `jdoug826`, then create `jdoug826/boxing-coach`, push `main`, and enable Pages from the root.

## 2026-11-20 23:39 (EST) - Publish boxing coach **INCOMPLETE**

- **Request:** Push the boxing-coach repo to a public GitHub repo, create it if needed, enable GitHub Pages from `main` at the root, and confirm the handoff files are committed on `main`.
- **Result:** Recorded from the earlier session. The handoff files were committed on local `main` at `5bfff5e`. The public repo was not created, nothing was pushed, and Pages was not enabled. That commit is no longer on this machine.
- **Files:** `handoff/LOG.md`, `handoff/STATUS.md`, `handoff/FILES.md`
- **Deviations from spec:** Publishing stopped because GitHub CLI was not authenticated.
- **Tests:** Device login was still pending when that session ended.
- **Open questions / known issues:** No live Pages URL at that time.
- **Suggested next step:** Publish the repo.

## 2026-11-20 18:46 (EST) - Publish boxing coach **INCOMPLETE**

- **Request:** Move the coach into a local `boxing-coach` git repo, create a public GitHub repo, push `main`, enable GitHub Pages from `main` at the root, and add the handoff rule plus handoff files.
- **Result:** Recorded from the earlier session. The app files, the Claude handoff rule, and the handoff files were committed locally at `00727be`. The public repo was not created. That commit is no longer on this machine.
- **Files:** `index.html`, `manifest.webmanifest`, `sw.js`, `.cursor/rules/claude-handoff.mdc`, `handoff/LOG.md`, `handoff/STATUS.md`, `handoff/FILES.md`
- **Deviations from spec:** Publishing stopped before GitHub because `gh` was not authenticated.
- **Tests:** `node --check` on the inline script passed in that session.
- **Open questions / known issues:** No live Pages URL at that time.
- **Suggested next step:** Publish the repo.
