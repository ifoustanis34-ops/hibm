/**
 * Traductions anglaises du contenu (source française : les autres fichiers de src/content).
 * Clés = identifiants stables (slug, id). Les noms officiels (arrêtés, numéros,
 * adresse e-mail, montants) ne sont pas traduits.
 * src/content/index.ts vérifie au démarrage que chaque élément français a sa
 * traduction : une traduction manquante fait échouer le build.
 */
import type { CycleId } from "./types";

export const enSite = {
  name: "HIBM University Institute",
  tagline: "Build your future. Develop your excellence.",
  motto: ["Innovation", "Integrity", "Success"],
  promise: "Rigorous academic training, a practice-oriented approach to teaching and support towards professional excellence.",
  country: "Cameroon",
  address: {
    full: "Yaoundé, Mendong neighbourhood, behind Camp SIC (Carrefour du Chef), just behind Collège M.C.D.",
    street: "Behind Camp SIC (Carrefour du Chef), just behind Collège M.C.D.",
  },
};

export const enKeyFigures: Record<string, string> = {
  poles: "Schools of study",
  cycles: "Programmes: Capacité, BTS/HND, Bachelor’s, Master’s",
  tutelles: "Supervising universities",
  langues: "Languages of instruction",
  etudiants: "Students",
  enseignants: "Lecturers",
  formations: "Specialisations",
  partenaires: "Partners",
};

export const enTutelles: Record<string, string> = {
  uy1: "University of Yaoundé I",
  uy2: "University of Yaoundé II",
  ub: "University of Buea",
  ud: "University of Dschang",
};

export const enPartners: Record<string, string> = {
  mcd: "Microfinance institution — flexible payment solutions for tuition fees",
};

export const enDecreeDates: Record<string, string> = {
  "arrete-2016": "14 September 2016",
  "arrete-2025": "10 June 2025",
};

export const enAdvantages: Record<string, { title: string; text: string }> = {
  bilingue: {
    title: "Bilingual, employment-oriented education",
    text: "Programmes taught in French and English: BTS / HND, Professional Bachelor’s Degree (Licence Professionnelle), Professional Master’s Degree (Master Professionnel).",
  },
  rythmes: {
    title: "Programmes suited to every profile",
    text: "Day classes or evening classes: both options meet the same quality standards, at the same tuition fees.",
  },
  pratique: {
    title: "Hands-on teaching",
    text: "Tutorials, real-life case studies, technical workshops, company internships and personalised support.",
  },
  financement: {
    title: "Financial support with MCD S.A.",
    text: "Thanks to our partnership with the microfinance institution MCD S.A., students and parents benefit from flexible solutions for paying tuition fees.",
  },
};

export const enInstitution = {
  presentation: [
    "At HIBM University Institute, we hold a simple conviction: professional success is born where rigorous academic knowledge meets a practical command of real-world realities.",
    "Located in the heart of the Mendong neighbourhood in Yaoundé, HIBM’s mission is to train a new generation of managers, senior technicians, engineers and entrepreneurs who are operational from day one.",
  ],
  commitments: ["Proximity", "Academic rigour", "Hands-on teaching", "Personalised support"],
  values: ["Innovation", "Integrity", "Success"],
  valueTexts: [
    "Programmes and teaching methods that evolve with professions and technologies.",
    "Rigour, honesty and respect in teaching, assessment and Institute life.",
    "The success of every student, in examinations and in their professional life.",
  ],
  promoterTitle: "Promoter",
  // Textes provisoires (voir src/content/site.ts) : à remplacer par la traduction des textes officiels.
  history:
    "Governed since 14 September 2016 by Order No. 10-0831/MINESEP/DDES/ESUP, HIBM University Institute has grown in the heart of the Mendong neighbourhood in Yaoundé. Order No. 25-04788L/MINESUP/SG/DDES/ESUP/SDA/NMP of 10 June 2025 further strengthened this framework. For the 2026 – 2027 academic year, the Institute offers seven schools of study, from the Capacité en Droit to the Professional Master’s Degree, under the academic supervision of four state universities.",
  vision:
    "To become a benchmark for higher professional education in Cameroon, recognised for the employability of its graduates, the rigour of its teaching and its bilingual outlook.",
  mission:
    "To train managers, senior technicians, engineers and entrepreneurs who are operational from day one, combining rigorous academic knowledge with a practical command of real-world realities.",
  objectives: [
    "Offer career-focused programmes, from the Capacité to the Master’s Degree, in French and English.",
    "Provide personalised support to every student, from guidance to professional integration.",
    "Prioritise practice: tutorials, case studies, technical workshops and work placements.",
    "Make studies accessible through day and evening classes and financing solutions with MCD S.A.",
  ],
  promoterMessage: `Dear students, dear parents, at HIBM University Institute we are convinced that professional success is born where rigorous knowledge meets a practical command of the field.

That is why we have built, in Mendong, an institution on a human scale, where every student is followed, encouraged and prepared for the world of work. Whether you are aiming for a BTS / HND, a Bachelor’s or a Professional Master’s Degree, you will find at HIBM committed lecturers, hands-on teaching and an environment that fosters excellence.

Our motto — Innovation, Integrity, Success — guides everything we do. I welcome you and wish you every success in your studies.`,
  roles: { Promoteur: "Promoter", "Directeur Général": "Director General" } as Record<string, string>,
};

