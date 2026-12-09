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
  phones: ["+237 696 64 32 25", "+237 652 41 16 21", "+237 691 35 49 88", "+237 694 38 46 01"],
  /** Numéro des boutons WhatsApp (bouton flottant, contact, pied de page, formulaires) — choisi par l’établissement (696 64 32 25, rétabli le 09/12/2026). */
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
 * Textes institutionnels.
 * Noms du Promoteur et du Directeur Général : transmis par l'établissement (07/12/2026).
 * TEXTES PROVISOIRES (historique, vision, mission, valeurs, objectifs, message du Promoteur) :
 * rédigés à la demande de l'établissement à partir de la brochure 2026-2027, en attendant
 * les textes définitifs validés par le Promoteur. Ils ne contiennent aucun fait inventé
 * (dates, chiffres, diplômes) : remplacez-les dès réception de la version officielle.
 */
export const institution = {
  /** Présentation de l'établissement — brochure 2026-2027. */
  presentation: [
    "À l’Institut Universitaire HIBM, nous avons une conviction simple : la réussite professionnelle naît de la rencontre entre un savoir académique rigoureux et une maîtrise concrète des réalités du terrain.",
    "Implanté au cœur du quartier Mendong à Yaoundé, HIBM s’est donné pour mission de former une nouvelle génération de cadres, de techniciens supérieurs, d’ingénieurs et d’entrepreneurs immédiatement opérationnels.",
  ],
  commitments: ["Proximité", "Rigueur académique", "Pédagogie pratique", "Accompagnement personnalisé"],
  history:
    "Encadré depuis le 14 septembre 2016 par l’arrêté N° 10-0831/MINESEP/DDES/ESUP, l’Institut Universitaire HIBM s’est développé au cœur du quartier Mendong, à Yaoundé. L’arrêté N° 25-04788L/MINESUP/SG/DDES/ESUP/SDA/NMP du 10 juin 2025 est venu renforcer ce cadre. Pour l’année académique 2026 – 2027, l’Institut propose sept pôles de formation, de la Capacité en Droit au Master Professionnel, sous la tutelle académique de quatre universités d’État." as string | null,
  vision:
    "Devenir une référence de la formation professionnelle supérieure au Cameroun, reconnue pour l’employabilité de ses diplômés, la rigueur de ses enseignements et son ouverture bilingue." as string | null,
  mission:
    "Former des cadres, des techniciens supérieurs, des ingénieurs et des entrepreneurs immédiatement opérationnels, en alliant un savoir académique rigoureux à une maîtrise concrète des réalités du terrain." as string | null,
  /** Devise inscrite sur le logo officiel. */
  values: [
    { title: "Innovation", text: "Des programmes et des méthodes pédagogiques qui évoluent avec les métiers et les technologies." },
    { title: "Intégrité", text: "Rigueur, honnêteté et respect dans l’enseignement, l’évaluation et la vie de l’Institut." },
    { title: "Succès", text: "La réussite de chaque étudiant, aux examens comme dans sa vie professionnelle." },
  ] as { title: string; text: string }[],
  objectives: [
    "Offrir des formations professionnalisantes, de la Capacité au Master, en français et en anglais.",
    "Accompagner chaque étudiant de manière personnalisée, de l’orientation à l’insertion professionnelle.",
    "Privilégier la pratique : travaux dirigés, études de cas, ateliers techniques et stages en entreprise.",
    "Rendre les études accessibles grâce aux cours du jour et du soir et aux solutions de financement avec MCD S.A.",
  ] as string[],
  promoter: {
    name: "Dr ZANGUE Edouard" as string | null,
    title: "Promoteur" as string | null,
    /** Paragraphes séparés par une ligne vide ; le premier est mis en exergue. */
    message: `Chers étudiants, chers parents, à l’Institut Universitaire HIBM, nous sommes convaincus que la réussite professionnelle naît de la rencontre entre un savoir rigoureux et la maîtrise du terrain.

C’est pourquoi nous avons bâti, à Mendong, un établissement à taille humaine, où chaque étudiant est suivi, encouragé et préparé au monde du travail. Que vous visiez un BTS / HND, une Licence ou un Master Professionnel, vous trouverez à HIBM des enseignants engagés, une pédagogie pratique et un environnement propice à l’excellence.

Notre devise — Innovation, Intégrité, Succès — guide chacune de nos actions. Je vous souhaite la bienvenue et une pleine réussite dans votre parcours.` as string | null,
    image: "/images/direction/promoteur",
  },
  administration: [
    { id: "promoteur", name: "Dr ZANGUE Edouard", role: "Promoteur", specialty: null, bio: null, image: "/images/direction/promoteur" },
    { id: "directeur-general", name: "YEMELE Christian", role: "Directeur Général", specialty: null, bio: null, image: "/images/direction/directeur-general" },
  ] as { id: string; name: string | null; role: string | null; specialty: string | null; bio: string | null; image: string }[],
};
