import type { Metadata } from "next";
import { Clock, Landmark, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/PageHero";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Reveal, RevealWords } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { MapEmbed, mapsLink } from "@/components/sections/MapEmbed";
import { getContent } from "@/content";
import { telHref, whatsappHref } from "@/content/site";
import { format } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const { site } = getContent(locale);
  return pageMetadata({
    locale,
    title: t.contact.metaTitle,
    description: format(t.contact.metaDescription, { phones: site.phones.join(" · ") }),
    path: "/contact",
  });
}

export default async function ContactPage() {
  const { locale, t } = await getI18n();
  const { site } = getContent(locale);
  const C = t.contact;

  return (
    <>
      {/* En-tête scindé : titre + appel direct */}
      <section className="bg-ink text-white">
        <div className="container-x grid gap-14 pb-20 pt-36 md:pt-44 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Breadcrumbs items={[{ name: t.nav.contact, path: "/contact" }]} />
            <p className="eyebrow mt-10 text-brass-soft">{t.nav.contact}</p>
            <RevealWords as="h1" immediate text={C.title} className="display mt-5 block text-[clamp(3rem,8vw,7.5rem)]" />
          </div>
          <Reveal delay={0.3} className="space-y-2">
            <p className="eyebrow mb-4 text-white/50">{t.common.phoneWhatsapp}</p>
            {site.phones.map((p) => (
              <div key={p} className="flex items-center justify-between gap-4 border-b border-white/15 py-4">
                <a href={telHref(p)} aria-label={format(t.common.callNumber, { phone: p })} className="group flex items-center gap-4 font-display text-[1.9rem] leading-none hover:text-brass-soft">
                  {p}
                  <Phone className="size-5 text-brass-soft transition-transform group-hover:rotate-12" strokeWidth={1.5} aria-hidden />
                </a>
                <a
                  href={whatsappHref(p, t.whatsapp.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={format(t.common.whatsappNumber, { phone: p })}
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-[#25d366] hover:bg-[#25d366] hover:text-white"
                >
                  <WhatsAppIcon className="size-4" />
                </a>
              </div>
            ))}
            <div className="flex flex-wrap gap-3 pt-6">
              <a
                href={whatsappHref(site.whatsapp, t.whatsapp.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#1f9d55] px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#178347]"
              >
                <WhatsAppIcon className="size-4" /> {t.common.whatsappContact}
              </a>
              <a href={telHref(site.phones[0])} className="inline-flex items-center gap-3 bg-brass px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink hover:bg-white">
                <Phone className="size-4" /> {t.common.callHibm}
              </a>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 border border-white/30 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] hover:border-white">
                <Mail className="size-4" /> {t.common.sendEmail}
              </a>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 border border-white/30 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] hover:border-white">
                <Navigation className="size-4" /> {t.common.directions}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Formulaire + informations pratiques */}
      <section id="formulaire" className="scroll-mt-24 py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-24">
          <div>
            <h2 className="h-section text-ink">{C.writeTitle}</h2>
            <p className="lead mt-5 max-w-xl text-muted">{C.writeIntro}</p>
            <div className="mt-14">
              <ContactForm />
            </div>
          </div>

          <aside className="space-y-10 lg:border-l lg:border-ink/10 lg:pl-12">
            <h2 className="eyebrow text-brass">{C.practical}</h2>
            <div className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden />
              <div>
                <p className="font-semibold text-ink">{t.common.address}</p>
                <address className="mt-1 not-italic leading-relaxed text-muted">{site.address.full}</address>
              </div>
            </div>
            <div className="flex gap-4">
              <Landmark className="mt-1 size-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden />
              <div>
                <p className="font-semibold text-ink">{C.landmarks}</p>
                <ul className="mt-1 space-y-1 text-muted">
                  <li>Camp SIC — Carrefour du Chef</li>
                  <li>{t.map.behind}</li>
                </ul>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="mt-1 size-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden />
              <div>
                <p className="font-semibold text-ink">{C.schedules}</p>
                <p className="mt-1 text-muted">{C.schedulesValue}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="mt-1 size-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden />
              <div>
                <p className="font-semibold text-ink">{t.common.email}</p>
                <a href={`mailto:${site.email}`} className="link-underline mt-1 inline-block text-brass">
                  {site.email}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section aria-label={t.map.title}>
        <MapEmbed className="h-[60svh] min-h-[420px]" />
      </section>
    </>
  );
}
