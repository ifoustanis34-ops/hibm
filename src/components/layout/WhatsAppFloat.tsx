"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, whatsappHref } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { useI18n } from "@/i18n/client";
import { stripLocale } from "@/i18n/config";

/** Bouton WhatsApp flottant, présent sur toutes les pages. */
export function WhatsAppFloat() {
  const pathname = stripLocale(usePathname());
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 900);
    const h = setTimeout(() => setHint(true), 2600);
    const h2 = setTimeout(() => setHint(false), 8000);
    return () => [t, h, h2].forEach(clearTimeout);
  }, []);

  const message = pathname.startsWith("/formations")
    ? t.whatsapp.messageFormations
    : pathname.startsWith("/admissions")
      ? t.whatsapp.messageAdmissions
      : t.whatsapp.message;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-5 right-5 z-30 flex items-center gap-3 md:bottom-8 md:right-8"
        >
          <AnimatePresence>
            {hint && (
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="hidden rounded-full bg-white px-4 py-2 text-sm font-medium text-ink shadow-[0_8px_30px_rgb(3_33_74/0.15)] sm:block"
                aria-hidden
              >
                {t.whatsapp.hint}
              </motion.span>
            )}
          </AnimatePresence>
          <a
            href={whatsappHref(site.whatsapp, message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.whatsapp.aria}
            onMouseEnter={() => setHint(true)}
            onMouseLeave={() => setHint(false)}
            onFocus={() => setHint(true)}
            onBlur={() => setHint(false)}
            className="group relative grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_rgb(37_211_102/0.4)] transition-transform duration-300 hover:scale-105 md:size-16"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-25 [animation-duration:2.5s]" aria-hidden />
            <WhatsAppIcon className="relative size-7 md:size-8" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
