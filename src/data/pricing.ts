export interface PricingTier {
  id: string;
  badge: string;
  name: string;
  priceLabel: string;
  priceDetail: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
  prestationPreset: "Décoration" | "Conception" | "Projection 3D" | "Projet complet";
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "visite-conseil",
    badge: "Formule 01",
    name: "Formule Visite Conseil",
    priceLabel: "À partir de 290 €",
    priceDetail: "Sur place (Pays Basque) ou en visioconférence",
    description:
      "Un échange privilégié de 2 heures pour débloquer vos hésitations d'aménagement, harmoniser vos couleurs et définir une direction esthétique claire.",
    features: [
      "Visite ou visio approfondie de 2 heures",
      "Conseils agencement, teintes, matières & lumière",
      "Compte-rendu illustré envoyé sous 5 jours",
      "Premières pistes mobilier & finitions",
    ],
    highlighted: false,
    ctaLabel: "Réserver une visite conseil",
    prestationPreset: "Décoration",
  },
  {
    id: "conception-3d",
    badge: "La plus demandée",
    name: "Formule Conception & 3D",
    priceLabel: "Sur devis · par pièce",
    priceDetail: "Réalisable 100% à distance ou sur place",
    description:
      "L'étude complète pour visualiser votre futur intérieur en images photoréalistes et disposer de tous les plans et références avant de lancer vos achats.",
    features: [
      "Planche d'ambiance & cahier matières",
      "Plans d'aménagement 2D & élévations",
      "Modélisation 3D photoréaliste multi-angles",
      "Shopping list détaillée avec liens directs",
    ],
    highlighted: true,
    ctaLabel: "Demander un devis 3D",
    prestationPreset: "Projection 3D",
  },
  {
    id: "accompagnement-global",
    badge: "Sur-Mesure",
    name: "Formule Accompagnement Global",
    priceLabel: "Sur devis",
    priceDetail: "Pays Basque & Côte Atlantique",
    description:
      "Une prise en charge intégrale de la première esquisse jusqu'à la mise en scène finale, en lien étroit avec les artisans d'art locaux.",
    features: [
      "Étude architecturale & menuiseries sur-mesure",
      "Modélisations 3D & dossiers techniques complets",
      "Consultation & coordination esthétique artisans",
      "Suivi des commandes & installation finale",
    ],
    highlighted: false,
    ctaLabel: "Confier mon projet complet",
    prestationPreset: "Projet complet",
  },
];
