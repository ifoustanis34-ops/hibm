/**
 * Contenu localisé. Point d'entrée unique pour les pages et composants :
 * `getContent(locale)` renvoie toutes les données du site dans la langue demandée.
 *
 * Le français est la source (site.ts, poles.ts, fees.ts…) ; l'anglais est
 * construit à partir des traductions de en.ts. Chaque élément français doit
 * avoir sa traduction : sinon une erreur est levée (le build échoue), ce qui
 * garantit qu'aucune filière, spécialité ou information n'est oubliée.
 */
import type { Locale } from "@/i18n/config";
import type { Article, Cycle, Fees, GalleryItem, KeyFigure, Pole } from "./types";
import { admissions as frAdmissions } from "./admissions";
import { articleCategories as frArticleCategories, articles as frArticles } from "./articles";
import * as en from "./en";
import { fees as frFees } from "./fees";
import { gallery as frGallery, galleryCategories as frGalleryCategories, infrastructures as frInfrastructures, slots as frSlots, teachers } from "./media";
import { cycles as frCycles, poles as frPoles } from "./poles";
import {
  advantages as frAdvantages,
  decrees as frDecrees,
  institution as frInstitution,
  keyFigures as frKeyFigures,
  partners as frPartners,
  site as frSite,
  tutelles as frTutelles,
} from "./site";

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends (...args: never[]) => unknown
      ? T
      : T extends object
        ? { -readonly [K in keyof T]: Widen<T[K]> }
        : T;

export type Content = {
  locale: Locale;
  site: Widen<typeof frSite>;
  keyFigures: KeyFigure[];
  tutelles: Widen<typeof frTutelles>;
  partners: Widen<typeof frPartners>;
  decrees: Widen<typeof frDecrees>;
  advantages: Widen<typeof frAdvantages>;
  institution: typeof frInstitution;
  poles: Pole[];
  cycles: Cycle[];
  fees: Fees;
  admissions: { year: string; opening: string; rules: string[]; documents: { id: string; label: string; note?: string }[] };
  articles: Article[];
  articleCategories: string[];
  gallery: GalleryItem[];
  galleryCategories: string[];
  slots: Widen<typeof frSlots>;
  infrastructures: Widen<typeof frInfrastructures>;
  teachers: typeof teachers;
};

const fr: Content = {
  locale: "fr",
  site: frSite,
  keyFigures: frKeyFigures,
  tutelles: frTutelles,
  partners: frPartners,
  decrees: frDecrees,
  advantages: frAdvantages,
  institution: frInstitution,
  poles: frPoles,
  cycles: frCycles,
  fees: frFees,
  admissions: { ...frAdmissions, documents: [...frAdmissions.documents] },
  articles: frArticles,
  articleCategories: [...frArticleCategories],
  gallery: frGallery,
  galleryCategories: [...frGalleryCategories],
  slots: frSlots,
  infrastructures: frInfrastructures,
  teachers,
};

/** Traduction obligatoire : lève une erreur explicite si elle manque. */
function req<T>(value: T | undefined, what: string): T {
  if (value === undefined || value === null || value === "") throw new Error(`[i18n] Traduction anglaise manquante : ${what}`);
  return value;
}

