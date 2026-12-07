import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { applyHref, navigation, telHref, whatsappHref } from "@/content/site";
import { getContent } from "@/content";
import { format } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Logo } from "./Logo";

export async function Footer() {
  const { locale, t, lp } = await getI18n();
  const { site, decrees, poles, tutelles } = getContent(locale);
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="container-x border-b border-white/10 py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <p className="max-w-2xl font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.05]">
            {t.footer.taglineA} <em className="text-brass-soft">{t.footer.taglineB}</em>
          </p>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href={lp(applyHref)} className="bg-brass px-6 py-4 text-ink text-[12px] font-semibold uppercase tracking-[0.16em] hover:bg-white hover:text-ink">
              {t.common.apply}
            </Link>
            <Link href={lp("/contact")} className="border border-white/30 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] hover:border-white">
              {t.common.contactUs}
            </Link>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr_1fr]">
        <div>
          <Logo tone="dark" size="lg" />
          <p className="eyebrow mt-6 text-brass-soft">{site.motto.join(" · ")}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            {format(t.footer.about, { fullName: site.fullName, district: site.address.district, city: site.address.city })}
          </p>
          <ul className="mt-6 space-y-1 text-xs leading-relaxed text-white/45">
            {decrees.map((d) => (
              <li key={d.id}>{format(t.footer.decree, { reference: d.reference, date: d.date })}</li>
            ))}
          </ul>
        </div>

        <nav aria-label={t.footer.sitemap}>
          <p className="eyebrow mb-5 text-brass-soft">{t.footer.navigation}</p>
          <ul className="space-y-2.5 text-sm text-white/70">
            {navigation.map((n) => (
              <li key={n.href}>
                <Link href={lp(n.href)} className="link-underline hover:text-white">
                  {t.nav[n.id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.poles}>
          <p className="eyebrow mb-5 text-brass-soft">{t.footer.poles}</p>
          <ul className="space-y-2.5 text-sm text-white/70">
            {poles.map((p) => (
              <li key={p.slug}>
                <Link href={lp(`/formations/${p.slug}`)} className="link-underline hover:text-white">
                  {p.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow mb-5 text-brass-soft">{t.footer.contact}</p>
          <address className="space-y-4 text-sm not-italic text-white/70">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brass-soft" aria-hidden />
              <span>{site.address.full}</span>
            </p>
            <div className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-brass-soft" aria-hidden />
              <ul className="space-y-1">
                {site.phones.map((p) => (
                  <li key={p} className="flex items-center gap-3">
                    <a href={telHref(p)} className="hover:text-white" aria-label={format(t.common.callNumber, { phone: p })}>
                      {p}
                    </a>
                    <a
                      href={whatsappHref(p, t.common.whatsappHello)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={format(t.common.whatsappNumber, { phone: p })}
                      className="text-white/50 hover:text-[#25d366]"
                    >
                      <WhatsAppIcon className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-brass-soft" aria-hidden />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </p>
            <a
              href={whatsappHref(site.whatsapp, t.common.whatsappHello)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:border-white"
            >
              <WhatsAppIcon className="size-4" /> {t.common.whatsapp}
            </a>
          </address>
        </div>
      </div>

      <div className="container-x flex flex-col gap-4 border-t border-white/10 py-8 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {site.name} — {site.fullName}
        </p>
        <p>{format(t.footer.supervising, { list: tutelles.map((u) => u.name.replace(/^(Université de |University of )/, "")).join(" · ") })}</p>
      </div>
    </footer>
  );
}
