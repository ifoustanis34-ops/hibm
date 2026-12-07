import type { Cycle, CycleId, Pole, Specialty } from "./types";

/**
 * Les sept pôles de formation et leurs spécialités.
 * Source : brochure officielle HIBM 2026-2027. Ne supprimer aucune spécialité.
 *
 * Champs facultatifs d'une spécialité (présentation, objectifs, débouchés) :
 * à compléter par l'établissement ; la fiche détaillée les affiche dès
 * qu'ils sont renseignés.
 */

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const LMD: CycleId[] = ["bts-hnd", "licence-pro", "master-pro"];

function specialties(poleSlug: string, cycles: CycleId[], list: (string | { name: string; group?: string; cycles?: CycleId[] })[]): Specialty[] {
  return list.map((item) => {
    const it = typeof item === "string" ? { name: item } : item;
    return {
      slug: slugify(it.group ? `${it.group} ${it.name}` : it.name),
      name: it.name,
      ...(it.group ? { group: it.group } : {}),
      poleSlug,
      cycles: it.cycles ?? cycles,
    };
  });
}

export const poles: Pole[] = [
  {
    slug: "gestion-commerce-finance",
    number: 1,
    name: "Gestion, Commerce & Finance",
    shortName: "Gestion & Finance",
    summary:
      "Les métiers de la gestion des organisations, du commerce et de la finance : comprendre, piloter et développer l’activité de l’entreprise.",
    cycles: LMD,
    image: "/images/formations/gestion-commerce-finance",
    specialties: specialties("gestion-commerce-finance", LMD, [
      "Comptabilité et Gestion des Entreprises",
      "Comptabilité-Contrôle-Audit (CCA)",
      "Finance et Trésorerie d’Entreprise",
      "Banque et Finance / Assurance",
      "Microfinance",
      "Commerce International",
      "Marketing-Commerce-Vente",
      "Marketing Management Opérationnel",
      "Gestion des Ressources Humaines",
      "Gestion des Projets et Programmes",
      "Gestion Logistique et Transport",
      "Assistant Manager",
      "Management Événementiel",
      "Gestion des Systèmes d’Information",
      "Opérations du Transport Aérien",
    ]),
  },
  {
    slug: "genie-informatique-reseaux-telecommunications",
    number: 2,
    name: "Génie Informatique, Réseaux & Télécommunications",
    shortName: "Informatique & Réseaux",
    summary:
      "Les métiers du numérique : informatique, réseaux et télécommunications, au cœur de la transformation des entreprises et des services.",
    cycles: LMD,
    image: "/images/formations/genie-informatique-reseaux-telecommunications",
    specialties: specialties("genie-informatique-reseaux-telecommunications", LMD, [
      "Génie Logiciel",
      "Informatique de Gestion",
      "Audit et Conception des Systèmes Informatiques",
      "E-Commerce et Marketing Numérique",
      "Maintenance des Systèmes Informatiques",
      "Infographie et Web Design",
      "Réseaux et Sécurité",
      "Télécommunications",
    ]),
  },
  {
    slug: "genie-civil-electrique-mecanique",
    number: 3,
    name: "Génie Civil, Génie Électrique & Génie Mécanique",
    shortName: "Génie Civil, Électrique & Mécanique",
    summary:
      "Les métiers techniques et industriels : construire, équiper et maintenir les ouvrages, les installations et les systèmes.",
    cycles: LMD,
    image: "/images/formations/genie-civil-electrique-mecanique",
    specialties: specialties("genie-civil-electrique-mecanique", LMD, [
      "Bâtiment et Travaux Publics",
      "Géomètre Topographe",
      "Électrotechnique",
      "Maintenance des Systèmes Électroniques",
      "Maintenance des Appareils Biomédicaux",
      "Maintenance et Après-Vente Automobile",
      "Mécatronique",
    ]),
  },
  {
    slug: "carrieres-juridiques",
    number: 4,
    name: "Carrières Juridiques",
    shortName: "Carrières Juridiques",
    summary: "Les métiers du droit au service des entreprises, des administrations et des particuliers.",
    cycles: ["capacite", ...LMD],
    image: "/images/formations/carrieres-juridiques",
    specialties: specialties("carrieres-juridiques", LMD, [
      "Droit des Affaires et de l’Entreprise",
      "Droit du Commerce International",
      "Droit Foncier et Domanial",
      "Droit de la Banque, de la Microfinance et de l’Assurance",
      "Douane et Transit",
      { name: "Capacité en Droit", cycles: ["capacite"] },
    ]),
  },
  {
    slug: "etudes-medico-sanitaires",
    number: 5,
    name: "Études Médico-Sanitaires",
    shortName: "Médico-Sanitaire",
    summary: "Les métiers de la santé et du soin, au service des patients et des structures sanitaires.",
    cycles: ["bts-hnd", "master-pro"],
    image: "/images/formations/etudes-medico-sanitaires",
    specialties: specialties("etudes-medico-sanitaires", ["bts-hnd", "master-pro"], [
      "Sciences Infirmières",
      "Sage-Femme / Maïeutique",
      "Techniques de Laboratoire et d’Analyse Médicale",
    ]),
  },
  {
    slug: "sciences-de-l-education",
    number: 6,
    name: "Sciences de l’Éducation",
    shortName: "Sciences de l’Éducation",
    summary: "Les métiers de l’enseignement, de la formation et de l’accompagnement des apprenants.",
    cycles: ["bts-hnd", "master-pro"],
    image: "/images/formations/sciences-de-l-education",
    specialties: specialties("sciences-de-l-education", ["bts-hnd", "master-pro"], [
      "Administration et Gestion Scolaire",
      "Didactique des Disciplines",
      "Orientation Scolaire et Professionnelle",
      "Éducation Spécialisée",
      "Andragogie et Formation Continue",
    ]),
  },
  {
    slug: "agriculture-elevage-tourisme-culture",
    number: 7,
    name: "Agriculture, Élevage, Tourisme & Métiers de la Culture",
    shortName: "Agriculture, Tourisme & Culture",
    summary:
      "Les métiers de la terre, de l’élevage, de l’hôtellerie et de la culture : des filières ancrées dans les ressources du territoire.",
    cycles: ["bts-hnd"],
    image: "/images/formations/agriculture-elevage-tourisme-culture",
    specialties: specialties("agriculture-elevage-tourisme-culture", ["bts-hnd"], [
      "Production Animale",
      "Production Végétale",
      "Aquaculture",
      "Technique Commerciale et Agricole",
      "Entrepreneuriat Agropastoral",
      { name: "Gestion et Management Hôteliers", group: "Hôtellerie" },
      { name: "Techniques d’Hébergement", group: "Hôtellerie" },
      "Industrie de l’Habillement et du Textile",
    ]),
  },
];

