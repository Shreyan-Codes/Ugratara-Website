# Placeholder replacement gate

## How placeholders work

The site intentionally keeps unverified content visible during development.

- Records with `isPlaceholder: true` can display `PlaceholderTag`.
- `site.showPlaceholderTags` in `src/content/site.ts` controls those visible labels globally.
- An `ImageRef` without `src` is rendered by `PlaceholderVisual` through `Figure`.
- Some copy also includes `[Sample]` or `[SAMPLE CONTENT]` markers.
- Sample insight pages are `noindex`; Article and JobPosting structured data is withheld for placeholder records on the new insight and careers routes.

At the time this guide was written, `src/content` contained 98 `isPlaceholder: true` entries and no `isPlaceholder: false` entries. No content image record supplied a real `src`. Treat the whole dataset as pre-production even where a type does not expose an `isPlaceholder` field.

## Never hide the warning early

Keep `site.showPlaceholderTags` set to `true` until every launch record is verified. Turning the labels off changes presentation only; it does not make the content accurate, add real photographs or exclude records from the sitemap.

## Replacement checklist

### Corporate identity

- Legal and trading names, registration details and founding story.
- Domain, phone, email, office hours, addresses, coordinates and emergency contact.
- Social profiles and office map links.
- Mission, vision, governance, organisation structure and geographic presence.

### Evidence and credentials

- Statistics and their source periods.
- Certifications, issuer references, scope and validity.
- Equipment ownership, quantity, capacity and deployment.
- Safety, quality, environmental and sustainability performance data.

### People and third parties

- Leadership identity, biography, qualifications, memberships, portrait and consent.
- Testimonials with written speaker approval.
- Client, consultant, partner and certification logos with usage permission.
- Vacancies, dates, location and recruiting owner.

### Projects and editorial content

- Client permission, commercial facts, outcomes, safety claims and project status.
- Articles reviewed by the named author and technical approver.
- Licensed photography with valid alt text and no unsafe or misleading content.
- Related-record links and taxonomy.

### Files and forms

- Company profile, HSE policy, quality policy, plant schedule and supplier pack PDFs.
- Real form recipients, mail sender, database and retention policy.
- Private file storage and malware scanning if upload remains offered.

There is currently no `public` directory, while `src/content/site.ts` links to `/downloads/*.pdf`. Those links are launch blockers until assets are supplied or links removed.

## Audit commands

Run from the repository root:

```powershell
rg -n "isPlaceholder:\s*true|\[Sample\]|\[SAMPLE CONTENT\]" src/content
rg -n "href:\s*['\"]/downloads/" src/content
rg -n "src:\s*['\"]" src/content
```

Also inspect `src/content/site.ts`, because several global contact and identity values are not protected by a placeholder flag.

## Release criteria

- The placeholder search returns no publishable records.
- Every visible image is approved and licensed.
- Every linked file resolves and matches its label.
- Every quantitative or third-party claim has an owner and evidence.
- Placeholder records are absent from XML sitemap, metadata and structured data.
- `site.showPlaceholderTags` is changed only after the preceding checks pass.
- A content owner signs off the final production build, not only the source files.

No automated build gate currently enforces these criteria. Add one to CI when a CI workflow is introduced.
