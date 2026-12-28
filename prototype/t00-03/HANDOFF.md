# T00-03 — WorkLog V2 isolated functional prototype
Date: 2026-12-27 (owner local date)
Status: **review / blocked on browser and physical device evidence**
Base main: 893ca73366d9e4bc22e25e16a62e33ce576689d7
Branch: spike/t00-03-voice-prototype
Approval: owner explicitly requested isolated synthetic prototype, free local tooling, branch push and no merge. This is limited spike authorization, not complete T00-01 approval or T00-05 baseline signoff.
Requirements explored: CAP-01/03/04, DAY-01, SC-01/02, ANA-01, EXP-01; AC-01–03, 06–14, 16, 18–19 are candidate areas, not accepted P0 tests.

## Gates and decisions
Read root AGENTS, README, PROJECT_STATUS, TASKS, DECISION_REGISTER, PRD, UI_UX_SPEC, DESIGN_SYSTEM, VOICE_PROCESSING, OFFLINE_SYNC and HANDOFF_TEMPLATE from current main. T00-03 permits explicit isolated synthetic spike. T00-01 remains partially open (ownership, licensing, SC policy, pilot scope); T00-02 legacy audit and T00-04 vendor/budget/privacy review are pending. T00-05 remains blocked until these and physical tests are resolved. No production implementation gate is passed. Do not alter coordinator's planning status or mark ACs passed based on this spike.
Spike assumptions: dependency-free static browser app + service worker and IndexedDB; no decision on production PWA/native or providers. SC normalized case/spacing/hyphen; leading zeros preserved provisionally. Single-user simulated context; end session on confirmed switching. Export is draft-only. Shift time not treated as work without explicit work timer. No real company records or recordings.

## Changes
All files contained in prototype/t00-03: index.html, style.css, app.js (UI + MediaRecorder + photo picker + persistence + exports), model.js (pure state transitions, timing, reports), db.js (transactional persistence + version check), manifest.webmanifest, icon.svg, sw.js, README.md, HANDOFF.md, tests/model.test.mjs, tests/browser.mjs. No dependency on cloud, no paid resources, no deployment, no changes to existing planning or production folders.

## Actual test evidence
Environment: Linux, Node v24.24.0, Python 3.12.16.
- PASS: node --test tests/model.test.mjs — 5/5 tests, 0 failures/skips. SC normalization, interval exclusion/paused note, multi-session identity and completion, unknown durations and export warnings, empty media/backward time handling.
- PASS: node --check app.js, model.js, db.js, sw.js, tests/browser.mjs; syntax only.
- PASS: python -m http.server + curl — HTTP 200 for root, app.js, model.js, db.js, style.css, sw.js, manifest.webmanifest, icon.svg; static serving only.
- BLOCKED: node tests/browser.mjs. Initial ESM resolution failure corrected using createRequire. System /usr/bin/chromium wrapper points to absent /usr/lib/chromium/chromium; Playwright bundled browser also absent (chromium_headless_shell-1234). Final launch failed before any browser assertions ran. No browser screenshot, no verified actual media output, no verified IndexedDB persistence or camera behavior. No browser packages downloaded. Browser suite committed for rerun (simulated mic, actual MediaRecorder if available, photo file, offline reload, pause, export, daily shift, stale-tab write, denial fallback).
- NOT RUN: physical iPhone or Safari/PWA acceptance, screen reader, real microphone/camera, OS eviction, storage pressure or external sync; no P0 acceptance tests counted as passed.

## Physical iPhone checklist — ALL NOT RUN
Use only synthetic speech/images; record device model, iOS version, browser/PWA, storage estimate, repetitions, elapsed time, bytes/MIME, observed results and any losses. Test with approved secure localhost-equivalent/HTTPS setup, not on an insecure LAN URL.
1. Safari and installed home-screen app: record 5–10s synthetic utterance, stop, verify local saved only after durable commit, playback, download; test permission denied/revoked, cancellation, background/interruption and incoming call.
2. Camera and photo library: permission denial, take dummy photo, preview, save, open after restart; check format, bytes and correct SC/session.
3. Airplane mode: cache shell first, create synthetic recordings/photos, refresh, force-close/reopen, reboot; verify original timestamps, byte counts and playback. Exercise 50 notes and 20 photos and low storage; document every missing or corrupt attachment. Browser eviction is not guaranteed recoverable.
4. While paused: capture notes/media, verify timer stays paused and reason recorded; resume correct status, outbound/return separated; switch calls, end session, reopen SC another day and confirm records are retained.
5. Export Markdown, JSON, CSV, print/PDF; validate chronology, pending transcription warning, attachment references and scope. Test download original.
6. iPhone dynamic text, VoiceOver, landscape, safe areas and touch targets. Measure capture-to-durable acknowledgment; compare actual behavior against PRD. No cloud sync test possible at this stage.
7. If any capture durability fails, investigate native/wrapper alternative; do not choose PWA merely from model tests.

## Security/privacy and rollback
No identities, real operational data, credentials, or audio/photo fixtures in Git except tiny synthetic PNG encoded inside test. No external API, no automatic sharing; local prototype lacks authentication, encrypted local application storage, authorization and retention controls. Never use real records. No migrations or backend provisioned. Rollback: abandon/delete spike branch after review, clear only synthetic browser origin data when authorized. No main merge.

## Next
Rerun browser suite in a working Chromium environment, fix findings, then perform physical device checklist. Owner/coordinator reviews T00-01 decisions and T00-02/T00-04 planning in parallel as authorized, determines PWA/native from evidence, and approves T00-05 baseline before production implementation. No production deployment or paid vendors without explicit approval.

---

# T00-03 redesign — Marindustrial-inspired interface
Date: 2026-12-28. Owner: Claude, at the repository owner's explicit request.
Branch: redesign/worklog-v2-marind, from spike/t00-03-voice-prototype @ 0d65552. Not merged.
Status: **review** (physical iPhone checks not run)
Authorization: owner asked for a redesign of the existing prototype. Planning documents (T00-01 next, #2563EB, system font) are older; they were not edited. No AC is marked passed.

## Changes
index.html, style.css, app.js (markup, icons, status/cancel messages, focus kept across re-renders; capture, persistence and export logic unchanged), sw.js (v3, precaches logo and fonts, bypasses HTTP cache on install, serves only its own cache), icon.svg and manifest colors, assets/, fonts/, tests/browser.mjs, tests/upgrade.mjs, README. model.js and db.js unchanged.

## Test evidence (Linux, Node 22, Playwright Chromium; simulated microphone and file chooser)
- PASS node --test tests/model.test.mjs: 5/5.
- PASS node tests/browser.mjs, all groups. The previous version of this suite failed on the unmodified prototype (blob size lost in page.evaluate; obsolete photo selectors).
- PASS node tests/upgrade.mjs: records saved by 0d65552 byte-identical after update, offline reload works.
- PASS axe-core WCAG 2.0/2.1 A/AA scan of the screenshotted states at 390x844 and 1366x900: no violations (ad hoc, not committed).
- NOT RUN: Safari/WebKit, physical iPhone, installed home-screen app, real camera/microphone, VoiceOver, Dynamic Type.

## Limitations
On a viewport about 700px tall the second row of action cards sits partly below the bottom navigation and needs a short scroll. Logo is a company trademark committed to a public repository. Earlier prototype limitations still apply.

## Migration / rollback
No data migration. Rollback by redeploying 0d65552 with a new cache name (for example v4) so installed copies pick it up.
