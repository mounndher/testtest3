export const PORTFOLIO_CATEGORIES = ["Tout", "Intérieurs", "Matières", "Carnets"] as const;
export type ProjectCategory = typeof PORTFOLIO_CATEGORIES[number];
export interface PortfolioProject {
  id: string; title: string; category: Exclude<ProjectCategory, "Tout">; label: string;
  image: string; alt: string; description: string; palette: string[];
  source: string; original: string; companion: string; companionAlt: string;
  pair: [string, string];
}
const base = "/images/instagram/";
const carousel = "https://www.instagram.com/p/DgLFp6kESG0/";
export const PROJECTS: PortfolioProject[] = [
  { id: "safran", title: "Une cuisine safran", category: "Intérieurs", label: "Étude de couleur",
    image: base+"hero-mustard.jpg", alt: "Cuisine safran, îlot arrondi et piano de cuisson bordeaux", description: "L’ocre des façades répond au bordeaux du piano de cuisson. Sur l’îlot, la pierre apporte une note fraîche à cette composition de couleurs chaudes, partagée dans le journal d’Éloïse.", palette: ["Ocre", "Bordeaux", "Pierre naturelle"],
    source: "https://www.instagram.com/reel/DggAB3OR8a_/", original: base+"hero-mustard.jpg", companion: base+"cuisine-olive.webp", companionAlt: "Cuisine dans une palette olive et rose", pair: ["Palette olive", "Palette safran"] },
  { id: "bois-et-marbre", title: "Bois & marbre", category: "Matières", label: "Accords de matières",
    image: base+"bois-et-marbre.webp", alt: "Mobilier de bois, crédence en marbre veiné et suspension verte", description: "Une veine sombre traverse la pierre claire ; le bois reprend son mouvement sur les façades. Cette page du carnet explore la rencontre entre une matière expressive et des lignes simples.", palette: ["Bois brun", "Marbre veiné", "Terre cuite"],
    source: carousel+"?img_index=3", original: base+"flop-03.jpg", companion: base+"ceramique.webp", companionAlt: "Poignées en céramique verte sur une façade bois", pair: ["Détail céramique", "Bois & pierre"] },
  { id: "bleu-faience", title: "Bleu de faïence", category: "Matières", label: "Détails & finitions",
    image: base+"faience-bleue.webp", alt: "Crédence de faïence à fleurs bleues, comptoir en bois et machine à café en laiton", description: "Un motif de fleurs, le bois marqué d’un comptoir et la patine du laiton. Une inspiration du studio pour faire cohabiter un objet ancien et les gestes du quotidien.", palette: ["Bleu encre", "Faïence", "Laiton patiné"],
    source: carousel+"?img_index=10", original: base+"flop-10.jpg", companion: base+"bois-et-marbre.webp", companionAlt: "Une autre association de bois et de pierre du même carrousel", pair: ["Pierre & bois", "Faïence & laiton"] },
  { id: "olive", title: "Nuances d’olive", category: "Intérieurs", label: "Jeux de transparence",
    image: base+"cuisine-olive.webp", alt: "Cuisine olive avec une verrière vieux rose et deux suspensions en laiton", description: "La verrière vieux rose laisse le regard traverser la cuisine. Des lignes courbes adoucissent l’îlot, tandis que deux suspensions en laiton donnent son rythme à la pièce.", palette: ["Vert olive", "Vieux rose", "Laiton"],
    source: carousel+"?img_index=2", original: base+"flop-02.jpg", companion: base+"hero-mustard.jpg", companionAlt: "Une palette safran dans la cuisine du carnet", pair: ["Palette safran", "Palette olive"] },
  { id: "color-show", title: "La couleur dans la nature", category: "Carnets", label: "Série Color Show",
    image: base+"nature-et-couleur.webp", alt: "Fauteuil bleu poudré, feuillage et boiserie sombre", description: "La série Color Show rapproche un paysage et un intérieur. Ici, les reflets d’un nénuphar suggèrent un accord de bleu doux, de vert et de bois foncé.", palette: ["Bleu poudré", "Vert feuille", "Bois foncé"],
    source: "https://www.instagram.com/reel/DfplssrsDfx/", original: base+"reel-lily.jpg", companion: base+"reel-horse.jpg", companionAlt: "Deuxième accord de la série Color Show : bois, bleu et ocre", pair: ["Accord ocre", "Accord bleu"] },
  { id: "vienne", title: "Les lumières de Vienne", category: "Carnets", label: "Carnet de voyage",
    image: base+"reel-vienna.jpg", alt: "Lustres, dorures et plafond peint d’une galerie viennoise", description: "Au fil d’une promenade viennoise, le regard se lève vers les plafonds peints et les lustres. Une page du carnet de voyage d’Éloïse, consacrée à la lumière et au travail des artisans.", palette: ["Or patiné", "Stuc", "Parquet"],
    source: "https://www.instagram.com/reel/DgLF65Exog0/", original: base+"reel-vienna.jpg", companion: base+"faience-bleue.webp", companionAlt: "Le laiton patiné dans un intérieur du carnet", pair: ["Laiton au quotidien", "Dorures de Vienne"] },
];
