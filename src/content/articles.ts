import type { Article } from "./types";
import { admissions } from "./admissions";
import { site } from "./site";

/**
 * Publications. Les articles de lancement ci-dessous ne reprennent que des
 * informations officielles (pôles, reconnaissance, modalités d'inscription).
 * L'image de couverture suit la même règle que les autres emplacements :
 * déposez /public/images/actualites/<slug>.jpg pour l'afficher.
 */
export const articleCategories = ["Formations", "Institution", "Admissions", "Vie étudiante"] as const;

export const articles: Article[] = [
  {
    slug: "calendriers-hibm-2026-2027",
    title: "Joyeuses fêtes : les calendriers HIBM 2026 et 2027",
    excerpt: "L’Institut Universitaire HIBM vous souhaite de joyeuses fêtes de fin d’année et partage ses calendriers 2026 et 2027.",
    category: "Institution",
    publishedAt: "2026-12-19",
    cover: "/images/actualites/calendriers-hibm-2026-2027",
    body: [
      {
        type: "p",
        text: "L’Institut Universitaire HIBM vous souhaite un joyeux Noël et une bonne année 2027, et partage avec vous ses calendriers 2026 et 2027. Cliquez sur un calendrier pour l’afficher en taille réelle.",
      },
      {
        type: "gallery",
        images: [
          { src: "/images/actualites/calendriers-hibm-2026-2027/2027", alt: "Calendrier 2027 de l’Institut Universitaire HIBM avec les spécialités et les vœux de fin d’année", ratio: 904 / 1280 },
          { src: "/images/actualites/calendriers-hibm-2026-2027/2026", alt: "Calendrier 2026 de l’Institut Universitaire HIBM avec les filières, diplômes et partenaires", ratio: 905 / 1280 },
        ],
      },
    ],
  },
  {
    slug: "seance-de-travail-tutelle-universite-yaounde-2-soa",
    title: "Rentrée des Licences et Masters professionnels 2026-2027 : séance de travail avec l’Université de Yaoundé II-Soa",
    excerpt:
      "L’Institut Universitaire HIBM a tenu une séance de travail avec sa tutelle académique, l’Université de Yaoundé II-Soa, en vue de la rentrée des Licences et Masters professionnels 2026-2027.",
    category: "Institution",
    publishedAt: "2026-12-19",
    cover: "/images/actualites/seance-de-travail-tutelle-universite-yaounde-2-soa",
    body: [
      {
        type: "p",
        text: "L’Institut Universitaire HIBM a tenu une séance de travail avec sa tutelle académique, l’Université de Yaoundé II-Soa, en vue de la rentrée académique des Licences professionnelles et des Masters professionnels 2026-2027.",
      },
      { type: "h2", text: "Une tutelle académique" },
      {
        type: "p",
        text: "L’Université de Yaoundé II fait partie des universités de tutelle de HIBM, avec les universités de Yaoundé I, de Buéa et de Dschang. La liste des Licences et Masters professionnels proposés figure sur la page Formations.",
      },
      { type: "h2", text: "En images" },
      {
        type: "gallery",
        images: [{ src: "/images/actualites/seance-de-travail-tutelle-universite-yaounde-2-soa/2", alt: "Séance de travail entre l’équipe de HIBM et la délégation de l’Université de Yaoundé II-Soa", wide: true }],
      },
    ],
  },
  {
    slug: "examens-controle-continu-comptabilite-generale-cge1",
    title: "Examens de contrôle continu du 1er semestre : Comptabilité générale (CGE\u00a01)",
    excerpt:
      "Le 14 décembre 2026, les étudiants de la filière CGE 1 ont passé l’examen de contrôle continu du premier semestre en Comptabilité générale (année académique 2026-2027).",
    category: "Vie étudiante",
    publishedAt: "2026-12-19",
    cover: "/images/actualites/examens-controle-continu-comptabilite-generale-cge1",
    body: [
      {
        type: "p",
        text: "Le 14 décembre 2026, les étudiants de la filière CGE 1 ont passé l’examen de contrôle continu du premier semestre dans l’unité d’enseignement Comptabilité générale, dans les salles de cours du campus de Mendong.",
      },
      { type: "h2", text: "L’épreuve en bref" },
      {
        type: "ul",
        items: [
          "Épreuve : examen de contrôle continu du 1er semestre",
          "Unité d’enseignement : Comptabilité générale",
          "Filière et niveau : CGE 1",
          "Semestre : 1",
          "Année académique : 2026-2027",
          "Date : 14 décembre 2026",
        ],
      },
      { type: "h2", text: "En images" },
      {
        type: "gallery",
        images: [
          { src: "/images/actualites/examens-controle-continu-comptabilite-generale-cge1/2", alt: "Étudiantes en polo HIBM rédigeant leur copie, calculatrice sur la table" },
          { src: "/images/actualites/examens-controle-continu-comptabilite-generale-cge1/4", alt: "Vue de la salle d’examen depuis le fond, étudiants concentrés sur leurs copies" },
          { src: "/images/actualites/examens-controle-continu-comptabilite-generale-cge1/3", alt: "Salle d’examen du campus de Mendong pendant l’épreuve de contrôle continu", wide: true },
        ],
      },
    ],
  },
  {
    slug: "sept-poles-de-formation",
    title: "Sept pôles de formation pour construire votre parcours",
    excerpt:
      "De la gestion au génie civil, du droit aux études médico-sanitaires : HIBM organise son offre en sept pôles, de la Capacité en Droit et du BTS/HND au Master Professionnel.",
    category: "Formations",
    publishedAt: "2026-12-04",
    cover: "/images/actualites/sept-poles-de-formation",
    body: [
      {
        type: "p",
        text: "L’Institut Universitaire HIBM — Higher Institute of Business and Management — structure son offre académique autour de sept pôles de formation. Chacun réunit des spécialités tournées vers un même univers professionnel.",
      },
      { type: "h2", text: "Les sept pôles" },
      {
        type: "ul",
        items: [
          "Gestion, Commerce & Finance",
          "Génie Informatique, Réseaux & Télécommunications",
          "Génie Civil, Génie Électrique & Génie Mécanique",
          "Carrières Juridiques",
          "Études Médico-Sanitaires",
          "Sciences de l’Éducation",
          "Agriculture, Élevage, Tourisme & Métiers de la Culture",
        ],
      },
      { type: "h2", text: "Les cycles proposés" },
      {
        type: "ul",
        items: [
          "BTS / HND (2 ans) : après le Baccalauréat, le GCE Advanced Level ou un diplôme équivalent.",
          "Licence Professionnelle / Professional Bachelor’s Degree (1 an) : après un BTS, un HND, un DEUG ou un équivalent Bac + 2.",
          "Master Professionnel / Professional Master’s Degree (2 ans) : après une Licence, une Maîtrise, un diplôme d’Ingénieur ou un équivalent Bac + 3/4.",
          "Capacité en Droit : proposée dans le pôle Carrières Juridiques.",
        ],
      },
      {
        type: "p",
        text: "Les pôles 1 à 4 proposent le BTS / HND, la Licence et le Master ; les Études Médico-Sanitaires et les Sciences de l’Éducation, le BTS / HND et le Master ; le pôle Agriculture, Élevage, Tourisme & Métiers de la Culture, le BTS / HND.",
      },
      {
        type: "p",
        text: "La liste complète des spécialités de chaque pôle figure sur la page Formations.",
      },
    ],
  },
  {
    slug: "reconnaissance-officielle-et-tutelles",
    title: "Reconnaissance officielle : les textes et les tutelles de HIBM",
    excerpt:
      "Deux arrêtés ministériels encadrent l’Institut, placé sous la tutelle académique de quatre universités d’État.",
    category: "Institution",
    publishedAt: "2026-12-04",
    cover: "/images/actualites/reconnaissance-officielle-et-tutelles",
    body: [
      {
        type: "p",
        text: "L’Institut Universitaire HIBM exerce dans le cadre de textes officiels. Deux arrêtés sont mentionnés dans la brochure de présentation de l’établissement.",
      },
      { type: "h2", text: "Les arrêtés" },
      {
        type: "ul",
        items: [
          "Arrêté N° 10-0831/MINESEP/DDES/ESUP du 14 septembre 2016.",
          "Arrêté N° 25-04788L/MINESUP/SG/DDES/ESUP/SDA/NMP du 10 juin 2025.",
        ],
      },
      { type: "h2", text: "Quatre universités de tutelle" },
      {
        type: "ul",
        items: [
          "Université de Yaoundé I",
          "Université de Yaoundé II",
          "Université de Buéa",
          "Université de Dschang",
        ],
      },
    ],
  },
  {
    slug: "cours-du-jour-ou-cours-du-soir",
    title: "Cours du jour ou cours du soir : choisir le rythme qui vous convient",
    excerpt:
      "HIBM propose deux rythmes d’études, un enseignement bilingue et des solutions de financement avec MCD S.A.",
    category: "Vie étudiante",
    publishedAt: "2026-12-04",
    cover: "/images/actualites/cours-du-jour-ou-cours-du-soir",
    body: [
      {
        type: "p",
        text: "Chaque étudiant a sa propre situation. Pour cette raison, l’Institut Universitaire HIBM propose des cours du jour et des cours du soir.",
      },
      { type: "h2", text: "Un enseignement bilingue et pratique" },
      {
        type: "p",
        text: "La formation est dispensée en français et en anglais. La pédagogie privilégie la pratique : travaux dirigés, études de cas réels, ateliers techniques, stages et accompagnement personnalisé.",
      },
      { type: "h2", text: "Les mêmes frais, de jour comme de soir" },
      { type: "p", text: "Les frais de scolarité sont identiques pour les cours du jour et les cours du soir." },
      { type: "h2", text: "Financer ses études" },
      {
        type: "p",
        text: "Grâce au partenariat avec la microfinance MCD S.A., des solutions souples de règlement des frais de scolarité sont proposées. Le secrétariat vous renseigne sur leurs modalités.",
      },
    ],
  },
  {
    slug: "comment-s-inscrire-a-hibm",
    title: "Comment s’inscrire à HIBM",
    excerpt:
      "La fiche d’inscription se retire au secrétariat du campus, à Mendong. Trois spécialités par ordre de préférence, cinq pièces au dossier et 25 000 FCFA de frais d’inscription.",
    category: "Admissions",
    publishedAt: "2026-12-04",
    cover: "/images/actualites/comment-s-inscrire-a-hibm",
    body: [
      {
        type: "p",
        text: "La fiche d’inscription est à retirer directement au secrétariat du campus de l’Institut Universitaire HIBM. Le candidat y précise trois spécialités par ordre de préférence. Pour gagner du temps, vous pouvez préparer vos informations avec la pré-inscription en ligne.",
      },
      { type: "h2", text: "Pièces à fournir" },
      { type: "ul", items: admissions.documents.map((d) => (d.note ? `${d.label} (${d.note.toLowerCase()})` : d.label)) },
      { type: "h2", text: "Où se rendre" },
      {
        type: "p",
        text: "Yaoundé, quartier Mendong, derrière le Camp SIC (Carrefour du Chef), juste derrière le Collège M.C.D.",
      },
      { type: "h2", text: "Frais d’inscription" },
      { type: "p", text: "Les frais d’inscription s’élèvent à 25 000 FCFA, pour toutes les filières. Les frais de scolarité annuels du BTS / HND sont détaillés sur la page Admissions." },
      { type: "h2", text: "Nous joindre (téléphone et WhatsApp)" },
      {
        type: "ul",
        items: [...site.phones, site.email],
      },
    ],
  },
];
