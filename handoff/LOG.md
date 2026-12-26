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
