export interface ServicePillar {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  mode: string;
}

export const SERVICES: ServicePillar[] = [
  {
    id: "conseil-coaching",
    number: "01",
    category: "Diagnostic & Direction Artistique",
    title: "Conseil & Coaching Déco",
    subtitle: "Sur place au Pays Basque ou en visio",
    description:
      "Un regard expert pour révéler le potentiel de votre intérieur : harmonie des teintes minérales, sélection des matières nobles, équilibre des proportions et optimisation de la lumière naturelle.",
    deliverables: [
      "Analyse de l'existant & circulation",
      "Palette chromatique & échantillons matières",
      "Recommandations mobilier & luminaires",
    ],
    image: "/images/instagram/faience-bleue.webp",
    imageAlt:
      "Carreaux floraux, laiton et bois — visuel Instagram d'Éloïse Bergerou",
    mode: "Sur place & Visio",
  },
  {
    id: "conception-architecture",
    number: "02",
    category: "Design Spatial",
    title: "Conception & Architecture d'Intérieur",
    subtitle: "Volumes, menuiseries & sur-mesure",
    description:
      "Une écriture architecturale précise et poétique : plans d'aménagement 2D, dessin de menuiseries sur-mesure en chêne ou chaux, redistribution des volumes et cahier des charges complet.",
    deliverables: [
      "Plans d'implantation & élévations techniques",
      "Dessin de mobilier & rangements sur-mesure",
      "Dossier de consultation des entreprises",
    ],
    image: "/images/instagram/flop-09.jpg",
    imageAlt:
      "Cuisine jaune aux meubles arrondis — visuel Instagram d'Éloïse Bergerou",
    mode: "Pays Basque & France",
  },
  {
    id: "projection-3d",
    number: "03",
    category: "Visualisation Immersive",
    title: "Projection & Modélisation 3D",
    subtitle: "Rendus photoréalistes haute précision",
    description:
      "Ressentez votre futur espace avant le premier coup de pinceau. Des rendus 3D baignés de lumière réaliste pour valider chaque texture, chaque perspective et chaque pièce de mobilier en toute sérénité.",
    deliverables: [
      "Modélisation 3D complète de vos pièces",
      "Vues photoréalistes jour & ambiance du soir",
      "Visite virtuelle & ajustements sur-mesure",
    ],
    image: "/images/instagram/hero-mustard.jpg",
    imageAlt:
      "Cuisine moutarde et four bordeaux — visuel Instagram d'Éloïse Bergerou",
    mode: "100% réalisable à distance",
  },
  {
    id: "accompagnement-cle-en-main",
    number: "04",
    category: "Clé en Main",
    title: "Accompagnement Clé en Main",
    subtitle: "De la sélection d'artisans à la mise en scène",
    description:
      "Une prise en charge orchestrée avec douceur et rigueur : shopping list sourcée, coordination esthétique avec nos artisans basques de confiance, réception du mobilier et mise en scène finale.",
    deliverables: [
      "Shopping list détaillée avec liens & remises",
      "Sélection d'artisans locaux d'excellence",
      "Suivi esthétique & installation finale",
    ],
    image: "/images/instagram/cuisine-olive.webp",
    imageAlt:
      "Cuisine vert olive et îlot en pierre — visuel Instagram d'Éloïse Bergerou",
    mode: "Pays Basque & Côte Atlantique",
  },
];
