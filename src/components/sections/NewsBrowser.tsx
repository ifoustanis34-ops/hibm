"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

/**
 * Recherche + catégories côté client. Les cartes sont rendues côté serveur
 * (photos résolues) et transmises en `cards`, indexées par slug.
 */
export function NewsBrowser({
  categories,
  entries,
  cards,
}: {
  categories: readonly string[];
  entries: { slug: string; title: string; excerpt: string; category: string }[];
  cards: Record<string, React.ReactNode>;
}) {
  const { t } = useI18n();
  const N = t.news;
  const ALL = "__all__";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  const results = useMemo(() => {
    const q = norm(query.trim());
    return entries.filter(
      (e) => (category === ALL || e.category === category) && (!q || norm(`${e.title} ${e.excerpt}`).includes(q)),
    );
  }, [entries, category, query]);

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-ink/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label={N.categories} className="flex flex-wrap gap-2">
          {[ALL, ...categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
                category === c ? "border-ink bg-ink text-white" : "border-ink/15 text-ink/70 hover:border-ink",
              )}
            >
              {c === ALL ? N.all : c}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-80">
          <label htmlFor="recherche-actualites" className="sr-only">
            {N.search}
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id="recherche-actualites"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={N.searchPlaceholder}
            className="w-full border border-ink/15 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-ink"
          />
        </div>
      </div>
      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {results.length} {results.length > 1 ? N.articles : N.article}
      </p>
      {results.length ? (
        <ul className="mt-8 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {results.map((r) => (
            <li key={r.slug}>{cards[r.slug]}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 border border-dashed border-ink/20 p-10 text-center text-muted">{N.noResult}</p>
      )}
    </div>
  );
}
