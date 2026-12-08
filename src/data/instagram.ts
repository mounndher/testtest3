export type InstagramKind = "reel" | "carousel" | "portrait";

export interface InstagramMedia {
  id: string;
  shortcode: string;
  kind: InstagramKind;
  src: string;
  alt: string;
  caption: string;
  label: string;
  permalink: string;
}

const IG = "https://www.instagram.com";

export const INSTAGRAM_HANDLE = "eloisebinterior";
export const INSTAGRAM_PROFILE = `${IG}/eloisebinterior/`;

export const INSTAGRAM_MEDIA: InstagramMedia[] = [
  {
    id: "mustard-kitchen",
    shortcode: "DggAB3OR8a_",
    kind: "reel",
    src: "/images/instagram/hero-mustard.jpg",
    alt: "Cuisine moutarde et four bordeaux, visuel d'Éloïse Bergerou sur Instagram",
    caption:
      "Je sais pas pourquoi quand quelqu’un me dit que mes visuels sont « propres » pour dire qualitatifs, je pense à ça direct.",
    label: "Cuisine moutarde",
    permalink: `${IG}/reel/DggAB3OR8a_/`,
  },
  {
    id: "vienna",
    shortcode: "DgLF65Exog0",
    kind: "reel",
    src: "/images/instagram/reel-vienna.jpg",
    alt: "Galerie viennoise aux plafonds peints et lustres, publiée par Éloïse Bergerou",
    caption:
      "Il y a des voyages qu’on ne peut pas oublier. Vienne. Une obsession pour les plafonds et les lustres.",
    label: "Vienne · plafonds",
    permalink: `${IG}/reel/DgLF65Exog0/`,
  },
  {
    id: "color-zebra",
    shortcode: "DfkauNbMXVT",
    kind: "reel",
    src: "/images/instagram/reel-zebra.jpg",
    alt: "Color Show : zèbres et salon graphique, Éloïse Bergerou",
    caption:
      "Color Show — Quand on n’ose pas certaines couleurs alors que ça fonctionne parfaitement dans la nature.",
    label: "Color Show",
    permalink: `${IG}/reel/DfkauNbMXVT/`,
  },
  {
    id: "color-lily",
    shortcode: "DfplssrsDfx",
    kind: "reel",
    src: "/images/instagram/reel-lily.jpg",
    alt: "Color Show : nénuphar et fauteuil bleu, Éloïse Bergerou",
    caption:
      "Color Show, part 2 — La plus grande force de l’inspiration, ça reste la nature.",
    label: "Color Show · nature",
    permalink: `${IG}/reel/DfplssrsDfx/`,
  },
  {
    id: "color-horse",
    shortcode: "Df2kOuSsFkp",
    kind: "reel",
    src: "/images/instagram/reel-horse.jpg",
    alt: "Color Show : cheval et cuisine colorée, Éloïse Bergerou",
    caption:
      "Color Show, part 3 — Pourquoi les hommes ne se rendent-ils pas compte que la beauté est partout ?",
    label: "Color Show · part 3",
    permalink: `${IG}/reel/Df2kOuSsFkp/`,
  },
  {
    id: "flop-01",
    shortcode: "DgLFp6kESG0",
    kind: "carousel",
    src: "/images/instagram/flop-01.jpg",
    alt: "Carrousel Instagram : 10 idées flop pour la cuisine, cuisine verte et laiton",
    caption:
      "10 idées flop pour la cuisine — un carrousel volontairement excessif, et surtout une blague.",
    label: "10 idées flop",
    permalink: `${IG}/p/DgLFp6kESG0/?img_index=1`,
  },
  {
    id: "flop-02",
    shortcode: "DgLDvArRp39",
    kind: "carousel",
    src: "/images/instagram/flop-02.jpg",
    alt: "Cuisine ouverte vert olive, verrière rose et îlot en marbre",
    caption: "Ouvrir sa cuisine… le carrousel pousse l’idée jusqu’au bout.",
    label: "Cuisine ouverte",
    permalink: `${IG}/p/DgLFp6kESG0/?img_index=2`,
  },
  {
    id: "flop-03",
    shortcode: "DgLDvAuRlRo",
    kind: "carousel",
    src: "/images/instagram/flop-03.jpg",
    alt: "Cuisine bois, marbre noir et damier terracotta",
    caption: "Des sols originaux — planche du carrousel cuisine.",
    label: "Sols originaux",
    permalink: `${IG}/p/DgLFp6kESG0/?img_index=3`,
  },
  {
    id: "flop-04",
    shortcode: "DgLDvBqxhn4",
    kind: "carousel",
    src: "/images/instagram/flop-04.jpg",
    alt: "Poignées en céramique verte irrégulière sur portes en bois",
    caption: "Des poignées différentes — détail matière du carrousel.",
    label: "Poignées céramique",
    permalink: `${IG}/p/DgLFp6kESG0/?img_index=4`,
  },
  {
    id: "flop-05",
    shortcode: "DgLDvDCRoqg",
    kind: "carousel",
    src: "/images/instagram/flop-05.jpg",
    alt: "Cuisine terracotta, joints colorés et terrazzo",
    caption: "Des joints colorés — planche du carrousel cuisine.",
    label: "Joints colorés",
    permalink: `${IG}/p/DgLFp6kESG0/?img_index=5`,
  },
  {
    id: "flop-06",
    shortcode: "DgLDvDax59W",
    kind: "carousel",
    src: "/images/instagram/flop-06.jpg",
    alt: "Petite cuisine beige ouverte sur un coin repas bleu",
    caption: "Des rangements dans une toute petite cuisine.",
    label: "Petite cuisine",
    permalink: `${IG}/p/DgLFp6kESG0/?img_index=6`,
  },
  {
    id: "flop-07",
    shortcode: "DgLDvFBx2wo",
    kind: "carousel",
    src: "/images/instagram/flop-07.jpg",
    alt: "Cuisine rose, marbre rouge et table orange",
    caption: "Tu aimes cette couleur ? Planche saturée du carrousel.",
    label: "Couleur assumée",
    permalink: `${IG}/p/DgLFp6kESG0/?img_index=7`,
  },
  {
    id: "flop-08",
    shortcode: "DgLDvFJRj5f",
    kind: "carousel",
    src: "/images/instagram/flop-08.jpg",
    alt: "Cuisine ton sur ton bordeaux et marbre rouge",
    caption: "Le ton sur ton — planche du carrousel cuisine.",
    label: "Ton sur ton",
    permalink: `${IG}/p/DgLFp6kESG0/?img_index=8`,
  },
  {
    id: "flop-09",
    shortcode: "DgLDvFvRcU7",
    kind: "carousel",
    src: "/images/instagram/flop-09.jpg",
    alt: "Cuisine jaune moutarde, meubles arrondis et porte en vitrail",
    caption: "Les meubles arrondis — planche du carrousel cuisine.",
    label: "Meubles arrondis",
    permalink: `${IG}/p/DgLFp6kESG0/?img_index=9`,
  },
  {
    id: "flop-10",
    shortcode: "DgLDvGQRo7k",
    kind: "carousel",
    src: "/images/instagram/flop-10.jpg",
    alt: "Carreaux floraux bleus, machine à café en laiton et buffet marine",
    caption: "Les vieux carreaux — dernière planche du carrousel cuisine.",
    label: "Vieux carreaux",
    permalink: `${IG}/p/DgLFp6kESG0/?img_index=10`,
  },
  {
    id: "flop-11",
    shortcode: "DgLDvN_xToG",
    kind: "carousel",
    src: "/images/instagram/flop-11.jpg",
    alt: "Cuisine vert olive, îlot en pierre et colonnes hautes",
    caption:
      "Et pour finir avec ce post désagréable : il n’y aura pas de flop n°10, enjoy.",
    label: "Fin du carrousel",
    permalink: `${IG}/p/DgLFp6kESG0/?img_index=11`,
  },
];

export const INSTAGRAM_PORTRAIT = {
  src: "/images/instagram/portrait.jpg",
  alt: "Portrait d'Éloïse Bergerou, décoratrice d'intérieur à Biarritz",
};
