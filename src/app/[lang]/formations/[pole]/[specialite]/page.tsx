import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";
import { AdmissionsCta } from "@/components/sections/AdmissionsCta";
import { formatFcfa, getContent, specialtyLabel } from "@/content";
import { format, localizePath } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { getFees, getPoles, getSpecialty } from "@/lib/repository";
import { ORG_ID, pageMetadata, siteUrl } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  const poles = await getPoles();
  return poles.flatMap((p) => p.specialties.map((s) => ({ pole: p.slug, specialite: s.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/formations/[pole]/[specialite]">): Promise<Metadata> {
  const { pole, specialite } = await params;
  const { locale, t } = await getI18n();
  const { cycles } = getContent(locale);
  const data = await getSpecialty(pole, specialite);
  if (!data) return {};
  const { specialty: s } = data;
  const levels = s.cycles.map((id) => cycles.find((c) => c.id === id)?.name ?? id).join(", ");
  // Titre court (BTS / HND, Licence, Master) pour rester lisible dans les résultats Google.
  const short = s.cycles.map((id) => t.specialty.cycleShort[id] ?? id).join(", ");
  return pageMetadata({
    locale,
    title: format(t.specialty.metaTitle, { name: specialtyLabel(s), levels: short }),
    description: format(t.specialty.metaDescription, { name: specialtyLabel(s), levels }),
    path: `/formations/${pole}/${specialite}`,
  });
}

export default async function SpecialtyPage({ params }: PageProps<"/[lang]/formations/[pole]/[specialite]">) {
  const { pole: poleSlug, specialite } = await params;
  const { locale, t, lp } = await getI18n();
  const { cycles, site } = getContent(locale);
  const [data, fees] = await Promise.all([getSpecialty(poleSlug, specialite), getFees()]);
  if (!data) notFound();
  const { pole, specialty: s } = data;
  const offered = cycles.filter((c) => s.cycles.includes(c.id));
  const isCapacite = s.cycles.includes("capacite");
  const tuition = isCapacite
    ? fees.tuitionBtsHnd.filter((l) => l.id === "capacite")
    : s.cycles.includes("bts-hnd")
      ? fees.tuitionBtsHnd.filter((l) => l.poleSlugs.includes(pole.slug) && l.id !== "capacite")
      : [];
  const siblings = pole.specialties.filter((x) => x.slug !== s.slug);
  const poleLabel = format(t.pole.label, { n: `0${pole.number}` });

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: specialtyLabel(s),
          description: `${specialtyLabel(s)} — ${offered.map((c) => c.name).join(", ")}. ${pole.name}. ${site.name}, ${site.address.district}, ${site.address.city}.`,
          url: `${siteUrl}${localizePath(`/formations/${pole.slug}/${s.slug}`, locale)}`,
          provider: { "@type": "CollegeOrUniversity", "@id": ORG_ID, name: site.name, url: `${siteUrl}/` },
          educationalCredentialAwarded: offered.map((c) => c.name).join(", "),
          inLanguage: ["fr", "en"],
        }}
      />
      <PageHero
        eyebrow={`${poleLabel} · ${pole.name}`}
        title={specialtyLabel(s)}
        crumbs={[
          { name: t.nav.formations, path: "/formations" },
          { name: pole.shortName, path: `/formations/${pole.slug}` },
          { name: s.name, path: `/formations/${pole.slug}/${s.slug}` },
        ]}
      >
        <Reveal delay={0.35} className="mt-10 flex flex-wrap gap-2">
          {offered.map((c) => (
            <span key={c.id} className="border border-white/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/85">
              {c.name}
            </span>
          ))}
        </Reveal>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_320px]">
          <div className="max-w-3xl">
            {s.presentation && (
              <Reveal className="prose-hibm mb-14">
                <h2>{t.specialty.presentation}</h2>
                <p>{s.presentation}</p>
              </Reveal>
            )}

            <Reveal>
              <h2 className="font-display text-3xl text-ink">{t.specialty.cyclesTitle}</h2>
              <div className="mt-8 grid gap-px overflow-hidden border border-ink/10 bg-ink/10">
                {offered.map((c) => (
                  <div key={c.id} className="grid gap-4 bg-paper p-6 md:grid-cols-[1fr_1.4fr_auto] md:items-baseline md:p-8">
                    <div>
                      <p className="font-display text-2xl text-ink">{c.name}</p>
                      {c.englishName && <p className="mt-1 text-sm italic text-muted">{c.englishName}</p>}
                    </div>
                    <div className="text-sm leading-relaxed text-body/80">
                      <span className="eyebrow block text-muted">{t.common.admission}</span>
                      {c.admissionRequirements.length ? c.admissionRequirements.join(" ; ") : t.common.admissionBySecretariat}
                    </div>
                    <div className="text-sm md:text-right">
                      <span className="eyebrow block text-muted">{t.common.duration}</span>
                      <span className="font-display text-2xl text-ink">{c.duration ?? "—"}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {s.objectives?.length ? (
              <Reveal className="prose-hibm mt-14">
                <h2>{t.specialty.objectives}</h2>
                <ul>{s.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
              </Reveal>
            ) : null}
            {s.careers?.length ? (
              <Reveal className="prose-hibm mt-10">
                <h2>{t.specialty.careers}</h2>
                <ul>{s.careers.map((c) => <li key={c}>{c}</li>)}</ul>
              </Reveal>
            ) : null}
            {!s.objectives?.length && !s.careers?.length && <Pending className="mt-12">{t.specialty.pending}</Pending>}

            {siblings.length > 0 && (
              <div className="mt-20 border-t border-ink/10 pt-10">
                <p className="eyebrow text-brass">{t.specialty.samePole}</p>
                <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                  {siblings.map((x) => (
                    <li key={x.slug}>
                      <Link href={lp(`/formations/${pole.slug}/${x.slug}`)} className="group flex items-center justify-between gap-3 border-b border-ink/10 py-3 text-sm text-ink">
                        <span className="link-underline">{specialtyLabel(x)}</span>
                        <ArrowUpRight className="size-4 shrink-0 text-brass" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            {tuition.length > 0 && (
              <div className="border border-ink/10 bg-ivory p-8">
                <p className="eyebrow text-brass">{isCapacite ? t.specialty.feesCapacite : t.specialty.feesBts}</p>
                <p className="mt-4 flex items-baseline justify-between text-sm text-muted">
                  {t.fees.registration} <span className="font-display text-xl text-ink">{formatFcfa(fees.registration, locale)}</span>
                </p>
                <ul className="mt-3 space-y-3 border-t border-ink/10 pt-3">
                  {tuition.map((l) => (
                    <li key={l.id} className="text-sm">
                      <span className="block text-muted">{l.label}</span>
                      <span className="font-display text-2xl text-ink">{formatFcfa(l.annualFee, locale)}</span>
                      <span className="text-muted"> {t.fees.perYear}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-muted">{fees.notes[0]}</p>
              </div>
            )}
            <div className="bg-ink p-8 text-white">
              <p className="font-display text-2xl">{t.specialty.joinTitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{t.specialty.joinText}</p>
              <ButtonLink href={lp("/admissions#procedure")} className="mt-8 w-full">
                {t.specialty.procedure}
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>
      <AdmissionsCta />
    </>
  );
}
