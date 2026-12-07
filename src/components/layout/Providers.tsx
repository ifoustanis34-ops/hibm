"use client";

import { MotionConfig } from "framer-motion";
import { I18nProvider } from "@/i18n/client";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function Providers({ locale, t, children }: { locale: Locale; t: Dictionary; children: React.ReactNode }) {
  return (
    <I18nProvider locale={locale} t={t}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </I18nProvider>
  );
}
