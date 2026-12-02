# Wavely Frontend

Wavely is a web console for managing a WhatsApp connection, reusable broadcast
lists, message schedules, command access, and account settings. It is built with
Next.js App Router, React, TypeScript, Tailwind CSS, and TanStack Query.

The frontend talks to the Wavely backend through a same-origin Next.js proxy.
The backend remains responsible for authentication, permissions, WhatsApp
sessions, message delivery, and persistent data.

## What is included

- Account registration, email verification, sign-in, and password recovery.
- WhatsApp QR and pairing-code connection flows.
- Bot controls and account-specific reply settings.
- Broadcast list creation, contact/group selection, saved messages, and member
  management.
- Time-zone-aware one-off and list schedules.
- A searchable, plain-language [WhatsApp Command Guide](/guide).
- A public beta waitlist with email confirmation and separate beta application
  and verified-waitlist review queues in the administrator dashboard.
- An administrator dashboard for platform metrics, accounts, schedules,
  waitlist entries, beta applications, and opted-in email subscribers. Admin
  access is enforced by the backend.
- A privacy preference for optional product-update emails.
- Draft Terms and Conditions and Privacy Policy pages. They are **not approved
  for production** until reviewed and completed by the service operator and
  qualified counsel.

## Requirements

- Node.js 20.9 or later (Next.js 16 requirement).
- npm.
- A running Wavely backend for sign-in and application features.

## Local setup

1. Install dependencies:

   ```powershell
   npm install
   ```

2. Create `.env.local` in the project root:

   ```dotenv
   BACKEND_ORIGIN=http://localhost:3000
   NEXT_PUBLIC_SITE_URL=http://localhost:3001
   ```

   `BACKEND_ORIGIN` is the backend's origin. The frontend proxies `/api/*` and
   `/socket.io/*` requests through Next.js, so browser requests remain
   same-origin. `NEXT_PUBLIC_SITE_URL` is the canonical public frontend origin
   used for metadata, sitemap, and robots output.

   If `BACKEND_ORIGIN` is not set, local development falls back to
   `http://localhost:3000`. If `NEXT_PUBLIC_SITE_URL` is missing, sitemap
   entries are omitted and no canonical host is declared; set the real HTTPS
   site URL before deploying.

3. Start the frontend:

   ```powershell
   npm run dev
   ```

   Open `http://localhost:3000`. If the backend also uses port 3000, run the
   frontend on another port:

   ```powershell
   npm run dev -- -p 3001
   ```

   Then use `NEXT_PUBLIC_SITE_URL=http://localhost:3001`. Keep `.env.local`
   private and never commit credentials.

4. Open `/welcome` for the public site, `/guide` for the command handbook,
   `/waitlist` for the beta waitlist, and `/api/docs` for the backend's
   interactive API documentation (when supported by the backend).

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `BACKEND_ORIGIN` | Production | Backend origin used by Next.js rewrites. |
| `NEXT_PUBLIC_SITE_URL` | Production | Public HTTPS frontend origin for canonical metadata, sitemap, and robots. |
| `NEXT_PUBLIC_API_BASE_URL` | No | Legacy backend-origin fallback; prefer server-only `BACKEND_ORIGIN`. |
| `NEXT_PUBLIC_TOKEN_KEY` | No | Optional browser local-storage key for the login token. Defaults to `wavely_token`. |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | No | Public support email linked from the beta access blocked state, when provided. |

Do not put secrets in `NEXT_PUBLIC_*` variables: they are compiled into browser
code. Backend credentials, database URLs, mail keys, and administrator
configuration belong in the backend deployment environment, not this frontend.
`BETA_ACCESS_ENABLED` is a backend setting; when enabled, the server controls
who receives access and sends the email confirmation links.
Set the backend's `FRONTEND_URL` to the frontend origin so verification emails
can link to `/verify-email` and `/beta/waitlist/verify`.

## Useful commands

```powershell
npm run dev       # Start the local development server
npm run lint      # Run ESLint
npx tsc --noEmit  # Run the TypeScript check
npm run build     # Create a production build
npm start         # Serve the production build
```

The frontend repository currently does not define a test script. Add and run
automated UI/API-contract tests in CI before relying on them as a release gate.

