"use client";

import { createContext, useContext, useMemo } from "react";
import { localizePath, type Locale } from "./config";
import type { Dictionary } from "./dictionaries";

type Ctx = { locale: Locale; t: Dictionary };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ locale, t, children }: Ctx & { children: React.ReactNode }) {
  const value = useMemo(() => ({ locale, t }), [locale, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** Langue, dictionnaire et utilitaire de liens côté client. */
export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n doit être utilisé sous <I18nProvider>.");
  return { ...ctx, lp: (path: string) => localizePath(path, ctx.locale) };
}
