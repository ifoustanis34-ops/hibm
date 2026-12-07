import { MapPin, Navigation } from "lucide-react";
import { site as frSite } from "@/content/site";
import { getContent } from "@/content";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/cn";

const coords = frSite.address.coordinates;

/** Itinéraire : coordonnées exactes si confirmées, sinon le repère Camp SIC Mendong. */
export const mapsLink = coords
  ? `https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lng}`
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(frSite.address.mapQuery)}`;

/**
 * Plan d'accès. La carte Google Maps n'est intégrée que lorsque l'emplacement
 * exact du campus est confirmé (site.address.coordinates). D'ici là, un
 * panneau présente l'adresse, les repères et le lien d'itinéraire.
 */
export async function MapEmbed({ className }: { className?: string }) {
  const { locale, t } = await getI18n();
  const { site } = getContent(locale);
  if (coords) {
    return (
      <div className={cn("relative overflow-hidden bg-stone", className)}>
        <iframe
          title={`${t.map.title} — ${site.name}, ${site.address.district}, ${site.address.city}`}
          src={`https://www.google.com/maps?q=${coords.lat},${coords.lng}&z=17&output=embed`}
          className="absolute inset-0 h-full w-full grayscale-[0.35] contrast-[1.05]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <div className={cn("photo-placeholder-dark relative flex items-center overflow-hidden text-white", className)}>
      <div className="relative w-full px-8 py-14 md:px-14">
        <MapPin className="size-9 text-brass-soft" strokeWidth={1.25} aria-hidden />
        <p className="eyebrow mt-6 text-brass-soft">{t.map.title}</p>
        <p className="mt-4 max-w-xl font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.15]">{site.address.full}</p>
        <ul className="mt-6 space-y-1 text-sm text-white/70">
          <li>{t.map.landmark}</li>
          <li>{t.map.behind}</li>
        </ul>
        <a
          href={mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-3 bg-brass px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-white"
        >
          <Navigation className="size-4" /> {t.common.directions}
        </a>
      </div>
    </div>
  );
}
