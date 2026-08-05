# Analytics

## Current behavior

Analytics is disabled when both `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` are empty. When a provider is configured, the cookie banner records `accepted` or `declined` in local storage under `ug-cookie-consent`. Provider scripts load only after acceptance.

Consent has no expiry and the site has no preference/revoke control after the first choice. Add a persistent preferences entry point and an approved consent lifetime before production analytics is enabled.

The application can load Plausible, GA4 or both. `track()` sends the same event to every configured provider. No server-side analytics or Search Console integration is active.

The baseline CSP includes GA4 and Plausible script/connection origins. Verify the selected provider in preview and remove unused origins during final hardening; do not add broad wildcards.

## Event contract

Event names are defined in `src/lib/analytics.ts`.

| Event | Current trigger and properties |
|---|---|
| `project_inquiry_submitted` | Successful project form: `project_type`, `service`, `budget` |
| `general_inquiry_submitted` | Successful general form: `subject` |
| `supplier_registration_submitted` | Successful supplier form: numeric `categories` count |
| `career_application_submitted` | Successful career form: `position` |
| `form_validation_failed` | Non-success response from the project form only: `form`, `status` |
| `cta_clicked` | Header and mobile-menu project CTA only: `location`, `label` |
| `phone_link_clicked` | Shared phone links: business `number` |
| `email_link_clicked` | Shared email links: business `address` |
| `file_downloaded` | Instrumented profile/policy downloads: `file`, `location` |
| `project_filter_used` | A project filter is set: `filter`, `value` |
| `project_case_study_opened` | Project selected in the explorer: `project` |
| `case_study_printed` | Print control used: `project` |
| `language_switched` | Enabled language link selected: `to` |

`service_page_viewed` is defined but not emitted. CTA tracking is not universal, validation tracking is incomplete outside the project form, and route-change page views are not explicitly emitted by the application. Verify provider SPA page-view behavior before relying on page reports.

`general_inquiry_submitted` currently sends the visitor's free-text subject. Replace it with a controlled category or omit it before production; the current cookie-policy statement that form-field contents are not sent to analytics is otherwise inaccurate.

## Provider setup

### Plausible

Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` to the registered site domain. Confirm the existing Plausible CSP origins and custom-event support in the Plausible property.

### GA4

Set `NEXT_PUBLIC_GA_ID` to the GA4 measurement ID. Confirm the existing Google script/collection CSP origins. IP anonymization is requested by the loader. Configure conversions in GA4 for the four successful submission events rather than creating different event names in the dashboard.

Choose one provider unless dual collection is an explicit, approved requirement; otherwise counts and governance become harder to reconcile.

## Recommended event parameters

- Keep names lowercase with underscores.
- Use stable slugs or controlled enum values, not visible marketing copy where possible.
- Never send visitor names, emails, phone numbers, free-text messages, file names or full project descriptions.
- Keep budget reporting at the existing range level.
- Add `location` to shared CTA tracking before using CTA placement comparisons.

## Validation

1. Leave both provider variables blank and confirm no analytics requests or consent banner appears.
2. Configure the chosen provider in a preview environment.
3. Confirm no provider request occurs before acceptance or after decline.
4. Accept analytics and verify the provider script, initial page view, client-side navigation and each custom event.
5. Check duplicate events, CSP errors and accidental personal data in request payloads.
6. Verify reduced-motion and keyboard behavior of the consent dialog.

Development builds log custom events to the browser console even when no provider is configured; that is diagnostic output, not collection.

## Reporting and governance

Suggested conversion events are the four successful form submissions. Supporting reports may cover project-filter usage, project openings, downloads and contact-link intent. Document the property owner, data retention, user access, consent basis and deletion process.

Google Search Console must be created and verified outside this repository. Submit the final `/sitemap.xml` only after placeholder and invalid URLs are removed.
