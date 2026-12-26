# WorkLog V2 — Screen inventory
B02 | Draft | P0 unless noted
| ID | Screen | Required states / actions |
|---|---|---|
| S01 | Sign in | idle, invalid, loading, offline, session expired |
| S02 | Workspace selection | authorized list, empty, denied |
| S03 | Daily home | no shift, active, paused, ended, pending sync |
| S04 | Service home | no SC, active, paused, completed, offline |
| S05 | SC create/select | valid, invalid, duplicate, denied, optional metadata |
| S06 | Service call list | open/paused/completed, search, empty, switch confirmation |
| S07 | Recorder | idle, permission denied, recording, saving, failure, cancel |
| S08 | Photo picker/viewer | camera/library, preview, caption, queued, failed |
| S09 | Pause sheet | reason selection, cancel, paused, resume, change reason |
| S10 | Activity/timer control | travel out/return, on-site, technical, waiting, break, other |
| S11 | Timeline | grouped dates, empty, pending, ready, failed, filters |
| S12 | Entry detail | playback, original/corrected text, revision, photos, conflict |
| S13 | Session/job closeout | active timer, pending media, other active users, confirm |
| S14 | Analytics | date/scope, known/unknown time, empty, overlap warning |
| S15 | Reports | scope, format, attachments, preview, draft/reviewed, export failure |
| S16 | Settings | profile, workspace, permissions, sync, retention info |
| S17 | Sync queue | pending, retry, failed, storage warning, logout warning |
| S18 | Manager dashboard | P1; authorized reports and aggregate trends |
## Cross-screen rules
Preserve selected context on navigation and restart; confirm context switches; show offline and pending states globally. No inaccessible SC metadata in error states. All screens support large text and keyboard/screen-reader access. Test mobile and desktop layouts. Screen IDs are planning references, not finalized route names.
