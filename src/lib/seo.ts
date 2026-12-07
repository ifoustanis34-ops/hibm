import type { Metadata } from "next";
import { localeNames, localizePath, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getContent } from "@/content";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Liens hreflang : chaque page existe en français (sans préfixe) et en anglais (/en). */
export function languageAlternates(path: string) {
  return {
    ...Object.fromEntries(locales.map((l) => [localeNames[l].htmlLang, `${siteUrl}${localizePath(path, l)}`])),
    "x-default": `${siteUrl}${localizePath(path, "fr")}`,
  };
}

export function pageMetadata({
  locale,
  title,
  description,
  path,
  image,
  type = "website",
}: {
  locale: Locale;
  title: string;
  description: string;
  /** Chemin sans préfixe de langue (ex. /formations). */
  path: string;
  image?: string | null;
  type?: "website" | "article";
}): Metadata {
  const { site } = getContent(locale);
  const url = `${siteUrl}${localizePath(path, locale)}`;
  return {
    title,
    description,
    keywords: getDictionary(locale).meta.keywords,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title: `${title} · ${site.name}`,
      description,
      url,
      type,
      siteName: site.name,
      locale: localeNames[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeNames[l].og),
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: "summary_large_image", title: `${title} · ${site.name}`, description },
  };
}

/** Données structurées de l'établissement (schema.org). */
export function organizationJsonLd(locale: Locale) {
  const { site } = getContent(locale);
  return {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    "@id": `${siteUrl}/#organisation`,
    name: site.name,
    alternateName: [site.shortName, site.fullName, getContent(locale === "fr" ? "en" : "fr").site.name],
    url: `${siteUrl}${localizePath("/", locale)}`,
    email: site.email,
    telephone: site.phones,
    slogan: site.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: `${site.address.district}, ${site.address.city}`,
      addressRegion: "Centre",
      addressCountry: site.address.countryCode,
    },
    areaServed: { "@type": "City", name: "Yaoundé" },
    knowsLanguage: ["fr", "en"],
    inLanguage: localeNames[locale].htmlLang,
  };
}

/** Fil d'Ariane schema.org ; `path` déjà localisé. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteUrl}${it.path}`,
    })),
  };
}
