# Fyne Portal implementation plan

## Repository findings and reuse

- The repository is an existing Next.js App Router application under `src/`, with a shared dashboard shell, reusable Tailgrids core components, Recharts, and Inter already present. Keep and adapt these instead of replacing them.
- `src/styles/tokens.ts`, `src/app/(with-layouts)/portal-theme-scope.tsx`, `src/features/portal/`, and an owner dashboard route already exist as uncommitted worktree changes. The root route currently redirects to `/dashboard`, and the shared dashboard shell is scoped to the Fyne theme. Preserve this work, validate it after approval, and do not duplicate it.
- The owner dashboard currently uses hard-coded Chef James fixture data. Keep fixtures out of production data access and move client-specific values into normal organisation records during onboarding.
- Existing template chart examples and shared components can be reused. No Supabase migrations, onboarding wizard, or credit-ledger logic were found.
- `CHANGELOG.md` already exists as an uncommitted worktree change and records the initial theme/dashboard slice. Preserve it and add entries for each implementation step after approval.
- `package.json` already includes `next`, React, Tailwind, `recharts`, and Inter's Next font integration. The requested Supabase, form, validation, and icon packages are not all present; use only the packages explicitly allowed by the requested stack. Do not add any other dependency without approval.
- `.env.local` is present and ignored by Git. It contains non-empty Supabase URL, public anon-key, and service-role-key settings; local URL/key format checks passed without printing values. Its Windows ACL grants access to the current user, SYSTEM, and Administrators. No request was made to, or made against, hosted Supabase, so credentials have not been tested against a live project.

## Proposed folder structure

```text
src/
  app/
    (without-layouts)/
      login/page.tsx
      auth/callback/route.ts
    (with-layouts)/
      (dashboard)/
        dashboard/page.tsx
        crm/page.tsx
        crm/[customerId]/page.tsx
        bookings/page.tsx
        bookings/[bookingId]/page.tsx
        inbox/page.tsx
        reports/page.tsx
        settings/page.tsx
      staff/
        layout.tsx
        page.tsx
        organisations/[organisationId]/page.tsx
  components/
    fyne/                  # Portal-specific reusable UI; keep core primitives intact
    common/                 # Adapt existing shared shell/navigation where needed
  features/
    dashboard/
    crm/
    bookings/
    inbox/
    reports/
    onboarding/
    staff/
  lib/
    supabase/
      browser.ts
      server.ts
      middleware.ts
      admin.ts             # Server-only service-role client
    auth/
    validation/
  styles/
    tokens.ts
  types/
supabase/
  migrations/
  tests/
  functions/
    payment-webhook/
    monthly-reports/
```

Keep the existing `src/app`, `src/components`, `src/hooks`, `src/services`, and `src/utils` conventions where they remain a good fit. Do not move unrelated template pages. Route groups may be adjusted to fit existing URLs, but public URLs must match the routes listed below.

## Data model

Use UUID primary keys, `timestamptz` for instants, `date` for report periods, and foreign keys with explicit delete behavior. Tenant-owned rows carry `organisation_id`; derive it from a validated membership or parent record rather than trusting a client-supplied tenant id. Add indexes for foreign keys, tenant filters, date/status filters, and common search/sort paths.

### Tenancy and staff

- `organisations`: `id`, `name`, unique `slug`, `timezone` defaulting to `Africa/Kampala`, `created_at`.
- `memberships`: `user_id`, `organisation_id`, `role` (`owner` or `staff_member`), unique `(user_id, organisation_id)`.
- `staff_users`: `user_id` for Fyne staff, separate from tenant membership.
- `audit_log`: `id`, `actor_id`, nullable `organisation_id`, `action`, `target`, `created_at`. Append-only for application users; staff writes must be audited atomically.

### Setup and onboarding

- `services`: `id`, `organisation_id`, `name`, `description`, nullable `price_ugx`, `duration_minutes`, `active`.
- `agent_settings`: unique `organisation_id`, `agent_name`, `consultation_fee_ugx`, `booking_lead_time_hours`, `tone`, `opening_hours jsonb`, `knowledge_notes`.
- `availability_rules`: `organisation_id`, `weekday` (0–6), `opens_at`, `closes_at`, `slot_minutes`, `buffer_minutes`, `active`.
- `partnership_terms`: unique `organisation_id`, `setup_fee_ugx`, `signing_payment_ugx`, `booking_credit_ugx`, `recovery_target_ugx`, `monthly_fee_ugx`, `status` (`pending`, `active`, `paused`, `ended`).
- `organisation_settings`: unique `organisation_id`, `merchant_name`, `merchant_number`, `allowed_origins text[]`, `sms_sender_id`, `retention_days` default 180.
- Onboarding creates an organisation, owner membership, services, agent settings, availability, partnership terms, and organisation settings as one validated flow. Chef James is the first configured client; onboarding must use data/configuration rather than a Chef-James-specific code path.

### Bookings and money