## Project map

```text
src/
  app/                 App Router pages, route metadata, sitemap, and robots
  components/          App UI, landing page, command guide, and legal drafts
  hooks/               TanStack Query hooks and mutations
  lib/api/             Typed backend API clients
  lib/types.ts         Shared API response types
```

## Authentication and access

- Registration sends a verification email; it does not sign the new user in.
- The required terms checkbox must be selected before the registration form can
  be submitted. The documented registration API does not expose a server-side
  terms-consent record; add that backend capability before relying on an
  auditable acceptance log.
- Product-update email consent is optional and unchecked by default. It is
  separate from essential verification and account emails.
- A verified email is required for product features. A valid account token is
  used for protected REST and WebSocket requests.
- Admin routes are not protected by hiding the navigation item. The backend
  checks the signed-in, verified user's email against `ADMIN_EMAILS` and
  returns `403` to other users.
- When the backend enables closed beta with `BETA_ACCESS_ENABLED=true`, account
  registration creates a beta application. Email verification and beta
  approval are separate requirements for using product features. The public
  `/waitlist` flow is separate: it confirms an email, but does not create an
  account or grant access. If an entry is approved, the user must register with
  that same email. The frontend routes the backend's beta access error codes to
  a status page and lets signed-in users recheck their account.
- The admin beta queues use the documented `/api/admin/beta/applications` and
  `/api/admin/beta/waitlist` endpoints. Decisions only apply to entries still
  awaiting review; stale decisions are shown as errors and the queue can be
  refreshed.
- Reply name and instructions are account-specific. Command access rules are
  configured at the service level and can affect all accounts.

## API integration

The integration clients under `src/lib/api/` follow the backend's API guide.
The same-origin proxy in `next.config.ts` forwards:

- `/api/*` to the backend REST API.
- `/socket.io` and `/socket.io/*` to the backend Socket.IO server.

If an endpoint or response shape changes, update the API client and types
together, then validate each affected screen against the running backend.
Useful backend routes include `/api/docs`, `/api/docs.json`, and `/health`.

## Search visibility and legal launch requirements

- Public SEO pages are `/welcome` and `/guide`; only these are listed in the
  generated sitemap.
- Authenticated product pages are marked `noindex` and excluded from crawling.
- Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin so social cards,
  canonical URLs, and `sitemap.xml` use the correct host.
- The Terms and Privacy pages are clearly marked drafts and excluded from
  indexing. **Do not launch signup until those documents are approved, the
  service operator/contact details are filled in, and the final policies are
  published.**
- Confirm your public website name, description, social preview image, support
  contact, and legal jurisdiction before release.

## Production checklist

- [ ] Point `BACKEND_ORIGIN` at the production backend over HTTPS.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the exact canonical HTTPS frontend URL.
- [ ] Confirm the backend is configured for the correct frontend origin where
      CORS is used and that `/api/docs` is not unintentionally public if it
      should be restricted.
- [ ] Confirm production registration, verification email, password reset,
      login, and logout flows against the deployed backend.
- [ ] Approve and publish the Terms and Conditions and Privacy Policy; replace
      the draft content before accepting real registrations.
- [ ] Confirm message/recipient consent, opt-out handling, and WhatsApp policy
      compliance for your use case.
- [ ] Configure the backend's database, durable queue, scheduled-delivery
      provider, email provider, and administrator allow-list independently of
      the frontend.
- [ ] Verify non-admin accounts receive `403` from all admin APIs and that
      approved admins can load each admin tab.
- [ ] Test QR and pairing-code connection, reconnects, broadcast list
      membership, message delivery, scheduling, and cancellation in staging.
- [ ] Run `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
- [ ] Test mobile layouts, keyboard navigation, form validation, and error
      states against the production-like backend.
- [ ] Configure hosting health checks and monitor frontend and backend errors.

## Design and accessibility

The interface uses the Wavely warm-paper, deep-petrol, and amber signal palette.
DM Sans is used for readable body text and Bricolage Grotesque for display
headings. Forms and navigation should remain keyboard-operable, labels should
remain associated with their controls, and motion respects reduced-motion
preferences.
