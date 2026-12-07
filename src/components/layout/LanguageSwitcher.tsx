"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";
import { useI18n } from "@/i18n/client";
import { LOCALE_COOKIE, format, localeNames, localizePath, locales, stripLocale, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

/** Mémorise la langue choisie (cookie lu par le proxy + localStorage). */
function remember(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
  try {
    localStorage.setItem(LOCALE_COOKIE, locale);
  } catch {}
}

/**
 * Sélecteur FR / EN. Change de langue par navigation côté client (pas de
 * rechargement complet) en conservant la page, la recherche et l'ancre.
 */
export function LanguageSwitcher({
  tone = "light",
  className,
  compact = false,
}: {
  tone?: "light" | "dark";
  className?: string;
  /** En-tête : drapeaux masqués sur très petits écrans pour laisser la place au bouton menu. */
  compact?: boolean;
}) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  // La langue affichée devient la préférence (ex. arrivée directe sur /en/...).
  useEffect(() => remember(locale), [locale]);

  // Précharge la page équivalente dans l'autre langue : bascule instantanée.
  useEffect(() => {
    for (const l of locales) if (l !== locale) router.prefetch(localizePath(stripLocale(pathname), l));
  }, [pathname, locale, router]);

  const go = (target: Locale) => {
    if (target === locale) return;
    remember(target);
    const { search, hash } = window.location;
    startTransition(() => router.push(`${localizePath(stripLocale(pathname), target)}${search}${hash}`, { scroll: false }));
  };

  return (
    <div
      role="group"
      aria-label={t.language.label}
      className={cn(
        "inline-flex items-center border p-0.5 text-[11px] font-semibold tracking-[0.12em] transition-opacity",
        tone === "dark" ? "border-white/30" : "border-ink/15",
        pending && "opacity-60",
        className,
      )}
    >
      {locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={localeNames[l].htmlLang}
            onClick={() => go(l)}
            aria-pressed={active}
            aria-label={format(t.language.switchTo, { language: t.language.names[l] })}
            title={localeNames[l].long}
            className={cn(
              compact ? "flex items-center gap-1.5 px-2 py-1.5 transition-colors sm:px-2.5" : "flex items-center gap-1.5 px-2.5 py-1.5 transition-colors",
              active
                ? tone === "dark"
                  ? "bg-white text-ink"
                  : "bg-ink text-white"
                : tone === "dark"
                  ? "text-white/75 hover:text-white"
                  : "text-ink/60 hover:text-ink",
            )}
          >
            <span aria-hidden className={cn("text-[13px] leading-none", compact && "hidden sm:inline")}>
              {localeNames[l].flag}
            </span>
            {localeNames[l].short}
          </button>
        );
      })}
    </div>
  );
}
