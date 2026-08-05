import type { Metadata, Viewport } from "next";
import { Barlow_Semi_Condensed, Source_Sans_3 } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { Analytics } from "@/components/layout/Analytics";
import { JsonLd } from "@/components/ui/Primitives";
import { site } from "@/content/site";
import { localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/seo";

/**
 * Fonts are self-hosted by next/font at build time — no runtime request to a
 * third-party font CDN, no render-blocking stylesheet, and no layout shift.
 */
const display = Barlow_Semi_Condensed({
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
  weight: ["500", "600", "700"],
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Construction, Engineering & Infrastructure in Nepal`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "construction company in Nepal",
    "infrastructure company in Nepal",
    "civil engineering contractor",
    "road construction company",
    "bridge construction contractor",
    "hydropower construction company",
    "commercial building contractor",
    "EPC contractor",
    "infrastructure development company",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  formatDetection: { telephone: true, address: false, email: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: site.url,
    title: `${site.name} — Engineering Progress. Building the Future.`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Engineering Progress. Building the Future.`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#fff9ed",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const rootSchemas: object[] = [organizationSchema(), websiteSchema()];
  if (!site.showPlaceholderTags) rootSchemas.push(localBusinessSchema());

  return (
    <html lang="en-NP" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only z-[100] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:bg-bone focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>

        <Header />

        <main id="main" tabIndex={-1}>
          {children}
        </main>

        <Footer />
        <CookieConsent />
        <Analytics />

        <JsonLd data={rootSchemas} />
      </body>
    </html>
  );
}
