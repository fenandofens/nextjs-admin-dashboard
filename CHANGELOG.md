# Changelog

## 2026-12-13

- Added the initial Fyne monochrome neumorphic theme tokens with light and dark variants.
- Added the first owner dashboard UI slice with summary metrics, recovery progress, 12-week enquiry/bookings chart, upcoming bookings, follow-ups, and escalation entry point.
- Redirected `/` to `/dashboard` and scoped the existing dashboard shell to the Fyne theme.
- Initial validation was blocked because `node_modules` was absent; dependencies were restored on 2026-12-14 after retrying npm with serialized fetches.

## 2026-12-14

- Fixed the inbox reply form's submit handler so it uses the standard `preventDefault()` event method.
- Resolved dependency installation by retrying npm with serialized fetches; a subsequent offline install from the populated npm cache succeeded without changing dependency manifests.
- Verified that `npm run build` succeeds and the inbox file passes targeted lint. Full `npm run lint` still reports eight errors in unchanged shared template components and hooks.
- Expanded the CRM preview with customer creation, search by name/phone/tag, source and tag filters, most-recent contact sorting, masked phone display, CSV export, interaction notes, follow-ups, and booking/payment history. These changes remain fixture-backed and session-only.
- Expanded booking previews with status/date filters, status updates, payment-reference details and verification preview, and downloadable calendar invites. Unknown customer and booking detail IDs now return 404 pages.
- Added the owner inbox route with open/escalated filters, unread counts, conversation selection, and session-only staff replies. Added monthly report period selection with enquiry, booking, deposit, credit, response-time, agent-share, and recovery-progress summaries.
- Added a reusable organisation onboarding wizard, owner settings sections, and staff organisation overview/detail pages using fixture data. Staff pages are clearly marked as unprotected previews until auth and audited server operations are implemented.
- Verified the new routes at a 360px viewport with no horizontal overflow and exercised customer creation, booking status updates, inbox replies, onboarding completion, and phone reveal in the local browser. Calendar/CSV downloads are present as preview actions; production persistence and staff authorization remain future backend work.
- Replaced the sidebar's template upgrade panel with a Fyne Portal "New features coming soon" announcement and switched the dashboard header/sidebar branding to Fyne Digital using the supplied logo image.
- Added a development-only mock sign-in page and endpoint that compare local environment values. This does not create authentication or route protection and is disabled outside development; provided demo values remain in the ignored local environment file.
