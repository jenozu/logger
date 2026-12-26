# WorkLog V2 — Product Requirements Document

**Version:** 1.0 · Draft for approval  
**Date:** December 26, 2026  
**Initial pilot:** Proposed industrial service company (subject to approval)  
**Product principle:** Speak now. Document automatically. Report later.

## 1. Executive summary

WorkLog is a mobile-first, voice-first work documentation platform for employees and field service technicians. It captures short voice notes, transcribes them, associates them with a shift or service call, and exports a reliable chronological record with photographs and time information. Employees can review their work without reconstructing it from memory. Managers receive reviewed documentation, while authorized users can upload structured exports to an approved AI service for summaries and analysis.

Two modes share one recording, synchronization, authentication, storage and export engine: Daily Work and Service Call. The first release does not require integrated generative AI reporting or SAP connectivity.

## 2. Problem and objectives

Manual logging interrupts productive work, encourages retrospective guesses and creates administrative overhead. Field technicians additionally need to document travel, findings, repairs, delays, tests and photographic evidence against service call numbers. Management needs credible workload evidence, not simply a count of notes.

Objectives:
- Capture an ordinary short note in under 15 seconds without mandatory typing or categorization.
- Preserve source evidence and make transcription corrections traceable.
- Produce useful daily and service-call documentation with minimal end-of-day administration.
- Distinguish technical work, travel, delays, breaks and unknown time.
- Support analysis of workload, repetitive work, interruptions and automation opportunities without overstating productivity or savings.
- Enable reuse across departments and companies without hardcoded company-specific business rules.

Non-goals for initial release: payroll, invoicing, automatic billing decisions, GPS surveillance, customer portals, automated performance scoring, SAP writeback and autonomous AI-generated technical conclusions.

## 3. Users and permissions

| Persona | Needs | Initial permissions |
|---|---|---|
| Operations employee | Daily shift log, photos, timers, exports | Own records and approved shared jobs |
| Service technician | SC-based notes, travel, pause/resume, multi-day jobs | Assigned service calls and own sessions |
| Manager | Reviewed reports and departmental trends | Authorized submitted reports; no blanket raw-audio access |
| Workspace administrator | Accounts, roles, retention, configuration | Administrative controls with audited access |

The pilot may begin with one employee and one technician. Multi-user isolation is mandatory before real employee data is collected. Personal compensation analysis must remain separate from employer-facing reporting; company data may only be reused with authorization.

## 4. Product scope and priorities

P0 = required for pilot; P1 = next release; P2 = future. MVP means all P0 requirements, not merely a recording demo.

| ID | Priority | Capability |
|---|---|---|
| CAP-01 | P0 | One-tap voice capture, stop, save, playback and optional text notes |
| CAP-02 | P0 | Automatic transcription, original transcript and editable correction |
| CAP-03 | P0 | Durable offline audio/photo queue, retry and visible sync status |
| CAP-04 | P0 | Photo capture/import and attachment to a note or job |
| DAY-01 | P0 | Start/end shift, chronological daily log and optional task timers |
| SC-01 | P0 | Create/select SC number, optional metadata, multi-day sessions |
| SC-02 | P0 | Travel, on-site, pause/resume, switch and complete workflows |
| EXP-01 | P0 | PDF, Markdown, JSON and CSV exports; individual and consolidated scopes |
| EXP-02 | P0 | Copyable report prompts and reviewed export workflow |
| ANA-01 | P0 | Basic time breakdown, known/unknown durations and activity counts |
| SEC-01 | P0 | Authenticated accounts, workspace isolation, role checks and audit history |
| UX-01 | P1 | iPhone Shortcuts and quick capture entry points |
| ANA-02 | P1 | Weekly/monthly trends, interruption and automation analysis |
| AI-01 | P1 | Optional automatic categorization, voice commands and draft summaries |
| MGR-01 | P1 | Manager dashboard and report approval workflow |
| EXP-03 | P1 | DOCX, XLSX and complete ZIP archive |
| INT-01 | P2 | Approved read-only SAP service-call lookup and activity correlation |

## 5. User journeys

### 5.1 Daily Work
1. Sign in, choose Daily Work and start shift (or open an existing shift).
2. Tap microphone, speak naturally, stop; save locally immediately and transcribe asynchronously.
3. Optionally start/stop a task, add a photo, or correct a transcript.
4. Review timeline, durations and missing information at shift end.
5. End shift and export a transcript or structured data for a management report.