/** Cycles d'études. Admission et durée : brochure 2026-2027. */
export const cycles: Cycle[] = [
  {
    id: "capacite",
    name: "Capacité",
    englishName: null,
    level: null,
    description: "Cycle proposé dans le pôle Carrières Juridiques : Capacité en Droit.",
    admissionRequirements: [],
    duration: null,
    diploma: "Capacité en Droit",
    objective: null,
  },
  {
    id: "bts-hnd",
    name: "BTS / HND",
    englishName: "Higher National Diploma",
    level: "Bac + 2",
    description: null,
    admissionRequirements: ["Baccalauréat, GCE Advanced Level ou diplôme équivalent"],
    duration: "2 ans",
    diploma: "Brevet de Technicien Supérieur / Higher National Diploma",
    objective:
      "Acquérir un savoir-faire technique permettant d’intégrer rapidement le monde professionnel ou de poursuivre en Licence.",
  },
  {
    id: "licence-pro",
    name: "Licence Professionnelle",
    englishName: "Professional Bachelor’s Degree",
    level: "Bac + 3",
    description: null,
    admissionRequirements: ["BTS, HND, DEUG ou diplôme équivalent (Bac + 2)"],
    duration: "1 an",
    diploma: "Licence Professionnelle / Professional Bachelor’s Degree",
    objective:
      "Approfondir son expertise métier, maîtriser les outils de gestion ou d’ingénierie et accéder à des postes à responsabilité.",
  },
  {
    id: "master-pro",
    name: "Master Professionnel",
    englishName: "Professional Master’s Degree",
    level: "Bac + 5",
    description: null,
    admissionRequirements: ["Licence, Maîtrise, diplôme d’Ingénieur ou équivalent (Bac + 3/4)"],
    duration: "2 ans",
    diploma: "Master Professionnel / Professional Master’s Degree",
    objective: "Développer une vision stratégique et managériale pour diriger des projets, des équipes ou une entreprise.",
  },
];

export const cycleName = (id: string) => cycles.find((c) => c.id === id)?.name ?? id;
export const specialtyLabel = (s: Pick<Specialty, "name" | "group">) => (s.group ? `${s.group} — ${s.name}` : s.name);
