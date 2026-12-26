# WorkLog V2 — API contract
B03 | Draft | Base /api/v1; JSON except signed media transfers/downloads.
Authenticated session required; workspace selected explicitly and validated server-side. UUIDs client-generated for offline creation. Mutations accept Idempotency-Key and expected version where applicable; same key/different payload returns 409. ISO 8601 timestamps plus IANA timezone. Never trust client role or user ID.
| Method/path | Purpose |
|---|---|
| GET /workspaces | Authorized memberships |
| POST /shifts; GET /shifts/{id} | Start/read shift |
| POST /shifts/{id}/end | Resolve timer and end |
| GET/POST /service-calls | Authorized search/create |
| GET/PATCH /service-calls/{id} | Read/update optional metadata |
| POST /service-calls/{id}/sessions | Start session |
| POST /sessions/{id}/end | End session, not SC |
| POST /sessions/{id}/transition | Activity/pause/resume with timestamp, reason, version |
| POST /sessions/switch | Atomic old/new context transition |
| POST /service-calls/{id}/complete; /reopen | Explicit lifecycle change |
| GET/POST /sessions/{id}/entries | Timeline/create note |
| PATCH /entries/{id}/transcript | Append revision with expected version |
| POST /media/intents | Authorize parent, MIME, size, checksum; return signed upload |
| POST /media/{id}/finalize | Verify object and enqueue processing if audio |
| GET /media/{id}/access | Short-lived authorized playback/download |
| POST /entries/{id}/retry | Retry transcription idempotently |
| GET /sync/changes | Cursor-based authorized changes/tombstones |
| POST /sync/events | Ordered batch of offline events, per-event outcome |
| GET /analytics | Authorized scope, time provenance and warnings |
| POST /exports; GET /exports/{id} | Create snapshot/job and poll status |
| GET /exports/{id}/download | Authorized download |
## Example transition
Request: {eventId, expectedVersion, occurredAt, timezone, action:"pause", reason:"waiting_parts"}. Response: {sessionId, version, status, closedIntervalId, pauseIntervalId, warnings:[]}. Switch requires both context IDs and versions; atomic failure leaves previous state intact.
## Errors and sync
400 invalid input, 401 unauthenticated, 403 forbidden (or 404 to avoid resource disclosure), 409 conflict/idempotency mismatch, 413 size, 415 type, 422 invalid transition, 429 quota, 503 retryable. Envelope {error:{code,message,retryable,requestId}}; no sensitive internals. Sync events include dependencies, client sequence and capture timestamp; response accepted/duplicate/conflict/retryable/rejected per event. Never acknowledge durable remote save until verified. Cursor opaque and scoped; pagination limits TBD. Validate request schemas and rate limits; no direct DB access from client.
