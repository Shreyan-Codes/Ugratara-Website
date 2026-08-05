import type { NextConfig } from "next";

/**
 * Content Security Policy.
 *
 * Baseline policy shipped as response headers. `'unsafe-inline'` is required for
 * scripts because the App Router injects inline hydration payloads; the stricter
 * nonce-based alternative is documented in `docs/SECURITY.md` and can be enabled
 * through middleware when the site moves to fully dynamic rendering.
 */
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline' https://plausible.io https://www.googletagmanager.com https://challenges.cloudflare.com" +
    (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.sanity.io https://res.cloudinary.com https://images.unsplash.com",
  "font-src 'self' data:",
  "connect-src 'self' https://cdn.sanity.io https://plausible.io https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://challenges.cloudflare.com",
  // Interactive map embed on /contact. Replace with the provider you standardise on.
  "frame-src 'self' https://www.google.com https://maps.google.com https://www.openstreetmap.org https://challenges.cloudflare.com",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  // Pin the trace root to this project — the machine may have lockfiles above it.
  outputFileTracingRoot: __dirname,

  images: {
    // Modern formats first; the CDNs below cover the CMS options in docs/CMS.md.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600, 1920, 2560],
  },

  experimental: {
    optimizePackageImports: ["framer-motion"],
  },

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Fingerprinted build output is immutable.
        source: "/_next/static/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },

  async redirects() {
    // Central redirect map — extend as legacy URLs are retired.
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/our-services", destination: "/services", permanent: true },
      { source: "/our-projects", destination: "/projects", permanent: true },
      { source: "/hse", destination: "/safety-quality", permanent: true },
      { source: "/team", destination: "/leadership", permanent: true },
      { source: "/news", destination: "/insights", permanent: true },
    ];
  },
};

export default nextConfig;
