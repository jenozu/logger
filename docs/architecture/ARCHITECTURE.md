# WorkLog V2 — Architecture
B03 | Proposed | References: PRD, MVP, B02 design specs.
## Boundaries
Mobile-first installable web client and desktop review share a modular Next.js application. Server-side domain services enforce authorization and invariants. PostgreSQL is authoritative for business records; private object storage holds media; durable local storage holds unsynced capture. Asynchronous transcription is separate from capture and optional generative AI.
## Data flow
Device microphone/camera → IndexedDB queue (blob + metadata committed together) → authenticated intent → signed upload → finalize with checksum/size verification → database transaction + processing outbox → worker transcription → original transcript → revision/review → deterministic export.
Capture succeeds only after durable local transaction; cloud sync is a distinct state. Retain local media until verified remote acknowledgment. Browser eviction remains a risk; prototype restart, offline and storage-pressure behavior on real iPhones before approving PWA. If inadequate, adopt native capture/wrapper with durable filesystem; do not weaken P0.
## Modules
Auth/workspace, daily shifts, SC/assignment/session lifecycle, capture/media, sync, transcription, interval accounting, reports, audit. Domain services shared across modes; UI never directly accesses DB. Server checks membership and assignment on each request; private media URLs short-lived. Workers use narrowly scoped service credentials. No automatic external AI sharing.
## Consistency
Client-generated UUIDs, idempotency keys, request hashes and optimistic version checks. Transactions serialize timer transitions per workspace/user; partial unique index prevents multiple active intervals. Offline events replay in dependency order; conflicting cross-device changes require reconciliation, never silent last-write-wins. Outbox uses leased jobs, retry/backoff, terminal errors and recovery; provider calls outside DB transaction. Export snapshots have explicit scope/version and pending warnings.
## Deployment
Separate development/staging/production credentials, databases and buckets. CI tests and migration review before deployment. No secrets or real company data in public Git. Monitor queue lag, errors and storage without transcript content. Backup database and media, verify restoration.
## Gates
B04 details sync/media contracts; B06 finalizes security and retention. Legacy logger not audited; no migration assumed. Provider, hosting budget and native fallback decisions remain open. No implementation in B03.
