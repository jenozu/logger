# WorkLog V2 — UI/UX specification
B02 | Draft | References: ../product/PRD.md and MVP.md
## Design intent
Mobile-first, one-tap capture, no mandatory typing after context selection. Desktop emphasizes review/export. Preserve the approved concept: blue microphone, SC header, travel/on-site metrics, recent activity, photo/text/pause actions, completion/export.
## Navigation
Home, Timeline (daily) or Service Calls (service), Analytics, Reports; Settings via header. Mode switching preserves records and requires confirmation if changing an active timed context.
## Home
Header: WorkLog, settings, mode selector. Daily: shift status, elapsed/accounted time, start/end shift, optional task timer. Service: SC prefix plus number input or existing job picker, optional description, status, travel and on-site metrics. Main action: large microphone, tap to start/stop, elapsed recording indicator, explicit cancel. Secondary actions: Add photo, Type note, Pause job (Resume when paused). Recent timeline shows timestamp, category, transcript excerpt, media and sync state. Completion action opens review, never silently closes.
## Service calls
Search by SC number, filters open/paused/completed, show last activity and current user's session status. Selecting another job prompts to pause current context and start/select target. SC number alone is required; optional customer/equipment details later. Multi-day history grouped by session/date. Shared calls show other active technicians without exposing unauthorized records.
## Pause sheet
One-tap reasons: lunch/personal break, waiting for parts, waiting for customer, another service call, technical support, end of day, other. Cancel leaves timer unchanged. Pause stops active interval; reason duration separate. Resume one tap; change reason closes prior interval. Notes/photos remain available. End-of-day closes session, not SC; confirm if needed.
## Capture and attachments
Recorder states idle, permission request, recording, saving, locally saved, queued, uploading, transcribing, ready, failed. Keep capture available while earlier notes process. Show offline banner and pending count; retry individual failures. Camera/library picker, thumbnail preview, optional caption or linked voice note, remove before save; multiple photos per note/job. Never imply photo diagnosis. Permission denial offers settings guidance and typed fallback.
## Timeline and review
Chronological entries grouped by day/session; playback, original transcript, editable correction, revision history, attachment viewer, category and duration provenance. Unknown duration explicitly labeled. Pending items and overlaps visible. Date/time corrections audited.
## Analytics
Date/scope selector, counts, technical/travel/wait/break/unknown totals; measured versus reported distinction. No employee ranking. On-site elapsed is not additive to technical time. Empty states explain how to collect reliable data.
## Reports
Select shift/date/session/full SC, PDF/Markdown/JSON/CSV, photo selection, preview, pending warnings, reviewed/draft label, export and copy AI prompt. Warn before sharing company data externally. Completion and export are separate operations; completed calls reopen only with permission.
## Responsive and accessibility
Single column on phone; two-pane timeline/detail on wider screens. Minimum 44 CSS px touch targets, visible focus, screen-reader names and live status, no color-only state, support large text and reduced motion. Keep primary action reachable without horizontal scrolling. Test real iPhones and representative devices.
## Decisions pending
Exact breakpoints, native versus PWA capture, final icon library and device behavior validated in B03/B04. Mockups are design intent, not implemented functionality.
