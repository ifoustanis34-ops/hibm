import { findImage } from "@/lib/media";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/cn";

/**
 * Logo officiel HIBM (public/images/logo/logo.jpg).
 * Hauteur fixe, largeur automatique : les proportions d'origine sont respectées,
 * le fichier n'est jamais recadré ni recoloré.
 * Une version pour fond sombre peut être ajoutée : public/images/logo/logo-blanc.(png|svg).
 */
export async function Logo({
  tone = "light",
  className,
  size = "md",
  withName = true,
}: {
  tone?: "light" | "dark";
  className?: string;
  size?: "md" | "lg";
  withName?: boolean;
}) {
  const { t } = await getI18n();
  const light = findImage("/images/logo/logo");
  const white = findImage("/images/logo/logo-blanc");
  const src = tone === "dark" ? (white ?? light) : light;
  const h = size === "lg" ? "h-20 md:h-24" : "h-11 md:h-[52px]";

  return (
    <span className={cn("flex items-center gap-3", tone === "dark" ? "text-white" : "text-ink", className)}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`Logo — ${t.common.siteName}`} width={231} height={252} className={cn(h, "w-auto rounded-md object-contain")} />
      ) : (
        <span className={cn("grid aspect-square place-items-center border font-display", h)} aria-hidden>
          H
        </span>
      )}
      {withName && (
        <span className="flex flex-col leading-none max-[359px]:hidden">
          <span className={cn("font-display font-medium tracking-[0.04em]", size === "lg" ? "text-3xl" : "text-[21px]")}>HIBM</span>
          <span className={cn("mt-1 text-[8.5px] font-semibold uppercase tracking-[0.22em]", tone === "dark" ? "text-white/65" : "text-muted")}>
            {t.common.wordmark}
          </span>
        </span>
      )}
    </span>
  );
}
