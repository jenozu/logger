# WorkLog V2 — Technology stack
B03 | Candidate selections, not provisioned or priced.
| Layer | Candidate | Rationale / validation |
|---|---|---|
| UI/server | Next.js + TypeScript | Shared web app and typed server endpoints; verify runtime limits |
| UI styling | CSS tokens, Tailwind optional | B02 design system; accessible components |
| Database | Neon PostgreSQL | Relational transactions, constraints and managed backups; verify plan |
| ORM | Drizzle | Typed queries and explicit SQL migrations; validate partial indexes/RLS |
| Auth | Neon Auth or compatible managed auth | Evaluate session revocation, workspace mapping and offline access |
| Local queue | IndexedDB via Dexie candidate | Blob persistence and transactions; iOS durability spike mandatory |
| Media | Private S3-compatible object storage | Signed uploads, checksum, lifecycle; vendor TBD |
| Transcription | Whisper-compatible managed API | Test vocabulary, noise, limits, privacy and data residency |
| Worker | Durable PostgreSQL outbox + scheduled/managed worker | Lease/retry; verify hosting duration and scheduling limits |
| Hosting | Vercel candidate | Next.js deployment; verify background execution and upload constraints |
| Testing | Vitest + Playwright candidates | Unit/integration/E2E; physical iOS testing additionally required |
| Exports | Server-side PDF renderer, native JSON/CSV/Markdown | Verify Unicode, photo layout, memory and runtime |
## Cost model
Monthly cost = hosting + database compute/storage + media GB-month + requests/egress + transcription minutes × provider rate + worker/monitoring. Estimate minutes = users × workdays × notes/day × average seconds / 60. Example synthetic pilot: 2 × 20 × 30 × 10 / 60 = 200 minutes/month. No current vendor prices verified; free tiers not assumed production-safe. Set quotas and alerts before pilot.
## Decision gates
Validate iOS capture/restart/eviction, auth and tenant isolation, worker runtime, media direct uploads, provider data handling, budget and restore. If PWA fails, use native capture with same API. Pin versions only when implementation starts. No services provisioned.
