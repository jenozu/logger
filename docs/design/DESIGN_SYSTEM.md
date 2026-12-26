# WorkLog V2 — Design system
B02 | Proposed tokens, subject to accessibility validation
## Visual direction
Clean industrial utility, restrained blue accents, neutral surfaces, large controls, minimal ornament. Use semantic tokens rather than hardcoded colors in components.
| Token | Proposed light value | Use |
|---|---|---|
| primary | #2563EB | microphone, primary action |
| primary foreground | #FFFFFF | primary action text |
| background | #F8FAFC | page |
| surface | #FFFFFF | cards |
| text | #0F172A | primary text |
| muted text | #475569 | secondary text |
| border | #CBD5E1 | separators |
| success | #166534 | saved/active |
| warning | #92400E | paused/pending |
| danger | #B91C1C | failure/destructive |
Dark theme optional after core validation. Verify WCAG AA contrast in actual pairings; status includes text/icon, never color alone.
## Typography and spacing
System sans, body 16px, secondary 14px, page title 24px, metric 24–32px; support dynamic text. Spacing scale 4/8/12/16/24/32px; card radius 12px; controls minimum 44px; microphone approximately 96–112px. Use tabular numerals for timers. Avoid truncating SC identifiers.
## Components
App header, mode selector, context card, microphone control, recording indicator, status chip, metric tile, action button, pause sheet, timeline row, photo thumbnail/viewer, sync banner, timer control, job card, filter, export preview, confirmation dialog, empty/error state. Each supports disabled/loading/error/focus where applicable. Destructive actions require confirmation; retry is not destructive.
## Icons
Consistent outline icons: mic, camera, keyboard, pause/play, truck, map pin, wrench, search, check, file, cloud/offline. Pair unfamiliar icons with text. Icon library selection deferred.
## Interaction
Immediate visual feedback for recording; no automatic ambient recording. Show durable save separately from cloud sync. Prevent double taps from duplicate records. Avoid blocking capture during transcription. Respect reduced motion, screen readers, keyboard and safe areas.
