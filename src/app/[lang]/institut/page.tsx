import type { Metadata } from "next";
import { Landmark, ScrollText } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AdmissionsCta } from "@/components/sections/AdmissionsCta";
import { PersonCard } from "@/components/sections/PersonCard";
import { PartnersRow, TutellesGrid } from "@/components/sections/Tutelles";
import { getContent } from "@/content";
import { getI18n } from "@/i18n/server";
import { resolveImage } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, title: t.institut.metaTitle, description: t.institut.metaDescription, path: "/institut" });
}

export default async function InstitutPage() {
  const { locale, t } = await getI18n();
  const { slots, decrees, institution, site } = getContent(locale);
  const I = t.institut;
  const hero = resolveImage(slots.institut.path, slots.institut.label, slots.institut.alt, locale);
  const promoter = institution.promoter;
  const promoterImg = resolveImage(promoter.image, I.promoterPortrait, promoter.name ?? I.promoterAlt, locale);
  const pillars = [
    { id: "vision", title: I.vision, value: institution.vision },
    { id: "mission", title: I.mission, value: institution.mission },
  ];

  return (
    <>
      <PageHero
        layout="split"
        image={hero}
        eyebrow={t.nav.institut}
        title={I.title}
        intro={site.promise}
        crumbs={[{ name: t.nav.institut, path: "/institut" }]}
      />

      {/* Présentation générale — composition éditoriale à colonne large */}
      <section className="py-24 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-[0.35fr_1fr]">
          <Reveal>
            <p className="eyebrow text-brass">{I.overview}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.2] text-ink">
              {I.leadA}
              <em>Higher Institute of Business and Management</em>
              {I.leadB}
            </p>
            <div className="mt-8 max-w-3xl space-y-5 text-[1.15rem] leading-[1.75] text-ink/85">
              {institution.presentation.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label={I.commitmentsAria}>
              {institution.commitments.map((c) => (
                <li key={c} className="border border-ink/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink/75">
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-12 grid gap-10 text-[1.04rem] leading-[1.85] text-body/80 md:grid-cols-2">
              <p>{I.teaching}</p>
              <p>{I.support}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Historique — frise */}
      <section className="bg-ivory py-24 md:py-32" aria-labelledby="historique">
        <div className="container-x">
          <SectionHeader eyebrow={I.historyEyebrow} title={<span id="historique">{I.historyTitle}</span>} />
          <ol className="relative mt-16 grid gap-0 border-t border-ink/15 md:grid-cols-3">
            {decrees.map((d, i) => (
              <Reveal as="li" key={d.id} delay={i * 0.1} className="relative border-b border-ink/10 py-10 md:border-b-0 md:border-r md:pr-10 md:[&:not(:first-child)]:pl-10">
                <span className="absolute -top-[5px] left-0 size-2.5 rounded-full bg-brass md:left-auto" aria-hidden />
                <p className="font-display text-7xl leading-none text-ink">{d.year}</p>
                <p className="mt-6 text-sm leading-relaxed text-muted">
                  {d.reference}
                  <br />
                  {I.datedPrefix} {d.date}
                </p>
              </Reveal>
            ))}
            <Reveal as="li" delay={0.2} className="py-10 md:pl-10">
              <p className="font-display text-7xl leading-none text-ink/25">2026</p>
              <p className="mt-6 text-sm leading-relaxed text-muted">{I.year2026}</p>
            </Reveal>
          </ol>
          {!institution.history ? (
            <Pending className="mt-12 max-w-2xl">{I.historyPending}</Pending>
          ) : (
            <p className="mt-12 max-w-3xl text-lg leading-relaxed text-body/80">{institution.history}</p>
          )}
        </div>
      </section>

      {/* Vision / Mission / Valeurs / Objectifs */}
      <section className="py-24 md:py-36">
        <div className="container-x">
          <SectionHeader eyebrow={I.projectEyebrow} title={I.projectTitle} />
          <div className="mt-16 grid border-t border-ink/10 md:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1} className="border-b border-ink/10 py-12 md:odd:border-r md:odd:pr-12 md:even:pl-12">
                <p className="font-display text-5xl italic text-brass">{p.title}</p>
                {p.value ? (
                  <p className="mt-6 text-lg leading-relaxed text-body/80">{p.value}</p>
                ) : (
                  <Pending className="mt-6">{I.officialPending}</Pending>
                )}
              </Reveal>
            ))}
          </div>
          <div className="mt-16 grid gap-16 lg:grid-cols-2">
            <Reveal>
              <h3 className="eyebrow text-brass">{I.valuesTitle}</h3>
              {institution.values.length ? (
                <ul className="mt-6 divide-y divide-ink/10">
                  {institution.values.map((v) => (
                    <li key={v.title} className="py-5">
                      <p className="font-display text-2xl text-ink">{v.title}</p>
                      {v.text && <p className="mt-1 text-muted">{v.text}</p>}
                    </li>
                  ))}
                </ul>
              ) : (
                <Pending className="mt-6">{I.valuesPending}</Pending>
              )}
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="eyebrow text-brass">{I.objectivesTitle}</h3>
              {institution.objectives.length ? (
                <ol className="mt-6 space-y-4">
                  {institution.objectives.map((o, i) => (
                    <li key={o} className="flex gap-4">
                      <span className="font-display text-xl italic text-brass">0{i + 1}</span>
                      <span className="text-body/80">{o}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <Pending className="mt-6">{I.objectivesPending}</Pending>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Message du promoteur — grand portrait */}
      <section className="overflow-hidden bg-ink text-white" aria-labelledby="promoteur">
        <div className="grid lg:grid-cols-2">
          <Reveal y={40} className="relative min-h-[520px] lg:min-h-[760px]">
            <Photo asset={promoterImg} dark sizes="(min-width:1024px) 50vw, 100vw" className="absolute inset-0" />
          </Reveal>
          <div className="flex items-center px-5 py-20 sm:px-8 lg:px-20">
            <div className="max-w-xl">
              <p className="eyebrow text-brass-soft">{I.promoterMessage}</p>
              <p className="mt-10 font-display text-[9rem] leading-[0.5] text-brass/60" aria-hidden>
                “
              </p>
              {promoter.message ? (
                <blockquote>
                  {promoter.message.split(/\n\s*\n/).map((para, i) =>
                    i === 0 ? (
                      <p key={i} className="font-display text-[clamp(1.5rem,2.3vw,2.1rem)] leading-[1.3]">
                        {para}
                      </p>
                    ) : (
                      <p key={i} className="mt-6 text-[1.05rem] leading-[1.8] text-white/75">
                        {para}
                      </p>
                    ),
                  )}
                </blockquote>
              ) : (
                <Pending tone="dark">{I.promoterPending}</Pending>
              )}
              <div className="mt-12 border-t border-white/15 pt-6">
                <p id="promoteur" className="font-display text-3xl">
                  {promoter.name ?? <span className="text-white/40">{I.promoterName}</span>}
                </p>
                <p className="eyebrow mt-2 text-white/55">{promoter.title}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Administration */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow={I.adminEyebrow} title={I.adminTitle} />
          <ul className="mt-14 grid max-w-4xl grid-cols-2 gap-5 md:gap-10">
            {institution.administration.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 0.08}>
                <PersonCard person={p} fallbackLabel={I.adminFallback} monogram />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Reconnaissance officielle & agréments */}
      <section className="bg-ivory py-24 md:py-36" aria-labelledby="reconnaissance">
        <div className="container-x grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader eyebrow={I.recognitionEyebrow} title={<span id="reconnaissance">{I.recognitionTitle}</span>} intro={I.recognitionIntro} />
          <ul className="min-w-0 space-y-5">
            {decrees.map((d, i) => (
              <Reveal as="li" key={d.id} delay={i * 0.1}>
                <article className="relative border border-ink/10 bg-white p-8 md:p-10">
                  <ScrollText className="absolute right-8 top-8 size-6 text-brass" strokeWidth={1.25} aria-hidden />
                  <p className="eyebrow text-muted">
                    {I.decree} · {d.date}
                  </p>
                  <p className="mt-5 [overflow-wrap:anywhere] font-display text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight text-ink">{d.reference}</p>
                  <p className="mt-3 text-sm text-muted">
                    {I.datedPrefix} {d.date}
                  </p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Tutelles académiques */}
      <section className="py-24 md:py-36" aria-labelledby="tutelles">
        <div className="container-x">
          <div className="mb-16 flex items-start gap-6">
            <Landmark className="mt-3 hidden size-8 text-brass md:block" strokeWidth={1.25} aria-hidden />
            <SectionHeader eyebrow={I.tutellesEyebrow} title={<span id="tutelles">{I.tutellesTitle}</span>} />
          </div>
          <TutellesGrid />
          <PartnersRow />
        </div>
      </section>

      <AdmissionsCta />
    </>
  );
}
