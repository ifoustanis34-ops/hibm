"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/cn";
import { useI18n } from "@/i18n/client";
import { format } from "@/i18n/config";
import { Photo } from "./Photo";

export type GalleryEntry = { id: string; category: string; asset: ImageAsset };

/** Motif de mise en page « magazine » : tailles variées qui se répètent. */
const SPANS = [
  "col-span-2 row-span-2",
  "",
  "row-span-2",
  "",
  "col-span-2",
  "",
  "",
  "col-span-2 row-span-2",
  "",
  "",
];

export function Gallery({
  items,
  filterable = false,
  tone = "light",
  className,
}: {
  items: GalleryEntry[];
  filterable?: boolean;
  tone?: "light" | "dark";
  className?: string;
}) {
  const { t } = useI18n();
  const ALL = "__all__";
  const categories = useMemo(() => [ALL, ...Array.from(new Set(items.map((i) => i.category)))], [items]);
  const [filter, setFilter] = useState(ALL);
  const [index, setIndex] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const visible = filter === ALL ? items : items.filter((i) => i.category === filter);

  const close = useCallback(() => {
    setIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const current = index !== null ? visible[index] : null;
  const dark = tone === "dark";

  return (
    <div className={className}>
      {filterable && (
        <div role="group" aria-label={t.gallery.filter} className="mb-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={cn(
                "border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
                filter === c
                  ? "border-ink bg-ink text-white"
                  : dark
                    ? "border-white/20 text-white/70 hover:border-white"
                    : "border-ink/15 text-ink/70 hover:border-ink",
              )}
            >
              {c === ALL ? t.gallery.all : c}
            </button>
          ))}
        </div>
      )}

      <motion.ul layout className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] md:grid-cols-4 md:gap-4 lg:auto-rows-[230px]">
        <AnimatePresence mode="popLayout">
          {visible.map((item, i) => (
            <motion.li
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={cn(SPANS[i % SPANS.length])}
            >
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setIndex(i);
                }}
                className="group relative block h-full w-full overflow-hidden text-left"
                aria-label={format(t.gallery.enlarge, { label: item.asset.label })}
              >
                <Photo
                  asset={item.asset}
                  dark={dark}
                  compact
                  sizes="(min-width:768px) 25vw, 50vw"
                  className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-10 text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span>
                    <span className="eyebrow block text-[10px] text-brass-soft">{item.category}</span>
                    <span className="text-sm">{item.asset.label}</span>
                  </span>
                  <Expand className="size-4 shrink-0" aria-hidden />
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={format(t.gallery.photo, { label: current.asset.label })}
            className="fixed inset-0 z-[60] flex flex-col bg-ink/97 text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <div className="container-x flex items-center justify-between py-5">
              <p className="text-sm text-white/70">
                <span className="eyebrow mr-3 text-brass-soft">{current.category}</span>
                {current.asset.label}
              </p>
              <div className="flex items-center gap-4">
                <span className="text-xs tabular-nums text-white/50">
                  {(index ?? 0) + 1} / {visible.length}
                </span>
                <button ref={closeRef} type="button" onClick={close} aria-label={t.common.close} className="grid size-11 place-items-center border border-white/25 hover:border-white">
                  <X className="size-5" />
                </button>
              </div>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 pb-8 md:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative h-full max-h-[80svh] w-full max-w-6xl"
                >
                  <Photo asset={current.asset} dark sizes="100vw" className="absolute inset-0" imgClassName="!object-contain" />
                </motion.div>
              </AnimatePresence>
              {visible.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label={t.gallery.prev} className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center border border-white/25 bg-ink/40 hover:border-white md:left-6">
                    <ChevronLeft className="size-5" />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label={t.gallery.next} className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center border border-white/25 bg-ink/40 hover:border-white md:right-6">
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
