# WorkLog V2 — Roadmap
Status: draft | B01 | No implementation authorized by this document.
References: [PRD](../product/PRD.md), [MVP](../product/MVP.md).

| Phase | Scope | Dependency | Exit gate |
|---|---|---|---|
| P00 | Planning B00–B08, repository/legacy audit, decisions | None | Approved specs and task map |
| P01 | Auth, workspace isolation, media capture, durable queue, transcription and revisions | P00; vendor/device decisions | CAP-01–03 tests and access isolation |
| P02 | Daily shifts, SC identity/sessions, timers, pause/switch, photos | P01 | Both workflows pass with offline recovery |
| P03 | Exports, review, prompts, deterministic analytics | P02; schema and export contracts | Reconciled reports and AC-11–14 |
| P04 | Device, security, accessibility, restore, pilot | P03; employer approval | All AC-01–20 pass; pilot signoff |
| P05 | Optional AI, shortcuts, advanced analytics, manager dashboard, extra formats | P04 feedback | Separate approved scope |
| P06 | Read-only SAP and enterprise integrations | P05 or separate approval | Integration/security review |

## P00 batches
B00 repository/PRD complete; B01 MVP/roadmap/checklist; B02 UI/UX and workflows; B03 architecture/database; B04 voice/photos/offline; B05 exports/analytics; B06 security/privacy; B07 testing/acceptance; B08 implementation tasks/handoff. B01 is delivered as draft; remaining batches pending. Do not scaffold implementation files until planning is approved.

## Critical path and decisions
Prototype offline persistence on real iPhones before committing to PWA architecture; evaluate native fallback if storage durability fails. Select approved transcription and private object storage, budget and retention before real data. Confirm SC uniqueness/leading zeros, shared assignments, time policy, supported devices and legacy migration needs. Public repository contains synthetic examples only. No credentials or real customer records.

## Delivery rules
Each batch is independently reviewed and committed. Map implementation tasks to PRD IDs and tests; preserve history; no phase marked complete on code alone. Parallel work only after shared interfaces are approved. Dates and estimates remain unset until discovery. Pilot metrics are proposed, not measured.
