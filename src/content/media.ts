import type { GalleryItem, Person } from "./types";

/**
 * Emplacements photographiques du site.
 *
 * Chaque valeur est un chemin SANS extension sous /public. Pour placer une
 * photographie, déposez simplement un fichier .jpg, .jpeg, .png, .webp ou
 * .avif portant ce nom (ex. /public/images/campus/hero.jpg) : il remplace
 * automatiquement l'espace réservé, sans modifier le code.
 *
 * Règle : uniquement de vraies photographies de HIBM. Pas d'images générées
 * par IA présentées comme les étudiants, enseignants ou locaux de l'Institut.
 */
export const slots = {
  hero: { path: "/images/campus/hero", label: "Façade du bâtiment principal", alt: "Le bâtiment principal de l’Institut Universitaire HIBM à Mendong, Yaoundé" },
  presentation: { path: "/images/campus/presentation-etudiants", label: "Les étudiants dans la cour du campus", alt: "Les étudiants de l’Institut Universitaire HIBM rassemblés dans la cour du campus" },
  admissions: { path: "/images/campus/admissions", label: "Étudiants en cours", alt: "Étudiants en cours dans une salle de l’Institut Universitaire HIBM" },
  institut: { path: "/images/campus/institut", label: "Bâtiment principal", alt: "L’Institut Universitaire HIBM" },
  contact: { path: "/images/campus/acces", label: "Entrée de l’établissement", alt: "Entrée de l’Institut Universitaire HIBM" },
} as const;

export const infrastructures = [
  { id: "batiment", path: "/images/campus/batiment-principal", label: "Bâtiment principal" },
  { id: "salles", path: "/images/campus/salles-de-cours", label: "Salles de cours" },
  { id: "informatique", path: "/images/campus/salle-informatique", label: "Salle informatique" },
  { id: "sante", path: "/images/campus/salle-sante", label: "Salle de travaux pratiques — santé" },
  { id: "cour", path: "/images/campus/cour", label: "Cour du campus" },
] as const;

/** Profils enseignants : à compléter avec les informations transmises par l'établissement. */
export const teachers: Person[] = Array.from({ length: 4 }, (_, i) => ({
  id: `enseignant-${i + 1}`,
  name: null,
  role: null,
  specialty: null,
  bio: null,
  image: `/images/enseignants/enseignant-${i + 1}`,
}));

/** Thèmes de la galerie (photographies réelles fournies par l'établissement, décembre 2026). */
export const galleryCategories = ["Étudiants", "Cours", "Travaux pratiques", "Campus", "Visite des locaux"] as const;

const g = (id: string, label: string, category: string): GalleryItem => ({
  id,
  image: `/images/galerie/${id}`,
  label,
  category,
});

/** Galerie de la vie universitaire. Les sept premières photographies figurent aussi sur l'accueil. */
export const gallery: GalleryItem[] = [
  g("etudiants-1", "Les étudiants de HIBM", "Étudiants"),
  g("cours-1", "En cours", "Cours"),
  g("tp-info-1", "Salle informatique", "Travaux pratiques"),
  g("tp-sante-1", "Travaux pratiques en sciences de la santé", "Travaux pratiques"),
  g("campus-1", "Le bâtiment principal", "Campus"),
  g("cours-2", "Cours en salle", "Cours"),
  g("tp-info-2", "Travaux pratiques en informatique", "Travaux pratiques"),
  g("etudiants-2", "Rassemblement dans la cour", "Étudiants"),
  g("cours-3", "Cours en salle", "Cours"),
  g("tp-info-3", "Salle informatique", "Travaux pratiques"),
  g("tp-info-4", "Travaux pratiques en informatique", "Travaux pratiques"),
  g("tp-sante-2", "Travaux pratiques en sciences de la santé", "Travaux pratiques"),
  g("campus-2", "L’entrée du campus", "Campus"),
  g("campus-3", "La cour intérieure", "Campus"),
  g("visite-1", "Visite des locaux", "Visite des locaux"),
  g("visite-2", "Visite des locaux", "Visite des locaux"),
  g("visite-3", "Visite des locaux", "Visite des locaux"),
  g("visite-4", "Visite de la salle informatique", "Visite des locaux"),
  g("visite-5", "Visite des locaux", "Visite des locaux"),
  g("visite-6", "Visite des locaux", "Visite des locaux"),
];
