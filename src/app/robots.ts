import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/** Tout le site est indexable ; seules les routes techniques (API) sont exclues. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
