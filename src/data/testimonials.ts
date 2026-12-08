export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  projectType: string;
  location: string;
  date: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "temoignage-biarritz",
    quote:
      "Éloïse a immédiatement compris l'âme que nous souhaitions insuffler à notre appartement biarrot. Chaque nuance de chaux, chaque tissu choisi respire la douceur. Les projections 3D étaient d'un réalisme saisissant — le résultat final y est fidèle au millimètre.",
    author: "Claire & Thomas D.",
    projectType: "Rénovation appartement à Biarritz",
    location: "Biarritz",
    date: "Janvier 2025",
    rating: 5,
  },
  {
    id: "temoignage-bayonne",
    quote:
      "Nous avions du mal à imaginer notre pièce de vie décloisonnée. Grâce à la modélisation 3D d'Éloïse, nous avons pu valider l'îlot en chêne et les luminaires sans aucun doute. Un accompagnement précieux, fluide et d'une rare élégance.",
    author: "Camille M.",
    projectType: "Projection 3D maison à Bayonne",
    location: "Bayonne",
    date: "Décembre 2024",
    rating: 5,
  },
  {
    id: "temoignage-distance",
    quote:
      "Bien que nous soyons basés à Lyon, tout s'est déroulé à distance avec une fluidité remarquable. Les planches matières envoyées par courrier, les plans précis et la shopping list clé en main nous ont permis de transformer notre maison en toute confiance.",
    author: "Sophie & Laurent V.",
    projectType: "Conception & 3D à distance",
    location: "Lyon • À distance",
    date: "Novembre 2024",
    rating: 5,
  },
  {
    id: "temoignage-st-jean",
    quote:
      "Une sensibilité rare aux matières naturelles et à la lumière. Éloïse a su coordonner les artisans basques avec tact et exigence jusqu'au dernier vase posé. On se sent instantanément apaisé dès que l'on franchit la porte.",
    author: "Hélène R.",
    projectType: "Accompagnement clé en main villa",
    location: "Saint-Jean-de-Luz",
    date: "Octobre 2024",
    rating: 5,
  },
];
