# Design system

## Direction: Himalayan Daylight

The visual language draws from sunlit civic concrete, survey markings, kiln-fired masonry and the clarity of technical drawings. It should feel warm and optimistic without becoming decorative or informal.

Use one strong visual gesture per page. Grids, labels, rules and numbering must communicate structure; they are not ornamental construction motifs.

## Core palette

| Name | Token | Value | Primary use |
|---|---|---:|---|
| Daylight | `--color-daylight` | `#FFF9ED` | Main canvas and light surfaces |
| Limestone | `--color-limestone` | `#F0E1C5` | Alternate sections and quiet panels |
| Engineer Ink | `--color-ink` | `#203033` | Primary text and controlled dark sections |
| Steel Sage | `--color-concrete` | `#68706A` | Secondary text and metadata |
| Survey Saffron | `--color-saffron` | `#F4B41A` | Primary actions, datum marks and decisive bands |
| Kiln Red | `--color-kiln` | `#B64028` | Links, labels, focus and restrained emphasis |

Ink on Daylight, Ink on Saffron, Kiln on Daylight and Steel Sage on Daylight meet WCAG AA for normal text. Do not use Saffron as small text on Daylight, or Daylight text on Saffron.

Compatibility aliases remain in `src/app/globals.css`: `bone` maps to Daylight, `copper` maps to Kiln Red and `copper-soft` maps to Survey Saffron. New work should prefer semantic surface classes instead of inferring a surface from these legacy names.

## Surfaces

- `.surface-daylight` or `.surface-paper`: primary light surface.
- `.surface-limestone`: warm alternate surface.
- `.surface-saffron`: high-emphasis band with Ink text.
- `.surface-dark`: Engineer Ink surface with Daylight text.
- `.bg-ink` and `.bg-graphite`: legacy dark templates; retain only where the page needs a dark anchor.

Keep most pages bright. Dark treatment is strongest in the hero, safety material and footer. Avoid long runs of alternating dark panels.

## Typography

- Display: Barlow Semi Condensed, weights 500–700, loaded through `next/font/google` and self-hosted in the build output.
- Body and UI: Source Sans 3.
- Data and indices: system monospace stack.

Use the shared classes `display-2xl`, `display-xl`, `display-lg`, `display-md`, `lead`, `prose-body`, `eyebrow` and `index-num`. Numbering is reserved for true sequences, ordered processes or records whose order matters.

## Layout

- `.shell`: maximum width 96rem.
- `.shell-wide`: maximum width 112rem.
- Horizontal gutter: `clamp(1.25rem, 4vw, 4.5rem)`.
- `.section`: responsive vertical rhythm from 4.5rem to 8.5rem.
- `.section-tight`: responsive vertical rhythm from 3rem to 5.5rem.

Prefer asymmetric editorial grids, strong alignment, hairline rules and square corners. Avoid excessive card containers and arbitrary rounded shapes.

## Components

- `PageHero` is the standard interior-page thesis and breadcrumb container.
- `CtaBand` is the standard pre-footer conversion band.
- `SectionHeading`, `Button`, `Tag`, `PlaceholderTag`, `Breadcrumbs` and `JsonLd` are shared primitives.
- `Figure` is the only image primitive. It uses `next/image` when `ImageRef.src` exists and an art-directed placeholder otherwise.
- `Reveal`, `RevealGroup`, `RevealItem`, `MaskReveal` and `ScrollProgress` provide restrained motion.

Do not duplicate these patterns inside individual routes unless the page genuinely needs a different semantic structure.

## Photography

Use documentary infrastructure photography with correct PPE, credible plant, real terrain and no visible third-party branding. Every image requires useful alt text, an appropriate crop and a verified license. Preserve the `direction` field as the commissioning brief; do not use it as public alt text.

## Motion and accessibility

- Motion should clarify entry, sequence or state change.
- All shared motion components honor `prefers-reduced-motion`; new motion must do the same.
- Maintain visible keyboard focus, semantic headings and 44px-class touch targets.
- Test color contrast after any token change. Never rely on color alone for status.
- Do not use scroll hijacking, unskippable introductions or constant ambient movement.

## Change control

Change tokens in `src/app/globals.css`, not per component. After a visual-system change, test the homepage, one long-form case study, the mobile menu, every form state and print output before merging.
