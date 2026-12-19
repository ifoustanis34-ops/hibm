import type { Metadata } from "next";
import { localeNames, localizePath, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getContent } from "@/content";

/**
 * Adresse publique du site (canonical, sitemap, hreflang, données structurées).
 * En production, le domaine officiel est utilisé par défaut : un serveur sans .env.production
 * ne doit jamais annoncer « localhost » à Google.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? "https://hibm-university.com" : "http://localhost:3000")
).replace(/\/$/, "");

/** Identifiant unique de l'établissement dans les données structurées (référencé par Course, Article…). */
export const ORG_ID = `${siteUrl}/#organisation`;
const LOGO = "/images/logo/logo.jpg";
/** Image de partage par défaut : façade réelle du campus. */
const DEFAULT_SHARE_IMAGE = "/images/campus/batiment-principal.jpg";

/** Longueur affichée par Google : ~155-160 caractères. Coupe proprement au dernier mot. */
export function clipDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.—–-]+$/, "")}…`;
}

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
  description = clipDescription(description);
  const ogImage = image ?? DEFAULT_SHARE_IMAGE;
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
      images: [{ url: ogImage, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title: `${title} · ${site.name}`, description, images: [ogImage] },
  };
}

/** Données structurées de l'établissement (schema.org). Uniquement des informations publiées sur le site. */
export function organizationJsonLd(locale: Locale) {
  const { site } = getContent(locale);
  const other = getContent(locale === "fr" ? "en" : "fr").site;
  return {
    "@context": "https://schema.org",
    // CollegeOrUniversity est un sous-type d'EducationalOrganization (et d'Organization).
    "@type": "CollegeOrUniversity",
    "@id": ORG_ID,
    name: site.name,
    alternateName: [site.shortName, site.fullName, other.name, `${site.shortName} ${site.address.city}`],
    url: `${siteUrl}/`,
    logo: { "@type": "ImageObject", url: `${siteUrl}${LOGO}`, width: 231, height: 252 },
    image: `${siteUrl}${DEFAULT_SHARE_IMAGE}`,
    description: getDictionary(locale).meta.description,
    email: site.email,
    telephone: site.phones[0],
    contactPoint: site.phones.map((telephone) => ({
      "@type": "ContactPoint",
      telephone,
      contactType: "admissions",
      areaServed: "CM",
      availableLanguage: ["French", "English"],
    })),
    slogan: site.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.district}, ${site.address.street}`,
      addressLocality: site.address.city,
      addressRegion: "Centre",
      addressCountry: site.address.countryCode,
    },
    areaServed: [
      { "@type": "City", name: "Yaoundé" },
      { "@type": "Country", name: "Cameroun" },
    ],
    knowsLanguage: ["fr", "en"],
    // Réseaux sociaux officiels (src/content/site.ts → social), dès qu'ils sont renseignés.
    ...(Object.values(site.social).length ? { sameAs: Object.values(site.social) } : {}),
  };
}

/** Site officiel (permet à Google d'afficher « HIBM » comme nom du site dans les résultats). */
export function websiteJsonLd(locale: Locale) {
  const { site } = getContent(locale);
  const other = getContent(locale === "fr" ? "en" : "fr").site;
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#site`,
    name: site.name,
    alternateName: [site.shortName, site.fullName, other.name],
    url: `${siteUrl}/`,
    inLanguage: ["fr", "en"],
    publisher: { "@id": ORG_ID },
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
