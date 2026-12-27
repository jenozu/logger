# Functional test cases — B07
Draft; synthetic fixtures; all not run. Reset isolated workspace between cases.
| Case | Setup and action | Expected |
|---|---|---|
| T01/AC-01 | Authorized shift; record 5–10s note, stop | Durable save under 15s typical, no typing |
| T02/AC-02 | Offline note at known UTC/timezone; reconnect later | Original timestamp unchanged |
| T03/AC-03 | Queue 50 notes/20 photos offline; restart, reconnect twice | Exact unique IDs/checksums; no loss/duplicates |
| T04/AC-04 | Inject provider timeout; retry | Audio playable, one entry, eventual transcript |
| T05/AC-05 | Correct synthetic part number | Original and revision retained/exported |
| T06/AC-06 | Create 1748, SC 1748, SC-1748 | Same authorized SC; unauthorized lookup denied |
| T07/AC-07 | End session day 1; resume day 2 | Both sessions, overnight excluded from labor |
| T08/AC-08 | Start technical, pause waiting, change reason, resume | Closed intervals, correct reasons/durations |
| T09/AC-09 | Paused SC; capture photo and voice | Correct parent; timer remains paused |
| T10/AC-10 | Switch A→B; simultaneous second device; inject failure | One active timer; atomic rollback/conflict |
| T11/AC-11 | 45m outbound, 195m technical, 45m return | Travel 90m; technical 195m |
| T12/AC-12 | Two timestamp-only notes an hour apart | No labor inferred; unknown time explicit |
| T13/AC-13 | Export synthetic multi-day SC in four formats | Same IDs/order/times; selected photos; CSV safe |
| T14/AC-14 | Pending local photo and failed transcript | Draft warning; no completeness claim |
| T15/AC-15 | Other tenant/unassigned user guesses IDs | No record/media/export disclosure |
| T16/AC-16 | Complete with active timer/other tech; resolve, reopen | Explicit confirmation, audit, no orphan timer |
| T17/AC-17 | Two devices edit same revision offline | Conflict surfaced, both versions recoverable |
| T18/AC-18 | VoiceOver/TalkBack, large text, keyboard | Capture/review operable, labeled controls |
| T19/AC-19 | UTC 05:30→07:30 on fall DST day in Toronto; midnight crossing | 120m actual elapsed; correct local labels |
| T20/AC-20 | Restore synthetic DB/media; replay pending event | Authorized references/checksums match; no duplicate |
Additional cases: cancel recording, permission denied, storage quota, corrupt HEIC, expired URL, checksum mismatch, worker crash, logout pending, revoked membership, reported overlap, zero denominator, formula injection, export Unicode and page overflow. Record actual evidence per TEST_STRATEGY; proposed stress volume subject to device validation.
