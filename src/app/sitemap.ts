import type { MetadataRoute } from "next";
import { locales, localizePath } from "@/i18n/config";
import { getArticles, getPoles } from "@/lib/repository";
import { siteUrl } from "@/lib/seo";

/** Plan du site bilingue : chaque page en français et en anglais, avec ses équivalents (hreflang). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [poles, articles] = await Promise.all([getPoles("fr"), getArticles("fr")]);
  const now = new Date();
  const pages: { path: string; priority: number; lastModified?: Date; changeFrequency?: "monthly" }[] = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    { path: "/institut", priority: 0.8, changeFrequency: "monthly" },
    { path: "/formations", priority: 0.9, changeFrequency: "monthly" },
    { path: "/admissions", priority: 0.9, changeFrequency: "monthly" },
    { path: "/admissions/inscription", priority: 0.9, changeFrequency: "monthly" },
    { path: "/vie-universitaire", priority: 0.6, changeFrequency: "monthly" },
    { path: "/actualites", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    ...poles.map((p) => ({ path: `/formations/${p.slug}`, priority: 0.8 })),
    ...poles.flatMap((p) => p.specialties.map((s) => ({ path: `/formations/${p.slug}/${s.slug}`, priority: 0.7 }))),
    ...articles.map((a) => ({ path: `/actualites/${a.slug}`, priority: 0.5, lastModified: new Date(a.publishedAt) })),
  ];
  const url = (path: string, l: (typeof locales)[number]) => `${siteUrl}${localizePath(path, l) === "/" ? "" : localizePath(path, l)}`;
  return pages.flatMap((p) =>
    locales.map((l) => ({
      url: url(p.path, l),
      lastModified: p.lastModified ?? now,
      ...(p.changeFrequency ? { changeFrequency: p.changeFrequency } : {}),
      priority: p.priority,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, url(p.path, x)])) },
    })),
  );
}
