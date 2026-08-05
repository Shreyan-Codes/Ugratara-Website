/**
 * Analytics event contract.
 *
 * Event names are defined here once and imported everywhere, so the dashboard
 * configuration in docs/ANALYTICS.md can never drift from the code. Nothing is
 * sent unless an analytics provider is configured in the environment.
 */

export const AnalyticsEvent = {
  // Conversion
  ProjectInquirySubmitted: "project_inquiry_submitted",
  GeneralInquirySubmitted: "general_inquiry_submitted",
  SupplierRegistrationSubmitted: "supplier_registration_submitted",
  CareerApplicationSubmitted: "career_application_submitted",
  FormValidationFailed: "form_validation_failed",

  // Intent
  CtaClicked: "cta_clicked",
  PhoneLinkClicked: "phone_link_clicked",
  EmailLinkClicked: "email_link_clicked",
  FileDownloaded: "file_downloaded",

  // Engagement
  ProjectFilterUsed: "project_filter_used",
  ProjectCaseStudyOpened: "project_case_study_opened",
  ServicePageViewed: "service_page_viewed",
  CaseStudyPrinted: "case_study_printed",
  LanguageSwitched: "language_switched",
} as const;

export type AnalyticsEventName = (typeof AnalyticsEvent)[keyof typeof AnalyticsEvent];

type Props = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: string, eventName: string, params?: Props) => void;
    plausible?: (eventName: string, options?: { props?: Props }) => void;
    dataLayer?: unknown[];
  }
}

export function track(event: AnalyticsEventName, props: Props = {}): void {
  if (typeof window === "undefined") return;

  const clean: Props = {};
  for (const [key, value] of Object.entries(props)) {
    if (value !== undefined && value !== "") clean[key] = value;
  }

  window.plausible?.(event, Object.keys(clean).length ? { props: clean } : undefined);
  window.gtag?.("event", event, clean);

  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", event, clean);
  }
}

export const analyticsEnabled = Boolean(
  process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN,
);
