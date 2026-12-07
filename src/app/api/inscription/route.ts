import { NextResponse } from "next/server";
import { cycles, poles } from "@/content/poles";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { makeReference, sanitize, validateInscription } from "@/lib/inscription";

/**
 * Réception de la pré-inscription en ligne (la fiche officielle reste à retirer au secrétariat).
 * - Validation complète côté serveur, champ piège anti-robots, limitation de débit.
 * - Attribution d'un numéro de dossier.
 * - Si API_URL est défini : transmission à l'API Spring Boot
 *   (POST /api/public/inscriptions) qui l'enregistre et notifie le secrétariat.
 * - Sinon : réponse `stored: false` ; le navigateur propose d'imprimer la fiche
 *   et de l'envoyer au secrétariat par e-mail ou WhatsApp.
 */
const hits = new Map<string, number[]>();
const WINDOW = 30 * 60 * 1000;
const MAX = 5;

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) {
    const lang = new URL(req.url).searchParams.get("lang");
    return NextResponse.json({ ok: false, error: getDictionary(isLocale(lang) ? lang : "fr").inscription.tooMany }, { status: 429 });
  }
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  if (typeof body.website === "string" && body.website) return NextResponse.json({ ok: true, stored: true, reference: makeReference() });

  const locale = isLocale(body.locale) ? body.locale : "fr";
  const data = sanitize(body);
  const errors = validateInscription(
    data,
    undefined,
    {
      cycles: cycles.map((c) => c.id),
      specialties: poles.flatMap((p) => p.specialties.map((s) => ({ value: `${p.slug}/${s.slug}`, cycles: s.cycles }))),
    },
    getDictionary(locale).inscription.errors,
  );
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const reference = makeReference();
  const submittedAt = new Date().toISOString();
  const api = process.env.API_URL?.replace(/\/$/, "");
  if (!api) return NextResponse.json({ ok: true, stored: false, reference, submittedAt });

  try {
    const res = await fetch(`${api}/api/public/inscriptions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, reference, submittedAt, locale }),
    });
    if (!res.ok) throw new Error(String(res.status));
    return NextResponse.json({ ok: true, stored: true, reference, submittedAt });
  } catch {
    return NextResponse.json({ ok: true, stored: false, reference, submittedAt });
  }
}
