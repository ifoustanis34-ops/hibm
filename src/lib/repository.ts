import "server-only";
import { getContent } from "@/content";
import type { Article, Fees, KeyFigure, Person, Pole, Specialty } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { getLocale } from "@/i18n/server";

/**
 * Point d'accès unique aux contenus, dans la langue de la requête.
 *
 * Aujourd'hui : contenus locaux (src/content, traduits via src/content/index.ts).
 * Demain : si API_URL est défini, les données viennent de l'API Spring Boot
 * (endpoints publics décrits dans docs/ARCHITECTURE.md, paramètre ?lang=fr|en).
 * En cas d'erreur réseau, le site retombe sur le contenu local : il ne tombe jamais.
 */
const API_URL = process.env.API_URL?.replace(/\/$/, "");

async function fromApi<T>(endpoint: string, locale: Locale, fallback: T): Promise<T> {
  if (!API_URL) return fallback;
  try {
    const res = await fetch(`${API_URL}/api/public${endpoint}?lang=${locale}`, { next: { revalidate: 300, tags: [endpoint] } });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

const loc = async (locale?: Locale) => locale ?? (await getLocale());

export async function getPoles(locale?: Locale) {
  const l = await loc(locale);
  return fromApi<Pole[]>("/poles", l, getContent(l).poles);
}

export async function getPole(slug: string, locale?: Locale) {
  return (await getPoles(locale)).find((p) => p.slug === slug) ?? null;
}

export async function getAllSpecialties(locale?: Locale): Promise<Specialty[]> {
  return (await getPoles(locale)).flatMap((p) => p.specialties);
}

export async function getSpecialty(poleSlug: string, slug: string, locale?: Locale) {
  const pole = await getPole(poleSlug, locale);
  const specialty = pole?.specialties.find((s) => s.slug === slug) ?? null;
  return pole && specialty ? { pole, specialty } : null;
}

export async function getArticles(locale?: Locale): Promise<Article[]> {
  const l = await loc(locale);
  const list = await fromApi<Article[]>("/articles", l, getContent(l).articles);
  return [...list].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getArticle(slug: string, locale?: Locale) {
  return (await getArticles(locale)).find((a) => a.slug === slug) ?? null;
}

export async function getFees(locale?: Locale) {
  const l = await loc(locale);
  return fromApi<Fees>("/fees", l, getContent(l).fees);
}

export async function getTeachers(locale?: Locale) {
  const l = await loc(locale);
  return fromApi<Person[]>("/teachers", l, getContent(l).teachers);
}

export async function getKeyFigures(locale?: Locale): Promise<(KeyFigure & { value: number })[]> {
  const l = await loc(locale);
  const figures = await fromApi<KeyFigure[]>("/key-figures", l, getContent(l).keyFigures);
  const specialties = (await getAllSpecialties(l)).length;
  return figures
    .map((f) => (f.id === "formations" && f.value === null && specialties > 0 ? { ...f, value: specialties } : f))
    .filter((f): f is KeyFigure & { value: number } => f.value !== null);
}
