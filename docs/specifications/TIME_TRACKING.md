# Time tracking — B04
Draft; DAY-01, SC-02, ANA-01; AC-08–12/16/19.
## States and commands
Shift open/ended; session active/paused/ended; SC lifecycle separate. Explicit manual controls: start shift/session, outbound travel, arrive/on-site, technical work, pause(reason), change reason, resume(activity), return travel, end session, switch, complete/reopen. Spoken notes never change state in P0. On-site window is contextual elapsed time, not a second labor timer.
## Invariants
At most one active timed context per user/workspace; server locks membership and validates versions, closes old interval and opens new atomically. Use half-open UTC intervals [start,end), nonnegative durations; preserve local timezone. Pause closes active work, records reason and start; resume closes pause and opens selected activity. Waiting/break/another-job/end-day distinct; pause while another SC active is job elapsed only, not additional employee time. End day closes session, not SC; overnight excluded. Notes/photos while paused never resume timer. Shared SC completion resolves other active sessions first; reopen audited.
## Provenance
Measured timer, user-reported, unknown (estimated deferred). Capture time and audio duration are not labor. Reported duration without anchored interval shown separately and not added to union until reconciled. Flag overlap and out-of-shift claims; corrections append audit evidence. Employee accounted time = union of validated intervals within shift; unknown = shift elapsed minus union. Job elapsed first start to completion; labor sum across technicians, may exceed elapsed. No billing inference.
## Synthetic scenario
SC 1748: 07:30–08:15 outbound, 08:15–10:15 technical, 10:15–12:15 waiting, 12:15–12:45 lunch, 12:45–14:00 technical, 14:00–14:45 return. Elapsed 7h15; technical 3h15; travel 1h30; waiting 2h; lunch 30m; active technical+travel 4h45. All times illustrative.
## Tests
Pause/resume, reason changes, switch rollback, simultaneous devices, overnight, DST, multi-tech, overlap, unknown and completion/reopen. Offline timer events provisional until reconciled; never silently double count.
