import type { KeyFigure } from "./types";

/**
 * Informations institutionnelles.
 * Source : cahier des charges HIBM (informations reprises de la brochure 2026-2027).
 * Toute valeur `null` est volontairement vide : elle sera renseignée par
 * l'établissement (fichier ici ou, plus tard, tableau d'administration).
 */
export const site = {
  name: "Institut Universitaire HIBM",
  shortName: "HIBM",
  fullName: "Higher Institute of Business and Management",
  tagline: "Construisez votre avenir. Développez votre excellence.",
  motto: ["Innovation", "Intégrité", "Succès"],
  promise:
    "Une formation académique rigoureuse, une pédagogie orientée vers la pratique et un accompagnement vers l’excellence professionnelle.",
  city: "Yaoundé",
  district: "Mendong",
  country: "Cameroun",
  address: {
    full: "Yaoundé, quartier Mendong, derrière le Camp SIC (Carrefour du Chef), juste derrière le Collège M.C.D.",
    street: "Derrière le Camp SIC (Carrefour du Chef), juste derrière le Collège M.C.D.",
    district: "Mendong",
    city: "Yaoundé",
    countryCode: "CM",
    mapQuery: "Camp SIC Mendong, Yaoundé, Cameroun",
    /**
     * Coordonnées GPS exactes du campus (ex. { lat: 3.84, lng: 11.47 }).
     * Tant qu'elles ne sont pas confirmées par l'établissement, aucune carte
     * n'est intégrée : seul un lien d'itinéraire vers le repère (Camp SIC
     * Mendong) est proposé.
     */
    coordinates: null as { lat: number; lng: number } | null,
  },
  phones: ["+237 696 64 32 25"],
  /** Numéro utilisé pour le bouton WhatsApp. À confirmer par l'établissement. */
  whatsapp: "+237 696 64 32 25",
  email: "HIBM@gmail.com",
  /** Réseaux sociaux officiels : à renseigner (laisser vide masque les liens). */
  social: {} as Partial<Record<"facebook" | "linkedin" | "instagram" | "youtube", string>>,
} as const;

