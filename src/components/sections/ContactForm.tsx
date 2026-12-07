"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { useState } from "react";
import { contactSubjects, type ContactPayload } from "@/lib/contact";
import { site, whatsappHref } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

export function ContactForm() {
  const { t, locale } = useI18n();
  const T = t.contactForm;
  const subjectLabel = (s: string) => (T.subjects as Record<string, string>)[s] ?? s;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [payload, setPayload] = useState<ContactPayload | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries()) as Record<string, string>;
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch(`/api/contact?lang=${locale}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) return setStatus("sent");
      if (json.errors) {
        setErrors(json.errors);
        return setStatus("idle");
      }
      if (json.fallback) {
        setPayload(data as unknown as ContactPayload);
        return setStatus("fallback");
      }
      setErrorMsg(json.error ?? T.genericError);
      setStatus("error");
    } catch {
      setPayload(data as unknown as ContactPayload);
      setStatus("fallback");
    }
  }

  const composed = payload
    ? `${subjectLabel(payload.subject)}\n\n${payload.message}\n\n— ${payload.name}\n${payload.email}${payload.phone ? `\n${payload.phone}` : ""}`
    : "";

  const field = "w-full border-b border-ink/20 bg-transparent py-3.5 text-[0.98rem] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink";
  const label = "eyebrow text-muted";

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.div key="sent" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="border border-ink/10 bg-white p-10" role="status">
          <CheckCircle2 className="size-10 text-brass" strokeWidth={1.25} />
          <p className="mt-6 font-display text-3xl text-ink">{T.sentTitle}</p>
          <p className="mt-3 text-muted">{T.sentText}</p>
        </motion.div>
      ) : status === "fallback" && payload ? (
        <motion.div key="fallback" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="border border-ink/10 bg-white p-8 md:p-10" role="status">
          <p className="font-display text-3xl text-ink">{T.fallbackTitle}</p>
          <p className="mt-3 text-muted">
            {T.fallbackText}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(`[HIBM] ${subjectLabel(payload.subject)}`)}&body=${encodeURIComponent(composed)}`}
              className="inline-flex items-center justify-center gap-3 bg-ink px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-ink-soft"
            >
              <Mail className="size-4" /> {t.inscription.sendEmail}
            </a>
            <a
              href={whatsappHref(site.whatsapp, composed)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 border border-ink/20 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink hover:border-ink"
            >
              <WhatsAppIcon className="size-4 text-[#1f9d55]" /> {t.inscription.sendWhatsapp}
            </a>
          </div>
          <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm text-muted underline">
            {T.edit}
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate className="space-y-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <label htmlFor="cf-name" className={label}>{T.name} *</label>
              <input id="cf-name" name="name" required autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} defaultValue={payload?.name} />
              {errors.name && <p id="cf-name-err" className="mt-2 text-sm text-red-700">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="cf-email" className={label}>{t.common.email} *</label>
              <input id="cf-email" name="email" type="email" required autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "cf-email-err" : undefined} defaultValue={payload?.email} />
              {errors.email && <p id="cf-email-err" className="mt-2 text-sm text-red-700">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="cf-phone" className={label}>{t.inscription.labels.phone}</label>
              <input id="cf-phone" name="phone" type="tel" autoComplete="tel" placeholder="+237 …" className={field} aria-invalid={!!errors.phone} defaultValue={payload?.phone} />
              {errors.phone && <p className="mt-2 text-sm text-red-700">{errors.phone}</p>}
            </div>
            <div>
              <label htmlFor="cf-subject" className={label}>{T.subject} *</label>
              <select id="cf-subject" name="subject" required className={cn(field, "appearance-none")} defaultValue={payload?.subject ?? ""} aria-invalid={!!errors.subject}>
                <option value="" disabled>{t.common.choose}</option>
                {contactSubjects.map((s) => (
                  <option key={s} value={s}>{subjectLabel(s)}</option>
                ))}
              </select>
              {errors.subject && <p className="mt-2 text-sm text-red-700">{errors.subject}</p>}
            </div>
          </div>
          <div>
            <label htmlFor="cf-message" className={label}>{T.message} *</label>
            <textarea id="cf-message" name="message" required rows={5} className={cn(field, "resize-y")} aria-invalid={!!errors.message} defaultValue={payload?.message} />
            {errors.message && <p className="mt-2 text-sm text-red-700">{errors.message}</p>}
          </div>
          {/* Champ piège anti-robots, invisible pour les visiteurs */}
          <div className="hidden" aria-hidden>
            <label htmlFor="cf-website">Website</label>
            <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          {status === "error" && <p className="text-sm text-red-700" role="alert">{errorMsg}</p>}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted">{T.requiredNote}</p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center justify-center gap-3 bg-brass px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-white disabled:opacity-60"
            >
              {status === "sending" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
              {T.send}
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
