import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Gallery } from "@/components/ui/Gallery";
import { Reveal } from "@/components/ui/Reveal";
import { AdmissionsCta } from "@/components/sections/AdmissionsCta";
import { getContent } from "@/content";
import { getI18n } from "@/i18n/server";
import { resolveImage } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, title: t.vie.metaTitle, description: t.vie.metaDescription, path: "/vie-universitaire" });
}

export default async function VieUniversitairePage() {
  const { locale, t } = await getI18n();
  const { gallery, galleryCategories } = getContent(locale);
  const V = t.vie;
  const hero = resolveImage("/images/etudiants/vie-universitaire", V.heroLabel, V.heroAlt, locale);
  const items = gallery.map((g) => ({ id: g.id, category: g.category, asset: resolveImage(g.image, g.label, `${g.label} — HIBM`, locale) }));

  return (
    <>
      <PageHero
        layout="full"
        image={hero}
        eyebrow={t.nav.vie}
        title={V.title}
        intro={V.intro}
        crumbs={[{ name: t.nav.vie, path: "/vie-universitaire" }]}
      />

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <Reveal>
            <p className="font-display text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.15] text-ink">
              {V.leadA}
              <em className="text-brass">{V.leadEm}</em>
              {V.leadB}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-muted">{V.year}</p>
            <ol className="mt-6 columns-1 gap-8 sm:columns-2">
              {galleryCategories.map((c, i) => (
                <li key={c} className="mb-3 flex break-inside-avoid items-baseline gap-3 border-b border-ink/10 pb-3">
                  <span className="font-display text-sm italic text-brass">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-ink">{c}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-24 text-white md:py-32" aria-label={V.galleryAria}>
        <div className="container-x">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="h-section">{V.galleryTitle}</h2>
            <p className="max-w-sm text-sm text-white/60">{V.galleryHint}</p>
          </div>
          <Gallery items={items} filterable tone="dark" />
        </div>
      </section>

      <AdmissionsCta />
    </>
  );
}
