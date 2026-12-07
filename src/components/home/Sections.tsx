import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Clock,
  Compass,
  Hammer,
  Languages,
  Mail,
  MapPin,
  NotebookPen,
  Phone,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { Article, KeyFigure, Person, Pole } from "@/content/types";
import { telHref, whatsappHref } from "@/content/site";
import { getContent } from "@/content";
import { format } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { resolveImage } from "@/lib/media";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Gallery } from "@/components/ui/Gallery";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { MapEmbed, mapsLink } from "@/components/sections/MapEmbed";
import { PersonCard } from "@/components/sections/PersonCard";
import { PartnersRow, TutellesGrid } from "@/components/sections/Tutelles";

/* ─── 01 · Présentation ─────────────────────────────────────── */
export async function Presentation() {
  const { locale, t, lp } = await getI18n();
  const { site, slots, institution } = getContent(locale);
  const tp = t.home.presentation;
  const img = resolveImage(slots.presentation.path, slots.presentation.label, slots.presentation.alt, locale);
  return (
    <section id="presentation" className="scroll-mt-20 py-24 md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-[1fr_0.95fr] lg:gap-24">
        <div className="lg:pt-10">
          <SectionHeader
            index="01"
            eyebrow={tp.eyebrow}
            title={
              <>
                {tp.titleA} <em className="text-brass">{tp.titleEm}</em>
                {tp.titleB}
              </>
            }
          />
          <Reveal delay={0.1} className="mt-10 space-y-6 text-[1.06rem] leading-[1.85] text-body/80">
            <p>
              {tp.introA}
              <strong className="font-semibold text-ink">{tp.introStrong}</strong>
              {tp.introB}
            </p>
            {institution.presentation.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <p>{tp.poles}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-12 grid max-w-lg grid-cols-2 gap-8 border-t border-ink/10 pt-8">
            <div>
              <p className="eyebrow text-muted">{tp.location}</p>
              <p className="mt-2 font-display text-2xl text-ink">Mendong, Yaoundé</p>
            </div>
            <div>
              <p className="eyebrow text-muted">{tp.teaching}</p>
              <p className="mt-2 font-display text-2xl text-ink">{tp.teachingValue}</p>
            </div>
          </Reveal>
          <Reveal delay={0.3} className="mt-12">
            <Link href={lp("/institut")} className="group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink">
              <span className="link-underline">{tp.discover}</span>
              <ArrowUpRight className="size-4 text-brass transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
        <Reveal y={50} className="relative self-center">
          <div className="absolute -left-6 -top-6 hidden aspect-[3/2] w-2/3 border border-brass/40 lg:block" aria-hidden />
          <Photo asset={img} sizes="(min-width:1024px) 45vw, 100vw" className="relative aspect-[3/2] w-full" />
          <p className="mt-4 flex items-center gap-3 text-xs text-muted">
            <span className="h-px w-6 bg-brass" aria-hidden />
            {format(tp.caption, { district: site.address.district, city: site.address.city })}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── 02 · Chiffres clés ────────────────────────────────────── */
export async function KeyFigures({ figures }: { figures: (KeyFigure & { value: number })[] }) {
  const { t } = await getI18n();
  return (
    <section aria-label={t.home.figures.aria} className="relative overflow-hidden bg-ink py-20 text-white md:py-28 grain">
      <div className="container-x relative">
        <p className="eyebrow mb-12 flex items-center gap-3 text-brass-soft">
          <span className="font-display text-base italic normal-case tracking-normal">02</span>
          <span className="h-px w-8 bg-white/25" aria-hidden />
          {t.home.figures.eyebrow}
        </p>
        <dl className={cn("grid grid-cols-2 gap-y-12", figures.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
          {figures.map((f, i) => (
            <Reveal key={f.id} delay={i * 0.08} className={cn("flex flex-col-reverse px-0 sm:px-6", i % 4 !== 0 && "lg:border-l lg:border-white/15", i % 2 === 1 && "border-l border-white/15 pl-6 lg:pl-6")}>
              <dt className="mt-4 max-w-[14rem] text-sm leading-snug text-white/60">{f.label}</dt>
              <dd className="font-display text-[clamp(4rem,9vw,7.5rem)] leading-none text-white">
                <Counter value={f.value} suffix={f.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ─── 03 · Pôles de formation ───────────────────────────────── */
const POLE_LAYOUT = [
  "md:col-span-2 md:row-span-2",
  "",
  "",
  "",
  "",
  "md:col-span-2",
  "md:col-span-2",
];

export async function PolesShowcase({ poles }: { poles: Pole[] }) {
  const { locale, t, lp } = await getI18n();
  // Les pôles illustrés par une vraie photographie occupent les grandes cases ;
  // les autres sont présentés en cartes typographiques (aucun espace « photo à venir »).
  const ordered = poles
    .map((pole) => ({ pole, asset: resolveImage(pole.image, pole.shortName, format(t.home.poles.imageAlt, { name: pole.name }), locale) }))
    .sort((a, b) => Number(!!b.asset.src) - Number(!!a.asset.src) || a.pole.number - b.pole.number);
  return (
    <section className="bg-ivory py-24 md:py-36" aria-labelledby="poles-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeader
            index="03"
            eyebrow={t.home.poles.eyebrow}
            title={<span id="poles-title">{t.home.poles.title}</span>}
            intro={t.home.poles.intro}
          />
          <Reveal>
            <ButtonLink href={lp("/formations")} variant="outline">
              {t.home.poles.all}
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-16 grid auto-rows-[minmax(260px,auto)] gap-4 md:grid-cols-4 md:gap-5">
          {ordered.map(({ pole: p, asset }, i) => {
            const big = i === 0;
            return (
              <Reveal as="li" key={p.slug} delay={(i % 4) * 0.06} className={cn("relative", POLE_LAYOUT[i])}>
                <Link
                  href={lp(`/formations/${p.slug}`)}
                  className="group relative flex h-full min-h-[300px] flex-col justify-end overflow-hidden bg-ink text-white"
                >
                  {asset.src ? (
                    <>
                      <Photo
                        asset={asset}
                        dark
                        compact
                        sizes={big ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 100vw"}
                        className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/45 to-ink/0 transition-opacity duration-700 group-hover:opacity-95" aria-hidden />
                    </>
                  ) : (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-2 -top-6 font-display text-[11rem] italic leading-none text-white/[0.06] transition-colors duration-700 group-hover:text-brass/20"
                    >
                      0{p.number}
                    </span>
                  )}
                  <div className="relative p-6 md:p-8">
                    <span className="font-display text-lg italic text-brass-soft">
                      {t.common.pole} 0{p.number}
                    </span>
                    <h3 className={cn("mt-2 font-display leading-[1.05]", big ? "text-[clamp(2rem,3.4vw,3.2rem)]" : "text-[1.7rem]")}>{p.name}</h3>
                    <p
                      className={cn(
                        "mt-3 max-w-md text-sm leading-relaxed text-white/70 transition-all duration-700",
                        !big && asset.src && "md:max-h-0 md:opacity-0 md:group-hover:max-h-40 md:group-hover:opacity-100",
                      )}
                    >
                      {p.summary}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
                      {t.common.seeSpecialties}
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ─── 04 · Pourquoi choisir HIBM ────────────────────────────── */
const ICONS: Record<string, LucideIcon> = {
  languages: Languages,
  clock: Clock,
  hammer: Hammer,
  notebook: NotebookPen,
  briefcase: BriefcaseBusiness,
  compass: Compass,
  wallet: Wallet,
};

export async function WhyHibm() {
  const { locale, t } = await getI18n();
  const { advantages } = getContent(locale);
  const tw = t.home.why;
  return (
    <section className="py-24 md:py-36" aria-labelledby="why-title">
      <div className="container-x grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            index="04"
            eyebrow={tw.eyebrow}
            title={
              <span id="why-title">
                {tw.titleA}
                <em className="text-brass">{tw.titleEm}</em>
                {tw.titleB}
              </span>
            }
            intro={tw.intro}
          />
        </div>
        <ol className="border-t border-ink/10">
          {advantages.map((a, i) => {
            const Icon = ICONS[a.icon];
            return (
              <Reveal as="li" key={a.id} delay={0.04 * i}>
                <div className="group grid grid-cols-[auto_1fr] gap-6 border-b border-ink/10 py-8 md:grid-cols-[4rem_auto_1fr] md:gap-8">
                  <span className="hidden font-display text-xl italic text-brass md:block">0{i + 1}</span>
                  <span className="grid size-12 place-items-center rounded-full border border-ink/10 text-ink transition-colors duration-500 group-hover:border-brass group-hover:bg-brass group-hover:text-ink">
                    <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.75rem] leading-tight text-ink">{a.title}</h3>
                    <p className="mt-2 max-w-lg leading-relaxed text-muted">{a.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ─── 05 · Infrastructures ──────────────────────────────────── */
const INFRA_LAYOUT = [
  "md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto",
  "md:col-span-5 aspect-[4/3] md:aspect-auto",
  "md:col-span-5 aspect-[4/3] md:aspect-auto",
  "md:col-span-4 aspect-[4/3] md:aspect-auto",
  "md:col-span-8 aspect-[4/3] md:aspect-auto",
];

export async function Infrastructures() {
  const { locale, t } = await getI18n();
  const { infrastructures } = getContent(locale);
  return (
    <section className="bg-ink py-24 text-white md:py-36" aria-labelledby="infra-title">
      <div className="container-x">
        <SectionHeader
          tone="dark"
          index="05"
          eyebrow={t.home.infra.eyebrow}
          title={<span id="infra-title">{t.home.infra.title}</span>}
        />
        <ul className="mt-16 grid gap-4 md:grid-cols-12 md:grid-rows-[300px_300px_340px] md:gap-5">
          {infrastructures.map((it, i) => (
            <Reveal as="li" key={it.id} delay={i * 0.06} className={cn("relative", INFRA_LAYOUT[i])}>
              <figure className="group relative h-full overflow-hidden">
                <Photo
                  asset={resolveImage(it.path, it.label, format(t.home.infra.alt, { label: it.label }), locale)}
                  dark
                  sizes="(min-width:768px) 60vw, 100vw"
                  className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                />
                <figcaption className="absolute bottom-0 left-0 flex items-center gap-3 bg-ink px-5 py-3 text-sm">
                  <span className="font-display italic text-brass-soft">0{i + 1}</span>
                  {it.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── 06 · Corps enseignant ─────────────────────────────────── */
export async function Faculty({ teachers }: { teachers: Person[] }) {
  const { t } = await getI18n();
  return (
    <section className="py-24 md:py-36" aria-labelledby="faculty-title">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <SectionHeader
            index="06"
            eyebrow={t.home.faculty.eyebrow}
            title={<span id="faculty-title">{t.home.faculty.title}</span>}
          />
          <Reveal className="text-muted lg:pb-2">{t.home.faculty.note}</Reveal>
        </div>
        <ul className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
          {teachers.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.08} className={cn(i % 2 === 1 && "lg:mt-16")}>
              <PersonCard person={p} fallbackLabel={t.home.faculty.fallback} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── 07 · Vie universitaire ────────────────────────────────── */
export async function CampusLife() {
  const { locale, t, lp } = await getI18n();
  const { gallery } = getContent(locale);
  const items = gallery.slice(0, 7).map((g) => ({ id: g.id, category: g.category, asset: resolveImage(g.image, g.label, undefined, locale) }));
  return (
    <section className="bg-ivory py-24 md:py-36" aria-labelledby="life-title">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeader
            index="06"
            eyebrow={t.home.life.eyebrow}
            title={<span id="life-title">{t.home.life.title}</span>}
            intro={t.home.life.intro}
          />
          <Reveal>
            <ButtonLink href={lp("/vie-universitaire")} variant="outline">
              {t.home.life.all}
            </ButtonLink>
          </Reveal>
        </div>
        <Gallery items={items} />
      </div>
    </section>
  );
}

/* ─── 08 · Tutelles et partenaires ──────────────────────────── */
export async function TutellesSection() {
  const { t } = await getI18n();
  return (
    <section className="py-24 md:py-36" aria-labelledby="tutelles-title">
      <div className="container-x">
        <SectionHeader
          index="07"
          eyebrow={t.home.tutelles.eyebrow}
          title={<span id="tutelles-title">{t.home.tutelles.title}</span>}
          className="mb-16"
        />
        <TutellesGrid />
        <PartnersRow />
      </div>
    </section>
  );
}

/* ─── 10 · Actualités ───────────────────────────────────────── */
export async function NewsPreview({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;
  const { t, lp } = await getI18n();
  const [first, ...rest] = articles;
  return (
    <section className="py-24 md:py-36" aria-labelledby="news-title">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeader index="09" eyebrow={t.home.news.eyebrow} title={<span id="news-title">{t.home.news.title}</span>} />
          <Reveal>
            <ButtonLink href={lp("/actualites")} variant="outline">
              {t.home.news.all}
            </ButtonLink>
          </Reveal>
        </div>
        <div className="grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <Reveal>
            <ArticleCard article={first} featured />
          </Reveal>
          <div className="divide-y divide-ink/10 border-t border-ink/10">
            {rest.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08} className="py-8 first:pt-8">
                <article className="group relative">
                  <p className="eyebrow text-brass">{a.category}</p>
                  <h3 className="mt-3 font-display text-[1.7rem] leading-tight text-ink">
                    <Link href={lp(`/actualites/${a.slug}`)} className="link-underline after:absolute after:inset-0">
                      {a.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{a.excerpt}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── 11 · Contact ──────────────────────────────────────────── */
export async function ContactPreview() {
  const { locale, t, lp } = await getI18n();
  const { site } = getContent(locale);
  return (
    <section className="border-t border-ink/10 bg-ivory" aria-labelledby="contact-title">
      <div className="grid lg:grid-cols-2">
        <div className="container-x py-24 md:py-32 lg:mr-0 lg:max-w-[660px] lg:pr-16">
          <SectionHeader index="10" eyebrow={t.home.contact.eyebrow} title={<span id="contact-title">{t.home.contact.title}</span>} />
          <Reveal delay={0.1} className="mt-12 space-y-8">
            <div className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden />
              <div>
                <p className="eyebrow text-muted">{t.common.address}</p>
                <p className="mt-2 max-w-sm leading-relaxed text-ink">{site.address.full}</p>
                <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="link-underline mt-2 inline-block text-sm text-brass">
                  {t.common.directions}
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden />
              <div>
                <p className="eyebrow text-muted">{t.common.phoneWhatsapp}</p>
                <ul className="mt-2 space-y-1">
                  {site.phones.map((p) => (
                    <li key={p} className="flex items-center gap-4">
                      <a href={telHref(p)} aria-label={format(t.common.callNumber, { phone: p })} className="font-display text-2xl text-ink hover:text-brass">
                        {p}
                      </a>
                      <a
                        href={whatsappHref(p, t.common.whatsappHello)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={format(t.common.whatsappNumber, { phone: p })}
                        className="text-muted hover:text-[#1f9d55]"
                      >
                        <WhatsAppIcon className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="mt-1 size-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden />
              <div>
                <p className="eyebrow text-muted">{t.common.email}</p>
                <a href={`mailto:${site.email}`} className="mt-2 inline-block text-ink hover:text-brass">
                  {site.email}
                </a>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href={lp("/contact")} variant="dark">
                {t.home.contact.write}
              </ButtonLink>
              <a
                href={whatsappHref(site.whatsapp, t.common.whatsappHello)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border border-ink/20 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink hover:border-ink"
              >
                <WhatsAppIcon className="size-4 text-[#1f9d55]" /> {t.common.whatsapp}
              </a>
            </div>
          </Reveal>
        </div>
        <MapEmbed className="min-h-[420px] lg:min-h-full" />
      </div>
    </section>
  );
}
