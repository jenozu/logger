# Data retention and deletion — B06
Draft; proposed defaults for discussion, not approved policy.
| Record | Proposed retention |
|---|---|
| Unsynced local capture | Until verified sync or explicit authorized resolution; never age-delete silently |
| Synced local media | Remove within 7 days where policy permits |
| Original cloud audio | 90 days after review, unless hold or operational requirement |
| Photos, transcripts, revisions, intervals | 12 months after shift/SC closure, subject to records policy |
| Generated export files | 30 days; regenerate only from authorized retained source |
| Audit metadata | 12 months |
| Backups | 30-day rolling window, provider capability pending |
No automated destructive job until owner approves schedules, legal/contract requirements and holds. Open SCs excluded from closure-based expiry. Deletion request authenticated, scoped, previewed, approved and audited; remove media objects/derivatives, DB content, caches and export copies under control; retain minimal non-content tombstone where required. External downloaded copies cannot be recalled; communicate limitation. Backups expire on schedule; restore must replay deletion ledger before serving. Holds suspend deletion, access restricted; release audited. Orphan cleanup only after grace period and reference verification. Verify deletion with inventory/checksum references and vendor confirmation where applicable. Local unsynced revoked-access data quarantined pending authorized resolution. No actual deletion jobs configured.
