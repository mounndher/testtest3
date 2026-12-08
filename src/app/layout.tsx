
import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { STUDIO } from "@/lib/studio";
import "./globals.css";
import "./studio.css";

// Cormorant Garamond font
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Plus Jakarta Sans font
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://eloisebergerou.fr";

// SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "Éloïse Bergerou Décoration — Décoratrice d'Intérieur & Projection 3D · Pays Basque",
    template: "%s | Éloïse Bergerou Décoration",
  },

  description:
    "Studio de décoration d'intérieur, conception architecturale et projection 3D photoréaliste au Pays Basque (Biarritz, Bayonne, Saint-Jean-de-Luz, Anglet) et à distance partout en France.",

  keywords: [
    "décoratrice d'intérieur Pays Basque",
    "architecte d'intérieur Biarritz",
    "projection 3D intérieur Bayonne",
    "décoration Saint-Jean-de-Luz",
    "décoration à distance",
    "Éloïse Bergerou",
    "eloisebinterior",
  ],

  authors: [{ name: "Éloïse Bergerou Décoration" }],
  creator: "Éloïse Bergerou Décoration",

  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "Éloïse Bergerou Décoration",

    title:
      "Éloïse Bergerou Décoration — Sublimer vos espaces avec justesse, lumière et émotion",

    description:
      "Décoration • Conception • Projection 3D — Chez vous au Pays Basque (Biarritz, Bayonne, Saint-Jean-de-Luz) et à distance partout en France.",

    images: [
      {
        url: "/images/instagram/cuisine-olive.webp",
        width: 1080,
        height: 908,
        alt: "Nuances d’olive — une inspiration du carnet @eloisebinterior",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Éloïse Bergerou Décoration — Pays Basque & À distance",

    description:
      "Décoration d'intérieur sur-mesure, conception spatiale et rendus 3D photoréalistes.",

    images: ["/images/instagram/cuisine-olive.webp"],
  },

  alternates: {
    canonical: siteUrl,
  },
};

// Structured Data (JSON-LD)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["InteriorDesigner", "HomeAndConstructionBusiness"],

  name: "Éloïse Bergerou Décoration",
  alternateName: "@eloisebinterior",

  description:
    "Studio de décoration d'intérieur, conception architecturale et projection 3D photoréaliste au Pays Basque (Biarritz, Bayonne, Saint-Jean-de-Luz, Anglet) et à distance.",

  url: siteUrl,
  email: STUDIO.email,

  ...(STUDIO.phone ? { telephone: STUDIO.phone } : {}),

  image: `${siteUrl}/images/instagram/cuisine-olive.webp`,
  priceRange: "€€€",

  address: {
    "@type": "PostalAddress",
    addressLocality: "Biarritz",
    addressRegion: "Nouvelle-Aquitaine",
    postalCode: "64200",
    addressCountry: "FR",
  },

  areaServed: [
    { "@type": "City", name: "Biarritz" },
    { "@type": "City", name: "Bayonne" },
    { "@type": "City", name: "Saint-Jean-de-Luz" },
    { "@type": "City", name: "Anglet" },
    { "@type": "City", name: "Guéthary" },
    { "@type": "Country", name: "France" },
  ],

  sameAs: ["https://www.instagram.com/eloisebinterior/"],
};

// Root Layout
export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="bg-[#FAF8F5] text-[#22201E] font-sans antialiased selection:bg-[#D8CBB8] selection:text-[#22201E]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />

        {children}
      </body>
    </html>
  );
}