type PoleEn = { name: string; shortName: string; summary: string; specialties: Record<string, { name: string; group?: string }> };

/** Pôles et spécialités. Clés de spécialités = slugs générés dans poles.ts. */
export const enPoles: Record<string, PoleEn> = {
  "gestion-commerce-finance": {
    name: "Business Management, Commerce & Finance",
    shortName: "Business & Finance",
    summary: "Careers in business management, commerce and finance: understanding, steering and growing an organisation’s activity.",
    specialties: {
      "comptabilite-et-gestion-des-entreprises": { name: "Accounting and Business Management" },
      "comptabilite-controle-audit-cca": { name: "Accounting, Control and Auditing (CCA)" },
      "finance-et-tresorerie-d-entreprise": { name: "Corporate Finance and Treasury" },
      "banque-et-finance-assurance": { name: "Banking and Finance / Insurance" },
      microfinance: { name: "Microfinance" },
      "commerce-international": { name: "International Trade" },
      "marketing-commerce-vente": { name: "Marketing, Commerce and Sales" },
      "marketing-management-operationnel": { name: "Operational Marketing Management" },
      "gestion-des-ressources-humaines": { name: "Human Resource Management" },
      "gestion-des-projets-et-programmes": { name: "Project and Programme Management" },
      "gestion-logistique-et-transport": { name: "Logistics and Transport Management" },
      "assistant-manager": { name: "Assistant Manager" },
      "management-evenementiel": { name: "Event Management" },
      "gestion-des-systemes-d-information": { name: "Information Systems Management" },
      "operations-du-transport-aerien": { name: "Air Transport Operations" },
    },
  },
  "genie-informatique-reseaux-telecommunications": {
    name: "Computer Engineering, Networks & Telecommunications",
    shortName: "Computing & Networks",
    summary: "Digital careers: computing, networks and telecommunications, at the heart of the transformation of businesses and services.",
    specialties: {
      "genie-logiciel": { name: "Software Engineering" },
      "informatique-de-gestion": { name: "Business Information Technology" },
      "audit-et-conception-des-systemes-informatiques": { name: "IT Systems Audit and Design" },
      "e-commerce-et-marketing-numerique": { name: "E-Commerce and Digital Marketing" },
      "maintenance-des-systemes-informatiques": { name: "Computer Systems Maintenance" },
      "infographie-et-web-design": { name: "Computer Graphics and Web Design" },
      "reseaux-et-securite": { name: "Networks and Security" },
      telecommunications: { name: "Telecommunications" },
    },
  },
  "genie-civil-electrique-mecanique": {
    name: "Civil, Electrical & Mechanical Engineering",
    shortName: "Civil, Electrical & Mechanical",
    summary: "Technical and industrial careers: building, equipping and maintaining structures, installations and systems.",
    specialties: {
      "batiment-et-travaux-publics": { name: "Building and Public Works" },
      "geometre-topographe": { name: "Land Surveying and Topography" },
      electrotechnique: { name: "Electrical Engineering Technology" },
      "maintenance-des-systemes-electroniques": { name: "Electronic Systems Maintenance" },
      "maintenance-des-appareils-biomedicaux": { name: "Biomedical Equipment Maintenance" },
      "maintenance-et-apres-vente-automobile": { name: "Automotive Maintenance and After-Sales Service" },
      mecatronique: { name: "Mechatronics" },
    },
  },
  "carrieres-juridiques": {
    name: "Legal Studies",
    shortName: "Legal Studies",
    summary: "Legal careers serving businesses, public administrations and individuals.",
    specialties: {
      "droit-des-affaires-et-de-l-entreprise": { name: "Business and Corporate Law" },
      "droit-du-commerce-international": { name: "International Trade Law" },
      "droit-foncier-et-domanial": { name: "Land and State Property Law" },
      "droit-de-la-banque-de-la-microfinance-et-de-l-assurance": { name: "Banking, Microfinance and Insurance Law" },
      "douane-et-transit": { name: "Customs and Freight Forwarding" },
      "capacite-en-droit": { name: "Capacité en Droit (Certificate in Law)" },
    },
  },
  "etudes-medico-sanitaires": {
    name: "Health Sciences",
    shortName: "Health Sciences",
    summary: "Healthcare careers, serving patients and health facilities.",
    specialties: {
      "sciences-infirmieres": { name: "Nursing Science" },
      "sage-femme-maieutique": { name: "Midwifery" },
      "techniques-de-laboratoire-et-d-analyse-medicale": { name: "Medical Laboratory Techniques and Analysis" },
    },
  },
  "sciences-de-l-education": {
    name: "Education Sciences",
    shortName: "Education Sciences",
    summary: "Careers in teaching, training and supporting learners.",
    specialties: {
      "administration-et-gestion-scolaire": { name: "School Administration and Management" },
      "didactique-des-disciplines": { name: "Subject Didactics" },
      "orientation-scolaire-et-professionnelle": { name: "Educational and Career Guidance" },
      "education-specialisee": { name: "Special Education" },
      "andragogie-et-formation-continue": { name: "Andragogy and Continuing Education" },
    },
  },
  "agriculture-elevage-tourisme-culture": {
    name: "Agriculture, Livestock, Tourism & Cultural Professions",
    shortName: "Agriculture, Tourism & Culture",
    summary: "Careers in farming, livestock, hospitality and culture: programmes rooted in the resources of the region.",
    specialties: {
      "production-animale": { name: "Animal Production" },
      "production-vegetale": { name: "Crop Production" },
      aquaculture: { name: "Aquaculture" },
      "technique-commerciale-et-agricole": { name: "Agricultural and Commercial Techniques" },
      "entrepreneuriat-agropastoral": { name: "Agropastoral Entrepreneurship" },
      "hotellerie-gestion-et-management-hoteliers": { name: "Hotel Management", group: "Hospitality" },
      "hotellerie-techniques-d-hebergement": { name: "Accommodation Operations", group: "Hospitality" },
      "industrie-de-l-habillement-et-du-textile": { name: "Clothing and Textile Industry" },
    },
  },
};

