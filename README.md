# Ugratara Infrastructure website

Corporate website for Ugratara Infrastructure, built with Next.js App Router, TypeScript, Tailwind CSS 4, React 19 and Framer Motion.

The current application is a functional, server-first website backed by typed files in `src/content`. It is not connected to a CMS by default. Most company records and all current visual assets are explicit placeholders and must be verified or replaced before production launch.

## Quick start

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

Useful commands:

```bash
npm run typecheck
npm run build
npm run start
```

`npm run lint` is present in `package.json`, but the repository has no ESLint configuration or automated test runner. Validate or replace that script before making linting a CI requirement.

## Current architecture

- `src/app` contains App Router pages, metadata routes, error states and two Node.js form route handlers.
- `src/content` is the active data source. TypeScript interfaces in `src/content/types.ts` are the presentation contract.
- `src/components` contains layout, section, form, motion, media and UI primitives.
- `src/lib` contains validation, SEO, analytics, email, persistence, spam protection, rate limiting and locale helpers.
- `src/content/seo.ts` holds the search layer — brand aliases, per-route keyword clusters, service areas and the homepage FAQ. See [docs/SEO.md](docs/SEO.md).
- `next.config.ts` configures image hosts, redirects, caching and baseline security headers.
- `cms/` holds the Sanity Studio schema (documents, objects and singletons). It is excluded from the site's TypeScript project and deployed separately — see [docs/CMS-MODELS.md](docs/CMS-MODELS.md).
- Pages are Server Components unless browser interaction is required. Forms, filters, navigation, analytics consent and motion are Client Components.

Primary routes include Home, About, Services, Sectors, Projects, Safety & Quality, Sustainability, Equipment, Leadership, Careers, Insights and Contact. Dynamic templates exist for services, sectors, projects and insights.

## Forms and integrations

The project inquiry, general inquiry, supplier registration and career application forms submit to `/api/inquiry` or `/api/careers`. Both handlers perform server-side Zod validation, honeypot checks and rate limiting. Turnstile uses a paired client/server configuration: the widget supplies a token and the server verifies the expected form action.

Provider integrations are configured through `.env.local` (email, persistence and distributed rate limiting are production requirements):

- Resend for email delivery.
- Supabase REST for durable submission records in `public.submissions`.
- Upstash Redis for distributed rate limiting.
- Plausible or GA4 for consent-gated analytics.

`next dev` can simulate successful email and persistence when provider credentials are absent; its API response is labeled `development-simulation`. Production rejects incomplete configuration and storage/email provider failures with non-success responses. Uploaded file bytes are neither persisted nor attached to email; only filename, MIME type and size are recorded.

Sanity and `DATABASE_URL` variables in `.env.example` are reserved for future work and are not consumed by the current application.

## Design direction

The visual system is **Himalayan Daylight**: warm civic surfaces, dark engineering typography, saffron survey marks and kiln-red accents.

Core colors are `#FFF9ED`, `#F0E1C5`, `#203033`, `#68706A`, `#F4B41A` and `#B64028`. See [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md).

## Production gate

Do not launch until all of the following are complete:

- Replace and verify every sample statistic, project, testimonial, team profile, vacancy, certification, office, client and policy claim. Until this is done the site cannot rank — see [docs/SEO.md](docs/SEO.md).
- Set `site.verifiedContactDetails` to `true` once the address, phone numbers and social profiles are real. Location and contact structured data is withheld while it is `false`, so local search cannot resolve the business.
- Supply licensed project photography and all linked PDF downloads.
- Configure real email, durable submission storage and Upstash-backed distributed rate limiting.
- Implement durable, malware-scanned file storage if uploads remain enabled.
- Configure both Turnstile keys, allow the production/preview hostnames in Cloudflare and verify all four fixed form actions.
- Verify analytics consent and the existing provider-specific CSP allowances if analytics is enabled.
- Re-check the XML sitemap once records are verified. Sample records are already excluded automatically while `isPlaceholder` is set, and `/careers/[slug]` entries have been removed because vacancies are anchors on `/careers`, not routes.
- Complete accessibility, responsive, Lighthouse and end-to-end form testing against a production build.
- Approve privacy, terms, cookie, retention and deletion policies with qualified counsel.

## Documentation

- [Design system](docs/DESIGN-SYSTEM.md)
- [SEO](docs/SEO.md)
- [Content entry](docs/CONTENT-ENTRY.md)
- [Placeholder replacement](docs/PLACEHOLDERS.md)
- [CMS models and Sanity migration](docs/CMS-MODELS.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Analytics](docs/ANALYTICS.md)
- [Internationalization](docs/I18N.md)
- [Security](docs/SECURITY.md)
- [Maintenance](docs/MAINTENANCE.md)