Example: “Just finished shipping five Deutz orders.” The record preserves the timestamp and text; it does not infer how long shipping took. “Spent 25 minutes looking for a missing part” may be entered as a self-reported duration.

### 5.2 Service Call
1. Choose Service Call, enter SC 1748 or select an existing job. No other metadata is mandatory.
2. Begin a session and record departure from shop; optionally start travel status.
3. Record arrival, inspection, diagnostics, findings, repairs, parts, testing and customer communication. Attach photographs as needed.
4. Pause for a delay or switch to another service call. Resume when appropriate.
5. End the session if returning another day; keep the service call open.
6. Complete the service call when work is finished; review and export all sessions or selected dates.

### 5.3 Illustrative service timeline

| Time | Note / event | Evidence |
|---|---|---|
| 07:30 | Leaving shop | Travel start |
| 08:15 | Arrived at customer site | Travel end; on-site start |
| 08:30 | Starting inspection | Voice note |
| 08:45 | Found damaged fuel line; suspected air ingress | Voice + photo |
| 09:10 | Starting replacement | Voice note |
| 09:40 | Fuel line replaced and system primed | Voice + photo |
| 10:05 | Engine operated for 25 minutes without shutdown | Self-reported test duration |
| 10:15 | Customer informed; heading back | Return travel start |
| 11:00 | Back at shop; service call complete | Travel end; closeout |

All examples are fictional. Technical findings remain observations unless confirmed by the technician.

## 6. Functional requirements

### 6.1 Capture and transcription (CAP-01–03)
- Large microphone button; tap to start and tap to stop. Show elapsed recording time and clear recording state. Cancel is explicit.
- Save recording, capture start/end, device time zone, user and selected context before network submission. Preserve capture time independently of upload time.
- Provide states: locally saved, queued, uploading, transcribing, ready, failed. Retry without creating duplicate entries; never silently discard failed recordings.
- Support playback, optional typed notes, transcript edits and correction history. Preserve original transcript separately; mark uncertain technical terms and numbers for review where supported.
- Transcription runs asynchronously. User may continue working or record another note. A failed transcription must not block access to the audio.
- Offline recording and photo capture are P0. Test persistence after app restart, storage pressure and connectivity loss. If the selected platform cannot reliably persist files, change capture architecture before pilot.
- Do not continuously record ambient audio. Capture only after explicit user action; no recording while operating a vehicle or equipment where unsafe.

### 6.2 Photographs (CAP-04)
- Camera or photo library; multiple photos per note or service call; optional caption or linked voice description.
- Preserve capture timestamp, uploader, attachment ID and job/note relationship. Show thumbnails and full-size view.
- Allow authorized removal with audit history and retention rules; strip unnecessary location metadata from exports by default.
- Upload independently with retry. PDF exports include selected photos, captions and timestamps; Markdown/JSON include attachment references and a manifest. Until ZIP is implemented, provide a separate attachment download option.
- No automatic diagnosis from photographs in MVP. Do not capture customer-sensitive imagery without permission.

### 6.3 Daily work (DAY-01)
- Start, pause and end shift; view daily history and date-range logs. Optional activity timer and manual duration entry.
- Suggested categories: shipping, receiving, inventory, SAP/administration, internal support, automation, breaks, other. Category selection is optional; uncategorized is valid.
- Show recent activity, count, shift status and time accounted for. Allow corrections to time with audit trail.
- End shift must flag any running timer and unresolved upload/transcription; permit draft export with clear warnings.

### 6.4 Service call identity and lifecycle (SC-01–02)
- Display identifiers as SC 1748; normalize accepted forms such as SC-1748 and 1748 to a workspace-scoped canonical identifier. Preserve leading zeros if present; confirm actual numbering rules with service manager.
- Internal immutable ID separate from display number. Prevent duplicate creation within workspace; authorized technicians may join an existing call.
- Optional fields: customer, site, equipment make/model, serial number, complaint, technician, parts and job description.
- Multiple open service calls per technician; one active timed work context per technician across both modes. Multiple technicians may log against the same authorized SC independently.
- Job lifecycle: open, in progress, paused, completed, reopened. Session status is separate from overall job status. A multi-day job can remain open without an active timer overnight.
- Session activity states: at shop, outbound travel, on site, technical work, waiting, break, return travel, other. Manual controls are authoritative in MVP; voice notes alone do not change timers automatically.
- Switching jobs atomically stops or pauses the previous timer and starts the new context only after confirmation. Notes already recorded remain linked to their original context.
- Completing a job closes active sessions for the completing user; warn about other active technicians and require resolution before final job closure. Reopening is permission-controlled and audited.