export const enCycles: Record<
  CycleId,
  { name: string; englishName: string | null; level: string | null; description: string | null; admissionRequirements: string[]; duration: string | null; diploma: string | null; objective: string | null }
> = {
  capacite: {
    name: "Capacité",
    englishName: "Certificate in Law",
    level: null,
    description: "Programme offered in the Legal Studies school: Capacité en Droit (Certificate in Law).",
    admissionRequirements: [],
    duration: null,
    diploma: "Capacité en Droit (Certificate in Law)",
    objective: null,
  },
  "bts-hnd": {
    name: "BTS / HND",
    englishName: "Higher National Diploma",
    level: "Bac + 2",
    description: null,
    admissionRequirements: ["Baccalauréat, GCE Advanced Level or equivalent qualification"],
    duration: "2 years",
    diploma: "Brevet de Technicien Supérieur / Higher National Diploma",
    objective: "Acquire technical know-how to enter the professional world quickly or to continue to a Bachelor’s degree.",
  },
  "licence-pro": {
    name: "Professional Bachelor’s Degree",
    englishName: "Licence Professionnelle",
    level: "Bac + 3",
    description: null,
    admissionRequirements: ["BTS, HND, DEUG or equivalent qualification (Bac + 2)"],
    duration: "1 year",
    diploma: "Professional Bachelor’s Degree (Licence Professionnelle)",
    objective: "Deepen your professional expertise, master management or engineering tools and access positions of responsibility.",
  },
  "master-pro": {
    name: "Professional Master’s Degree",
    englishName: "Master Professionnel",
    level: "Bac + 5",
    description: null,
    admissionRequirements: ["Licence (Bachelor’s), Maîtrise, Engineering degree or equivalent (Bac + 3/4)"],
    duration: "2 years",
    diploma: "Professional Master’s Degree (Master Professionnel)",
    objective: "Develop a strategic and managerial vision to lead projects, teams or a company.",
  },
};