export const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;
export const whatsappHref = (phone: string, text?: string) =>
  `https://wa.me/${phone.replace(/[^\d]/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/**
 * Chiffres clés.
 * Les quatre premiers découlent des informations officielles (7 pôles,
 * 3 cycles, 4 universités de tutelle, 2 langues d'enseignement).
 * Les suivants sont administrables : renseignez une valeur pour les afficher.
 */
export const keyFigures: KeyFigure[] = [
  { id: "poles", label: "Pôles de formation", value: 7 },
  { id: "cycles", label: "Cycles : Capacité, BTS/HND, Licence, Master", value: 4 },
  { id: "tutelles", label: "Universités de tutelle", value: 4 },
  { id: "langues", label: "Langues d’enseignement", value: 2 },
  { id: "etudiants", label: "Étudiants", value: null, suffix: "+" },
  { id: "enseignants", label: "Enseignants", value: null },
  { id: "formations", label: "Spécialités", value: null },
  { id: "partenaires", label: "Partenaires", value: null },
];

/** Menu principal. Libellés : dictionnaires (src/i18n/dictionaries, clé nav.<id>). */
export const navigation = [
  { id: "home", href: "/" },
  { id: "institut", href: "/institut" },
  { id: "formations", href: "/formations" },
  { id: "admissions", href: "/admissions" },
  { id: "vie", href: "/vie-universitaire" },
  { id: "actualites", href: "/actualites" },
  { id: "contact", href: "/contact" },
] as const;

export const applyHref = "/contact";

export const tutelles = [
  { id: "uy1", name: "Université de Yaoundé I", city: "Yaoundé", logo: "/images/partenaires/universite-yaounde-1" },
  { id: "uy2", name: "Université de Yaoundé II", city: "Soa", logo: "/images/partenaires/universite-yaounde-2" },
  { id: "ub", name: "Université de Buéa", city: "Buéa", logo: "/images/partenaires/universite-buea" },
  { id: "ud", name: "Université de Dschang", city: "Dschang", logo: "/images/partenaires/universite-dschang" },
] as const;

/** Partenaires officiels : logos fournis par l'établissement uniquement. */
export const partners = [
  {
    id: "mcd",
    name: "MCD S.A.",
    role: "Microfinance — solutions souples de règlement des frais de scolarité",
    logo: "/images/partenaires/mcd",
  },
] as const;

export const decrees = [
  {
    id: "arrete-2016",
    year: "2016",
    reference: "Arrêté N° 10-0831/MINESEP/DDES/ESUP",
    date: "14 septembre 2016",
  },
  {
    id: "arrete-2025",
    year: "2025",
    reference: "Arrêté N° 25-04788L/MINESUP/SG/DDES/ESUP/SDA/NMP",
    date: "10 juin 2025",
  },
] as const;

/** Les atouts de HIBM — brochure 2026-2027. */
export const advantages = [
  {
    id: "bilingue",
    title: "Formation bilingue tournée vers l’emploi",
    text: "Programmes dispensés en français et en anglais : BTS / HND, Licence Professionnelle / Professional Bachelor’s Degree, Master Professionnel / Professional Master’s Degree.",
    icon: "languages",
  },
  {
    id: "rythmes",
    title: "Des formations adaptées à tous les profils",
    text: "Cours du jour ou cours du soir : les deux modalités bénéficient de la même exigence de qualité, aux mêmes frais de scolarité.",
    icon: "clock",
  },
  {
    id: "pratique",
    title: "Pédagogie pratique",
    text: "Travaux dirigés, études de cas réels, ateliers techniques, stages en entreprise et accompagnement personnalisé.",
    icon: "hammer",
  },
  {
    id: "financement",
    title: "Accompagnement financier avec MCD S.A.",
    text: "Grâce au partenariat avec la microfinance MCD S.A., étudiants et parents bénéficient de solutions souples pour le règlement des frais de scolarité.",
    icon: "wallet",
  },
] as const;

/**
 * Textes institutionnels officiels.
 * null = texte à transmettre par l'établissement. Ne pas rédiger à sa place.
 */
export const institution = {
  /** Présentation de l'établissement — brochure 2026-2027. */
  presentation: [
    "À l’Institut Universitaire HIBM, nous avons une conviction simple : la réussite professionnelle naît de la rencontre entre un savoir académique rigoureux et une maîtrise concrète des réalités du terrain.",
    "Implanté au cœur du quartier Mendong à Yaoundé, HIBM s’est donné pour mission de former une nouvelle génération de cadres, de techniciens supérieurs, d’ingénieurs et d’entrepreneurs immédiatement opérationnels.",
  ],
  commitments: ["Proximité", "Rigueur académique", "Pédagogie pratique", "Accompagnement personnalisé"],
  history: null as string | null,
  vision: null as string | null,
  mission: null as string | null,
  /** Devise inscrite sur le logo officiel. Textes explicatifs à transmettre. */
  values: [
    { title: "Innovation", text: "" },
    { title: "Intégrité", text: "" },
    { title: "Succès", text: "" },
  ] as { title: string; text: string }[],
  objectives: [] as string[],
  promoter: {
    name: null as string | null,
    title: "Promoteur" as string | null,
    message: null as string | null,
    image: "/images/direction/promoteur",
  },
  administration: [
    { id: "direction-1", name: null, role: null, specialty: null, bio: null, image: "/images/direction/responsable-1" },
    { id: "direction-2", name: null, role: null, specialty: null, bio: null, image: "/images/direction/responsable-2" },
    { id: "direction-3", name: null, role: null, specialty: null, bio: null, image: "/images/direction/responsable-3" },
  ],
};
