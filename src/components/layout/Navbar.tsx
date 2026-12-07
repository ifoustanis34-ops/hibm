"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { applyHref, navigation, site, telHref } from "@/content/site";
import { useI18n } from "@/i18n/client";
import { format, stripLocale } from "@/i18n/config";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { cn } from "@/lib/cn";

const ease = [0.16, 1, 0.3, 1] as const;

export function Navbar({ logoOnDark, logoOnLight }: { logoOnDark: React.ReactNode; logoOnLight: React.ReactNode }) {
  const rawPathname = usePathname();
  const pathname = stripLocale(rawPathname);
  const { t, lp } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [rawPathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const solid = scrolled && !open;

  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        {t.common.skipToContent}
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500",
          solid ? "bg-paper/95 py-3 shadow-[0_1px_0_rgb(13_27_46/0.08)] backdrop-blur-md" : "bg-transparent py-5 md:py-7",
        )}
      >
        <div className="container-x flex items-center justify-between gap-3 sm:gap-6">
          <Link href={lp("/")} className="relative z-10 shrink-0" aria-label={format(t.common.homeAria, { name: t.common.siteName })}>
            {solid ? logoOnLight : logoOnDark}
          </Link>

          <nav aria-label={t.common.mainNav} className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {navigation.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={lp(item.href)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative px-3 py-2 text-[13px] font-medium tracking-wide transition-colors",
                      solid ? "text-ink/75 hover:text-ink" : "text-white/80 hover:text-white",
                      isActive(item.href) && (solid ? "text-ink" : "text-white"),
                    )}
                  >
                    {t.nav[item.id]}
                    {isActive(item.href) && (
                      <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-px bg-brass" transition={{ duration: 0.5, ease }} />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher compact tone={solid ? "light" : "dark"} className={open ? "hidden" : ""} />
            <Link
              href={lp(applyHref)}
              className={cn(
                "hidden items-center gap-2 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors sm:inline-flex",
                solid ? "bg-ink text-white hover:bg-ink-soft" : "bg-brass text-ink hover:bg-white",
              )}
            >
              {t.common.apply}
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? t.common.closeMenu : t.common.openMenu}
              className={cn(
                "grid size-11 place-items-center border transition-colors xl:hidden",
                open ? "border-white/30 text-white" : solid ? "border-ink/15 text-ink" : "border-white/30 text-white",
              )}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label={t.common.menu}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink text-white xl:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="container-x flex flex-1 flex-col justify-between pb-10 pt-28">
              <nav aria-label={t.common.mobileNav}>
                <ul className="space-y-1">
                  {navigation.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease }}
                    >
                      <Link
                        href={lp(item.href)}
                        className={cn(
                          "flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-[2rem] leading-none sm:text-5xl",
                          isActive(item.href) ? "text-brass-soft" : "text-white",
                        )}
                        aria-current={isActive(item.href) ? "page" : undefined}
                      >
                        <span className="font-sans text-xs text-white/40">0{i + 1}</span>
                        {t.nav[item.id]}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-10 space-y-6">
                <LanguageSwitcher tone="dark" />
                <Link href={lp(applyHref)} className="flex items-center justify-between bg-brass px-6 py-5 text-ink text-xs font-semibold uppercase tracking-[0.18em]">
                  {t.common.apply} <ArrowUpRight className="size-4" />
                </Link>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
                  {site.phones.map((p) => (
                    <a key={p} href={telHref(p)} className="inline-flex items-center gap-2 hover:text-white">
                      <Phone className="size-3.5" /> {p}
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
