# Analytics — B05
Draft | P0 deterministic basic analytics; P1 advanced trends.
## P0
Scope by authorized user, shift/date range or SC/session. Show entry counts, recorded quantities only when explicit, technical/travel/wait/break/other totals, unknown time, pending sync and overlap warnings. Separate measured, reported and unknown; on-site elapsed not additive. Show per-day/session chronology and coverage. No employee rankings or hidden monitoring.
## Accounting
Use UTC half-open intervals clipped to scope; union validated employee intervals, resolve category overlap before category totals. Unanchored reported durations shown separately, excluded from union. Unknown shift time = elapsed minus union; never negative. Job elapsed spans first start to completion/cutoff, includes calendar gaps; session elapsed and labor separate. Multi-tech labor sums per-user validated intervals; may exceed job elapsed. Waiting on SC A while working SC B is job elapsed, not duplicate employee labor. No billable inference.
## P1
Trend categories, interruptions, workload distribution, recurring manual tasks, automation before/after, private contribution evidence and authorized manager aggregates. Require sufficient coverage, comparable periods and explicit caveats. No causal inference from correlation. Manager sees only authorized scope; private compensation analysis separate.
## Validation
Reconcile every total with interval IDs and export snapshot; test DST, midnight, overlaps, multiple technicians, partial sync, empty ranges and zero denominators. Cache only by authorized scope and version; invalidate on corrections. Show last refresh and incomplete coverage.
