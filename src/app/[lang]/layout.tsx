import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { EB_Garamond, Manrope } from "next/font/google";
import { Providers } from "@/components/layout/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Logo } from "@/components/layout/Logo";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { JsonLd } from "@/components/ui/JsonLd";
import { getContent } from "@/content";
import { format, isLocale, localeNames, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { languageAlternates, organizationJsonLd, siteUrl } from "@/lib/seo";
import "../globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const garamond = EB_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif-display",
  display: "swap",
});

/** Code fourni par Google Search Console (balise meta « google-site-verification »). */
const GOOGLE_SITE_VERIFICATION = "WIiRN3qYN-tgrLLlErK_50IC_wUtkVWVCHVVq3YG_Fw";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { site } = getContent(lang);
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: format(t.meta.defaultTitle, { name: site.name, fullName: site.fullName }), template: t.meta.titleTemplate },
    description: t.meta.description,
    keywords: t.meta.keywords,
    applicationName: site.name,
    authors: [{ name: site.name }],
    formatDetection: { telephone: true, email: true, address: true },
    alternates: { languages: languageAlternates("/") },
    openGraph: { siteName: site.name, locale: localeNames[lang].og, type: "website" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    // Validation Google Search Console (propriété https://hibm-university.com/). Ne pas supprimer : Google la revérifie.
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION || GOOGLE_SITE_VERIFICATION },
  };
}

export const viewport: Viewport = {
  themeColor: "#03214a",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={localeNames[lang].htmlLang} className={`${manrope.variable} ${garamond.variable}`}>
      <body>
        <JsonLd data={organizationJsonLd(lang)} />
        <Providers locale={lang} t={getDictionary(lang)}>
          <Navbar logoOnDark={<Logo tone="dark" />} logoOnLight={<Logo tone="light" />} />
          <main id="contenu">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
