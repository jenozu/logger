# KPI definitions — B05
Draft | Metrics are descriptive, not employee scores.
| Metric | Formula / unit | Caveat |
|---|---|---|
| Notes captured | distinct entry IDs | exclude deleted per policy; pending separate |
| Explicit units processed | sum confirmed quantities by unit/category | never combine unlike units |
| Shift elapsed | end minus start, minutes | open shift uses cutoff |
| Accounted time | union validated intervals clipped to shift | no double count |
| Unknown time | elapsed minus accounted | not idle time |
| Coverage | accounted / elapsed ×100 | N/A zero denominator |
| Technical labor | union validated technical intervals per user, sum users | separate from on-site |
| Travel | validated outbound + return minutes | disjoint intervals |
| Waiting/break | validated respective minutes | no billing conclusion |
| SC elapsed | first session start to completion/cutoff | calendar gaps included |
| Capture friction | stop/save time minus capture initiation | report median/p95, sample size |
| Transcription latency | ready minus verified upload | exclude offline delay; report failures separately |
| Sync recovery | recovered unique queued items / eligible queued items | test scenario, not production guarantee |
| Documentation savings | baseline minutes minus observed comparable minutes | matched scope and sample |
| Projected hours saved | validated per-unit savings × eligible volume /60 | assumption, not realized cash |
## Rules
Measured/reported/unknown labels mandatory; unanchored reported time separate. Ratios N/A if denominator zero. Round display only, calculate with raw seconds. Track period, source IDs, exclusions, sample size and version. Pilot targets: ordinary capture under 15s, online transcription p95 under 60s for 30s notes, 50% documentation-time reduction hypothesis. No targets asserted achieved.