/** Grille BTS / HND : libellés dans l'ordre de fees.ts. */
export const enFees = {
  tuitionLabels: [
    "Capacité en Droit (Certificate in Law)",
    "Business Management, Commerce & Sales, Legal Studies, Education",
    "Agriculture and Livestock",
    "Civil Engineering, Computer Engineering",
    "Networks and Telecommunications",
    "Mechanical and Automotive Engineering, Electrical Engineering",
    "Health Sciences",
    "Tourism, Hospitality & Catering, Arts and Cultural Professions",
  ],
  notes: ["Tuition fees are the same for day classes and evening classes."],
};

export const enAdmissions = {
  opening: "Registration is open for the 2026 – 2027 academic year.",
  rules: [
    "The registration form must be collected directly from the secretariat on the HIBM campus.",
    "Applicants list three specialisations in order of preference.",
  ],
  documents: {
    fiche: { label: "The registration form, collected from the secretariat on the HIBM campus, listing three specialisations in order of preference" },
    acte: { label: "A photocopy of your birth certificate" },
    cni: { label: "A photocopy of your National Identity Card (CNI)" },
    diplome: { label: "A photocopy of the required entry qualification: Baccalauréat, GCE A/L, BTS, HND, DEUG, Licence or equivalent" },
    photos: { label: "Two recent 4x4 colour passport photos" },
    cv: { label: "An up-to-date CV", note: "Master’s applicants" },
  } as Record<string, { label: string; note?: string }>,
};

export const enMedia = {
  slots: {
    hero: { label: "Front of the main building", alt: "The main building of HIBM University Institute in Mendong, Yaoundé" },
    presentation: { label: "Students in the campus courtyard", alt: "HIBM University Institute students gathered in the campus courtyard" },
    admissions: { label: "Students in class", alt: "Students in class in a classroom at HIBM University Institute" },
    institut: { label: "Main building", alt: "HIBM University Institute" },
    contact: { label: "Campus entrance", alt: "Entrance of HIBM University Institute" },
  } as Record<string, { label: string; alt: string }>,
  infrastructures: {
    batiment: "Main building",
    salles: "Classrooms",
    informatique: "Computer room",
    sante: "Health sciences practical room",
    cour: "Campus courtyard",
  } as Record<string, string>,
  galleryCategories: {
    Étudiants: "Students",
    Cours: "Classes",
    "Travaux pratiques": "Practical work",
    Campus: "Campus",
    "Visite des locaux": "Facility tour",
  } as Record<string, string>,
  galleryLabels: {
    "Les étudiants de HIBM": "HIBM students",
    "En cours": "In class",
    "Salle informatique": "Computer room",
    "Travaux pratiques en sciences de la santé": "Health sciences practical work",
    "Le bâtiment principal": "The main building",
    "Cours en salle": "Classroom teaching",
    "Travaux pratiques en informatique": "Computing practical work",
    "Rassemblement dans la cour": "Gathering in the courtyard",
    "L’entrée du campus": "The campus entrance",
    "La cour intérieure": "The inner courtyard",
    "Visite des locaux": "Tour of the facilities",
    "Visite de la salle informatique": "Tour of the computer room",
  } as Record<string, string>,
};

export const enArticleCategories: Record<string, string> = {
  Formations: "Programmes",
  Institution: "Institution",
  Admissions: "Admissions",
  "Vie étudiante": "Student life",
};

