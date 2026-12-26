# WorkLog V2 — Storage strategy
B03 | Draft; B04/B06 refine.
## Tiers
Local durable queue: IndexedDB blobs + metadata in one transaction, client UUID, checksum, capture timestamps, parent context, state and attempts. Request persistent storage where supported; detect quota failures, warn before recording if insufficient, never silently discard. Browser persistence is not guaranteed; physical device spike and native fallback mandatory.
PostgreSQL: metadata, text, revisions, intervals, jobs, audit and export manifest. No large media blobs by default.
Private object storage: audio, photos, generated exports; opaque keys workspace UUID/media UUID, no customer names or SC numbers in keys. Separate environments. No public buckets.
## Upload lifecycle
Create authorized intent with size/MIME/checksum → short-lived signed upload → verify object metadata/checksum server-side → finalize transaction and enqueue transcription → acknowledge remote durability → local cleanup according to policy. Retry same media ID; expired URL refreshed. Validate actual file type, size and safe decoding; quarantine invalid objects. Orphan cleanup after grace period; never delete referenced pending media. Signed downloads short-lived, permission checked each issuance.
## Retention and recovery
Retention durations TBD with employer approval. Keep original audio until policy permits deletion; preserve transcript revisions. Local copies removed only after verified sync and policy permits; logout warns about unsynced data. Database backup plus media inventory/versioning or equivalent recovery; restore test validates references and checksums. Exports may expire independently; regenerate from authorized records when possible. No real media in public repo, logs or test fixtures.
## Capacity
Measure audio/photo sizes on target devices; configurable per-file and workspace limits, upload retries, quota alerts. Compression must not compromise technical evidence; preserve original where required. Provider, residency, encryption, deletion and costs unverified. No buckets created.
