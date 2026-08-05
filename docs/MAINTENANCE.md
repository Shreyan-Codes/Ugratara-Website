# Maintenance guide

## Do not add a root `loading.tsx`

`src/app/loading.tsx` must not exist. A loading file at the **root** of the app directory wraps every route in a Suspense boundary, which changes the prerendered HTML for all pages into a shell plus streamed content:

- `<main>` contains only the skeleton; the real content is emitted in a hidden `<div hidden id="S:…">` **after** the footer and is only moved into place once React's inline script runs.
- Crawlers and any non-JS reader see a "Loading page" skeleton as the page's main content.
- The skip link lands on an empty `<main>`, and landmark/reading order puts the footer before the content.

This was present in an earlier revision and removed. Verify after any change to routing or layout:

```bash
npm run build
```

Then confirm, for a representative page in `.next/server/app/`, that the `<h1>` index falls between the `id="main"` index and the `data-site-footer` index, and that no `<div hidden id="S:` staging elements remain.

If a route genuinely needs a loading state, scope it to that route (`src/app/<route>/loading.tsx`) or use an inline `<Suspense>` boundary around the specific client component — as `/projects` does for the filterable explorer.

## Ownership

Assign named owners for content, engineering, form operations, privacy and deployment. The current repository has no CI workflow, scheduled dependency monitoring, uptime monitor or automated backup job; those controls must be established outside the application.

## Routine schedule

### Weekly

- Submit each form in production and confirm the internal notification, acknowledgment, database row and reference number.
- Check Resend failures, route-handler errors, rate-limit failures and storage insert failures.
- Remove expired vacancies and time-sensitive project/news content.
- Check analytics collection and consent only if a provider is configured.

### Monthly

- Run `npm audit`, review dependency updates and test a production build before upgrading.
- Crawl internal links, PDFs, canonicals, sitemap URLs and redirects.
- Review Core Web Vitals, accessibility regressions and image weight.
- Confirm Supabase backup status and perform a restore test on a non-production project.
- Review privileged credentials and CMS or platform users.

### Quarterly

- Revalidate statistics, certifications, leadership credentials, office details, contact channels and equipment records with their owners.
- Review privacy retention, deletion requests and access logs.
- Test disaster recovery, domain/DNS ownership and deployment rollback.
- Run keyboard, screen-reader, reduced-motion and small-mobile audits across representative routes.

## Safe content update

1. Follow [CONTENT-ENTRY.md](CONTENT-ENTRY.md).
2. Keep placeholder tags enabled until the new record is fully approved.
3. Run `npm run typecheck` and `npm run build`.
4. Test the changed route plus its listing, related-content rail, sitemap and social metadata.
5. Deploy to a preview, obtain content approval, then promote to production.

## Dependency update

Update one framework group at a time. For Next.js, React, Tailwind or Framer Motion changes, verify server/client boundaries, dynamic params, form route handlers, image behavior, fonts, CSP and reduced motion. Commit the lockfile with any package change.

The `lint` script currently depends on a Next.js CLI command without a repository ESLint configuration. Do not treat it as an active quality gate until it is replaced or configured and verified.

## Form operations

- Production route handlers return `503` for storage failure and `502` for notification or acknowledgment failure. Monitor these statuses and tell support staff how to use the returned reference without asking visitors to resubmit blindly.
- Missing-provider simulation is limited to `next dev` and is labeled `development-simulation`; never use it as a production system of record.
- Uploaded file bytes are not currently retained. If file collection is required, implement private object storage, malware scanning, signed access and deletion before launch.
- Keep both Upstash values configured and test distributed limiting from more than one region; alert when it degrades to process memory.
- Test all four Turnstile actions and the Cloudflare allowed-hostname list whenever form domains or preview policy change.

## Backup and retention

Supabase and Sanity backups are not configured by this repository. Configure provider backups, document retention periods by form type and test restore procedures. Deleting a submission must also delete any future object-storage file, email copy and analytics identifier where applicable.

## Incident checklist

1. Disable or roll back the affected deployment.
2. Preserve platform, email and database logs with restricted access.
3. Rotate compromised credentials and invalidate active tokens.
4. Determine whether personal data was exposed and follow the approved notification process.
5. Restore service from a known-good deployment and verify forms end to end.
6. Record the root cause, affected records and preventive action.

## Release smoke test

- Header, mega menus, mobile menu, footer and skip link.
- Home, one service, one sector, project filtering, one case study and one insight.
- Contact and career forms, validation, uploads and success states.
- 404, global error, legal, thank-you, robots and XML sitemap.
- Keyboard focus, contrast, reduced motion, print case study and downloads.
- Production metadata uses the final canonical domain.
