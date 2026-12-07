/**
 * Langues du site. Le français est servi sans préfixe (/formations),
 * l'anglais sous /en (/en/formations). Un seul jeu de pages : app/[lang].
 */
export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

/** Cookie (lu par src/proxy.ts) et clé localStorage de la préférence. */
export const LOCALE_COOKIE = "hibm-lang";

export const isLocale = (v: unknown): v is Locale => typeof v === "string" && (locales as readonly string[]).includes(v);

export const localeNames: Record<Locale, { short: string; long: string; flag: string; htmlLang: string; og: string }> = {
  fr: { short: "FR", long: "Français", flag: "🇫🇷", htmlLang: "fr", og: "fr_FR" },
  en: { short: "EN", long: "English", flag: "🇬🇧", htmlLang: "en", og: "en_GB" },
};

/**
 * Retire le préfixe de langue d'un chemin : /en/formations → /formations.
 * /fr/... aussi : c'est le chemin interne vu au pré-rendu des pages françaises
 * (réécrites par src/proxy.ts), alors que le navigateur affiche /formations.
 */
export function stripLocale(pathname: string): string {
  const m = /^\/(en|fr)(\/|$)/.exec(pathname);
  if (!m) return pathname;
  return pathname.slice(3) || "/";
}

/** Chemin interne localisé : ("/formations", "en") → "/en/formations". Laisse intacts les liens externes et ancres. */
export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith("/") || path.startsWith("//") || path.startsWith("/api/")) return path;
  const clean = stripLocale(path);
  if (locale === defaultLocale) return clean;
  return clean === "/" ? "/en" : clean.startsWith("/?") || clean.startsWith("/#") ? `/en${clean.slice(1)}` : `/en${clean}`;
}

/** Remplace {cle} par sa valeur : format("{n} spécialités", { n: 3 }). */
export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

/** Choisit la forme singulier/pluriel : plural(n, "spécialité", "spécialités"). */
export const plural = (n: number, one: string, many: string) => (n > 1 ? many : one);
