import type { Fees } from "./types";

/**
 * Frais de scolarité 2026-2027 — brochure officielle HIBM.
 * La grille communiquée concerne le cycle BTS / HND. Aucun tarif n'est
 * publié pour les autres cycles tant que l'établissement ne l'a pas communiqué.
 * Libellés reproduits à l'identique de la brochure.
 */
export const fees: Fees = {
  currency: "FCFA",
  registration: 25000,
  tuitionBtsHnd: [
    { id: "capacite", label: "Capacité en Droit", poleSlugs: ["carrieres-juridiques"], registration: 25000, annualFee: 200000 },
    { id: "gestion-commerce-juridique-education", label: "Gestion, Commerce-Vente, Carrières Juridiques, Éducation",
      poleSlugs: ["gestion-commerce-finance", "carrieres-juridiques", "sciences-de-l-education"],
      registration: 25000,
      annualFee: 290000,
    },
    { id: "agriculture-elevage", label: "Agriculture et Élevage", poleSlugs: ["agriculture-elevage-tourisme-culture"], registration: 25000, annualFee: 290000 },
    { id: "genie-civil-informatique", label: "Génie Civil, Génie Informatique",
      poleSlugs: ["genie-civil-electrique-mecanique", "genie-informatique-reseaux-telecommunications"],
      registration: 25000,
      annualFee: 350000,
    },
    { id: "reseaux-telecom", label: "Réseaux et Télécommunications", poleSlugs: ["genie-informatique-reseaux-telecommunications"], registration: 25000, annualFee: 350000 },
    { id: "genie-mecanique-electrique", label: "Génie Mécanique et Automobile, Génie Électrique",
      poleSlugs: ["genie-civil-electrique-mecanique"],
      registration: 25000,
      annualFee: 375000,
    },
    { id: "medico-sanitaire", label: "Études Médico-Sanitaires", poleSlugs: ["etudes-medico-sanitaires"], registration: 25000, annualFee: 400000 },
    { id: "tourisme-hotellerie-culture", label: "Tourisme-Hôtellerie-Restauration, Arts et Métiers de la Culture",
      poleSlugs: ["agriculture-elevage-tourisme-culture"],
      registration: 25000,
      annualFee: 400000,
    },
  ],
  notes: ["Les frais de scolarité sont identiques pour les cours du jour et les cours du soir."],
};
