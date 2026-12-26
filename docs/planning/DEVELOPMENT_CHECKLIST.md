# WorkLog V2 — Development checklist
Status: draft | B01. Check only after evidence is recorded. References: PRD and MVP in ../product/.

## P00 — Planning
- [x] B00 repository, PRD, README and directory placeholders.
- [x] B01 draft MVP, roadmap and checklist authored.
- [ ] B02 UI/UX and workflow specification.
- [ ] B03 architecture, schema and migration strategy; audit legacy logger if applicable.
- [ ] B04 capture/transcription/photo/offline contracts.
- [ ] B05 export schemas and time accounting.
- [ ] B06 security, retention, roles and approved vendor decisions.
- [ ] B07 test matrix mapped to AC-01–20.
- [ ] B08 task dependencies and handoff; approve planning.

## P01 — Capture foundation
- [ ] Establish app/toolchain and CI; secret handling and synthetic fixtures.
- [ ] Accounts, workspace membership and server authorization (SEC-01/AC-15).
- [ ] Explicit recorder start/stop/cancel, permissions, playback and text fallback (CAP-01/AC-01).
- [ ] Persist capture time/timezone and audio before upload; durable queue, retry and deduplication (CAP-03/AC-02/03).
- [ ] Private media storage, signed access and async transcription; recover failed jobs (CAP-02/AC-04).
- [ ] Preserve original transcript, correction history and conflicts (AC-05/17).
- [ ] Validate actual device persistence and noisy-shop vocabulary with synthetic data.

## P02 — Dual modes
- [ ] Shift lifecycle, daily timeline and optional categories/timers (DAY-01).
- [ ] SC normalization, uniqueness, optional metadata and assignment checks (SC-01/AC-06).
- [ ] Multi-day sessions and consolidated history (AC-07).
- [ ] Transactional one-active-timer rule, outbound/return travel, on-site status (SC-02/AC-10/11).
- [ ] Pause reason selection, change reason, resume, overnight handling; no timer restart from notes (AC-08/09).
- [ ] Switch jobs, close/reopen with audit and concurrent-technician checks (AC-10/16).
- [ ] Camera/library, multiple photos, captions, voice links, independent offline retry (CAP-04/AC-03/09).

## P03 — Reports and analytics
- [ ] Interval provenance, overlap validation, unknown time and DST/cross-midnight handling (ANA-01/AC-12/19).
- [ ] Separate technical, travel, wait and break totals; avoid double counting.
- [ ] PDF with selected photos; Markdown, versioned JSON and CSV; stable IDs and attachment manifest (EXP-01/AC-13).
- [ ] Shift/date/session/full-SC scope, preview, review and pending warnings (AC-14).
- [ ] Copyable AI prompts; no automatic submission; authorized private analysis separate (EXP-02).
- [ ] Reconcile exports against fixtures and verify access checks.

## P04 — Hardening and pilot
- [ ] Execute all AC-01–20; accessibility (AC-18), conflict recovery and backup restore (AC-20).
- [ ] Test real iPhones, representative devices, poor connectivity, restart and storage pressure.
- [ ] Review privacy, retention, deletion, media permissions, logging and cost limits.
- [ ] Obtain employer approval before collecting real data; establish pilot baseline and training.
- [ ] Pilot 2–4 weeks if approved; measure capture time, recoverability and documentation effort.
- [ ] Resolve critical defects, record test evidence and obtain release signoff.

## P05/P06 — Deferred
- [ ] Prioritize optional AI, shortcuts, dashboards, extra exports and SAP lookup after pilot; separate approval.

## Definition of task done
Requirement ID, implementation reference, test evidence, review and known limitations recorded. No invented duration, hidden data loss, unauthorized sharing or real company data in public Git. Checklist completion does not substitute for acceptance tests.
