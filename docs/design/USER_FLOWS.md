# WorkLog V2 — User flows
B02 | Draft
## Daily work
Sign in → choose Daily Work → start shift → tap mic → speak → stop → durable local save → async transcription → optional correction/photo/timer → review → end shift → export. Timestamp-only notes never imply duration. If timer active at end, resolve it; pending items allow warned draft export.
## Service call
Choose Service → enter 1748 (display SC 1748) or select existing → start session → outbound travel → arrival/on-site → inspection/diagnostics/repair/testing notes and photos → return travel → end session or complete → review/export. Status controls are manual in MVP; spoken phrases remain notes, not commands. Optional metadata never blocks capture.
## Pause and resume
Tap Pause → choose reason → close active interval and open pause interval → continue optional notes/photos → resume → close pause and start selected activity. Change reason preserves previous interval. End of day closes session while job stays open; next day select same SC and start new session. Overnight gaps excluded from active labor.
## Switch job
SC A active → select SC B → confirm switch → atomically pause/close A interval → select/start B context. Cancel preserves A. Failure leaves previous state intact or clearly pending reconciliation; never run two active timers per technician.
## Offline
Capture → local durable save → visible queued state → app restart restores queue → reconnect → idempotent upload → transcription → ready. Failure retains source and offers retry; logout warns of pending records. Storage failure must be explicit; never claim saved if not durable.
## Photos
Open camera/library → choose/capture → preview → optional caption or voice link → save to selected SC/note → queue/upload independently → view/export. Cancel discards unsaved selection only. Paused job remains paused.
## Export
Choose scope → format → select attachments → preview warnings → review → export. Draft allowed with pending data clearly listed. External AI use only with approval; copy prompt separately. No automatic submission.
## Exceptions
Duplicate SC resolves to authorized existing job or generic access denial; no disclosure of inaccessible jobs. Permission denial offers text fallback. Concurrent edits surface conflict. Completion with other active technicians requires resolution. Reopen requires authorization and audit. Timezone/DST handled using UTC instants and local display.
