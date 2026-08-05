"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { hasAnalyticsConsent } from "./CookieConsent";

/**
 * Analytics loader.
 *
 * Nothing is requested until (a) a provider is configured and (b) the visitor
 * has granted consent. Plausible is preferred — it is cookieless and does not
 * require a banner in most jurisdictions; GA4 is supported for organisations
 * that require it. Event names are defined in `lib/analytics.ts`.
 */
export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const check = () => setConsented(hasAnalyticsConsent());
    check();
    window.addEventListener("ug:consent-granted", check);
    return () => window.removeEventListener("ug:consent-granted", check);
  }, []);

  if (!consented) return null;

  return (
    <>
      {plausibleDomain && (
        <Script
          strategy="afterInteractive"
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
        />
      )}

      {gaId && (
        <>
          <Script
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
    </>
  );
}
