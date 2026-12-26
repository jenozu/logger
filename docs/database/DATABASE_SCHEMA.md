# WorkLog V2 — Logical database schema
B03 | Draft PostgreSQL design; no migrations created.
All IDs UUID unless noted; timestamps timestamptz UTC; workspace-scoped rows carry workspace_id and composite foreign keys to prevent cross-tenant references. Store IANA capture timezone separately. Mutable records include version bigint, created_at, updated_at; deletion/retention policy B06.
| Table | Principal columns and constraints |
|---|---|
| workspaces | id PK, name, timezone, retention_policy jsonb |
| users | id PK, auth_subject unique, display_name |
| memberships | workspace_id, user_id, role, department, status; composite PK |
| shifts | id, workspace_id, user_id, started_at, ended_at nullable, status; membership FK; one open shift per user/workspace |
| service_calls | id, workspace_id, sc_number text, normalized_number text, status, optional customer/site/equipment/serial/complaint; unique(workspace_id, normalized_number) |
| assignments | workspace_id, service_call_id, user_id, permission; unique call/user; membership FK |
| sessions | id, workspace_id, user_id, shift_id nullable, service_call_id nullable, started_at, ended_at, status; exactly one context FK |
| entries | id, workspace_id, session_id, author_id, capture_started_at, capture_ended_at, timezone, kind, category nullable, original_transcript nullable, current_revision_id nullable, processing_status, client_idempotency_key |
| media | id, workspace_id, entry_id nullable, service_call_id nullable, uploader_id, kind, object_key unique, mime, bytes bigint, checksum, captured_at, timezone, status, caption nullable; exactly one parent |
| intervals | id, workspace_id, session_id, user_id, activity_type, started_at, ended_at nullable, provenance, pause_reason nullable, status, reported_seconds nullable |
| transcript_revisions | id, workspace_id, entry_id, revision_no, editor_id, text, created_at; unique(entry_id, revision_no) |
| processing_jobs | id, workspace_id, entry_id, job_type, status, attempts, available_at, lease_until, error_code, idempotency_key unique |
| exports | id, workspace_id, creator_id, scope jsonb, format, schema_version, review_status, snapshot_at, status, object_key nullable, warnings jsonb |
| audit_events | id, workspace_id, actor_id nullable, entity_type, entity_id, action, occurred_at, minimal metadata jsonb |
| idempotency_requests | workspace_id, user_id, key, request_hash, result_ref, created_at; composite PK |
## Constraints and indexes
Composite unique(workspace_id,id) on referenced entities; session author and context ownership checked transactionally; entry/media/revision references must match workspace and authorized context. Partial unique(workspace_id,user_id) on intervals where ended_at IS NULL AND status='active'; serialize transitions with membership row lock. Paused job is a closed active interval plus separate pause interval; waiting on another job must not create overlapping employee labor. Store pause/job elapsed separately or mark non-labor. Validate end >= start; reported duration nonnegative; flag overlapping manual claims. No fabricated duration. SC normalization strips optional prefix/separator, preserves leading zeros pending manager confirmation. Index workspace+user+time, workspace+SC+time, session+capture time, pending jobs+available_at. RLS defense in depth with verified session context; service role scoped and audited.
## Lifecycle and retention
Original transcript immutable after initial successful transcription; edits append revisions. Re-transcription requires explicit versioned provenance. Media private, verified before ready. Export snapshot immutable; reviewed status auditable. Deletion and backup policy pending B06. No actual SQL or database provisioning.