function buildEnglish(): Content {
  const poles: Pole[] = frPoles.map((p) => {
    const t = req(en.enPoles[p.slug], `pôle ${p.slug}`);
    return {
      ...p,
      name: t.name,
      shortName: t.shortName,
      summary: t.summary,
      specialties: p.specialties.map((s) => {
        const ts = req(t.specialties[s.slug], `spécialité ${p.slug}/${s.slug}`);
        return { ...s, name: ts.name, ...(s.group ? { group: req(ts.group, `groupe ${s.slug}`) } : {}) };
      }),
    };
  });
  const extra = Object.entries(en.enPoles).flatMap(([pole, t]) =>
    Object.keys(t.specialties).filter((slug) => !frPoles.find((p) => p.slug === pole)?.specialties.some((s) => s.slug === slug)).map((slug) => `${pole}/${slug}`),
  );
  if (extra.length) throw new Error(`[i18n] Traductions sans spécialité française correspondante : ${extra.join(", ")}`);

  const cycles: Cycle[] = frCycles.map((c) => ({ ...c, ...req(en.enCycles[c.id], `cycle ${c.id}`) }));

  if (en.enFees.tuitionLabels.length !== frFees.tuitionBtsHnd.length) throw new Error("[i18n] Grille des frais : nombre de lignes différent.");
  const fees: Fees = {
    ...frFees,
    tuitionBtsHnd: frFees.tuitionBtsHnd.map((l, i) => ({ ...l, label: en.enFees.tuitionLabels[i] })),
    notes: en.enFees.notes,
  };

  const documents = frAdmissions.documents.map((d) => ({ id: d.id, ...req(en.enAdmissions.documents[d.id], `pièce ${d.id}`) }));

  const site = { ...frSite, name: en.enSite.name, tagline: en.enSite.tagline, motto: en.enSite.motto, promise: en.enSite.promise, country: en.enSite.country, address: { ...frSite.address, ...en.enSite.address } };

  const articles: Article[] = frArticles.map((a) => {
    const t = req(en.enArticles[a.slug], `article ${a.slug}`);
    return {
      ...a,
      title: t.title,
      excerpt: t.excerpt,
      category: req(en.enArticleCategories[a.category], `catégorie ${a.category}`),
      body: t.body.map((b) => {
        if (b.type !== "ul") return b;
        if (b.items[0] === "@documents") return { type: "ul" as const, items: documents.map((d) => (d.note ? `${d.label} (${d.note})` : d.label)) };
        if (b.items[0] === "@contacts") return { type: "ul" as const, items: [...frSite.phones, frSite.email] };
        return b;
      }),
    };
  });

  const slots = Object.fromEntries(
    Object.entries(frSlots).map(([k, v]) => [k, { ...v, ...req(en.enMedia.slots[k], `emplacement photo ${k}`) }]),
  ) as unknown as Content["slots"];

  return {
    locale: "en",
    site,
    keyFigures: frKeyFigures.map((k) => ({ ...k, label: req(en.enKeyFigures[k.id], `chiffre clé ${k.id}`) })),
    tutelles: frTutelles.map((t) => ({ ...t, name: req(en.enTutelles[t.id], `tutelle ${t.id}`), city: t.city === "Buéa" ? "Buea" : t.city })),
    partners: frPartners.map((p) => ({ ...p, role: req(en.enPartners[p.id], `partenaire ${p.id}`) })),
    decrees: frDecrees.map((d) => ({ ...d, date: req(en.enDecreeDates[d.id], `arrêté ${d.id}`) })),
    advantages: frAdvantages.map((a) => ({ ...a, ...req(en.enAdvantages[a.id], `atout ${a.id}`) })),
    institution: {
      ...frInstitution,
      presentation: en.enInstitution.presentation,
      commitments: en.enInstitution.commitments,
      values: frInstitution.values.map((v, i) => ({
        title: req(en.enInstitution.values[i], `valeur ${v.title}`),
        text: v.text ? req(en.enInstitution.valueTexts[i], `texte valeur ${v.title}`) : "",
      })),
      history: frInstitution.history && req(en.enInstitution.history, "historique"),
      vision: frInstitution.vision && req(en.enInstitution.vision, "vision"),
      mission: frInstitution.mission && req(en.enInstitution.mission, "mission"),
      objectives: frInstitution.objectives.map((o, i) => req(en.enInstitution.objectives[i], `objectif ${i + 1}`)),
      promoter: {
        ...frInstitution.promoter,
        title: en.enInstitution.promoterTitle,
        message: frInstitution.promoter.message && req(en.enInstitution.promoterMessage, "message du Promoteur"),
      },
      administration: frInstitution.administration.map((p) => ({ ...p, role: p.role && req(en.enInstitution.roles[p.role], `fonction ${p.role}`) })),
    },
    poles,
    cycles,
    fees,
    admissions: { year: frAdmissions.year, opening: en.enAdmissions.opening, rules: en.enAdmissions.rules, documents },
    articles,
    articleCategories: frArticleCategories.map((c) => req(en.enArticleCategories[c], `catégorie ${c}`)),
    gallery: frGallery.map((g) => ({
      ...g,
      label: req(en.enMedia.galleryLabels[g.label], `libellé galerie ${g.label}`),
      category: req(en.enMedia.galleryCategories[g.category], `catégorie galerie ${g.category}`),
    })),
    galleryCategories: frGalleryCategories.map((c) => req(en.enMedia.galleryCategories[c], `catégorie galerie ${c}`)),
    slots,
    infrastructures: frInfrastructures.map((i) => ({ ...i, label: req(en.enMedia.infrastructures[i.id], `infrastructure ${i.id}`) })),
    teachers,
  };
}

const english = buildEnglish();

export function getContent(locale: Locale): Content {
  return locale === "en" ? english : fr;
}

/** Montant en FCFA selon la langue : 25 000 FCFA (fr) · 25,000 FCFA (en). */
export function formatFcfa(amount: number, locale: Locale = "fr") {
  if (locale === "en") return `${new Intl.NumberFormat("en-GB").format(amount)} FCFA`;
  return `${new Intl.NumberFormat("fr-FR").format(amount).replace(/[\s ]/g, " ")} FCFA`;
}

/** Libellé complet d'une spécialité (avec son groupe éventuel). */
export const specialtyLabel = (s: { name: string; group?: string }) => (s.group ? `${s.group} — ${s.name}` : s.name);
