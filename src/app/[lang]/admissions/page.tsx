import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ClipboardList, Info, ListOrdered, MessageCircleQuestion, Wallet } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { DocumentsChecklist } from "@/components/sections/DocumentsChecklist";
import { formatFcfa, getContent } from "@/content";
import { telHref, whatsappHref } from "@/content/site";
import { format } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { getFees } from "@/lib/repository";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, title: t.admissions.metaTitle, description: t.admissions.metaDescription, path: "/admissions" });
}

export default async function AdmissionsPage() {
  const { locale, t, lp } = await getI18n();
  const { poles, cycles, admissions, site } = getContent(locale);
  const fees = await getFees();
  const a = t.admissions;
  const specialtiesCount = poles.reduce((n, p) => n + p.specialties.length, 0);
  const specialtiesLink = (cycleId: string) => {
    const n = poles.flatMap((p) => p.specialties).filter((s) => s.cycles.includes(cycleId as never)).length;
    return n > 1 ? format(t.common.seeSpecialtiesCount, { n }) : t.common.seeSpecialty;
  };
  const [whole, unit] = [formatFcfa(fees.registration, locale).replace(/\s?FCFA$/, ""), "FCFA"];

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} intro={a.intro} crumbs={[{ name: t.nav.admissions, path: "/admissions" }]}>
        <Reveal delay={0.45} className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={lp("/contact")} variant="primary">
            {t.common.apply}
          </ButtonLink>
          <ButtonLink href="#frais" variant="outline-light">
            {t.common.seeFees}
          </ButtonLink>
        </Reveal>
      </PageHero>

      {/* Information importante */}
      <section className="border-b border-ink/10 bg-brass/10">
        <div className="container-x flex flex-col gap-4 py-8 md:flex-row md:items-center">
          <Info className="size-6 shrink-0 text-brass" strokeWidth={1.5} aria-hidden />
          <p className="text-[0.98rem] leading-relaxed text-ink">
            <strong>{admissions.opening}</strong> {format(a.banner, { address: site.address.full })}
          </p>
        </div>
      </section>

      {/* Cycles */}
      <section className="py-24 md:py-32" aria-labelledby="cycles">
        <div className="container-x">
          <SectionHeader
            eyebrow={a.cyclesEyebrow}
            title={<span id="cycles">{a.cyclesTitle}</span>}
            intro={format(a.cyclesIntro, { n: specialtiesCount })}
          />
          <ol className="mt-16 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 md:grid-cols-2 xl:grid-cols-4">
            {cycles.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 0.1} className="flex flex-col bg-paper p-8 md:p-10">
                <p className="font-display text-xl italic text-brass">0{i + 1}</p>
                <h3 className="mt-8 font-display text-[2.2rem] leading-none text-ink">{c.name}</h3>
                {c.englishName && <p className="mt-2 text-sm italic text-muted">{c.englishName}</p>}
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink/10 pt-5">
                  <div>
                    <dt className="eyebrow text-muted">{t.common.duration}</dt>
                    <dd className="mt-1 font-display text-2xl text-ink">{c.duration ?? "—"}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-muted">{t.common.level}</dt>
                    <dd className="mt-1 font-display text-2xl text-ink">{c.level ?? "—"}</dd>
                  </div>
                </dl>
                {c.diploma && (
                  <p className="mt-5 text-sm leading-relaxed text-body/75">
                    <span className="eyebrow mr-2 text-muted">{t.common.diploma}</span>
                    {c.diploma}
                  </p>
                )}
                {c.objective && (
                  <p className="mt-4 border-l-2 border-brass pl-4 text-[0.95rem] leading-relaxed text-ink">{c.objective}</p>
                )}
                {c.description && <p className="mt-5 text-sm leading-relaxed text-body/75">{c.description}</p>}
                <div className="mt-8 flex-1 border-t border-ink/10 pt-6">
                  <p className="eyebrow text-ink">{t.common.admission}</p>
                  {c.admissionRequirements.length ? (
                    <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-body/85">
                      {c.admissionRequirements.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm leading-relaxed text-muted">{t.common.admissionBySecretariat}</p>
                  )}
                </div>
                <Link
                  href={lp(`/formations?cycle=${c.id}`)}
                  className="group mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                >
                  <span className="link-underline">{specialtiesLink(c.id)}</span>
                  <ArrowUpRight className="size-4 text-brass transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Procédure */}
      <section id="procedure" className="scroll-mt-24 bg-ink py-24 text-white md:py-32" aria-labelledby="procedure-title">
        <div className="container-x">
          <SectionHeader tone="dark" eyebrow={a.procedureEyebrow} title={<span id="procedure-title">{a.procedureTitle}</span>} />
          <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {a.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.1} className="relative lg:pr-10">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-brass-soft font-display text-xl text-brass-soft">
                    {i + 1}
                  </span>
                  {i < a.steps.length - 1 && <span className="hidden h-px flex-1 bg-white/15 lg:block" aria-hidden />}
                </div>
                <h3 className="mt-8 font-display text-[1.75rem] leading-tight">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{format(s.text, { fee: formatFcfa(fees.registration, locale) })}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-20 grid gap-12 border-t border-white/15 pt-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <ClipboardList className="size-8 text-brass-soft" strokeWidth={1.25} aria-hidden />
              <h3 id="pieces" className="mt-6 font-display text-4xl">{a.documentsTitle}</h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">{a.documentsHint}</p>
              <div className="mt-8 flex items-start gap-4 border-l-2 border-brass pl-5">
                <ListOrdered className="mt-0.5 size-5 shrink-0 text-brass-soft" strokeWidth={1.5} aria-hidden />
                <p className="text-sm leading-relaxed text-white/80">
                  {a.threeChoicesA}<strong className="text-white">{a.threeChoicesStrong}</strong>{a.threeChoicesB}
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href={telHref(site.phones[0])} variant="primary">
                  {a.callSecretariat}
                </ButtonLink>
                <a
                  href={whatsappHref(site.whatsapp, t.whatsapp.messageAdmissions)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 border border-white/30 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] hover:border-white"
                >
                  <WhatsAppIcon className="size-4" /> {t.common.whatsapp}
                </a>
              </div>
            </div>
            <DocumentsChecklist items={admissions.documents} />
          </div>
          <div className="mt-14 flex flex-col gap-4 border border-white/15 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
            <p className="text-sm leading-relaxed text-white/75">
              <strong className="text-white">{a.saveTimeStrong}</strong> {a.saveTime}
            </p>
            <ButtonLink href={lp("/admissions/inscription")} variant="outline-light" className="shrink-0">
              {a.preRegistration}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Frais */}
      <section id="frais" className="scroll-mt-24 py-24 md:py-32" aria-labelledby="frais-title">
        <div className="container-x">
          <SectionHeader eyebrow={a.feesEyebrow} title={<span id="frais-title">{a.feesTitle}</span>} intro={a.feesIntro} />

          <div className="mt-16 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal className="flex flex-col justify-between bg-ink p-10 text-white md:p-12">
              <div>
                <p className="eyebrow text-brass-soft">{a.registrationAll}</p>
                <p className="mt-10 font-display text-[clamp(4rem,8vw,6.5rem)] leading-none">
                  {whole}
                  <span className="ml-3 align-top font-sans text-lg font-semibold tracking-wide text-white/60">{unit}</span>
                </p>
              </div>
              <p className="mt-10 border-t border-white/15 pt-6 text-[1.05rem] leading-relaxed text-white/85">{fees.notes[0]}</p>
            </Reveal>

            <Reveal delay={0.1} className="border border-ink/10 bg-white">
              <table className="w-full text-left">
                <caption className="border-b border-ink/10 px-5 py-5 text-left md:px-8">
                  <span className="eyebrow text-brass">{a.tuitionCaption}</span>
                </caption>
                <thead className="sr-only sm:table-header-group">
                  <tr className="border-b border-ink/10 text-[11px] uppercase tracking-[0.14em] text-muted">
                    <th scope="col" className="px-5 py-4 font-semibold md:px-8">{a.colPrograms}</th>
                    <th scope="col" className="hidden px-3 py-4 text-right font-semibold sm:table-cell">{t.fees.registration}</th>
                    <th scope="col" className="px-5 py-4 text-right font-semibold md:px-8">{a.colTuition}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {fees.tuitionBtsHnd.map((l) => (
                    <tr key={l.id} className="align-top">
                      <th scope="row" className="px-5 py-5 text-[0.95rem] font-medium leading-snug text-ink md:px-8">
                        {l.label}
                        <span className="mt-1 block text-xs font-normal text-muted sm:hidden">
                          {t.fees.registration} : {formatFcfa(l.registration, locale)}
                        </span>
                      </th>
                      <td className="hidden whitespace-nowrap px-3 py-5 text-right text-sm text-muted sm:table-cell">{formatFcfa(l.registration, locale)}</td>
                      <td className="whitespace-nowrap px-5 py-5 text-right font-display text-xl text-ink md:px-8 md:text-2xl">{formatFcfa(l.annualFee, locale)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>

          <div className="mt-14 border-t border-ink/10 pt-8">
            <p className="eyebrow text-muted">{a.higherTitle}</p>
            <p className="mt-3 max-w-3xl text-body/80">{a.higherText}</p>
          </div>
        </div>
      </section>

      {/* Financement */}
      <section className="bg-ivory py-24 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <Wallet className="size-10 text-brass" strokeWidth={1.25} aria-hidden />
            <h2 className="h-section mt-8 text-ink">{a.financeTitle}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead text-muted">{a.financeText}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={lp("/contact#formulaire")} variant="dark">
                {t.common.contactAdmissions}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Brochure de la rentrée (affiches officielles, image entière, clic = taille réelle) */}
      <section className="py-24 md:py-28" aria-labelledby="brochure-title">
        <div className="container-x">
          <SectionHeader eyebrow={a.brochureEyebrow} title={<span id="brochure-title">{a.brochureTitle}</span>} intro={a.brochureIntro} />
          <div className="mt-14 grid gap-8">
            {[
              { src: "/images/admissions/brochure-2026-2027-1.jpg", w: 1280, h: 678 },
              { src: "/images/admissions/brochure-2026-2027-2.jpg", w: 1280, h: 905 },
            ].map((img, i) => (
              <Reveal key={img.src} delay={i * 0.08}>
                <a href={img.src} target="_blank" rel="noopener" className="group block border border-ink/10 bg-white p-2 md:p-3">
                  <Image src={img.src} alt={a.brochureAlts[i]} width={img.w} height={img.h} quality={80} sizes="(min-width:1280px) 1200px, 100vw" className="h-auto w-full" />
                  <span className="eyebrow mt-3 inline-flex items-center gap-2 px-1 pb-1 text-muted group-hover:text-ink">
                    {a.brochureOpen} <ArrowUpRight className="size-3.5" aria-hidden />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="py-20">
        <div className="container-x">
          <div className="flex flex-col items-start gap-8 border border-ink/10 p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="flex items-start gap-5">
              <MessageCircleQuestion className="size-8 shrink-0 text-brass" strokeWidth={1.25} aria-hidden />
              <div>
                <p className="font-display text-3xl text-ink">{a.question}</p>
                <p className="mt-2 text-muted">
                  {site.phones.join(" · ")} — {site.email}
                </p>
              </div>
            </div>
            <ButtonLink href={lp("/contact")} variant="primary">
              {t.common.apply}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