### 6.5 Pause job behavior
- Tap Pause Job, choose reason: lunch/personal break, waiting for parts, waiting for customer, another service call, technical support, end of day, other. No mandatory typing.
- Record pause timestamp and reason; stop active job timer. Pause time is tracked separately from active technical time. Resume with one tap; record end of pause and restart appropriate activity.
- Allow changing pause reason without losing previous interval (e.g., waiting becomes lunch). Overnight and time spent on another job must not be counted as active labor or double-counted in employee totals.
- Voice notes, photographs, playback and review remain available while paused. Recording a note does not automatically resume work.
- A paused job can be exported as a draft. Completion requires explicit confirmation; no accidental closure from transcription.

## 7. Interface specification

Mobile-first layout, large touch targets, accessible contrast, clear recording feedback and minimal navigation. Desktop supports review and reporting.

| Screen | Essential content |
|---|---|
| Home | Mode switch, shift/SC status, prominent microphone, recent notes, photo/text actions |
| Service call home | SC number, optional description, travel/on-site timers, pause/resume, complete/export |
| Pause sheet | One-tap reason selection, cancel, current pause status |
| Service calls | Open/paused/completed filters, search by SC number, switch/resume |
| Timeline | Chronological notes, timestamps, playback, photos, edits, sync status |
| Analytics | Time by category, unknown time, counts, date filter |
| Reports | Scope, format, attachment selection, preview, warnings, export |
| Settings | Profile, workspace, permissions, retention and sync information |

Navigation: Home, Timeline or Service Calls, Analytics, Reports. The microphone remains the dominant action. No mandatory form for each note. Support screen readers, keyboard navigation, visible focus and status announcements.

## 8. Reports and exports (EXP-01–02)

### 8.1 Human-readable report
PDF includes workspace, employee/technician, date range, SC number where applicable, report status, chronological transcript, selected photographs, time breakdown, missing information and review status. A transcript report is not automatically a verified service summary. Allow draft and reviewed versions.

### 8.2 AI-ready export
Markdown provides readable chronology and context. JSON provides versioned structured records. CSV supports time analysis with stable IDs and ISO 8601 timestamps. Include original and corrected transcript fields, source timestamps, timezone, duration source, category, session/job ID, attachment manifest, pending-item warnings and export timestamp. Exclude unnecessary sensitive fields and private notes by default; preview before sharing.

| Example filename | Purpose |
|---|---|
| SC-1748-Transcript.pdf | Human-readable chronological evidence |
| SC-1748-Transcript.md | AI-ready narrative source |
| SC-1748-Data.json | Structured AI or integration input |
| SC-1748-Timesheet.csv | Time analytics |
| Daily-2027-01-04-Transcript.pdf | Daily activity report |
| SC-1748-Service-Report.pdf | Reviewed summary, when available |

Export scopes: one shift, date range, one service session, entire SC across days, authorized employee records. Draft export must clearly disclose pending audio/transcriptions/photos. Do not silently omit failed items.

### 8.3 Copyable AI prompts
Daily summary: “Analyze this activity log. Summarize completed tasks, time allocation, interruptions, operational issues and outstanding work. Separate measured, reported and estimated durations. Flag gaps and cite entry IDs. Do not invent facts.”

Service report: “Create a professional field service report from the attached SC records. Include complaint, findings, corrective actions, parts, tests, outcome and recommendations only where supported. Distinguish suspected from confirmed diagnoses. Flag missing information and cite entry IDs. Do not invent details.”

Productivity analysis: “Identify repetitive activities, interruptions, bottlenecks and automation opportunities. Quantify only supported findings, label assumptions and avoid treating missing time as inactivity.”

Compensation analysis (private, authorized data only): “Identify documented responsibilities, contributions beyond the primary role and verified process improvements. Separate measured savings from projections; do not assume staffing can be eliminated.”

External AI use is optional and requires employer approval for company/customer data. MVP does not send exports automatically. Future integrated summaries require human review before distribution.

## 9. Analytics and time accounting (ANA-01–02)

