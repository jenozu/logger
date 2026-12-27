# Error recovery — B04
Draft; CAP-03, SEC-01; AC-03/04/14/17/20.
| Failure | User-visible behavior | Recovery |
|---|---|---|
| Microphone denied | Permission message, typed fallback | Settings/retry |
| Recording interrupted | Incomplete indicator if recoverable | Save partial or explicitly discard |
| Local quota/write failure | Not saved; retain in-memory blob if possible | Free space or authorized export/retry before leaving |
| Offline/network loss | Locally saved, queued | Foreground reconnect/manual retry |
| Upload URL expired | Pending | Refresh intent, same media ID |
| Checksum mismatch | Failed verification | Retain local source, retry upload |
| Provider timeout/429 | Transcription pending | Leased retry/backoff, respect Retry-After |
| Unsupported audio | Failed transcription, playback available | Approved conversion or manual transcript |
| Duplicate request | Existing result | Idempotent acknowledgment |
| Version/timer conflict | Needs review | Preserve both versions, explicit reconciliation |
| Access revoked | Sync blocked | Quarantine local data; authorized admin resolution |
| Export failure | No completed report claim | Retry snapshot job |
## Operational rules
Never delete source on transient failure; distinguish durable local save from cloud verification. Retry bounded per attempt cycle; terminal state remains visible and manually recoverable where authorized. Worker lease expiry permits recovery; outbox reconciliation finds stranded jobs. No sensitive content in logs; use request IDs, safe error codes and counts. No automatic upload to unapproved services. Logout with pending data requires warning and safe resolution; do not expose records to next user.
## Recovery verification
Simulate network drop mid-upload, app kill, duplicate finalize, worker crash, revoked access, conflicting edits and restore. Verify checksums, entry counts and attachment links. Database/media backup restoration required before pilot. Device loss before sync may be unrecoverable; disclose this limitation, encourage timely sync and validate native fallback. Retention and escalation owners finalized B06.
