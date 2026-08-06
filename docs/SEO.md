# SEO

How search visibility is built into this site, what is still blocking it, and what has to happen off the site.

## Honest expectation setting

No one can guarantee a #1 ranking, and any agency or tool that offers one is selling a guess. Google's results are competitive and re-scored continuously; position is an outcome of relevance, site quality and off-site reputation, none of which can be bought through markup.

What is realistic, and what this work targets:

| Query type | Example | Realistic outcome |
| --- | --- | --- |
| Brand | "Ugratara Infrastructure", "Ugrathara Infrastructure" | **#1 is achievable and expected.** The domain, title, entity markup and alias list all match. If the site is indexed and nothing outranks it for the exact name, it wins. |
| Brand + category | "Ugratara construction Nepal" | #1 achievable on the same basis. |
| Head commercial | "construction company in Nepal", "infrastructure company in Nepal" | **Competitive.** On-page work makes the site *eligible* to rank. Position is then decided mostly by off-site signals — see [Off-site](#off-site-work-the-part-the-code-cannot-do). |
| Long tail | "bridge construction contractor Kathmandu", "hydropower civil works contractor Nepal" | Strong prospects, and where enquiries actually come from. Lower competition, higher intent. |

The on-page and technical side is now as good as it can be made. The two things standing between that and real rankings are placeholder content and off-site authority. Both are below.

## Blocking issue: placeholder content

**This is the single largest obstacle, and it outweighs everything else in this document.**

Every project, testimonial, team profile, statistic, office address, phone number, certification and download on the site is currently sample data. Visible text on live pages includes `[PLACEHOLDER]`, `[Sample] Client Representative` and `Sample record` tags.

Why this blocks ranking outright:

- Google's site-quality systems assess whether a page is genuinely useful and trustworthy. Visible placeholder text is a direct, unambiguous signal that it is not. This suppresses the *whole site*, not just the affected pages.
- All 12 project pages and all 6 insight articles are currently served with `noindex` (correctly — they are sample records). That leaves roughly 34 indexable URLs, and none of them are the case studies that would win long-tail searches.
- A construction buyer landing on `[Sample] Provincial Road Directorate` leaves immediately. The resulting engagement signals confirm the low-quality assessment.

Nothing else in this document will produce a #1 ranking until the real content is in. See [PLACEHOLDERS.md](PLACEHOLDERS.md) for the full replacement checklist.

## Blocking issue: unverified contact details

`site.verifiedContactDetails` in `src/content/site.ts` is `false`. While it is false, the following are deliberately **withheld** from structured data:

- `LocalBusiness` / `GeneralContractor` nodes (site-wide and per office)
- `address`, `telephone`, `email`, `contactPoint`, `sameAs`, `foundingDate` on the Organization node

This is intentional. Publishing a placeholder address creates a business record that conflicts with the eventual real one, and search engines, map providers and directories cache and syndicate that record long after the site is fixed. A wrong NAP (name/address/phone) is much harder to unwind than a missing one.

**Action:** replace the address, phone numbers and social profile URLs in `src/content/site.ts` with verified values, then set `verifiedContactDetails: true` in the same commit. Local ranking for "construction company in Kathmandu" and similar depends on it.

## What is implemented

### Entity and brand

The Organization node carries an `alternateName` list covering every way the company name gets typed, including the common phonetic mis-spelling **"Ugrathara Infrastructure"**, the spaced form "Ugra Tara", and Devanagari "उग्रतारा इन्फ्रास्ट्रक्चर". This is what lets a mis-spelled query resolve to this entity. The homepage FAQ also answers the disambiguation question in visible body text, so the association exists in prose as well as in markup.

Also on the entity: `knowsAbout` (17 topics), `areaServed` (Nepal + 7 provinces + 21 cities as distinct place nodes), `hasOfferCatalog` (all 10 services as linked offers), `isicV4`, `logo` as an `ImageObject`, and `keywords`.

Edit all of this in [`src/content/seo.ts`](../src/content/seo.ts).

### Structured data

All nodes are emitted as a single `@graph` per page so they cross-reference by `@id` rather than sitting as unconnected assertions. `JsonLd` in `src/components/ui/Primitives.tsx` does the wrapping automatically.

| Node | Where |
| --- | --- |
| `Organization`, `WebSite` | Every page (root layout) |
| `GeneralContractor` ×5 (HQ + 4 offices) | Root + `/contact` — **gated on `verifiedContactDetails`** |
| `WebPage` / `AboutPage` / `ContactPage` / `CollectionPage` | Every page |
| `BreadcrumbList` | Every page except home, with matching visible breadcrumbs |
| `ItemList` | `/services`, `/sectors`, `/projects`, `/insights`, home |
| `FAQPage` | Home (12 entries) |
| `Service` | `/services/[slug]` with capabilities as offers, `/sectors/[slug]` |
| `Article` | `/insights/[slug]` — gated on verified records |
| `CreativeWork` | `/projects/[slug]` — gated on verified records |
| `JobPosting` | `/careers` — gated on verified vacancies |
| `Person` | `/leadership` — gated on verified profiles |

Validate after any change with the [Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/).

FAQ rich results are now restricted by Google to authoritative health and government sites, so the `FAQPage` markup is not there for SERP decoration. It is there because AI Overviews, Bing and assistant-style search read question/answer pairs directly, and it is the cheapest route to being the quoted source for "what does Ugratara Infrastructure do".

### Titles and descriptions

Every route has a hand-written, keyword-led title inside the truncation limit and a description in the 115–165 character band.

A defect was fixed here: service and sector titles already contained `| Ugratara Infrastructure` while the root metadata template appended it a second time, producing titles like `Bridge Construction Contractor | Civil Structures | Ugratara Infrastructure | Ugratara Infrastructure`. All 18 were rewritten to lead with their head term and let the template add the brand once. `— Case Study` was also stripped from 12 project titles: it matches no query and cost 12 characters of SERP line each.

The homepage uses `absoluteTitle` so the head term leads: `Construction & Infrastructure Company in Nepal | Ugratara Infrastructure`. Brand queries still match through the domain, the brand in the title, and the entity aliases.

Keyword clusters are assigned per route in `src/content/seo.ts` so no two pages compete for the same query. If you add a page, give it its own cluster rather than reusing an existing one.

### Crawl and index hygiene

- `/thank-you` was removed from the robots.txt `Disallow` list. It carries `noindex`, and a crawler blocked by robots.txt can never read that directive — the URL stays eligible for a bare, snippet-less listing. Allowing the crawl is what actually removes it.
- Sample projects and insights are `noindex` and excluded from the XML sitemap.
- Canonical URLs and `hreflang` (`en`, `en-NP`, `x-default`) on every route.
- `max-image-preview:large`, `max-snippet:-1`, `max-video-preview:-1` for Googlebot on all indexable pages.
- Geo meta tags (`geo.region`, `geo.position`, `ICBM`) for regional directories.

### Search Console verification

Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION` to emit meta verification tags, or leave them empty and verify by DNS record — DNS is the more durable method and survives a rebuild or host change.

## Off-site work: the part the code cannot do

For a head term like "construction company in Nepal", on-page quality determines eligibility; off-site authority determines position. This is where the remaining work is, and none of it is a code change.

1. **Google Business Profile.** Highest-value single action for local queries. Claim and verify a profile for the Kathmandu head office and each regional office. Complete every field, select "General Contractor" as the primary category, add real site photographs, and post regularly. Requires the verified address first.
2. **NAP consistency.** The exact same name, address and phone must appear identically on the website, Google Business Profile, LinkedIn, Facebook, and every Nepali business directory. Inconsistencies split the local signal.
3. **Directory and registry listings.** Nepali business directories, the Federation of Contractors' Associations of Nepal, chamber of commerce listings, tender portals and industry associations. These are citations as well as referral traffic.
4. **Backlinks.** The heaviest single ranking factor at this level of competition, and the slowest to build. Realistic sources for a contractor: client and consultant project pages, supplier and partner sites, industry press coverage of completed projects, association memberships, university engineering-department partnerships, and sponsorships. Never buy links — a link-scheme penalty is far worse than a slow climb.
5. **Reviews.** Google reviews from clients on the Business Profile. They feed the local pack directly.
6. **Published project work.** Every real, well-documented case study is a page that can rank for its own long-tail cluster and attract links on its own merit. This is the compounding asset, and it is blocked on the content replacement above.

## Measurement

Track in Search Console rather than by manually searching — personalised and location-biased results make manual checks unreliable.

- **Impressions before position.** A new page earns impressions well before it earns rank. Rising impressions at position 30 is progress.
- **Query report.** Watch which terms the site is actually surfacing for; they are frequently not the ones targeted, and that is useful information.
- **Coverage report.** Confirms indexed page count. Should rise sharply once sample records are replaced and un-`noindex`ed.
- **Core Web Vitals.** Currently healthy — server-rendered, self-hosted fonts, no render-blocking third-party CSS, ~103 kB shared JS. Re-check after real photography lands; unoptimised images are the usual regression.

Realistic timeline for a competitive head term, assuming the content and off-site work are done properly: three to six months to see meaningful movement, longer to reach the first page. Brand queries should resolve within days of indexing.

## Adding a new page

1. Give it a keyword cluster in `src/content/seo.ts`. Do not reuse another page's.
2. Call `pageMetadata()` with a title that leads with the head term (the brand is appended automatically — do not add it yourself) and a description of 115–160 characters.
3. Emit `breadcrumbSchema()` and `webPageSchema()`, plus the type-specific node.
4. Add the route to `src/app/sitemap.ts`.
5. Link to it from somewhere in the primary navigation, footer, or a related-content rail. An unlinked page in the sitemap is a weak signal.
