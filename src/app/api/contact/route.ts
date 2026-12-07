import { NextResponse } from "next/server";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { validateContact } from "@/lib/contact";

/**
 * Réception du formulaire de contact.
 * - Validation côté serveur + champ piège anti-robots + limitation de débit.
 * - Si API_URL est défini, la demande est transmise à l'API Spring Boot
 *   (POST /api/public/contact), qui l'enregistre et notifie le secrétariat.
 * - Sinon, la réponse 503 indique au navigateur de proposer l'envoi par
 *   e-mail ou WhatsApp : aucun message n'est perdu silencieusement.
 */
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX = 5;

export async function POST(req: Request) {
  const lang = new URL(req.url).searchParams.get("lang");
  const t = getDictionary(isLocale(lang) ? lang : "fr").contactForm;
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) {
    return NextResponse.json({ ok: false, error: t.tooMany }, { status: 429 });
  }
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: t.invalid }, { status: 400 });
  }
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true }); // robot : ignoré silencieusement
  }

  const { data, errors } = validateContact(body, t.errors);
  if (!data) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const api = process.env.API_URL?.replace(/\/$/, "");
  if (!api) {
    return NextResponse.json({ ok: false, fallback: true }, { status: 503 });
  }
  try {
    const res = await fetch(`${api}/api/public/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(String(res.status));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, fallback: true }, { status: 502 });
  }
}
