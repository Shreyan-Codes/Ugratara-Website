# Content entry guide

## Current source of truth

Content is currently committed as typed TypeScript in `src/content`. There is no active CMS, draft workflow or browser-based editor. A content change therefore follows the same review and deployment process as a code change.

| File | Content |
|---|---|
| `site.ts` | Company identity, messaging, values, timeline, certifications, offices, downloads, clients and governance |
| `services.ts` | Service landing and detail-page records |
| `sectors.ts` | Sector landing and detail-page records |
| `projects.ts` | Portfolio records and case-study content |
| `team.ts` | Leadership profiles |
| `careers.ts` | Employer proposition, benefits and vacancies |
| `insights.ts` | Categories and articles |
| `company-data.ts` | Statistics, testimonials, equipment and capability lists |
| `commitments.ts` | Safety, quality, environment and sustainability content |
| `navigation.ts` | Header, mega-menu, footer and legal navigation |
| `types.ts` | Field contract used by pages and future CMS projections |

## Editing rules

1. Edit the relevant record without changing its existing slug unless a redirect is also planned.
2. Keep dates in ISO `YYYY-MM-DD` form and years as numbers where the type requires it.
3. Use specific, evidenced language. Remove unsupported superlatives and outcome claims.
4. Set `isPlaceholder: false` only after the entire record, including images and linked documents, is approved.
5. Add a concise SEO title and description to every record with an `seo` field.
6. Run `npm run typecheck` and `npm run build`.
7. Review the listing, detail page, metadata, mobile layout and related-content links.

TypeScript will catch missing fields and invalid taxonomy values, but it cannot verify commercial, legal or factual accuracy.

## Images

`ImageRef` accepts `src`, `alt`, `direction`, `variant`, `credit`, `width` and `height`.

- `src` may be a local path or an allowed remote URL. The current allowlist is Sanity CDN, Cloudinary and Unsplash.
- `alt` describes the meaningful visual content for someone who cannot see it.
- `direction` is an internal photography brief.
- `credit` records attribution requirements.
- If `src` is absent, `Figure` renders a generated placeholder. That is not launch-ready photography.
- Add any new remote image host to `next.config.ts` only after a security and licensing review.

Do not publish photographs with unsafe work, missing PPE, identifiable people without consent, foreign contractor logos or implausible AI-generated construction details.

## Record-specific checks

### Projects

Verify client permission, location, contract type, dates, status, scope, safety data, outcomes and all quantitative claims. Check service and sector references. Use before/after images only when both depict the same scope and the comparison is not misleading.

### Statistics, testimonials and clients

Record the source and approval owner outside the public content file. Testimonials require the speaker's approval; client marks require usage permission. Never substitute invented content.

### Team and careers

Obtain consent for names, portraits, qualifications and memberships. Confirm vacancy location, dates, employment type and application owner before publishing. Expired roles must be removed from listings and structured data.

### Insights

Confirm author approval, publication date, technical review and image rights. Placeholder articles are currently marked `noindex`; verified articles may be indexed after `isPlaceholder` becomes false.

### Downloads

The content file points to `/downloads/*.pdf`, but there is currently no `public` directory containing those files. Add approved, accessible PDFs at the exact paths or remove the links before launch. Update displayed type and size after the final file is produced.

## Pre-publication checklist

- Fact owner and approver recorded.
- Spelling, units, currency and dates checked.
- Alt text and image license checked.
- Placeholder flag removed only after full approval.
- SEO metadata is unique and accurate.
- Internal links and downloads return success.
- Mobile and keyboard review completed.
- Structured data describes only visible, verified content.

See [PLACEHOLDERS.md](PLACEHOLDERS.md) for the site-wide release gate and [CMS-MODELS.md](CMS-MODELS.md) for the recommended Sanity migration.
