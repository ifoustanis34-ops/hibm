"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { ImageAsset } from "@/content/types";
import { useI18n } from "@/i18n/client";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { RevealWords } from "@/components/ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({ image, name, promise, place }: { image: ImageAsset; name: string; promise: string; place: string }) {
  const { t, lp } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white" aria-labelledby="hero-title">
      {/* Photographie (remplaçable : /public/images/campus/hero.jpg) */}
      <motion.div style={{ y }} className="absolute inset-0 -bottom-[18%]">
        <motion.div initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }} className="absolute inset-0">
          <Photo asset={image} dark bare priority sizes="100vw" className="absolute inset-0" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgb(13_27_46/0.92)_0%,rgb(13_27_46/0.65)_45%,rgb(13_27_46/0.25)_100%)]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" aria-hidden />

      {/* Trame verticale : rappel discret d'une colonnade */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden>
        <div className="container-x grid h-full grid-cols-4 md:grid-cols-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className={`border-l border-white ${i >= 4 ? "hidden md:block" : ""}`} />
          ))}
        </div>
      </div>

      <motion.div style={{ opacity: fade }} className="container-x relative flex flex-1 flex-col justify-end pb-28 pt-40 md:pb-32">
        {/* H1 = nom de l'établissement (affiché en surtitre) + accroche : signal principal pour « Institut Universitaire HIBM ». */}
        <h1 id="hero-title">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
            className="eyebrow flex items-center gap-4 text-brass-soft"
          >
            <span className="h-px w-10 bg-brass-soft" aria-hidden />
            {name}
            <span className="sr-only"> — </span>
          </motion.span>
          <span className="display mt-8 block text-[clamp(2.9rem,6.6vw,6.6rem)]">
            <RevealWords immediate delay={0.35} text={t.home.hero.titleA} className="block" />{" "}
            <RevealWords immediate delay={0.65} text={t.home.hero.titleB} className="block italic text-brass-soft" />
          </span>
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,34rem)_1fr] md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.1 }}
            className="lead text-white/75"
          >
            {promise}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.3 }}
            className="flex flex-col gap-3 sm:flex-row md:justify-end"
          >
            <ButtonLink href={lp("/formations")} variant="light">
              {t.common.discoverPrograms}
            </ButtonLink>
            <ButtonLink href={lp("/contact")} variant="outline-light">
              {t.common.apply}
            </ButtonLink>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="container-x relative flex items-center justify-between border-t border-white/15 py-5 text-[11px] uppercase tracking-[0.2em] text-white/55"
      >
        <span className="hidden sm:block">
          {place}
        </span>
        <a href="#presentation" className="flex items-center gap-3 hover:text-white" aria-label={t.home.hero.discoverAria}>
          {t.home.hero.discover}
          <span className="relative block h-9 w-px overflow-hidden bg-white/20" aria-hidden>
            <span className="animate-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-brass-soft" />
          </span>
        </a>
        <span className="hidden md:block">{t.home.hero.strip}</span>
      </motion.div>
    </section>
  );
}
