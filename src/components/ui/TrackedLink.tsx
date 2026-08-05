"use client";

import { AnalyticsEvent, track, type AnalyticsEventName } from "@/lib/analytics";

/**
 * Anchor that reports an analytics event on activation. Used for tel:, mailto:
 * and file downloads, where there is no page view to attribute the intent to.
 */
export function TrackedLink({
  href,
  event,
  props,
  className,
  children,
  download,
  external,
  ...rest
}: {
  href: string;
  event: AnalyticsEventName;
  props?: Record<string, string>;
  className?: string;
  children: React.ReactNode;
  download?: boolean;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => track(event, props)}
      {...(download ? { download: "" } : {})}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

export function PhoneLink({
  phone,
  className,
  children,
}: {
  phone: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <TrackedLink
      href={`tel:${phone.replace(/\s/g, "")}`}
      event={AnalyticsEvent.PhoneLinkClicked}
      props={{ number: phone }}
      className={className}
    >
      {children ?? phone}
    </TrackedLink>
  );
}

export function EmailLink({
  email,
  className,
  children,
}: {
  email: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <TrackedLink
      href={`mailto:${email}`}
      event={AnalyticsEvent.EmailLinkClicked}
      props={{ address: email }}
      className={className}
    >
      {children ?? email}
    </TrackedLink>
  );
}
