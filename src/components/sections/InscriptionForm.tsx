"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Mail, Printer, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  diplomas,
  emptyInscription,
  genders,
  schedules,
  steps,
  validateInscription,
  type InscriptionData,
} from "@/lib/inscription";
import { useI18n } from "@/i18n/client";
import { site, whatsappHref } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/cn";

type Option = { value: string; label: string };
export type SpecialtyOption = { value: string; label: string; pole: string; cycles: string[] };
type Result = { reference: string; stored: boolean; submittedAt: string };

const DRAFT_KEY = "hibm-inscription-brouillon";
const ease = [0.16, 1, 0.3, 1] as const;

export function InscriptionForm({
  cycleOptions,
  specialtyOptions,
  registrationFee,
  address,
}: {
  cycleOptions: Option[];
  specialtyOptions: SpecialtyOption[];
  registrationFee: string;
  address: string;
}) {
  const { t, locale } = useI18n();
  const T = t.inscription;
  const labels = T.labels;
  const empty: InscriptionData = { ...emptyInscription, nationality: T.defaultNationality };
  const dateLocale = locale === "en" ? "en-GB" : "fr-FR";
  const [data, setData] = useState<InscriptionData>(empty);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<keyof InscriptionData, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  // Brouillon local : le candidat peut quitter et reprendre sa fiche.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) setData({ ...empty, ...JSON.parse(saved) });
    } catch {}
    loaded.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (loaded.current && !result) localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
  }, [data, result]);

  const opts = { cycles: cycleOptions.map((o) => o.value), specialties: specialtyOptions };
  const available = specialtyOptions.filter((o) => !data.cycle || o.cycles.includes(data.cycle));
  const groups = Array.from(new Set(available.map((o) => o.pole)));
  const set = (k: keyof InscriptionData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const v = e.target instanceof HTMLInputElement && e.target.type === "checkbox" ? (e.target.checked ? "oui" : "") : e.target.value;
    setData((d) => {
      const nd = { ...d, [k]: v };
      // Un changement de cycle retire les spécialités qui n'y sont pas proposées.
      if (k === "cycle")
        for (const c of ["choice1", "choice2", "choice3"] as const)
          if (nd[c] && !specialtyOptions.find((o) => o.value === nd[c])?.cycles.includes(v)) nd[c] = "";
      return nd;
    });
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const next = () => {
    const e = validateInscription(data, steps[step].fields, opts, T.errors);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = steps[step].fields.find((f) => e[f]);
      if (first) document.getElementById(`fi-${first}`)?.focus();
      return;
    }
    setStep((s) => s + 1);
    scrollTop();
  };

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (step < steps.length - 1) return next();
    const e = validateInscription(data, undefined, opts, T.errors);
    setErrors(e);
    if (Object.keys(e).length) {
      const s = steps.findIndex((st) => st.fields.some((f) => e[f]));
      setStep(s);
      return;
    }
    setStatus("sending");
    setServerError("");
    const honeypot = (ev.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch(`/api/inscription?lang=${locale}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: honeypot, locale }),
      });
      const json = await res.json();
      if (json.errors) {
        setErrors(json.errors);
        setStatus("idle");
        return;
      }
      if (!json.ok) throw new Error(json.error);
      setResult({ reference: json.reference, stored: json.stored, submittedAt: json.submittedAt });
      localStorage.removeItem(DRAFT_KEY);
      setStatus("idle");
      scrollTop();
    } catch (err) {
      setServerError(err instanceof Error && err.message ? err.message : T.sendFailed);
      setStatus("error");
    }
  }

  const valueLabel = (v: string) => (T.values as Record<string, string>)[v] ?? v;
  const display = (k: keyof InscriptionData) => {
    const v = data[k];
    if (k === "cycle") return cycleOptions.find((o) => o.value === v)?.label ?? v;
    if (k === "choice1" || k === "choice2" || k === "choice3") return specialtyOptions.find((o) => o.value === v)?.label ?? v;
    if (k === "financing") return v === "oui" ? T.financingYes : T.no;
    if (k === "consent") return v === "oui" ? T.accepted : "";
    if (k === "birthDate" && v) return new Date(v).toLocaleDateString(dateLocale);
    if (k === "gender" || k === "schedule" || k === "lastDiploma") return valueLabel(v);
    return v;
  };

  /* ─── Récapitulatif ─────────────────────────────────────────── */
  if (result) {
    const summary = [
      `${T.summaryTitle} — ${t.common.siteName}`,
      `${T.file} : ${result.reference}`,
      "",
      ...steps.flatMap((s) => [
        `— ${T.steps[s.id].toUpperCase()}`,
        ...s.fields.filter((f) => f !== "consent" && data[f]).map((f) => `${labels[f]} : ${display(f)}`),
        "",
      ]),
    ].join("\n");

    return (
      <div ref={topRef} className="scroll-mt-28">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="no-print border border-ink/10 bg-white p-8 md:p-12" role="status">
          <CheckCircle2 className="size-12 text-brass" strokeWidth={1.25} aria-hidden />
          <h2 className="mt-6 font-display text-4xl text-ink">{T.readyTitle}</h2>
          <p className="mt-3 text-muted">
            {T.fileNumber} <strong className="font-semibold text-ink">{result.reference}</strong>
          </p>
          {result.stored ? (
            <p className="mt-6 max-w-2xl leading-relaxed text-body/80">
              {T.stored}
            </p>
          ) : (
            <p className="mt-6 max-w-2xl leading-relaxed text-body/80">
              {T.notStored}
            </p>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappHref(site.whatsapp, summary)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#1f9d55] px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#178347]"
            >
              <WhatsAppIcon className="size-4" /> {T.sendWhatsapp}
            </a>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(`${T.summaryTitle} ${result.reference} — ${data.lastName} ${data.firstNames}`)}&body=${encodeURIComponent(summary)}`}
              className="inline-flex items-center justify-center gap-3 bg-ink px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-ink-soft"
            >
              <Mail className="size-4" /> {T.sendEmail}
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-3 border border-ink/20 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink hover:border-ink"
            >
              <Printer className="size-4" /> {T.print}
            </button>
          </div>

          <div className="mt-10 border-t border-ink/10 pt-8">
            <p className="eyebrow text-brass">{T.finalize}</p>
            <ol className="mt-4 space-y-2 text-body/80">
              {T.finalizeSteps.map((line, i) => (
                <li key={i}>
                  {i + 1}. {line.replace("{fee}", registrationFee)}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-muted">{address}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setData(empty);
              setStep(0);
            }}
            className="mt-8 inline-flex items-center gap-2 text-sm text-muted underline"
          >
            <RotateCcw className="size-3.5" /> {T.restart}
          </button>
        </motion.div>

        {/* Version imprimable */}
        <section className="print-area mt-12 border border-ink/10 bg-white p-8 md:p-12" aria-label={T.printable}>
          <header className="flex items-start justify-between gap-6 border-b border-ink/15 pb-6">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo/logo.jpg" alt={`Logo — ${t.common.siteName}`} className="h-20 w-auto" />
              <div>
                <p className="font-display text-2xl text-ink">{t.common.siteName}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-muted">{site.fullName}</p>
              </div>
            </div>
            <div className="text-right text-sm">
              <p className="font-semibold text-ink">{T.short}</p>
              <p className="text-muted">{result.reference}</p>
              <p className="text-muted">{new Date(result.submittedAt).toLocaleDateString(dateLocale)}</p>
            </div>
          </header>
          {steps.map((s) => (
            <div key={s.id} className="mt-8 break-inside-avoid">
              <h3 className="eyebrow text-brass">{T.steps[s.id]}</h3>
              <dl className="mt-3 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
                {s.fields
                  .filter((f) => f !== "consent" && f !== "message")
                  .map((f) => (
                    <div key={f} className="flex gap-2 border-b border-ink/10 py-1.5">
                      <dt className="w-44 shrink-0 text-muted">{labels[f]}</dt>
                      <dd className="font-medium text-ink">{display(f) || "—"}</dd>
                    </div>
                  ))}
              </dl>
              {s.fields.includes("message") && data.message && <p className="mt-3 text-sm text-body/80">{labels.message} : {data.message}</p>}
            </div>
          ))}
          <div className="mt-10 grid gap-8 text-sm sm:grid-cols-2">
            <div className="h-24 border border-dashed border-ink/25 p-3 text-muted">{T.signature}</div>
            <div className="h-24 border border-dashed border-ink/25 p-3 text-muted">{T.office}</div>
          </div>
          <p className="mt-6 text-xs text-muted">
            {address} · {site.phones.join(" · ")} · {site.email}
          </p>
        </section>
      </div>
    );
  }

  /* ─── Formulaire ────────────────────────────────────────────── */
  const field = (k: keyof InscriptionData, props: { type?: string; required?: boolean; placeholder?: string; autoComplete?: string; className?: string } = {}) => (
    <div className={props.className}>
      <label htmlFor={`fi-${k}`} className="eyebrow text-muted">
        {labels[k]}
        {props.required && " *"}
      </label>
      <input
        id={`fi-${k}`}
        name={k}
        type={props.type ?? "text"}
        value={data[k]}
        onChange={set(k)}
        placeholder={props.placeholder}
        autoComplete={props.autoComplete}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `fi-${k}-err` : undefined}
        className={inputCls}
      />
      <FieldError id={`fi-${k}-err`} msg={errors[k]} />
    </div>
  );

  const select = (k: keyof InscriptionData, options: Option[], required = true) => (
    <div>
      <label htmlFor={`fi-${k}`} className="eyebrow text-muted">
        {labels[k]}
        {required && " *"}
      </label>
      <select id={`fi-${k}`} name={k} value={data[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `fi-${k}-err` : undefined} className={cn(inputCls, "appearance-none")}>
        <option value="">{t.common.choose}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <FieldError id={`fi-${k}-err`} msg={errors[k]} />
    </div>
  );

  const choice = (k: keyof InscriptionData, values: string[]) => (
    <fieldset>
      <legend className="eyebrow text-muted">{labels[k]} *</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {values.map((v) => (
          <label
            key={v}
            className={cn(
              "cursor-pointer border px-5 py-3 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brass",
              data[k] === v ? "border-ink bg-ink text-white" : "border-ink/15 text-ink hover:border-ink",
            )}
          >
            <input type="radio" name={k} value={v} checked={data[k] === v} onChange={set(k)} className="sr-only" id={v === values[0] ? `fi-${k}` : undefined} />
            {valueLabel(v)}
          </label>
        ))}
      </div>
      <FieldError id={`fi-${k}-err`} msg={errors[k]} />
    </fieldset>
  );

  return (
    <div ref={topRef} className="scroll-mt-28">
      {/* Progression */}
      <ol className="mb-12 grid grid-cols-4 gap-2" aria-label={T.stepsAria}>
        {steps.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              disabled={i > step}
              onClick={() => i < step && setStep(i)}
              aria-current={i === step ? "step" : undefined}
              className="group w-full text-left disabled:cursor-default"
            >
              <span className={cn("block h-1 w-full transition-colors duration-500", i <= step ? "bg-brass" : "bg-ink/10")} />
              <span className={cn("mt-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em]", i === step ? "text-ink" : "text-muted")}>
                <span className={cn("grid size-6 shrink-0 place-items-center rounded-full border text-[11px]", i < step ? "border-brass bg-brass text-ink" : i === step ? "border-ink" : "border-ink/20")}>
                  {i < step ? <Check className="size-3.5" /> : i + 1}
                </span>
                <span className="hidden sm:inline">{T.steps[s.id]}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <form onSubmit={submit} noValidate>
        <AnimatePresence mode="wait">
          <motion.fieldset
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.4, ease }}
          >
            <legend className="font-display text-4xl text-ink">
              <span className="mr-3 text-xl italic text-brass">0{step + 1}</span>
              {T.steps[steps[step].id]}
            </legend>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {step === 0 && (
                <>
                  {field("lastName", { required: true, autoComplete: "family-name" })}
                  {field("firstNames", { required: true, autoComplete: "given-name" })}
                  {choice("gender", [...genders])}
                  {field("birthDate", { type: "date", required: true, autoComplete: "bday" })}
                  {field("birthPlace", { required: true })}
                  {field("nationality", { required: true })}
                  {field("idNumber", { placeholder: T.optional })}
                </>
              )}
              {step === 1 && (
                <>
                  {field("phone", { type: "tel", required: true, placeholder: "+237 6…", autoComplete: "tel" })}
                  {field("whatsapp", { type: "tel", placeholder: T.ifDifferent })}
                  {field("email", { type: "email", placeholder: T.optional, autoComplete: "email" })}
                  {field("address", { required: true, placeholder: T.addressPlaceholder, autoComplete: "address-level2" })}
                  {field("guardianName", { placeholder: T.optional })}
                  {field("guardianPhone", { type: "tel", placeholder: T.optional })}
                </>
              )}
              {step === 2 && (
                <>
                  {select("lastDiploma", diplomas.map((d) => ({ value: d, label: valueLabel(d) })))}
                  {field("diplomaSeries", { placeholder: T.seriesPlaceholder })}
                  {field("diplomaYear", { type: "number", placeholder: String(new Date().getFullYear()) })}
                  {field("lastSchool", { placeholder: T.optional })}
                </>
              )}
              {step === 3 && (
                <>
                  <div className="md:col-span-2">{select("cycle", cycleOptions)}</div>
                  <p className="text-sm leading-relaxed text-body/80 md:col-span-2">
                    {T.threeA}<strong className="font-semibold text-ink">{T.threeStrong}</strong>{T.threeB}
                  </p>
                  {(["choice1", "choice2", "choice3"] as const).map((k) => (
                    <div key={k} className={k === "choice1" ? "md:col-span-2" : ""}>
                      <label htmlFor={`fi-${k}`} className="eyebrow text-muted">
                        {labels[k]} *
                      </label>
                      <select
                        id={`fi-${k}`}
                        name={k}
                        value={data[k]}
                        onChange={set(k)}
                        aria-invalid={!!errors[k]}
                        aria-describedby={errors[k] ? `fi-${k}-err` : undefined}
                        className={cn(inputCls, "appearance-none")}
                      >
                        <option value="">{data.cycle ? t.common.choose : T.cycleFirst}</option>
                        {groups.map((g) => (
                          <optgroup key={g} label={g}>
                            {available
                              .filter((o) => o.pole === g)
                              .map((o) => (
                                <option key={o.value} value={o.value}>
                                  {o.label}
                                </option>
                              ))}
                          </optgroup>
                        ))}
                      </select>
                      <FieldError id={`fi-${k}-err`} msg={errors[k]} />
                    </div>
                  ))}
                  <div className="md:col-span-2">{choice("schedule", [...schedules])}</div>
                  <label className="flex cursor-pointer items-start gap-3 md:col-span-2">
                    <input type="checkbox" checked={data.financing === "oui"} onChange={set("financing")} className="mt-1 size-4 accent-[var(--brand-primary)]" />
                    <span className="text-sm leading-relaxed text-body/80">{T.financing}</span>
                  </label>
                  <div className="md:col-span-2">
                    <label htmlFor="fi-message" className="eyebrow text-muted">
                      {labels.message}
                    </label>
                    <textarea id="fi-message" name="message" rows={3} value={data.message} onChange={set("message")} className={cn(inputCls, "resize-y")} />
                  </div>
                  <div className="md:col-span-2">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        id="fi-consent"
                        type="checkbox"
                        checked={data.consent === "oui"}
                        onChange={set("consent")}
                        aria-invalid={!!errors.consent}
                        aria-describedby={errors.consent ? "fi-consent-err" : undefined}
                        className="mt-1 size-4 accent-[var(--brand-primary)]"
                      />
                      <span className="text-sm leading-relaxed text-body/80">
                        {T.consent} *
                      </span>
                    </label>
                    <FieldError id="fi-consent-err" msg={errors.consent} />
                  </div>
                </>
              )}
            </div>
          </motion.fieldset>
        </AnimatePresence>

        {/* Champ piège anti-robots */}
        <div className="hidden" aria-hidden>
          <label htmlFor="fi-website">Website</label>
          <input id="fi-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        {serverError && (
          <p className="mt-8 text-sm text-red-700" role="alert">
            {serverError}
          </p>
        )}

        <div className="mt-12 flex flex-col-reverse gap-4 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => {
                setStep((s) => s - 1);
                scrollTop();
              }}
              className="inline-flex items-center justify-center gap-2 px-2 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted hover:text-ink"
            >
              <ArrowLeft className="size-4" /> {T.previous}
            </button>
          ) : (
            <p className="text-xs text-muted">{T.requiredNote}</p>
          )}
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center justify-center gap-3 bg-brass px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-white disabled:opacity-60"
          >
            {status === "sending" ? (
              <Loader2 className="size-4 animate-spin" />
            ) : step < steps.length - 1 ? (
              <>
                {T.continue} <ArrowRight className="size-4" />
              </>
            ) : (
              <>
                {T.submit} <Check className="size-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

const inputCls =
  "mt-1 w-full border-b border-ink/20 bg-transparent py-3 text-[0.98rem] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink aria-[invalid=true]:border-red-700";

function FieldError({ id, msg }: { id: string; msg?: string }) {
  return msg ? (
    <p id={id} className="mt-2 text-sm text-red-700">
      {msg}
    </p>
  ) : null;
}
