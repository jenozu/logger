# Threat model — B06
Draft; assets: audio, photos, transcripts, SC metadata, timers, credentials, exports and audit. Boundaries: device/browser, API/auth, DB, object store, worker/vendor, external export and public repository.
| Threat | Mitigation | Verification |
|---|---|---|
| Cross-tenant IDOR | Scoped authorization, composite FKs, RLS | Negative API/DB tests |
| Role escalation | Server grants, deny default, audit | Role matrix |
| Stolen session/device | MFA, expiry, revocation, local isolation | Revocation/offline tests |
| Public media leakage | Private buckets, short-lived signed links | Anonymous/expired access tests |
| Malicious upload | Type/size/checksum, quarantine, safe decoder | Corrupt/oversized fixtures |
| XSS/SQL/CSV injection | Escape, parameterize, CSP, formula neutralization | Injection tests |
| Transcript prompt injection | Treat as data, no autonomous actions | Adversarial synthetic notes |
| Duplicate/replayed events | Idempotency, hashes, versions | Replay/concurrency tests |
| Timer tampering | Transactional invariants, audit, reconciliation | Concurrent/offline tests |
| Data loss/eviction | Durable queue, verified sync, native fallback, backups | Physical device/restore tests |
| Vendor disclosure | Approved processing terms, minimization | Vendor review |
| Secret committed publicly | Secret scanning, rotation, least privilege | CI and incident drill |
| Resource exhaustion | Quotas, bounded uploads/jobs, rate limits | Load/abuse tests |
| Insider misuse | Scoped grants, audit, export review | Access review |
Residual risks: device loss before sync, browser eviction, signed link validity until expiry, downloaded copies, provider outage. Owners and risk acceptance required before pilot; no claim of completed penetration test.
