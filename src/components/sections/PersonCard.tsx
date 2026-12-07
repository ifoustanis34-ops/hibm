import type { Person } from "@/content/types";
import { Photo } from "@/components/ui/Photo";
import { resolveImage } from "@/lib/media";
import { cn } from "@/lib/cn";
import { getI18n } from "@/i18n/server";

/** Profil (enseignant ou responsable). Les champs vides restent signalés comme « à venir ». */
export async function PersonCard({ person, fallbackLabel, className }: { person: Person; fallbackLabel: string; className?: string }) {
  const { locale, t } = await getI18n();
  const asset = resolveImage(person.image, person.name ?? fallbackLabel, person.name ? `${person.name}${person.role ? `, ${person.role}` : ""}` : fallbackLabel, locale);
  return (
    <article className={cn("group", className)}>
      <Photo asset={asset} sizes="(min-width:1024px) 25vw, 50vw" className="aspect-[4/5] w-full" imgClassName="grayscale transition-[filter] duration-700 group-hover:grayscale-0" />
      <div className="mt-5 border-t border-ink/10 pt-4">
        <h3 className="font-display text-2xl text-ink">{person.name ?? <span className="text-ink/35">{t.person.name}</span>}</h3>
        <p className="eyebrow mt-2 text-brass">{person.role ?? t.person.role}</p>
        <p className="mt-1 text-sm text-muted">{person.specialty ?? t.person.specialty}</p>
        {person.bio && <p className="mt-3 text-sm leading-relaxed text-body/75">{person.bio}</p>}
      </div>
    </article>
  );
}
