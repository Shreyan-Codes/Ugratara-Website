# Security

## Active controls

### Response headers

`next.config.ts` applies CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and disables the powered-by header. Fingerprinted Next.js assets receive immutable caching.

The CSP restricts default, object, frame-ancestor and form sources. It still permits inline scripts and styles because of current App Router/style requirements. A nonce-based policy is not implemented.

### Form handlers

`/api/inquiry` and `/api/careers` use the Node.js runtime and are never cached. They provide:

- Shared client/server Zod schemas with server-side revalidation.
- Honeypot bot detection.
- Fixed-window rate limiting.
- Client-side Cloudflare Turnstile with server-side token and action verification when both keys are configured.
- 10 MB upload limits and MIME allowlists.
- HTML escaping in email templates.
- Supabase writes through a server-only service-role key when configured.
- Explicit storage/email failure responses, provider timeouts and reference-based email idempotency keys.

Rate limiting falls back to process memory when Upstash is missing or unavailable; Upstash is therefore required for distributed production protection. Turnstile fails closed on partial configuration, invalid tokens, action mismatch and provider failure.

## Known gaps and production requirements

### Turnstile

Configure `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` together. The client widget sends tokens and the server requires the matching fixed action: `project_inquiry`, `general_inquiry`, `supplier_registration` or `career_application`.

In Cloudflare, allow only the production domain and explicitly approved preview hostnames. The provider enforces that hostname list; the application enforces action matching. If both keys are absent Turnstile is disabled, but partial configuration or provider failure returns a non-success response.

### Uploads

The server checks declared MIME type and size only, after `request.formData()` has already parsed the request. It does not inspect file signatures, scan malware, persist bytes or attach files to email. Current persistence records filename, type and size only. Confirm the hosting platform's request-body limit as well as the application limit.

Before production upload is enabled:

- Store bytes in a private object-storage bucket.
- Generate server-side object names; never trust the original filename as a path.
- Verify file signatures and scan malware.
- Use short-lived signed URLs and audited staff access.
- Define retention and deletion for inquiries and CVs.
- Reject archives if safe inspection is unavailable.

### Persistence and mail

Only `next dev` simulates missing Supabase or Resend. Storage simulation logs record metadata and payload key names, while mail simulation logs recipient and subject; the API success response is labeled `development-simulation`.

Production treats missing configuration and provider failure as errors. Storage failure returns `503`; notification or acknowledgment failure returns `502` with a reference when a durable record exists. A `201` is returned only after the complete provider flow or explicit development simulation. Add operational alerts for `[storage]`, `[mail]`, `[spam]`, `[rate-limit]` and route exceptions.

### CSP and third parties

The current policy includes GA4, Plausible and Turnstile script/connection origins plus the Turnstile frame origin. Verify the enabled providers in preview and remove unused origins where practical. Revisit `img-src`, `connect-src` and `frame-src` whenever image, CMS, analytics, anti-spam or map providers change.

### Request hardening

The public POST routes still do not validate `Origin` or use a retry queue. Email and storage calls have 10-second timeouts, Turnstile has an 8-second timeout, and email calls use reference-based idempotency keys. The application validates Turnstile actions; keep allowed hostnames constrained in Cloudflare. Add origin checks, queue/alerting strategy and an explicit Upstash timeout during further hardening.

Supplier category values, career position and experience are only loosely constrained by the current schemas. Review those fields against controlled production taxonomies before relying on them for workflow or reporting.

### Platform controls not supplied by this repository

- CI secret scanning and dependency update automation.
- WAF rules, bot management and uptime/error monitoring.
- Database and CMS backups, restore tests and audit-log retention.
- CMS roles and protected preview access; no CMS is active.
- Formal privacy retention/deletion workflow.
- Automated security tests or penetration testing.

## Secret handling

- Keep `RESEND_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, Upstash tokens, Turnstile secret and future Sanity tokens server-side.
- Only variables intentionally exposed to the browser may use `NEXT_PUBLIC_`.
- Use separate credentials and recipients for local, preview and production environments.
- Rotate credentials after staff changes, provider incidents or accidental disclosure.
- Never paste live secrets into issues, build logs or analytics properties.

`DATABASE_URL` and the Sanity variables are currently unused; setting them does not activate an integration.

## Supabase policy

Enable RLS on `public.submissions`, create no anonymous or authenticated browser policy and grant INSERT plus identity-sequence usage to `service_role`. The service-role key is used only by the server route handlers. Provide staff read access through a separate least-privilege role or audited provider dashboard. Do not expose raw submission payloads to the website.

## Privacy

Submission payloads contain contact data, project descriptions and recruitment information. Establish a lawful purpose, retention period, access list and deletion process for each form type. Avoid sending visitor PII to analytics. Consent for analytics and consent to process a form are separate decisions.

The current general-inquiry analytics event sends the visitor-entered subject. Remove that free-text property or replace it with a controlled category before enabling analytics.

Legal templates in the application require qualified review for the operating jurisdictions and actual provider configuration.

## Release security check

- Production secrets exist only in the hosting provider.
- Resend sender domain, recipients and reply behavior are verified.
- Supabase RLS, backups and least-privilege staff access are tested.
- Upstash rate limiting works across instances and degraded fallback is monitored.
- Both Turnstile keys are configured, Cloudflare allows only approved hostnames and every fixed action is tested end to end.
- Upload bytes have secure storage/scanning or upload controls are removed.
- CSP has no unexpected violations on every route and form state.
- Dependency, secret and vulnerability scans pass.
- Logging and alerting do not expose unnecessary personal data.
- Incident, restore and data-deletion procedures have named owners.
