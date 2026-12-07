import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";
import { AdmissionsCta } from "@/components/sections/AdmissionsCta";
import { formatFcfa, getContent, specialtyLabel } from "@/content";
import { telHref } from "@/content/site";
import { format } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { resolveImage } from "@/lib/media";
import { getFees, getPole, getPoles } from "@/lib/repository";
import { pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return (await getPoles()).map((p) => ({ pole: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/formations/[pole]">): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const pole = await getPole((await params).pole);
  if (!pole) return {};
  return pageMetadata({
    locale,
    title: format(t.pole.metaTitle, { name: pole.name }),
    description: format(t.pole.metaDescription, { name: pole.name, summary: pole.summary }),
    path: `/formations/${pole.slug}`,
  });
}

export default async function PolePage({ params }: PageProps<"/[lang]/formations/[pole]">) {
  const { pole: slug } = await params;
  const { locale, t, lp } = await getI18n();
  const { cycles: allCycles, site } = getContent(locale);
  const cycleName = (id: string) => allCycles.find((c) => c.id === id)?.name ?? id;
  const [pole, all, fees] = await Promise.all([getPole(slug), getPoles(), getFees()]);
  if (!pole) notFound();

  const idx = all.findIndex((p) => p.slug === pole.slug);
  const prev = all[idx - 1];
  const next = all[idx + 1];
  const image = resolveImage(pole.image, pole.shortName, format(t.home.poles.imageAlt, { name: pole.name }), locale);
  const poleCycles = allCycles.filter((c) => pole.cycles.includes(c.id));
  const tuition = fees.tuitionBtsHnd.filter((l) => l.poleSlugs.includes(pole.slug));
  const n = pole.specialties.length;

  return (
    <>
      <PageHero
        layout="full"
        image={image}
        eyebrow={format(t.pole.eyebrow, { n: `0${pole.number}` })}
        title={pole.name}
        intro={pole.summary}
        crumbs={[
          { name: t.nav.formations, path: "/formations" },
          { name: pole.shortName, path: `/formations/${pole.slug}` },
        ]}
      />

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_340px]">
          <div>
            <p className="eyebrow text-brass">
              {n} {n > 1 ? t.common.specialties : t.common.specialty} · {pole.cycles.map(cycleName).join(" · ")}
            </p>
            {n > 0 ? (
              <ul className="mt-8 border-t border-ink/10">
                {pole.specialties.map((s, i) => (
                  <Reveal as="li" key={s.slug} delay={i * 0.05}>
                    <Link href={lp(`/formations/${pole.slug}/${s.slug}`)} className="group grid gap-2 border-b border-ink/10 py-6 md:grid-cols-[1fr_auto] md:items-center">
                      <div>
                        <h2 className="font-display text-[1.7rem] leading-tight text-ink">
                          <span className="link-underline">{specialtyLabel(s)}</span>
                        </h2>
                        <p className="mt-2 text-xs text-ink/60">{s.cycles.map(cycleName).join(" · ")}</p>
                      </div>
                      <ArrowUpRight className="size-5 text-brass transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </Reveal>
                ))}
              </ul>
            ) : (
              <div className="mt-8 border-t border-ink/10 pt-10">
                <p className="max-w-2xl font-display text-[clamp(1.7rem,2.6vw,2.3rem)] leading-snug text-ink">{t.pole.emptyTitle}</p>
                <Pending className="mt-8 max-w-2xl">{t.pole.emptyText}</Pending>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:pt-12">
            <div className="border border-ink/10 p-8">
              <p className="eyebrow text-brass">{t.pole.cyclesTitle}</p>
              <ul className="mt-5 divide-y divide-ink/10">
                {poleCycles.map((c) => (
                  <li key={c.id} className="py-4 first:pt-0">
                    <p className="flex items-baseline justify-between gap-3">
                      <span className="font-display text-xl text-ink">{c.name}</span>
                      {c.duration && <span className="shrink-0 text-sm text-muted">{c.duration}</span>}
                    </p>
                    {c.admissionRequirements[0] && <p className="mt-1 text-sm leading-relaxed text-muted">{c.admissionRequirements[0]}</p>}
                  </li>
                ))}
              </ul>
            </div>
            {tuition.length > 0 && (
              <div className="bg-ink p-8 text-white">
                <p className="eyebrow text-brass-soft">{t.pole.feesTitle}</p>
                <p className="mt-4 flex items-baseline justify-between text-sm text-white/65">
                  {t.fees.registration} <span className="font-display text-xl text-white">{formatFcfa(fees.registration, locale)}</span>
                </p>
                <ul className="mt-3 space-y-3 border-t border-white/15 pt-3">
                  {tuition.map((l) => (
                    <li key={l.id} className="text-sm">
                      <span className="block text-white/60">{l.label}</span>
                      <span className="font-display text-2xl">{formatFcfa(l.annualFee, locale)}</span>
                      <span className="text-white/60"> {t.fees.perYear}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-white/55">{fees.notes[0]}</p>
              </div>
            )}
            <div className="border border-ink/10 bg-ivory p-8">
              <p className="font-display text-2xl text-ink">{t.pole.guidanceTitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t.pole.guidanceText}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {site.phones.map((p) => (
                  <li key={p}>
                    <a href={telHref(p)} className="font-semibold text-ink hover:text-brass">
                      {p}
                    </a>
                  </li>
                ))}
              </ul>
              <ButtonLink href={lp("/contact#formulaire")} variant="dark" className="mt-8 w-full">
                {t.pole.ask}
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>

      <nav aria-label={t.pole.otherPoles} className="border-t border-ink/10">
        <div className="container-x grid md:grid-cols-2">
          {prev ? (
            <Link href={lp(`/formations/${prev.slug}`)} className="group flex flex-col gap-3 border-ink/10 py-12 md:border-r md:pr-10">
              <span className="eyebrow inline-flex items-center gap-2 text-muted">
                <ArrowLeft className="size-3.5" /> {t.pole.prev}
              </span>
              <span className="font-display text-3xl text-ink group-hover:text-brass">{prev.name}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={lp(`/formations/${next.slug}`)} className="group flex flex-col items-end gap-3 py-12 text-right md:pl-10">
              <span className="eyebrow inline-flex items-center gap-2 text-muted">
                {t.pole.next} <ArrowRight className="size-3.5" />
              </span>
              <span className="font-display text-3xl text-ink group-hover:text-brass">{next.name}</span>
            </Link>
          )}
        </div>
      </nav>

      <AdmissionsCta />
    </>
  );
}
