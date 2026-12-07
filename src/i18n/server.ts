import "server-only";
import { lang } from "next/root-params";
import { defaultLocale, isLocale, localizePath, type Locale } from "./config";
import { getDictionary } from "./dictionaries";

/** Langue de la requête en cours (Server Components uniquement). */
export async function getLocale(): Promise<Locale> {
  const l = await lang();
  return isLocale(l) ? l : defaultLocale;
}

/** Dictionnaire d'interface + utilitaire de liens pour la langue en cours. */
export async function getI18n() {
  const locale = await getLocale();
  return { locale, t: getDictionary(locale), lp: (path: string) => localizePath(path, locale) };
}