type Block =
  | { type: "p" | "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "gallery"; images: { src: string; alt: string; wide?: boolean; ratio?: number }[] };

/** Articles. « @documents » et « @contacts » sont remplacés dans index.ts par les listes à jour. */
export const enArticles: Record<string, { title: string; excerpt: string; body: Block[] }> = {
  "calendriers-hibm-2026-2027": {
    title: "Season’s greetings: the HIBM 2026 and 2027 calendars",
    excerpt: "HIBM University Institute wishes you happy holidays and shares its 2026 and 2027 calendars.",
    body: [
      {
        type: "p",
        text: "HIBM University Institute wishes you a merry Christmas and a happy 2027, and shares its 2026 and 2027 calendars. Click a calendar to view it full size.",
      },
      {
        type: "gallery",
        images: [
          { src: "/images/actualites/calendriers-hibm-2026-2027/2027", alt: "HIBM University Institute 2027 calendar with specialisations and season’s greetings", ratio: 904 / 1280 },
          { src: "/images/actualites/calendriers-hibm-2026-2027/2026", alt: "HIBM University Institute 2026 calendar with programmes, qualifications and partners", ratio: 905 / 1280 },
        ],
      },
    ],
  },
  "seance-de-travail-tutelle-universite-yaounde-2-soa": {
    title: "2026-2027 Professional Bachelor’s and Master’s intake: working session with the University of Yaoundé II-Soa",
    excerpt:
      "HIBM University Institute held a working session with its academic supervisor, the University of Yaoundé II-Soa, ahead of the 2026-2027 intake for Professional Bachelor’s and Master’s Degrees.",
    body: [
      {
        type: "p",
        text: "HIBM University Institute held a working session with its academic supervisor, the University of Yaoundé II-Soa, ahead of the start of the 2026-2027 academic year for Professional Bachelor’s and Professional Master’s Degrees.",
      },
      { type: "h2", text: "Academic supervision" },
      {
        type: "p",
        text: "The University of Yaoundé II is one of HIBM’s supervising universities, along with the Universities of Yaoundé I, Buea and Dschang. The full list of Professional Bachelor’s and Master’s Degrees offered is available on the Programmes page.",
      },
      { type: "h2", text: "In pictures" },
      {
        type: "gallery",
        images: [{ src: "/images/actualites/seance-de-travail-tutelle-universite-yaounde-2-soa/2", alt: "Working session between the HIBM team and the delegation from the University of Yaoundé II-Soa", wide: true }],
      },
    ],
  },
  "examens-controle-continu-comptabilite-generale-cge1": {
    title: "First-semester continuous assessment exams: General Accounting (CGE\u00a01)",
    excerpt:
      "On 14 December 2026, CGE 1 students sat the first-semester continuous assessment exam in General Accounting (2026-2027 academic year).",
    body: [
      {
        type: "p",
        text: "On 14 December 2026, CGE 1 students sat the first-semester continuous assessment exam for the General Accounting course unit, in the classrooms of the Mendong campus.",
      },
      { type: "h2", text: "The exam at a glance" },
      {
        type: "ul",
        items: [
          "Exam: first-semester continuous assessment",
          "Course unit: General Accounting",
          "Programme and level: CGE 1",
          "Semester: 1",
          "Academic year: 2026-2027",
          "Date: 14 December 2026",
        ],
      },
      { type: "h2", text: "In pictures" },
      {
        type: "gallery",
        images: [
          { src: "/images/actualites/examens-controle-continu-comptabilite-generale-cge1/2", alt: "Students in HIBM polo shirts writing their papers, calculator on the desk" },
          { src: "/images/actualites/examens-controle-continu-comptabilite-generale-cge1/4", alt: "View of the exam room from the back, students focused on their papers" },
          { src: "/images/actualites/examens-controle-continu-comptabilite-generale-cge1/3", alt: "Exam room on the Mendong campus during the continuous assessment", wide: true },
        ],
      },
    ],
  },
  "sept-poles-de-formation": {
    title: "Seven schools of study to build your path",
    excerpt:
      "From business management to civil engineering, from law to health sciences: HIBM organises its programmes into seven schools, from the Capacité en Droit and the BTS/HND to the Professional Master’s Degree.",
    body: [
      {
        type: "p",
        text: "HIBM University Institute — Higher Institute of Business and Management — organises its academic offer around seven schools of study. Each one brings together specialisations geared towards the same professional field.",
      },
      { type: "h2", text: "The seven schools" },
      {
        type: "ul",
        items: [
          "Business Management, Commerce & Finance",
          "Computer Engineering, Networks & Telecommunications",
          "Civil, Electrical & Mechanical Engineering",
          "Legal Studies",
          "Health Sciences",
          "Education Sciences",
          "Agriculture, Livestock, Tourism & Cultural Professions",
        ],
      },
      { type: "h2", text: "Programmes offered" },
      {
        type: "ul",
        items: [
          "BTS / HND (2 years): after the Baccalauréat, the GCE Advanced Level or an equivalent qualification.",
          "Professional Bachelor’s Degree / Licence Professionnelle (1 year): after a BTS, an HND, a DEUG or a Bac + 2 equivalent.",
          "Professional Master’s Degree / Master Professionnel (2 years): after a Licence, a Maîtrise, an Engineering degree or a Bac + 3/4 equivalent.",
          "Capacité en Droit (Certificate in Law): offered in the Legal Studies school.",
        ],
      },
      {
        type: "p",
        text: "Schools 1 to 4 offer the BTS / HND, the Bachelor’s and the Master’s; Health Sciences and Education Sciences offer the BTS / HND and the Master’s; the Agriculture, Livestock, Tourism & Cultural Professions school offers the BTS / HND.",
      },
      { type: "p", text: "The full list of specialisations for each school is available on the Programmes page." },
    ],
  },
  "reconnaissance-officielle-et-tutelles": {
    title: "Official recognition: HIBM’s accreditation and supervising universities",
    excerpt: "Two ministerial orders govern the Institute, which is placed under the academic supervision of four state universities.",
    body: [
      {
        type: "p",
        text: "HIBM University Institute operates within the framework of official texts. Two ministerial orders (arrêtés) are cited in the Institute’s presentation brochure.",
      },
      { type: "h2", text: "The ministerial orders" },
      {
        type: "ul",
        items: [
          "Arrêté N° 10-0831/MINESEP/DDES/ESUP of 14 September 2016.",
          "Arrêté N° 25-04788L/MINESUP/SG/DDES/ESUP/SDA/NMP of 10 June 2025.",
        ],
      },
      { type: "h2", text: "Four supervising universities" },
      { type: "ul", items: ["University of Yaoundé I", "University of Yaoundé II", "University of Buea", "University of Dschang"] },
    ],
  },
  "cours-du-jour-ou-cours-du-soir": {
    title: "Day classes or evening classes: choose the schedule that suits you",
    excerpt: "HIBM offers two study schedules, bilingual teaching and financing solutions with MCD S.A.",
    body: [
      { type: "p", text: "Every student has their own circumstances. That is why HIBM University Institute offers both day classes and evening classes." },
      { type: "h2", text: "Bilingual, hands-on teaching" },
      {
        type: "p",
        text: "Programmes are taught in French and English. Teaching focuses on practice: tutorials, real-life case studies, technical workshops, internships and personalised support.",
      },
      { type: "h2", text: "The same fees, day or evening" },
      { type: "p", text: "Tuition fees are the same for day classes and evening classes." },
      { type: "h2", text: "Financing your studies" },
      {
        type: "p",
        text: "Thanks to our partnership with the microfinance institution MCD S.A., flexible payment solutions for tuition fees are available. The secretariat will explain the terms.",
      },
    ],
  },
  "comment-s-inscrire-a-hibm": {
    title: "How to register at HIBM",
    excerpt:
      "The registration form is collected from the campus secretariat in Mendong. Three specialisations in order of preference, five documents and a registration fee of 25,000 FCFA.",
    body: [
      {
        type: "p",
        text: "The registration form must be collected directly from the secretariat on the HIBM University Institute campus. Applicants list three specialisations on it in order of preference. To save time, you can prepare your information with the online pre-registration.",
      },
      { type: "h2", text: "Required documents" },
      { type: "ul", items: ["@documents"] },
      { type: "h2", text: "Where to go" },
      { type: "p", text: "Yaoundé, Mendong neighbourhood, behind Camp SIC (Carrefour du Chef), just behind Collège M.C.D." },
      { type: "h2", text: "Registration fee" },
      {
        type: "p",
        text: "The registration fee is 25,000 FCFA for all programmes. The annual BTS / HND tuition fees are detailed on the Admissions page.",
      },
      { type: "h2", text: "Contact us (phone and WhatsApp)" },
      { type: "ul", items: ["@contacts"] },
    ],
  },
};