- `bookings`: `id`, `organisation_id`, `customer_id`, `service_id`, `starts_at`, `ends_at`, `status` (`pending_payment`, `confirmed`, `completed`, `cancelled`, `no_show`), `fee_ugx`, `created_at`.
- `payments`: `id`, `organisation_id`, `booking_id`, `amount_ugx`, `method` (`mobile_money`, `card`, `bank`), `status` (`pending`, `paid`, `failed`), `paid_at`.
- `payment_references`: `id`, `organisation_id`, `booking_id`, `reference`, `amount_ugx`, `status` (`submitted`, `verified`, `rejected`), `verified_by`, `verified_at`; unique `(organisation_id, reference)`.
- `credit_ledger`: `id`, `organisation_id`, `booking_id`, signed `amount_ugx` (credit positive, charge negative), `reason`, `created_at`. Compute balances from `SUM(amount_ugx)`; never store a balance.
- `invoices`: `id`, `organisation_id`, `number`, `customer_id`, `amount_ugx`, `status` (`draft`, `sent`, `paid`), `issued_at`.
- Enable `btree_gist` and enforce non-overlap for active bookings within an organisation using a PostgreSQL exclusion constraint. Define active statuses explicitly in the migration and test the boundary cases.

### CRM

- `customers`: `id`, `organisation_id`, `full_name`, `phone`, `phone_hash`, `email`, `source` (`web`, `sms`, `walk_in`, `referral`, `other`), `tags text[]`, `notes`, `created_at`, `last_contact_at`; unique `(organisation_id, phone_hash)`.
- `customer_interactions`: `id`, `organisation_id`, `customer_id`, `type` (`enquiry`, `booking`, `payment`, `message`, `call`, `note`), `summary`, `occurred_at`, `created_by` (user id or `agent`).
- `follow_ups`: `id`, `organisation_id`, `customer_id`, `due_at`, `note`, `status` (`open`, `done`, `snoozed`), `assigned_to`.

### Chat

- `conversations`: `id`, `organisation_id`, `visitor_id`, nullable `customer_id`, `channel` (`web`, `sms`), `language` (`en`, `lug`, `mixed`), `status` (`open`, `escalated`, `closed`), `last_activity_at`, `created_at`.
- `messages`: `id`, `conversation_id`, `role` (`customer`, `agent`, `staff`), `body` limited to 1000 characters, `client_message_id` unique per conversation, `created_at`.
- `consents`: `id`, `conversation_id`, `type` (`ai_disclosure`, `voice_recording`), `accepted_at`.
- A visitor is bound to the conversation's authenticated anonymous `auth.uid()`/`visitor_id`; anonymous access is only for the web chat, never dashboard sessions.

### Reports

- `reports`: `id`, `organisation_id`, `period_start`, `period_end`, `summary jsonb`, `generated_at`; unique `(organisation_id, period_start)`.
- A scheduled Edge Function runs on the first of each month, produces each organisation's previous-month summary, and uses an idempotent upsert.

## RLS and database security

- Enable RLS on every application table, including `audit_log`; deny access by default and add explicit policies for required operations.
- Tenant owners and staff members may read and write only rows for organisations in which they have a membership. Membership changes must not permit self-escalation or cross-tenant access.
- Use trusted helper functions with a fixed `search_path` for membership and staff checks. Avoid recursive RLS policy lookups and avoid treating caller-supplied `organisation_id` as proof of tenancy.
- Fyne staff may read across organisations. Staff writes go through authenticated, server-only staff routes/RPCs that check `staff_users` and add an `audit_log` record in the same transaction. Do not grant ordinary client sessions unrestricted cross-tenant writes.
- `audit_log` is append-only to application roles; only the trusted write path can insert it.
- Anonymous users may create/read only their own chat conversation and insert customer-role messages only into that conversation. Do not allow anonymous reads of dashboard tables. Enforce conversation ownership through `visitor_id` and test realtime visibility as well as direct selects.
- Agent-role messages, webhook-confirmed payments, and `partnership_terms.status` changes are service-role-only. Keep the service-role key in server-only code, add a server-only import guard, and never expose it to client components or browser bundles.
- Staff payment-reference verification is authorized only for Fyne staff in a protected staff route and records the verifier and audit event.
- Add database tests proving: owner A cannot read organisation B; a staff member cannot read another organisation's customers; a visitor cannot read another visitor's messages; anonymous users cannot read dashboard data. Also test tenant write isolation, chat insert restrictions, staff-read behavior, audit logging, booking overlap, and credit sums.

## Routes and authorization

- `/login`: email magic-link form and explicit “check your email” state; provide Google sign-in.
- `/auth/callback`: exchange the Supabase code for a session, resolve role/membership, and redirect to the appropriate owner or staff destination.
- `/dashboard`: tenant owner dashboard.
- `/crm`, `/crm/[customerId]`: searchable/filterable customer list, customer details, interactions, notes, follow-ups, reveal-phone audit/interactions, and CSV export.
- `/bookings`, `/bookings/[bookingId]`: status/date-filtered list, completion/cancellation/no-show actions, references and staff verification, and `.ics` download.
- `/inbox`: open/escalated conversation list and transcript with staff reply and per-conversation realtime messages.
- `/reports`: monthly report list and summary viewer.
- `/settings`: organisation, services, availability, agent, and partnership settings as allowed by role.
- `/staff`, `/staff/organisations/[organisationId]`: Fyne-only operations. Middleware must return 404 to signed-in non-staff users on `/staff`, not a redirect that discloses the route.
- Middleware refreshes Supabase sessions and protects `/dashboard`, `/crm`, `/bookings`, `/inbox`, `/reports`, and `/settings`. All authorization must also be enforced server-side and by RLS; middleware is not the security boundary.

