# Acceptance criteria — B07
Draft; copied in substance from PRD section 12; all not run.
| ID | Pass condition |
|---|---|
| AC-01 | Typical short note saved within 15 seconds, no mandatory typing |
| AC-02 | Offline capture retains original timestamp after delayed upload |
| AC-03 | Audio/photos survive restart and sync once after reconnect |
| AC-04 | Audio playable after transcription failure; retry without duplicate |
| AC-05 | Original transcript retained; edited text and revision exported |
| AC-06 | SC 1748 variants resolve to same authorized job; duplicate blocked |
| AC-07 | Two days' sessions appear in consolidated export |
| AC-08 | Pause stops active timer; reason/duration preserved; resume works |
| AC-09 | Photo and voice attach while paused without restarting timer |
| AC-10 | Switch stops previous timer; no overlapping active intervals |
| AC-11 | Outbound/return travel separate from technical work |
| AC-12 | Timestamp-only notes create no fabricated labor duration |
| AC-13 | PDF/MD/JSON/CSV match scope, order and timestamps |
| AC-14 | Draft flags missing/pending media or transcription |
| AC-15 | Unauthorized users cannot read records, media or exports |
| AC-16 | Open timer resolved; explicit closure; reopen audited |
| AC-17 | Concurrent edits surface conflicts; no silent data loss |
| AC-18 | Core capture/review usable with screen reader and large text |
| AC-19 | DST and cross-midnight elapsed correct |
| AC-20 | Restore recovers authorized records and attachment references |
Release requires all P0 criteria pass, no critical security/data-loss or high exploitable defects, pilot approval. Additional B03–B06 constraints tested in supporting plans. Any change to criteria requires explicit review, not silent relaxation.
