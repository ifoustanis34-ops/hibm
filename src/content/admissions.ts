/** Conditions d'admission 2026-2027 — brochure officielle HIBM. */
export const admissions = {
  year: "2026 – 2027",
  opening: "L’inscription est ouverte pour l’année académique 2026 – 2027.",
  rules: [
    "La fiche d’inscription est à retirer directement au secrétariat du campus HIBM.",
    "Le candidat précise trois spécialités par ordre de préférence.",
  ],
  /** Pièces à fournir, dans l'ordre de la brochure. */
  documents: [
    {
      id: "fiche",
      label: "La fiche d’inscription, retirée au secrétariat du campus HIBM, avec trois spécialités par ordre de préférence",
    },
    { id: "acte", label: "Une photocopie de l’acte de naissance" },
    { id: "cni", label: "Une photocopie de la Carte Nationale d’Identité" },
    {
      id: "diplome",
      label: "Une photocopie du diplôme d’entrée requis : Baccalauréat, GCE A/L, BTS, HND, DEUG, Licence ou équivalent",
    },
    { id: "photos", label: "Deux photos d’identité 4x4 en couleur récentes" },
    { id: "cv", label: "Un CV actualisé", note: "Candidats en Master" },
  ],
};
