# WorkLog V2 · isolated T00-03 spike

**Synthetic data only. Not production software.** No cloud credentials, uploads, backend, paid service or installation decision. This is a functional browser implementation candidate, not an iPhone feasibility pass.

## Run locally

From the repository root, with Python 3 installed:

```sh
cd prototype/t00-03
python -m http.server 8765 --bind 127.0.0.1
```

Visit http://localhost:8765/ in a current browser. Localhost is a secure context for microphone APIs; an ordinary HTTP LAN URL on an iPhone is not. For a physical iPhone test use an independently approved trusted HTTPS local setup; no public deployment is authorized. Use only artificial speech, dummy SC numbers and non-sensitive test images. Browser storage is origin-specific; use the same URL on reload. Clear the site's storage to reset synthetic records only after downloading anything you need.

Daily Work: start a shift, optionally start a work timer, record a short note or add a photo. Service Call: enter SC 1748, tap Leave shop, Arrive on site, Pause Job, choose a reason, Resume, Leave site, Back at shop (logs a checkpoint; the clock keeps running), Complete Job (asks to confirm), then Export. A later session can use the same SC. Capture while paused does not resume the timer. Switches explicitly confirm ending the previous timed session. Download original media individually. Reports are drafts, not AI summaries.

## Upgrading an installed copy

IndexedDB name, store and record shape are unchanged; keep the same URL (origin). The service worker is cache-first, so the first visit after deployment can still show the old interface: close the app or reload once more.

## Automated checks

```sh
node --test tests/model.test.mjs
node --check app.js
node --check db.js
node --check sw.js
```

Browser test: install Playwright locally (free, test dependency only) and its Chromium binary in an environment with network access if not already available:

```sh
npm install --no-save playwright
npx playwright install chromium
node tests/browser.mjs
node tests/upgrade.mjs   # old version -> this version on one origin; needs git history containing 0d65552
```

Alternatively point CHROMIUM_PATH at a working Chromium executable. The browser suite uses simulated microphone hardware (real MediaRecorder API, not human/physical mic evidence), a synthetic PNG file, and network-offline emulation. It requires port 8765 to be free. The upgrade test uses port 8766. Screenshot output goes to /tmp/worklog-spike-mobile.png (not committed). See HANDOFF.md for actual results.

## Design and scope

Slim, light, mobile-first interface: a rounded job card with a four-stage progress line, pill-shaped step buttons, a round record button and a row of small tool cards. Site blue `#0082C6` (darkened to `#00628F` behind text), the unmodified Marindustrial logo and locally hosted Archivo (see `assets/SOURCES.md`). Daily Work / Service Call, SC number, travel/on-site/shop counters, microphone, four tools (Take Photo / Video, Add Files, Add Note, Pause), day-grouped timeline, complete/export, bottom navigation on phones and header navigation from 900px. This remains a synthetic prototype and implies no employer approval.

MediaRecorder dynamically negotiates MIME, stores original blobs and metadata in one IndexedDB transaction, highlights errors, and supports stopping/cancelling or partial recording on interruption. The app acknowledges only transaction completion. A failed save keeps the item in memory with retry/download/discard; this does not survive a process kill. One versioned state record guards against stale-tab overwrites, but the single-record storage pattern is spike-only and not appropriate for scaled media. The service worker caches static assets locally. Browser eviction, OS interruptions, underlying persistence, camera hardware, accessibility and private-storage security are unverified. No transcription is performed; voice entries display "Transcription not configured." No fake transcripts. PDF uses browser print, not a verified formatted PDF renderer. Markdown, JSON and CSV contain draft records; media are referenced, not embedded. CSV is entry export only, not a production interval timesheet. No automatic external sharing.

Known limitations: unauthenticated single browser origin; unencrypted application-level IndexedDB; no sync, vendors, role checks, actual recovery after eviction, revisions, category decisions, export approval, complete multi-user workflows, or native packaging. On-site counter measures explicitly tracked active time, not elapsed location time or technical labor. Shift elapsed minus measured intervals is displayed as unaccounted, not inactivity. Leading zeros preserved provisionally, pending D08. Synthetic testing only until approvals and production gate close.