## Dashboard layouts and visual system

- Reuse/adapt the existing dashboard shell and navigation rather than replacing the template's shared layout wholesale. Keep staff navigation and owner navigation role-specific.
- Owner dashboard: responsive summary cards (weekly enquiries/bookings, monthly deposits, agent-handled share), credit recovery progress and remaining balance, 12-week enquiries/bookings chart, next-seven-days bookings, today's open follow-ups, and escalated conversation count/link.
- Staff dashboard: cross-organisation operational overview and organisation detail/onboarding tools, isolated from owner navigation.
- Use a mobile-first owner layout tested at 360px. Reuse Recharts already in the repository.
- Implement `src/styles/tokens.ts` with light/dark semantic values and matching raised/inset shadow logic. Components consume tokens, not hard-coded colors. The design is monochrome neumorphism: specified neutral surfaces/text/dark accent, 12–16px radii, soft raised and inset shadows, 4.5:1 body-text contrast, and a visible 2px focus outline. Use Inter (already configured) with system fallbacks.
- Keep existing core UI primitives intact. Compose new portal UI from existing primitives and native React; no additional UI library.

## Authentication and Supabase client design

- Browser client uses `@supabase/ssr` browser helpers; server components and route handlers use the server client with cookie access; middleware uses the SSR middleware pattern to refresh sessions.
- Magic-link and Google providers use Supabase Auth. Callback exchanges the authorization code before determining the role-based redirect.
- Anonymous sign-ins are invoked only by the public chat widget and are not accepted as owner/staff sessions.
- Service-role client resides in a server-only module and is imported only by trusted server/Edge Function code. Validate required configuration and surface configuration failures; never fall back to anonymous access for dashboard data.
- Document enabling magic link, Google, and chat-only anonymous providers, plus redirect URLs `https://<domain>/auth/callback` and `http://localhost:3000/auth/callback`, in README.

## Build order (UI first; Supabase logic last)

Each approved implementation step is small and independently buildable. After each step, update `CHANGELOG.md`, run `npm run build` and `npm run lint`, and fix failures before proceeding. Use local Supabase (`supabase start`) for database/auth tests only; do not contact live external services.

1. **Portal UI foundation:** partially present in the existing uncommitted worktree: semantic Fyne tokens, theme scope, owner-dashboard fixture UI, dashboard route, and root redirect. After approval, validate and complete the shared shell/navigation and responsive owner/staff scaffolding; preserve unrelated template routes and primitives.
2. **Owner dashboard UI:** build summary cards, recovery visualization, 12-week chart, booking list, follow-ups, and escalation link; verify the 360px layout and contrast/focus behavior.
3. **CRM and bookings UI:** build list/detail surfaces, filters, customer actions, masked-phone affordance, CSV export, booking statuses, payment reference display, and calendar invite UI using fixtures.
4. **Inbox and reports UI:** build conversation/transcript/reply states, unread/escalated views, monthly report list/detail, and loading/empty/error states.
5. **Onboarding and staff UI:** build reusable organisation setup flow and staff-only visual surfaces, demonstrating Chef James through configurable records rather than client-specific logic.
6. **Supabase foundation and auth:** add only the allowed Supabase/form/validation/icon dependencies needed, client helpers, server-only admin guard, magic-link/Google login, callback, session-refresh middleware, and role-aware route protection. Keep credentials local; do not read them into logs or commit them.
7. **Schema, RLS, and local policy tests:** create one migration per area (tenancy/audit, setup, CRM, bookings/money, chat, reports), add constraints/indexes/RLS/helpers, and run tests against local Supabase.
8. **Data wiring and server operations:** connect the completed UI to tenant-scoped server queries/mutations; implement audited staff operations, phone reveal logging, export, realtime inbox, chat-only anonymous access, payment verification/webhook boundary, credit-ledger calculations, and idempotent monthly report Edge Function. Finish with local end-to-end onboarding of Chef James and a second configurable organisation.

## Verification and release gates

- Confirm this plan is approved before making any further application-code changes. Theme and dashboard changes listed in the repository findings were already present in the worktree when this task began; they have been preserved and not extended here.
- For each implementation step: run `npm run build`, `npm run lint`, update `CHANGELOG.md`, and fix regressions before the next step.
- Run Supabase migrations and RLS tests only against local Supabase. Verify all four required isolation assertions and realtime chat ownership.
- Verify responsive layout at 360px, keyboard focus visibility, and body-text contrast.
- Test owner onboarding from an empty local database through service setup, enquiry/chat, booking, payment-reference verification, CRM history, and monthly report.
- Do not push or otherwise contact GitHub or another live external service unless explicitly authorized in a later step and consistent with the no-live-service constraint.
