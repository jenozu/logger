# WorkLog V2 — Entity relationships and domain rules
B03 | Draft
Workspace 1:N memberships, shifts, SCs, exports, audit events. User N:M workspace through membership; SC N:M technician through assignment. Shift or SC 1:N sessions; session 1:N entries and intervals; entry 1:N media/revisions/jobs; SC may also own standalone media. Export references an authorized snapshot of selected records.
## State machines
Shift: open → ended (correction audited). Session: active ↔ paused → ended. SC: open → in_progress ↔ paused → completed → reopened; shared SC status derived/updated consistently with active sessions, not one technician's pause alone. Complete requires resolving active sessions; end day ends session only.
Entry: locally_saved → queued → uploading → transcribing → ready; failure retains source and retry. Text entries skip transcription. Media: local → pending → uploaded → verified; failed recoverable. Job: queued → leased → succeeded or retry_wait/terminal_failed; expired lease recoverable.
## Time semantics
One active timed context per user/workspace; cross-workspace policy must be confirmed before multi-workspace pilot. Travel out/return, technical, waiting, break, other are distinct. On-site is an elapsed window, not additive labor. Pause reason is independent of billing; overnight gaps excluded. Employee totals union validated intervals, report overlap/unknown explicitly. Capture timestamps and audio lengths never substitute for work time. UTC elapsed calculation handles DST.
## Identity and permissions
SC display number separate from immutable ID; uniqueness workspace-scoped, leading zeros retained. Membership and assignment required; manager receives authorized reports, not blanket raw audio. Audit changes to timers, transcripts, access and completion. Offline conflict requires explicit review; no silent overwrite.
## Open questions
SC numbering, shared job status, cross-workspace timer policy, retention, legacy import and billable rules require approval. Examples synthetic.