- Capture timestamp is not activity start time. Audio duration is not labor duration.
- Duration provenance: measured timer, user-reported, estimated (future), unknown. Do not infer time between consecutive notes by default.
- Employee totals use non-overlapping intervals within the selected shift/date range. Overlapping manual claims are flagged for review; never silently sum them.
- Active job time includes explicitly tracked technical work and travel; show those separately. Waiting, breaks and overnight gaps are distinct. On-site elapsed time may include waiting and breaks and must not be added to technical time.
- Time accounted for = union of validated categorized intervals within shift; unknown time = shift elapsed minus accounted intervals. Show breaks separately and allow gross/net shift views.
- Job elapsed time = first start to completion, including overnight gaps; labor hours = sum of validated technician intervals, which may exceed elapsed time when several technicians work concurrently.
- Billable time is not inferred; company policy and approval determine it.
- P0: activity counts, time by category, travel/technical/wait/break breakdown, unknown time and exportable data.
- P1: trends, task frequency, average duration by comparable task, interruptions, workload by department/product line, baseline versus improved processes and documented automation savings.
- Savings calculations: verified baseline minus comparable observed duration, multiplied by eligible volume; label estimates, avoid double-counting, and distinguish recovered capacity from actual cash savings.

## 10. Proposed technical architecture

Candidate stack (not yet verified against existing code): Next.js/TypeScript, installable PWA, Vercel, Neon PostgreSQL, private object storage for audio/photos, asynchronous transcription provider and background job mechanism. Evaluate native iOS capture or a wrapper if PWA durability is inadequate. Provider selection, quotas, cost and data residency require approval.

Flow: capture → durable local queue → authenticated upload → private media storage → transcription job → original transcript → optional correction → timeline → deterministic export. Optional AI classification/reporting is a separate later pipeline.

Use signed short-lived media access, idempotency keys, server-side authorization, transactional state changes, retries with backoff, schema migrations, monitoring and backup/restore tests. Do not store large audio/photo blobs in PostgreSQL by default. No secrets in client code or repository.

### 10.1 Conceptual data model

| Entity | Key fields / relationships |
|---|---|
| Workspace | ID, name, timezone, retention policy |
| User / membership | User ID, workspace ID, role, department |
| Shift | ID, user, start/end, status |
| ServiceCall | ID, workspace, normalized SC number, metadata, lifecycle |
| Assignment | SC ID, technician ID, permissions |
| Session | ID, SC or shift context, user, start/end, status |
| Entry | ID, session, capture timestamps, original/corrected text, category, sync status |
| Media | ID, entry or SC, private object key, MIME, size, capture time, checksum |
| Interval | ID, session, user, activity type, start/end, provenance, pause reason |
| TranscriptRevision | Entry ID, revision, editor, timestamp, change |
| ProcessingJob | Entry ID, state, attempts, error code, idempotency key |
| Export | Scope, format, schema version, review status, created by/time |
| AuditEvent | Actor, workspace, entity, action, timestamp, minimal change metadata |

All business records are workspace-scoped. Store UTC instants and original timezone; render local time. Enforce one active interval per user transactionally. Use version checks for conflicting edits; do not silently overwrite offline corrections.

## 11. Security, privacy and reliability

- Unique authenticated accounts; least privilege; server-side workspace/assignment checks on every record and media request. Test cross-workspace access denial.
- TLS in transit, encryption at rest, private storage, expiring signed URLs, secret management and audit logs.
- Explicit employer approval for recording, transcription vendors, external AI exports, employee access and customer photos. Provide recording indicator and avoid incidental third-party conversations.
- Define retention and deletion for audio, photos, transcripts, backups and exports before pilot. Support authorized deletion and legal/operational holds where applicable.
- No hidden surveillance, GPS tracking or automatic employee ranking. Managers receive authorized reports; raw audio access is restricted.
- Offline data is sensitive: protect local storage, limit retention after confirmed sync and provide visible pending status. Logout must warn about unsynced records and prevent unauthorized access.
- Proposed performance targets: recorder ready within 2 seconds on supported devices; ordinary 5–10 second note captured and locally saved within 15 seconds; online transcription p95 within 60 seconds for a 30-second note under pilot conditions. Validate rather than promise these targets.
- Monitor failed uploads, transcription latency, duplicate prevention, storage use and export errors without logging transcript contents in diagnostic logs.

## 12. Acceptance criteria and test plan

