import type { Metadata } from "next";
import { ClipboardCheck, FileText, Landmark, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { InscriptionForm } from "@/components/sections/InscriptionForm";
import { formatFcfa, getContent, specialtyLabel } from "@/content";
import { telHref } from "@/content/site";
import { format } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { getFees } from "@/lib/repository";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, title: t.inscription.metaTitle, description: t.inscription.metaDescription, path: "/admissions/inscription" });
}

export default async function InscriptionPage() {
  const { locale, t } = await getI18n();
  const { cycles, poles, admissions, site } = getContent(locale);
  const fees = await getFees();
  const fee = formatFcfa(fees.registration, locale);
  const T = t.inscription;
  const how = [FileText, ClipboardCheck, Landmark].map((icon, i) => ({ icon, ...T.how[i] }));

  return (
    <>
      <PageHero
        eyebrow={t.admissions.eyebrow}
        title={T.title}
        intro={T.intro}
        crumbs={[
          { name: t.nav.admissions, path: "/admissions" },
          { name: T.short, path: "/admissions/inscription" },
        ]}
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_340px] lg:gap-20">
          <div>
            <InscriptionForm
              cycleOptions={cycles.map((c) => ({ value: c.id, label: c.name }))}
              specialtyOptions={poles.flatMap((p) =>
                p.specialties.map((s) => ({ value: `${p.slug}/${s.slug}`, label: specialtyLabel(s), pole: p.name, cycles: s.cycles })),
              )}
              registrationFee={fee}
              address={site.address.full}
            />
          </div>

          <aside className="no-print space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal className="bg-ink p-8 text-white">
              <p className="eyebrow text-brass-soft">{T.howTitle}</p>
              <ol className="mt-6 space-y-6">
                {how.map((s) => (
                  <li key={s.title} className="flex gap-4">
                    <s.icon className="mt-0.5 size-5 shrink-0 text-brass-soft" strokeWidth={1.5} aria-hidden />
                    <div>
                      <p className="font-semibold">{s.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">{format(s.text, { fee })}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={0.05} className="border border-ink/10 p-8">
              <p className="eyebrow text-brass">{t.admissions.documentsTitle}</p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-body/80">
                {admissions.documents.map((d) => (
                  <li key={d.id}>
                    — {d.label}
                    {d.note ? <span className="text-muted"> ({d.note})</span> : null}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="border border-ink/10 p-8">
              <p className="font-display text-2xl text-ink">{T.help}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {site.phones.map((p) => (
                  <li key={p}>
                    <a href={telHref(p)} className="inline-flex items-center gap-2 font-semibold text-ink hover:text-brass">
                      <Phone className="size-3.5 text-brass" /> {p}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-muted">{site.address.full}</p>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
