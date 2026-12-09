import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import {
  CampusLife,
  ContactPreview,
  Infrastructures,
  KeyFigures,
  NewsPreview,
  PolesShowcase,
  Presentation,
  TutellesSection,
  WhyHibm,
} from "@/components/home/Sections";
import { AdmissionsCta } from "@/components/sections/AdmissionsCta";
import { getContent } from "@/content";
import { getI18n } from "@/i18n/server";
import { resolveImage } from "@/lib/media";
import { getArticles, getKeyFigures, getPoles } from "@/lib/repository";
import { pageMetadata, websiteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    ...pageMetadata({ locale, title: t.home.metaTitle, description: t.home.metaDescription, path: "/" }),
    title: { absolute: t.home.metaAbsoluteTitle },
  };
}

export default async function HomePage() {
  const [poles, figures, articles] = await Promise.all([getPoles(), getKeyFigures(), getArticles()]);
  const { locale } = await getI18n();
  const { site, slots } = getContent(locale);
  const hero = resolveImage(slots.hero.path, slots.hero.label, slots.hero.alt, locale);

  return (
    <>
      <JsonLd data={websiteJsonLd(locale)} />
      <Hero image={hero} name={site.name} promise={site.promise} place={`${site.address.district} — ${site.address.city}`} />
      <Presentation />
      <KeyFigures figures={figures} />
      <PolesShowcase poles={poles} />
      <WhyHibm />
      <Infrastructures />
      <CampusLife />
      <TutellesSection />
      <AdmissionsCta index="08" />
      <NewsPreview articles={articles} />
      <ContactPreview />
    </>
  );
}
