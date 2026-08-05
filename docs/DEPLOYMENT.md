# Deployment guide

## Current status

The repository is deployment-ready as a Next.js application, but no hosting project, CMS, database, mail domain, monitoring or CI integration is created by the codebase. Vercel is the recommended host; equivalent Node.js hosting is possible.

## Build settings

- Install: `npm install` or `npm ci` in CI.
- Build: `npm run build`.
- Start for self-hosting: `npm run start`.
- Output: standard Next.js server output; `output: "standalone"` is not configured.
- Runtime: Node.js for the form route handlers.
- Package manager lockfile: `package-lock.json`.

Pin a supported Node.js LTS version in the hosting project before the first production deployment. The repository does not currently declare an `engines` version.

## Environment variables

Copy `.env.example` to `.env.local` for local work. Configure secrets in the hosting provider, never in source control.

`NEXT_PUBLIC_*` values are bundled into client output. Changing them requires a new build and deployment.

| Variable | Current use | Production note |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonicals, sitemap, robots and JSON-LD | Required; use the final HTTPS origin without a trailing slash |
| `RESEND_API_KEY` | Sends notifications and acknowledgments | Required for production forms |
| `INQUIRY_FROM_EMAIL` | Resend sender | Required and must use a verified sending domain |
| `INQUIRY_TO_EMAIL` | Project and general inquiry recipient | Required |
| `CAREERS_TO_EMAIL` | Career application recipient | Required |
| `SUPABASE_URL` | Supabase REST insert endpoint | Required for durable submission records |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only Supabase insert credential | Required with `SUPABASE_URL`; never expose publicly |
| `UPSTASH_REDIS_REST_URL` | Shared rate limiter | Required for distributed production limiting |
| `UPSTASH_REDIS_REST_TOKEN` | Shared rate limiter credential | Required with the URL |
| `TURNSTILE_SECRET_KEY` | Server token verification | Configure together with the public site key |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Client Turnstile widget | Configure together with the secret key |
| `NEXT_PUBLIC_GA_ID` | Consent-gated GA4 loader | Optional; supported by the current CSP, still verify in preview |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Consent-gated Plausible loader | Optional; supported by the current CSP, still verify in preview |
| `DATABASE_URL` | Reserved | Not used by current code |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Reserved | Not used until the Sanity client is implemented |
| `NEXT_PUBLIC_SANITY_DATASET` | Reserved | Not used until the Sanity client is implemented |
| `SANITY_API_READ_TOKEN` | Reserved server secret | Not used until the Sanity client is implemented |
| `SANITY_REVALIDATE_SECRET` | Reserved webhook secret | No webhook route exists yet |

If both analytics providers are configured, both scripts load and every custom event is sent to both.

Supplier notifications have no environment override and currently use the supplier address in `src/content/site.ts`; verify that address before launch. Production requires both `RESEND_API_KEY` and a verified `INQUIRY_FROM_EMAIL`; partial configuration is rejected.

## Supabase table

`src/lib/storage.ts` inserts through Supabase REST into `public.submissions`. Apply an equivalent migration in the production project:

```sql
create table public.submissions (
  id bigint generated always as identity primary key,
  type text not null check (type in ('project', 'general', 'supplier', 'career')),
  reference text not null unique,
  submitted_at timestamptz not null,
  payload jsonb not null,
  attachment jsonb,
  created_at timestamptz not null default now()
);

create index submissions_submitted_at_idx
  on public.submissions (submitted_at desc);

create index submissions_type_idx
  on public.submissions (type);

alter table public.submissions enable row level security;
revoke all on table public.submissions from anon, authenticated;
grant insert on table public.submissions to service_role;
grant usage, select on sequence public.submissions_id_seq to service_role;
```

The server uses the service-role key and no anonymous policy is required. The application grant is INSERT-only; grant operational read access through a separate, audited administrative workflow.

The `attachment` column stores filename, MIME type and size only. The current handlers do not persist the uploaded bytes or attach them to Resend messages. Implement private object storage, malware scanning, signed access and retention deletion before advertising file upload as operational.

## Vercel sequence

1. Import the repository and use the Next.js framework preset.
2. Set the production domain and `NEXT_PUBLIC_SITE_URL`.
3. Add production and preview environment values separately. Preview builds run in production mode, so use isolated but complete recipients and data stores rather than relying on development simulation.
4. Verify the Resend domain and sender before adding the API key.
5. Create the Supabase table and Upstash database.
6. Configure both Turnstile keys. Allow the final production and intended preview hostnames in Cloudflare and retain the fixed actions `project_inquiry`, `general_inquiry`, `supplier_registration` and `career_application`.
7. Run a preview build and complete the smoke tests below.
8. Promote the tested deployment; then submit the sitemap to Search Console manually.

## Security and provider configuration

`next.config.ts` ships a baseline CSP and other security headers. The current policy includes the configured GA4, Plausible and Turnstile script/connection origins. Verify the selected providers in preview and remove unused third-party origins during final hardening.

Turnstile is disabled only when both keys are absent. Partial configuration, missing/expired tokens, action mismatches and provider failures are rejected. Cloudflare's widget configuration is responsible for the allowed-hostname list; the application validates the fixed action for each form.

Only `next dev` uses missing-provider simulation, returning `mode: "development-simulation"` after logging non-sensitive operational metadata. Production returns `503` when durable storage is missing/unavailable and `502` when notification or acknowledgment delivery fails; a `201` is reserved for a completed provider flow or explicit development simulation. Storage, email and Turnstile calls have timeouts, and email calls use reference-based idempotency keys. There is still no retry queue or health endpoint, so production monitoring remains required.

Upstash is required for distributed rate limiting. Without both Upstash values, or if Redis becomes unavailable, the current limiter degrades to per-instance memory and is not a reliable multi-instance protection boundary.

## Pre-deployment checks

```bash
npm ci
npm run typecheck
npm run build
```

Then verify:

- Canonical URLs, Open Graph images, robots and `/sitemap.xml` use the production domain.
- Every sample record and generated visual has been replaced or intentionally withheld.
- Linked files exist under `/downloads` or their links are removed.
- `/sitemap.xml` contains only valid, indexable routes. It currently emits `/careers/[slug]` URLs although no job-detail route exists.
- Email notification, acknowledgment and Supabase insert succeed for all four form types; forced provider failures return `502`/`503`, never a false `201`.
- API success responses report `attachmentStored: false` or `cvStored: false`; only metadata is present in `public.submissions` until object storage is implemented.
- Upstash-backed rate limiting works across multiple instances and degraded-fallback alerts are monitored.
- Turnstile accepts each expected action on every allowed hostname and rejects partial configuration, invalid tokens and provider failure.
- Analytics is blocked before consent and loads after consent without CSP errors.
- 404, global error, legal and thank-you routes render correctly.
- Lighthouse, keyboard, screen-reader, responsive and reduced-motion checks pass against the production build.

## Rollback

Use the hosting provider's immutable deployment history to promote the last known-good build. Database migrations should be backward-compatible and separately reversible. A rollback does not undo submitted records, emails or future object-storage uploads; handle those through the relevant provider runbooks.
