import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Route handlers only — nothing here has a rendered representation.
        //
        // `/thank-you` is deliberately NOT disallowed. It carries `noindex` in
        // its metadata, and a crawler blocked by robots.txt can never read that
        // directive: the URL then stays eligible for a bare, snippet-less
        // listing. Allowing the crawl is what actually removes it from results.
        disallow: ["/api/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
