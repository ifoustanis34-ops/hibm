/**
 * Modèle de données du site. Ces types décrivent aussi le contrat de
 * l'API Spring Boot à venir (voir docs/ARCHITECTURE.md) : le backend
 * renverra exactement ces formes en JSON.
 */

export type CycleId = "capacite" | "bts-hnd" | "licence-pro" | "master-pro";

export interface Cycle {
  id: CycleId;
  name: string;
  /** Intitulé anglais (bilinguisme). */
  englishName: string | null;
  /** Niveau de sortie (Bac + n), null si non précisé par la brochure. */
  level: string | null;
  /** Texte de présentation ; null tant que la brochure n'est pas intégrée. */
  description: string | null;
  /** Conditions d'admission ; liste vide tant qu'elles ne sont pas communiquées. */
  admissionRequirements: string[];
  duration: string | null;
  diploma: string | null;
  /** Objectif du cycle (brochure). */
  objective: string | null;
}

export interface Specialty {
  slug: string;
  name: string;
  /** Regroupement éventuel (ex. « Hôtellerie »). */
  group?: string;
  poleSlug: string;
  cycles: CycleId[];
  /** Champs détaillés : facultatifs, à compléter par l'établissement. */
  presentation?: string;
  objectives?: string[];
  careers?: string[];
}

export interface Pole {
  slug: string;
  number: number;
  name: string;
  /** Nom court pour les filtres et menus. */
  shortName: string;
  summary: string;
  /** Cycles proposés dans le pôle (brochure 2026-2027). */
  cycles: CycleId[];
  /** Emplacement de la photographie (sans extension) dans /public. */
  image: string;
  specialties: Specialty[];
}

export interface TuitionLine {
  /** Identifiant stable de la ligne (indépendant de la langue). */
  id: string;
  /** Libellé de la filière, à l'identique de la brochure. */
  label: string;
  /** Pôles concernés par cette ligne (pour l'afficher sur leur page). */
  poleSlugs: string[];
  /** Frais d'inscription en FCFA. */
  registration: number;
  /** Scolarité annuelle en FCFA. */
  annualFee: number;
}

export interface Fees {
  currency: "FCFA";
  /** Frais d'inscription, toutes filières. */
  registration: number;
  /** Grille annuelle BTS / HND (brochure 2026-2027). */
  tuitionBtsHnd: TuitionLine[];
  /** Précisions officielles. */
  notes: string[];
}

export interface KeyFigure {
  id: string;
  label: string;
  /** null = non renseigné : le chiffre n'est pas affiché. */
  value: number | null;
  suffix?: string;
}

export interface Person {
  id: string;
  name: string | null;
  role: string | null;
  specialty: string | null;
  bio: string | null;
  image: string;
}

export interface ArticleBlock {
  type: "p" | "h2" | "ul" | "gallery";
  text?: string;
  items?: string[];
  /** Bloc « gallery » : photos réelles (chemin sans extension sous /public, texte alternatif, format paysage). */
  images?: { src: string; alt: string; wide?: boolean; ratio?: number }[];
  /* ratio : affiche l'image entière (documents, affiches) au lieu de la recadrer. */
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  cover: string;
  body: ArticleBlock[];
}

export interface GalleryItem {
  id: string;
  image: string;
  label: string;
  category: string;
}

export interface ImageAsset {
  /** URL publique de l'image, ou null si la photographie n'est pas encore fournie. */
  src: string | null;
  alt: string;
  label: string;
  /** Chemin attendu, affiché comme aide au remplacement. */
  expectedPath: string;
  /** Mention « photographie à venir » dans la langue de la page. */
  pending?: string;
}
