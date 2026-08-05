# CMS models and Sanity migration

## Current state

The Sanity **schema** now exists in `cms/`, but it is not yet wired to the site:

```text
cms/sanity.config.ts     Studio config: structure, singletons, draft previews
cms/schemas/objects.ts   seo, imageWithAlt, deliveryStep, projectOutcome, focusArea,
                         articleSection, beforeAfter, contactChannel, externalLink
cms/schemas/documents.ts project, service, sector, person, insight, jobPosting,
                         testimonial, statistic, certification, office, equipment,
                         download, clientLogo, timelineEntry
cms/schemas/singletons.ts siteSettings, navigation, commitmentPage
```

`cms/` is excluded from the site's `tsconfig.json` because the Studio is deployed separately with its own dependencies (`sanity`, `@sanity/vision`). Nothing in `cms/` is compiled into the Next.js bundle.

Still outstanding: the Sanity project and dataset, the client and server-only data-access layer, GROQ projections, the preview route, webhook revalidation, and the switch of route imports away from `src/content`. Environment variables in `.env.example` are reserved and have no effect today.

`src/content/types.ts` remains the presentation contract, and the schema field names match it one-for-one so a projection can return the existing shapes unchanged.

## The Sanity model

Use separate documents for independently publishable records and shared objects for repeated field groups.

| Document | Key fields and references |
|---|---|
| `siteSettings` singleton | Identity, contact channels, social links, primary messaging and default SEO |
| `navigation` singleton | Primary navigation with mega-menu columns, header CTA and footer columns |
| `commitmentPage` singleton | HSE policy, safety systems, quality system, environmental controls, sustainability pillars/goals and performance data |
| `service` | Title, slug, summary, overview, capabilities, project types, delivery steps, expertise, HSEQ, image, related sectors, SEO |
| `sector` | Title, slug, summary, overview, focus areas, client types, related services, image, SEO |
| `project` | Title, slug, location, sector reference, client, status, year, contract data, service references, scale, narrative, outcomes, hero, gallery, before/after, featured, SEO |
| `person` | Name, slug, role, discipline, bio, experience, qualifications, expertise, memberships and portrait |
| `insight` | Title, slug, category, publication date, reading time, excerpt, author reference or byline, body, image, featured, SEO |
| `jobPosting` | Title, slug, department, location, employment type, experience, dates, summary, responsibilities, requirements and preferred criteria |
| `testimonial` | Quote, approved person/role/organisation, related project reference and approval status |
| `statistic` | Value, prefix/suffix, label, detail, decimals, evidence source and verification date |
| `certification` | Name, issuer, scope, status, reference, evidence file and expiry/review date |
| `office` | Name, type, address, city, country, phone, email, hours, map query and coordinates |
| `equipment` | Stable ID, name, category, make, capacity, quantity, deployment and verification date |
| `download` | Title, description, file asset, type, size and approval status |
| `clientLogo` | Organisation, relationship, approved logo asset, alt text and usage permission |
| `timelineEntry` | Year, title, body and display order |

Shared objects are `seo`, `imageWithAlt`, `deliveryStep`, `focusArea`, `projectOutcome`, `articleSection`, `beforeAfter`, `contactChannel` and `externalLink`.

Two editorial fields are attached to every record that can carry sample content: `editorialStatus` (`draft` / `inReview` / `approved` / `published`) and the boolean `isPlaceholder` the current front end reads. Keep both through the migration, then derive `isPlaceholder` from the status inside the GROQ projection so there is a single source of truth.

## Validation

- Slugs must be unique within a document type.
- `alt` is required whenever an image asset exists.
- Project dates and job closing dates must be valid and ordered.
- References must replace copied service, sector, project and person names.
- Quantitative claims require an evidence owner and verification date.
- Publishing must be blocked while `isPlaceholder` or an equivalent editorial status is active.
- Only verified jobs should emit JobPosting schema; expired jobs should be unpublished or archived.

Use `draft`, `inReview`, `approved` and `published` workflow states rather than relying only on a boolean once the CMS is active.

## Localization

For independent English and Nepali editing, use document-level localization: one document per locale linked by translation metadata. Each localized document owns its title, slug, body, SEO and image alt text. Global identifiers and cross-locale relationships should remain stable.

Do not expose a Nepali document until its referenced service, sector, project and navigation records are also available in Nepali. See [I18N.md](I18N.md).

## Migration sequence

1. Verify and clean the local records; do not seed invented sample content into production.
2. Create the Sanity project and dataset, then deploy the Studio using the schema already in `cms/`.
3. Add the required Sanity packages and a server-only data-access layer that returns the existing TypeScript shapes.
4. Seed verified records while preserving slugs and reference relationships.
5. Add GROQ projections that map Sanity documents to `src/content/types.ts`.
6. Switch route imports from local modules to repository functions without changing component props.
7. Add image URL generation, draft preview, role-based Studio access and webhook-driven revalidation.
8. Compare every listing/detail route, metadata object, sitemap entry and structured-data record against the local version.
9. Retain local fixtures for tests, but remove them from the production data path.

Suggested repository boundary:

```text
src/data/services.ts   -> getServices(), getService(slug)
src/data/projects.ts   -> getProjects(), getProject(slug)
src/data/insights.ts   -> getInsights(), getInsight(slug)
```

The implementation may use Sanity in production and local fixtures in tests while returning identical serializable objects.

## Access and operations

Suggested roles are Administrator, Publisher, Editor and Contributor. Limit dataset tokens to the minimum permission, keep read tokens server-only when private data is involved and never place write tokens in `NEXT_PUBLIC_*` variables. Configure dataset backup/export, audit ownership and preview access before migration completes.
