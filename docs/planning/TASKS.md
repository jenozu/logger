# Master task register
B08 | All implementation tasks pending; planning drafts delivered.
| ID | Deliverable | Dependencies | Evidence/gate |
|---|---|---|---|
| T00-01 | Approve scope, ownership, public repo policy, SC rules | B00–08 | Decision register |
| T00-02 | Audit legacy logger and migration need | T00-01 | Read-only audit, no data copied |
| T00-03 | Physical iOS offline/media feasibility spike | T00-01 | Device results; PWA/native decision |
| T00-04 | Vendor, budget, auth, storage and worker feasibility | T00-01 | Approved decision record |
| T00-05 | Reconcile contracts and approve implementation baseline | T00-02–04 | Signed-off baseline |
| T01-01 | Toolchain, CI, synthetic fixtures, environment templates | T00-05 | CI green |
| T01-02 | DB migrations, auth, membership, RLS | T01-01 | AC-15 negative tests |
| T01-03 | Local recorder and durable queue | T01-01, T00-03 | AC-01–03 device evidence |
| T01-04 | Media intents, verified upload and sync | T01-02/03 | AC-02/03/17 |
| T01-05 | Worker, transcription, playback and revisions | T01-04 | AC-04/05 |
| T02-01 | Daily shifts and timeline | T01-02/05 | AC-01/12 |
| T02-02 | SC identity, assignment and sessions | T01-02/05 | AC-06/07 |
| T02-03 | Atomic timer transitions, pause, travel, switch | T02-01/02 | AC-08/10/11/16/19 |
| T02-04 | Photo capture and association | T01-04, T02-02 | AC-03/09 |
| T02-05 | Dual-mode UI integration and accessibility | T02-03/04 | AC-18 and workflow tests |
| T03-01 | Deterministic interval accounting and basic analytics | T02-03 | AC-11/12/19 |
| T03-02 | Snapshot, JSON/CSV/Markdown exports | T02-05, T03-01 | AC-13/14 |
| T03-03 | PDF/photo rendering, review and prompt library | T03-02 | AC-13/14 |
| T04-01 | Full regression and physical device tests | T03-03 | AC-01–20 evidence |
| T04-02 | Security, restore, deployment and rollback | T03-03 | AC-15/17/20 |
| T04-03 | Approved pilot and baseline | T04-01/02, employer approval | Pilot report |
| T04-04 | Fixes and release signoff | T04-03 | Release checklist |
P05/P06 deferred, no implementation authorized. Each task requires a handoff and evidence. T00-03 may create an isolated synthetic spike only after explicit authorization; no production code before T00-05.
