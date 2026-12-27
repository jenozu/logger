# Backup and recovery — B06
Draft; proposed pilot targets RPO 24h, RTO 8h, not verified or guaranteed. Unsynced device data excluded from cloud RPO; device loss may be unrecoverable.
## Backup
Managed PostgreSQL backups/PITR candidate, encrypted private media versioning or equivalent backup, separate least-privilege backup credentials, inventory of object IDs/checksums and DB references. Record snapshot cutoff and reconcile media consistency; backup configuration and retention approved before real data. No production data in developer environments or public repo.
## Restore runbook
Declare incident and freeze affected writes; authorize recovery owner; restore DB and media to isolated environment; apply deletion/hold ledger and access policy; reconcile object references/checksums, orphan/missing media, entries/revisions, intervals and exports; verify tenant isolation and job idempotency; rotate compromised credentials; approve cutover, monitor and document actual RPO/RTO. Reconcile client pending events with restored server using idempotency keys; never silently discard or duplicate.
## Verification
Pre-pilot full restore drill with synthetic fixtures, including missing object, worker crash, duplicate finalize, revoked membership and deleted records. Proposed quarterly drills after pilot; monitor backup failures and queue lag without content. Incident contacts, provider plan, actual recovery objectives and costs pending. No backups provisioned or tested yet.
