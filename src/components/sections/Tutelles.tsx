import { getContent } from "@/content";
import { getI18n } from "@/i18n/server";
import { findImage } from "@/lib/media";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * Universités de tutelle et partenaires. Les logos ne sont affichés que s'ils
 * ont été fournis (/public/images/partenaires/…) : aucun logo n'est recréé.
 */
export async function TutellesGrid({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { locale, t: tr } = await getI18n();
  const { tutelles } = getContent(locale);
  const dark = tone === "dark";
  return (
    <ul className={cn("grid border-t sm:grid-cols-2 lg:grid-cols-4", dark ? "border-white/15" : "border-ink/10")}>
      {tutelles.map((t, i) => {
        const logo = findImage(t.logo);
        return (
          <li key={t.id} className={cn("border-b sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0", dark ? "border-white/15" : "border-ink/10")}>
            <Reveal delay={i * 0.08} className="flex h-full flex-col justify-between gap-12 px-1 py-10 sm:px-8">
              <div className="flex h-16 items-center">
                {logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={logo} alt={`Logo — ${t.name}`} className="h-14 w-auto object-contain" loading="lazy" />
                ) : (
                  <span className={cn("font-display text-6xl italic leading-none", dark ? "text-brass-soft/70" : "text-brass/70")}>0{i + 1}</span>
                )}
              </div>
              <div>
                <p className={cn("font-display text-[1.7rem] leading-tight", dark ? "text-white" : "text-ink")}>{t.name.replace(/ (I+)$/, "\u00a0$1")}</p>
                <p className={cn("eyebrow mt-3", dark ? "text-white/50" : "text-muted")}>{tr.tutelles.supervising} · {t.city}</p>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

export async function PartnersRow({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { locale, t } = await getI18n();
  const { partners } = getContent(locale);
  const dark = tone === "dark";
  return (
    <div className="mt-16 grid gap-6 md:grid-cols-[0.6fr_1.4fr] md:items-center">
      <p className={cn("eyebrow", dark ? "text-white/60" : "text-muted")}>{t.tutelles.partners}</p>
      <ul className="flex flex-wrap gap-4">
        {partners.map((p) => {
          const logo = findImage(p.logo);
          return (
            <li key={p.id} className={cn("flex min-w-[220px] items-center gap-4 border px-5 py-4", dark ? "border-white/15" : "border-ink/10 bg-white")}>
              {logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logo} alt={`Logo — ${p.name}`} className="h-10 w-auto object-contain" loading="lazy" />
              ) : null}
              <span>
                <span className={cn("block font-semibold", dark ? "text-white" : "text-ink")}>{p.name}</span>
                <span className={cn("text-sm", dark ? "text-white/60" : "text-muted")}>{p.role}</span>
              </span>
            </li>
          );
        })}
        <li className={cn("flex min-w-[220px] items-center border border-dashed px-5 py-4 text-sm", dark ? "border-white/20 text-white/45" : "border-ink/15 text-muted")}>
          {t.tutelles.partnersSlot}
        </li>
      </ul>
    </div>
  );
}
