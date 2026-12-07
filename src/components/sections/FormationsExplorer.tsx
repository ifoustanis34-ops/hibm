"use client";

import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useMemo, useState, useTransition } from "react";
import type { Cycle, CycleId, Pole } from "@/content/types";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

export function FormationsExplorer({ poles, cycles }: { poles: Pole[]; cycles: Cycle[] }) {
  const { t, lp } = useI18n();
  const E = t.explorer;
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();

  const [query, setQuery] = useState(params.get("q") ?? "");
  const [pole, setPole] = useState(params.get("pole") ?? "");
  const [cycle, setCycle] = useState<CycleId | "">((params.get("cycle") as CycleId) ?? "");

  const specialties = useMemo(() => poles.flatMap((p) => p.specialties.map((s) => ({ ...s, pole: p }))), [poles]);
  const hasSpecialties = specialties.length > 0;

  const sync = (next: { q?: string; pole?: string; cycle?: string }) => {
    const sp = new URLSearchParams();
    const v = { q: query, pole, cycle, ...next };
    if (v.q) sp.set("q", v.q);
    if (v.pole) sp.set("pole", v.pole);
    if (v.cycle) sp.set("cycle", v.cycle);
    startTransition(() => router.replace(`${pathname}${sp.size ? `?${sp}` : ""}`, { scroll: false }));
  };

  const q = normalize(query.trim());

  const specialtyResults = specialties.filter(
    (s) =>
      (!pole || s.poleSlug === pole) &&
      (!cycle || s.cycles.includes(cycle)) &&
      (!q || normalize([s.name, s.group ?? "", s.presentation ?? "", s.pole.name, ...(s.careers ?? [])].join(" ")).includes(q)),
  );

  const poleResults = poles.filter(
    (p) =>
      (!pole || p.slug === pole) &&
      (!cycle || p.cycles.includes(cycle)) &&
      (!q || normalize([p.name, p.summary, ...p.specialties.map((s) => s.name)].join(" ")).includes(q)),
  );

  const reset = () => {
    setQuery("");
    setPole("");
    setCycle("");
    sync({ q: "", pole: "", cycle: "" });
  };

  const count = hasSpecialties ? specialtyResults.length : poleResults.length;
  const activeFilters = Boolean(query || pole || cycle);

  return (
    <div className="grid gap-12 lg:grid-cols-[300px_1fr] lg:gap-16">
      {/* Filtres */}
      <aside className="lg:sticky lg:top-28 lg:self-start" aria-label={E.filters}>
        <label htmlFor="recherche-formation" className="eyebrow text-muted">
          {E.search}
        </label>
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id="recherche-formation"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              sync({ q: e.target.value });
            }}
            placeholder={E.placeholder}
            className="w-full border border-ink/15 bg-white py-3.5 pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-ink"
          />
        </div>

        <fieldset className="mt-10">
          <legend className="eyebrow text-muted">{E.pole}</legend>
          <ul className="mt-3 border-t border-ink/10">
            {[{ slug: "", shortName: E.allPoles, number: 0 }, ...poles].map((p) => (
              <li key={p.slug || "all"}>
                <button
                  type="button"
                  aria-pressed={pole === p.slug}
                  onClick={() => {
                    setPole(p.slug);
                    sync({ pole: p.slug });
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 border-b border-ink/10 py-3 text-left text-sm transition-colors",
                    pole === p.slug ? "font-semibold text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  <span className={cn("h-px transition-all duration-500", pole === p.slug ? "w-6 bg-brass" : "w-2 bg-ink/20")} aria-hidden />
                  {p.shortName}
                </button>
              </li>
            ))}
          </ul>
        </fieldset>

        <fieldset className="mt-10" disabled={!hasSpecialties}>
          <legend className="eyebrow text-muted">{E.cycle}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {[{ id: "" as const, name: E.all }, ...cycles].map((c) => (
              <button
                key={c.id || "all"}
                type="button"
                aria-pressed={cycle === c.id}
                onClick={() => {
                  setCycle(c.id);
                  sync({ cycle: c.id });
                }}
                className={cn(
                  "border px-3.5 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                  cycle === c.id ? "border-ink bg-ink text-white" : "border-ink/15 text-ink/70 hover:border-ink",
                )}
              >
                {c.name}
              </button>
            ))}
          </div>
          {!hasSpecialties && <p className="mt-3 text-xs text-muted">{E.filterSoon}</p>}
        </fieldset>

        {activeFilters && (
          <button type="button" onClick={reset} className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brass">
            <X className="size-3.5" /> {t.common.reset}
          </button>
        )}
      </aside>

      {/* Résultats */}
      <div>
        <p className="mb-6 text-sm text-muted" aria-live="polite">
          {count} {hasSpecialties ? (count > 1 ? t.common.specialties : t.common.specialty) : count > 1 ? E.poleMany : E.poleOne}
        </p>

        {hasSpecialties ? (
          <div className="space-y-14">
            {poles
              .map((p) => ({ pole: p, items: specialtyResults.filter((s) => s.poleSlug === p.slug) }))
              .filter((g) => g.items.length > 0)
              .map(({ pole: p, items }) => (
          <section key={p.slug} aria-labelledby={`grp-${p.slug}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink pb-4">
              <h2 id={`grp-${p.slug}`} className="font-display text-2xl text-ink md:text-3xl">
                <span className="mr-3 text-lg italic text-brass">0{p.number}</span>
                {p.name}
              </h2>
              <Link href={lp(`/formations/${p.slug}`)} className="text-xs font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">
                {t.common.polePage} →
              </Link>
            </div>
          <ul>
            <AnimatePresence initial={false}>
              {items.map((s) => (
                <motion.li key={`${s.poleSlug}/${s.slug}`} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Link
                    href={lp(`/formations/${s.poleSlug}/${s.slug}`)}
                    className="group grid gap-3 border-b border-ink/10 py-5 md:grid-cols-[1fr_auto] md:items-center"
                  >
                    <div>
                      <h3 className="font-display text-[1.5rem] leading-tight text-ink">
                        {s.group && <span className="text-muted">{s.group} — </span>}
                        <span className="link-underline">{s.name}</span>
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {s.cycles.map((c) => (
                        <span key={c} className="border border-ink/15 px-3 py-1 text-xs text-ink/70">
                          {cycles.find((x) => x.id === c)?.name}
                        </span>
                      ))}
                      <ArrowUpRight className="ml-2 size-5 text-brass transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          </section>
              ))}
          </div>
        ) : (
          <ul className="border-t border-ink/10">
            <AnimatePresence initial={false}>
              {poleResults.map((p) => (
                <motion.li key={p.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Link
                    href={lp(`/formations/${p.slug}`)}
                    className="group grid grid-cols-[3.5rem_1fr_auto] items-start gap-4 border-b border-ink/10 py-9 md:grid-cols-[5rem_1fr_auto] md:gap-8"
                  >
                    <span className="font-display text-4xl italic leading-none text-brass md:text-5xl">0{p.number}</span>
                    <div>
                      <h3 className="font-display text-[clamp(1.7rem,2.8vw,2.5rem)] leading-[1.08] text-ink">
                        <span className="link-underline">{p.name}</span>
                      </h3>
                      <p className="mt-3 max-w-2xl leading-relaxed text-muted">{p.summary}</p>
                    </div>
                    <span className="mt-2 grid size-11 place-items-center rounded-full border border-ink/15 transition-colors duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}

        {count === 0 && (
          <div className="border border-dashed border-ink/20 p-10 text-center">
            <p className="font-display text-2xl text-ink">{E.noResult}</p>
            <p className="mt-2 text-sm text-muted">{E.noResultText}</p>
          </div>
        )}
      </div>
    </div>
  );
}
