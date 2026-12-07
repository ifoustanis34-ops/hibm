import type { Person } from "@/content/types";
import { Photo } from "@/components/ui/Photo";
import { resolveImage } from "@/lib/media";
import { cn } from "@/lib/cn";
import { getI18n } from "@/i18n/server";

/** Profil (enseignant ou responsable). Les champs vides restent signalés comme « à venir ». */
export async function PersonCard({
  person,
  fallbackLabel,
  className,
  monogram = false,
}: {
  person: Person;
  fallbackLabel: string;
  className?: string;
  /** Responsables nommés : sans photo, affiche les initiales et masque les champs vides. */
  monogram?: boolean;
}) {
  const { locale, t } = await getI18n();
  const asset = resolveImage(person.image, person.name ?? fallbackLabel, person.name ? `${person.name}${person.role ? `, ${person.role}` : ""}` : fallbackLabel, locale);
  return (
    <article className={cn("group", className)}>
      {monogram && !asset.src && person.name ? (
        <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-ink" aria-hidden>
          <span className="absolute inset-6 border border-white/10" />
          <span className="font-display text-[clamp(4rem,9vw,7rem)] italic leading-none text-brass/80">{initials(person.name)}</span>
        </div>
      ) : (
        <Photo asset={asset} sizes="(min-width:1024px) 25vw, 50vw" className="aspect-[4/5] w-full" imgClassName="grayscale transition-[filter] duration-700 group-hover:grayscale-0" />
      )}
      <div className="mt-5 border-t border-ink/10 pt-4">
        <h3 className="font-display text-2xl text-ink">{person.name ?? <span className="text-ink/35">{t.person.name}</span>}</h3>
        <p className="eyebrow mt-2 text-brass">{person.role ?? t.person.role}</p>
        {(person.specialty || !monogram) && <p className="mt-1 text-sm text-muted">{person.specialty ?? t.person.specialty}</p>}
        {person.bio && <p className="mt-3 text-sm leading-relaxed text-body/75">{person.bio}</p>}
      </div>
    </article>
  );
}

function initials(name: string): string {
  return name
    .replace(/^(Dr|Pr|M|Mme)\.?\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}
