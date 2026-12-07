"use client";

import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { format } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

export type ChecklistItem = { id: string; label: string; note?: string };

const KEY = "hibm-pieces-dossier";

/** Liste de contrôle des pièces du dossier ; l'état est mémorisé sur l'appareil. */
export function DocumentsChecklist({ items, tone = "dark" }: { items: ChecklistItem[]; tone?: "dark" | "light" }) {
  const { t } = useI18n();
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
    } catch {}
  }, []);

  const toggle = (id: string) =>
    setDone((d) => {
      const next = d.includes(id) ? d.filter((x) => x !== id) : [...d, id];
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });

  const dark = tone === "dark";
  const count = items.filter((i) => done.includes(i.id)).length;

  return (
    <div>
      <div className="mb-5 flex items-center gap-4">
        <div className={cn("h-1 flex-1 overflow-hidden", dark ? "bg-white/10" : "bg-ink/10")}>
          <div className="h-full bg-brass transition-[width] duration-500" style={{ width: `${(count / items.length) * 100}%` }} />
        </div>
        <span className={cn("text-xs tabular-nums", dark ? "text-white/60" : "text-muted")} aria-live="polite">
          {format(t.admissions.ready, { count, total: items.length })}
        </span>
      </div>
      <ul className={cn("divide-y border-y", dark ? "divide-white/10 border-white/10" : "divide-ink/10 border-ink/10")}>
        {items.map((it) => {
          const checked = done.includes(it.id);
          return (
            <li key={it.id}>
              <label className="flex cursor-pointer items-start gap-4 py-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brass">
                <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggle(it.id)} />
                <span
                  className={cn(
                    "mt-0.5 grid size-6 shrink-0 place-items-center border transition-colors",
                    checked ? "border-brass bg-brass text-ink" : dark ? "border-white/30" : "border-ink/25",
                  )}
                  aria-hidden
                >
                  {checked && <Check className="size-4" strokeWidth={2.5} />}
                </span>
                <span className={cn("leading-relaxed", checked && "opacity-60", dark ? "text-white" : "text-ink")}>
                  {it.label}
                  {it.note && (
                    <span className={cn("ml-2 inline-block border px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-[0.12em]", dark ? "border-brass-soft/50 text-brass-soft" : "border-brass text-brass")}>
                      {it.note}
                    </span>
                  )}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
