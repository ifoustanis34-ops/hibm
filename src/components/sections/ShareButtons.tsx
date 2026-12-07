"use client";

import { Check, Link2 } from "lucide-react";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { useI18n } from "@/i18n/client";
import { format } from "@/i18n/config";

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const { t: tr } = useI18n();
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, short: "Fb" },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, short: "In" },
    { label: "X", href: `https://x.com/intent/post?url=${u}&text=${t}`, short: "X" },
  ];
  const btn = "grid size-11 place-items-center border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="eyebrow mr-2 text-muted">{tr.share.label}</span>
      <a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer" aria-label={format(tr.share.on, { network: "WhatsApp" })} className={btn}>
        <WhatsAppIcon className="size-4" />
      </a>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={format(tr.share.on, { network: l.label })} className={`${btn} text-xs font-bold`}>
          {l.short}
        </a>
      ))}
      <button
        type="button"
        aria-label={tr.share.copy}
        className={btn}
        onClick={async () => {
          try {
            if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
              await navigator.share({ title, url });
              return;
            }
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            /* partage annulé */
          }
        }}
      >
        {copied ? <Check className="size-4" /> : <Link2 className="size-4" />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? tr.share.copied : ""}
      </span>
    </div>
  );
}
