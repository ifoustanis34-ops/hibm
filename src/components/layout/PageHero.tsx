import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ImageAsset } from "@/content/types";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealWords } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/cn";
import { getI18n } from "@/i18n/server";

export type Crumb = { name: string; path: string };

/** Fil d'Ariane ; les chemins sont donnés sans préfixe de langue. */
export async function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  const { t, lp } = await getI18n();
  const all = [{ name: t.common.home, path: "/" }, ...items].map((c) => ({ ...c, path: lp(c.path) }));
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all)} />
      <nav aria-label={t.common.breadcrumb}>
        <ol className={cn("flex flex-wrap items-center gap-1.5 text-xs", tone === "dark" ? "text-white/55" : "text-muted")}>
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="size-3 opacity-60" aria-hidden />}
              {i === all.length - 1 ? (
                <span aria-current="page" className={tone === "dark" ? "text-white/85" : "text-ink"}>
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="hover:underline">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/**
 * En-tête des pages intérieures. Trois compositions :
 *  - "split" : titre à gauche, photographie à droite débordante ;
 *  - "full"  : photographie pleine largeur sous un voile ;
 *  - "text"  : composition typographique pure, très grande échelle.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  layout = "text",
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  crumbs: Crumb[];
  layout?: "split" | "full" | "text";
  image?: ImageAsset;
  children?: React.ReactNode;
}) {
  if (layout === "full" && image) {
    return (
      <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-ink text-white">
        <Photo asset={image} dark priority sizes="100vw" className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" aria-hidden />
        <div className="container-x relative pb-16 pt-40 md:pb-24">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow mt-10 text-brass-soft">{eyebrow}</p>
          <RevealWords as="h1" immediate text={title} className="display mt-5 block max-w-5xl text-[clamp(3rem,8vw,7.5rem)]" />
          {intro && (
            <Reveal delay={0.3} className="lead mt-8 max-w-2xl text-white/75">
              {intro}
            </Reveal>
          )}
          {children}
        </div>
      </section>
    );
  }

  if (layout === "split" && image) {
    return (
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="container-x grid gap-12 pb-0 pt-36 md:pt-44 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="pb-16 lg:pb-28">
            <Breadcrumbs items={crumbs} />
            <p className="eyebrow mt-10 text-brass-soft">{eyebrow}</p>
            <RevealWords as="h1" immediate text={title} className="display mt-5 block text-[clamp(2.8rem,6.5vw,6rem)]" />
            {intro && (
              <Reveal delay={0.3} className="lead mt-8 max-w-xl text-white/70">
                {intro}
              </Reveal>
            )}
            {children}
          </div>
          <Reveal delay={0.2} y={60} className="relative -mb-px min-h-[360px] lg:min-h-0">
            <Photo asset={image} dark priority sizes="(min-width:1024px) 45vw, 100vw" className="absolute inset-0 lg:-right-[8vw]" />
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-ink text-white grain">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden>
        <div className="container-x grid h-full grid-cols-4 md:grid-cols-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className={cn("border-l border-white", i >= 4 && "hidden md:block")} />
          ))}
        </div>
      </div>
      <div className="container-x relative pb-20 pt-36 md:pb-28 md:pt-48">
        <Breadcrumbs items={crumbs} />
        <p className="eyebrow mt-10 text-brass-soft">{eyebrow}</p>
        <RevealWords as="h1" immediate text={title} className="display mt-5 block max-w-6xl text-[clamp(3rem,8.5vw,8rem)]" />
        {intro && (
          <Reveal delay={0.3} className="lead mt-8 max-w-2xl text-white/70">
            {intro}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
