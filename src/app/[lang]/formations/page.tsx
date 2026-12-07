import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";
import { AdmissionsCta } from "@/components/sections/AdmissionsCta";
import { FormationsExplorer } from "@/components/sections/FormationsExplorer";
import { getContent } from "@/content";
import { format } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { getPoles } from "@/lib/repository";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, title: t.formations.metaTitle, description: t.formations.metaDescription, path: "/formations" });
}

export default async function FormationsPage() {
  const { locale, t, lp } = await getI18n();
  const { cycles } = getContent(locale);
  const poles = await getPoles();
  const total = poles.reduce((n, p) => n + p.specialties.length, 0);

  return (
    <>
      <PageHero
        eyebrow={t.formations.eyebrow}
        title={t.formations.title}
        intro={t.formations.intro}
        crumbs={[{ name: t.nav.formations, path: "/formations" }]}
      >
        <Reveal delay={0.4} className="mt-14 grid max-w-5xl grid-cols-2 border-t border-white/15 lg:grid-cols-4">
          {cycles.map((c, i) => (
            // Lien classique (rechargement) : le filtre lit le cycle dans l'URL à l'affichage.
            <a
              key={c.id}
              href={lp(`/formations?cycle=${c.id}#specialites`)}
              aria-label={format(t.formations.cycleAria, { name: c.name })}
              className={`group block py-6 pr-4 transition-colors hover:text-brass-soft ${i % 2 ? "border-l border-white/15 pl-5" : ""} ${i > 0 ? "lg:border-l lg:pl-6" : ""} ${i > 1 ? "border-t border-white/15 lg:border-t-0" : ""}`}
            >
              <p className="font-display text-2xl md:text-3xl">{c.name}</p>
              <p className="eyebrow mt-2 text-brass-soft">{[c.level, c.duration].filter(Boolean).join(" · ") || t.formations.legalStudies}</p>
              {c.objective && <p className="mt-3 hidden max-w-xs text-sm leading-relaxed text-white/60 md:block">{c.objective}</p>}
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50 group-hover:text-brass-soft">{t.common.seeSpecialties} →</p>
            </a>
          ))}
        </Reveal>
      </PageHero>

      <section id="specialites" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-x">
          {total === 0 && <Pending className="mb-14 max-w-3xl">{t.formations.pendingList}</Pending>}
          <Suspense>
            <FormationsExplorer poles={poles} cycles={cycles} />
          </Suspense>
        </div>
      </section>

      <AdmissionsCta />
    </>
  );
}