| Test | Pass condition |
|---|---|
| AC-01 Quick capture | Typical short note saved within 15 seconds; no mandatory typing |
| AC-02 Timestamp | Offline capture retains original timestamp after delayed upload |
| AC-03 Offline restart | Audio and photos survive restart and sync once after reconnect |
| AC-04 Transcription failure | Audio remains playable; retry succeeds without duplicate entry |
| AC-05 Correction | Original transcript retained; edited text and revision exported |
| AC-06 SC identity | SC 1748 variants resolve to same authorized job; duplicate blocked |
| AC-07 Multi-day job | Two sessions on different days appear in consolidated export |
| AC-08 Pause/resume | Active timer stops; reason and duration preserved; resume works |
| AC-09 Pause photos | Photo and voice note attach correctly without restarting timer |
| AC-10 Switch jobs | Previous timer stops; no overlapping active intervals |
| AC-11 Travel | Outbound and return intervals reported separately from technical work |
| AC-12 Unknown time | Timestamp-only notes do not create fabricated labor duration |
| AC-13 Export | PDF/MD/JSON/CSV match selected scope, order and timestamps |
| AC-14 Pending export | Draft clearly flags missing/pending media or transcription |
| AC-15 Access control | Unauthorized users cannot read records, media or exports |
| AC-16 Completion | Open timer resolved; job closure explicit; reopen audited |
| AC-17 Concurrent edits | Conflicts surfaced; no silent data loss |
| AC-18 Accessibility | Core capture/review usable with screen reader and large text |
| AC-19 Timezone | DST and cross-midnight sessions produce correct elapsed time |
| AC-20 Recovery | Restore test recovers authorized records and attachment references |

Test on actual iPhones and representative technician devices, noisy shop environments, poor connectivity, long multi-day calls and realistic part numbers. Use synthetic data before employer approval. Release gate: all P0 tests pass, no unresolved critical security or data-loss defects, and pilot users approve the workflow.

## 13. Delivery roadmap

| Stage | Deliverables | Exit gate |
|---|---|---|
| 0 Discovery | Inspect existing work logger, confirm SC rules, privacy, devices and vendors | Architecture and pilot scope approved |
| 1 Capture foundation | Accounts, local queue, audio, transcription, playback, corrections | Reliable capture/retry tests pass |
| 2 Dual modes | Shifts, SC lifecycle, photos, travel, pause/resume, switching | End-to-end workflows pass |
| 3 Reports and time | PDF/MD/JSON/CSV, prompts, basic analytics, review | Export/time reconciliation passes |
| 4 Pilot hardening | Offline/device tests, access controls, recovery, training | P0 release gate met |
| 5 Expansion | Shortcuts, advanced analytics, manager dashboard, optional AI | Prioritized by pilot evidence |
| 6 Integrations | Approved SAP lookup, additional formats and workflows | Separate security and integration approval |

## 14. Pilot and success metrics

Proposed pilot: one warehouse employee and one service technician for 2–4 weeks, subject to manager approval. Establish a baseline of current documentation time and report completeness before rollout. Collect feedback weekly.

Proposed targets (not measured results): median short-note capture under 15 seconds; at least 95% of successfully saved notes transcribed or visibly recoverable; zero unrecoverable recording loss in acceptance tests; at least 50% reduction in end-of-day documentation time versus comparable baseline; reviewed exports accepted by both pilot users and manager. Track transcription corrections, offline failures and unknown time without penalizing employees for gaps.

## 15. Risks, assumptions and open decisions

| Risk / decision | Mitigation / owner |
|---|---|
| PWA offline storage limitations | Prototype on real devices; native fallback if necessary |
| Shop noise and technical vocabulary | Test real terminology; preserve audio and allow edits |
| Incorrect AI inference | Manual timers authoritative; provenance and review required |
| Sensitive customer data | Approved vendors, retention, redaction and export controls |
| Cost growth | Measure audio minutes/storage; set budget and quotas before rollout |
| Existing code compatibility | Inspect repository before migration; preserve historical data |
| SC numbering and shared jobs | Confirm uniqueness, leading zeros and assignments with service manager |
| Billing and time policy | Manager defines separately; no automatic billing |
| Device support and retention | Confirm supported OS, storage limits and deletion policy |
| Ownership and commercialization | Clarify employer approval, intellectual property and data ownership before broader rollout |

## 16. Approval and definition of done

This document records the agreed product concept and proposed implementation decisions. It is not evidence of an implemented application. The existing repository has not been inspected in this drafting step. The proposed stack, performance targets, role model, vendor choices, pilot duration and export priorities require validation.

MVP is done when an authorized employee can capture, transcribe, correct, photograph, time and export a daily shift or multi-day service call, including offline recovery and pause/resume, without losing evidence or fabricating durations. A technician must be able to complete SC 1748 from departure to final export using minimal typing. All P0 acceptance criteria must pass before production use.

**Next deliverable:** repository audit and implementation plan mapped to requirement IDs and acceptance tests.