# WorkLog V2 — MVP specification
Status: draft for approval | Batch B01
Source of truth: [PRD](PRD.md). P0 means required before pilot; P1/P2 are deferred.

## Release objective
An authorized employee or technician can capture, recover, review and export a complete shift or multi-day SC record without reconstructing it from memory. Ordinary short notes should take under 15 seconds to capture and save.

## P0 scope
| Requirement | Deliverable | Acceptance |
|---|---|---|
| CAP-01 | Explicit tap start/stop, local save, playback, text fallback | AC-01 |
| CAP-02 | Async transcription, original text, editable revision, retry | AC-04/05 |
| CAP-03 | Durable offline audio/photo queue, visible state, idempotent sync | AC-02/03/17 |
| CAP-04 | Camera/library, multiple photos, captions and voice links | AC-09/13 |
| DAY-01 | Shift start/end, timeline, optional task timers and categories | AC-10/12/19 |
| SC-01 | SC 1748 format, optional metadata, multiple open jobs, multi-day sessions | AC-06/07 |
| SC-02 | Outbound/return travel, on-site, pause reasons, resume, switch, completion | AC-08/09/10/11/16 |
| EXP-01 | PDF, Markdown, JSON, CSV; shift/date/session/full SC scopes | AC-13/14 |
| EXP-02 | Preview, draft warnings, review status and copyable AI prompts | AC-13/14 |
| ANA-01 | Counts, measured/reported/unknown time, separate travel/wait/break | AC-11/12/19 |
| SEC-01 | Accounts, workspace/assignment isolation, audit and recovery | AC-15/17/20 |
| Cross-cutting | Accessible mobile capture and desktop review | AC-18 |

## Workflows
Daily: sign in → start shift → record or photograph → optional timer → review → end shift → export.
Service: enter/select SC number → start session → travel → arrival → technical notes/photos → pause/resume or switch → return travel → end session or complete SC → review/export. SC remains open across days; no overnight active labor. Multiple technicians may work on the same authorized SC, but each has at most one active timed context. Pause reasons include lunch, parts, customer, other job, technical support, end of day and other. Notes/photos remain available while paused; recording does not resume timers.

## Evidence and export rules
Preserve original audio, capture timestamps/timezone, original transcript and revisions. Audio length and gaps between notes are not labor duration. Manual timers are authoritative; reported durations are labeled and overlaps flagged. Unknown time stays unknown. Waiting is not automatically nonbillable; billing is outside scope. Exports carry stable IDs, scope, provenance, pending-item warnings and attachment references; PDF includes selected photos. AI prompts cover daily summary, service report, productivity and authorized private analysis. No automatic external AI submission.

## Deferred
P1: voice commands, AI categorization/summaries, shortcuts, manager dashboards, advanced analytics, DOCX/XLSX/ZIP. P2: approved read-only SAP integration. No payroll, billing, surveillance, GPS tracking or automated technical conclusions.

## Release gate
All PRD AC-01–20 pass on representative devices; zero unresolved critical security/data-loss defects; offline restart/retry verified; access isolation and restore tested; employer approval for real data, vendors, retention and pilot. Proposed pilot: one operations employee and one technician, 2–4 weeks; baseline documentation time and measure capture friction, recoverability and report usefulness. Targets are hypotheses, not results.
