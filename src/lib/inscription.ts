/**
 * Pré-inscription en ligne : modèle, étapes et validation partagés entre le
 * navigateur et le serveur (src/app/api/inscription/route.ts).
 *
 * Elle prépare le dossier ; la fiche d'inscription officielle est à retirer
 * au secrétariat du campus (brochure 2026-2027). Conformément à la brochure,
 * le candidat indique trois spécialités par ordre de préférence.
 */

export const diplomas = [
  "Baccalauréat",
  "GCE Advanced Level",
  "BTS",
  "HND",
  "DUT",
  "Licence",
  "Licence Professionnelle",
  "Master",
  "Autre",
] as const;

export type InscriptionData = {
  // Identité
  lastName: string;
  firstNames: string;
  gender: string;
  birthDate: string;
  birthPlace: string;
  nationality: string;
  idNumber: string;
  // Coordonnées
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  guardianName: string;
  guardianPhone: string;
  // Parcours
  lastDiploma: string;
  diplomaSeries: string;
  diplomaYear: string;
  lastSchool: string;
  // Formation souhaitée
  cycle: string;
  choice1: string;
  choice2: string;
  choice3: string;
  schedule: string;
  financing: string;
  message: string;
  consent: string;
};

export const emptyInscription: InscriptionData = {
  lastName: "",
  firstNames: "",
  gender: "",
  birthDate: "",
  birthPlace: "",
  nationality: "Camerounaise",
  idNumber: "",
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  guardianName: "",
  guardianPhone: "",
  lastDiploma: "",
  diplomaSeries: "",
  diplomaYear: "",
  lastSchool: "",
  cycle: "",
  choice1: "",
  choice2: "",
  choice3: "",
  schedule: "",
  financing: "",
  message: "",
  consent: "",
};

/** Étapes du formulaire ; les intitulés sont dans le dictionnaire (inscription.steps / inscription.labels). */
export const steps: { id: "identite" | "coordonnees" | "parcours" | "formation"; fields: (keyof InscriptionData)[] }[] = [
  { id: "identite", fields: ["lastName", "firstNames", "gender", "birthDate", "birthPlace", "nationality", "idNumber"] },
  { id: "coordonnees", fields: ["phone", "whatsapp", "email", "address", "guardianName", "guardianPhone"] },
  { id: "parcours", fields: ["lastDiploma", "diplomaSeries", "diplomaYear", "lastSchool"] },
  { id: "formation", fields: ["cycle", "choice1", "choice2", "choice3", "schedule", "financing", "message", "consent"] },
];

/** Valeurs enregistrées (en français, pour le secrétariat) ; leur affichage est traduit (inscription.values). */
export const genders = ["Féminin", "Masculin"] as const;
export const schedules = ["Cours du jour", "Cours du soir"] as const;

/** Messages d'erreur (dictionnaire inscription.errors de la langue du candidat). */
export type InscriptionErrors = {
  lastName: string;
  firstNames: string;
  option: string;
  birthDate: string;
  birthPlace: string;
  nationality: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  number: string;
  lastDiploma: string;
  year: string;
  cycle: string;
  choices: readonly string[];
  unknownSpecialty: string;
  notInCycle: string;
  different: string;
  schedule: string;
  consent: string;
};

const PHONE = /^[+\d\s().-]{8,20}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS: Partial<Record<keyof InscriptionData, number>> = { message: 1500 };

export function sanitize(input: Record<string, unknown>): InscriptionData {
  const out = { ...emptyInscription };
  for (const k of Object.keys(emptyInscription) as (keyof InscriptionData)[]) {
    const v = input[k];
    out[k] = typeof v === "string" ? v.trim().slice(0, LIMITS[k] ?? 160) : "";
  }
  return out;
}

/** Valide les champs demandés (une étape, ou toute la fiche). */
export function validateInscription(
  d: InscriptionData,
  fields: (keyof InscriptionData)[] = Object.keys(emptyInscription) as (keyof InscriptionData)[],
  options: { cycles: string[]; specialties: { value: string; cycles: string[] }[] } = { cycles: [], specialties: [] },
  m: InscriptionErrors,
) {
  const e: Partial<Record<keyof InscriptionData, string>> = {};
  const has = (k: keyof InscriptionData) => fields.includes(k);
  const year = new Date().getFullYear();

  if (has("lastName") && d.lastName.length < 2) e.lastName = m.lastName;
  if (has("firstNames") && d.firstNames.length < 2) e.firstNames = m.firstNames;
  if (has("gender") && !(genders as readonly string[]).includes(d.gender)) e.gender = m.option;
  if (has("birthDate")) {
    const t = Date.parse(d.birthDate);
    const age = (Date.now() - t) / (365.25 * 864e5);
    if (!d.birthDate || Number.isNaN(t) || age < 14 || age > 80) e.birthDate = m.birthDate;
  }
  if (has("birthPlace") && d.birthPlace.length < 2) e.birthPlace = m.birthPlace;
  if (has("nationality") && d.nationality.length < 2) e.nationality = m.nationality;

  if (has("phone") && !PHONE.test(d.phone)) e.phone = m.phone;
  if (has("whatsapp") && d.whatsapp && !PHONE.test(d.whatsapp)) e.whatsapp = m.whatsapp;
  if (has("email") && d.email && !EMAIL.test(d.email)) e.email = m.email;
  if (has("address") && d.address.length < 2) e.address = m.address;
  if (has("guardianPhone") && d.guardianPhone && !PHONE.test(d.guardianPhone)) e.guardianPhone = m.number;

  if (has("lastDiploma") && !(diplomas as readonly string[]).includes(d.lastDiploma)) e.lastDiploma = m.lastDiploma;
  if (has("diplomaYear") && d.diplomaYear) {
    const y = Number(d.diplomaYear);
    if (!Number.isInteger(y) || y < year - 60 || y > year + 1) e.diplomaYear = m.year;
  }

  if (has("cycle") && (!d.cycle || (options.cycles.length && !options.cycles.includes(d.cycle)))) e.cycle = m.cycle;
  const choices = ["choice1", "choice2", "choice3"] as const;
  choices.forEach((k, i) => {
    if (!has(k)) return;
    const v = d[k];
    const spec = options.specialties.find((o) => o.value === v);
    if (!v) e[k] = m.choices[i];
    else if (options.specialties.length && !spec) e[k] = m.unknownSpecialty;
    else if (spec && d.cycle && !spec.cycles.includes(d.cycle)) e[k] = m.notInCycle;
    else if (choices.slice(0, i).some((p) => d[p] === v)) e[k] = m.different;
  });
  if (has("schedule") && !(schedules as readonly string[]).includes(d.schedule)) e.schedule = m.schedule;
  if (has("consent") && d.consent !== "oui") e.consent = m.consent;

  return e;
}

export function makeReference() {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `HIBM-${year}-${rand}`;
}
