import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/cn";

const showHints = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_PHOTO_HINTS === "true";

/**
 * Photographie remplaçable. Sans fichier, affiche un espace réservé élégant
 * avec le nom de l'emplacement (et, hors production, le chemin attendu).
 * Le parent doit définir la taille (position relative + hauteur / ratio).
 */
export function Photo({
  asset,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  dark = false,
  imgClassName,
  compact = false,
  bare = false,
}: {
  asset: ImageAsset;
  className?: string;
  sizes?: string;
  priority?: boolean;
  dark?: boolean;
  imgClassName?: string;
  compact?: boolean;
  /** Fond décoratif : motif seul, sans étiquette (Hero, bandeaux). */
  bare?: boolean;
}) {
  // « absolute » fourni par le parent ne doit pas être écrasé par « relative ».
  const pos = className?.split(" ").includes("absolute") ? "" : "relative";
  if (asset.src) {
    return (
      <div className={cn(pos, "overflow-hidden", className)}>
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={80}
          className={cn("object-cover", imgClassName)}
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`${asset.label} — ${asset.pending ?? "photographie à venir"}`}
      className={cn(pos, "overflow-hidden", dark ? "photo-placeholder-dark" : "photo-placeholder", className)}
    >
      {!bare && <div
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center",
          dark ? "text-white/55" : "text-ink/45",
        )}
      >
        <span
          className={cn(
            "grid place-items-center rounded-full border",
            compact ? "size-9" : "size-12",
            dark ? "border-white/20" : "border-ink/15",
          )}
        >
          <ImageIcon className={compact ? "size-4" : "size-5"} strokeWidth={1.25} aria-hidden />
        </span>
        <span className={cn("eyebrow", compact && "text-[10px]")}>{asset.label}</span>
        {showHints && !compact && (
          <span className={cn("font-mono text-[10px] tracking-tight", dark ? "text-white/35" : "text-ink/35")}>
            {asset.expectedPath}
          </span>
        )}
      </div>}
    </div>
  );
}
