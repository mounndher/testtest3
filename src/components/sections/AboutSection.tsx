"use client";

import Image from "next/image";
import { Compass, Layers, Sparkles } from "lucide-react";
import {
  EditorialReveal,
  ParallaxFrame,
} from "@/components/motion/MotionPrimitives";
import { LuxuryLink } from "@/components/ui/LuxuryButton";

const TRUST_PILLARS = [
  {
    number: "01",
    icon: Sparkles,
    title: "Écoute & Sur-mesure",
    description:
      "Chaque intérieur raconte une histoire singulière. Nous prenons le temps d'étudier votre quotidien, votre rapport à la lumière et vos usages avant de tracer la moindre ligne.",
  },
  {
    number: "02",
    icon: Layers,
    title: "Rendus 3D Haute Précision",
    description:
      "Nos modélisations photoréalistes restituent la texture exacte de la chaux, du chêne ou du lin. Vous validez chaque volume et chaque luminaire en toute sérénité.",
  },
  {
    number: "03",
    icon: Compass,
    title: "Savoir-faire Local & Artisanal",
    description:
      "Menuisiers, chauxiers, tapissiers et céramistes du Pays Basque : le studio collabore avec des artisans exigeants pour des finitions d'une justesse durable.",
  },
];

export function AboutSection() {
  return (
    <section
      id="approche"
      className="bg-[#FAF8F5] pt-20 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
      aria-labelledby="approche-heading"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Two-column Portrait & Studio Story */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <div className="relative">
                <ParallaxFrame
                  offset={18}
                  className="aspect-[3/4] w-full rounded-3xl border border-[#E8E2D9] bg-[#F3EFEA] shadow-luxury"
                >
                  <Image
                    src="/images/instagram/portrait.jpg"
                    alt="Portrait d'Éloïse Bergerou, décoratrice d'intérieur à Biarritz"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="scale-105 object-cover"
                  />
                </ParallaxFrame>

                {/* Signature Overlay Pill */}
                <div className="mt-4 rounded-2xl border border-[#E8E2D9] bg-[#FFFFFF]/95 px-5 py-3.5 backdrop-blur-md shadow-luxury sm:absolute sm:-right-6 sm:bottom-8 sm:mt-0">
                  <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#B69B74]">
                    La Fondatrice
                  </span>
                  <span className="mt-0.5 block font-serif text-xl text-[#22201E]">
                    Éloïse Bergerou
                  </span>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Storytelling Column */}
          <div className="lg:col-span-7">
            <EditorialReveal delay={0.1}>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B69B74]">
                L&apos;Approche &amp; Le Studio
              </p>
              <h2
                id="approche-heading"
                className="mt-4 font-serif text-4xl font-light leading-[1.12] tracking-[-0.02em] text-[#22201E] sm:text-5xl"
              >
                La Maison{" "}
                <span className="italic">Éloïse Bergerou</span>
              </h2>

              <div className="mt-7 space-y-5 text-[15.5px] font-light leading-[1.82] text-[#6E685F]">
                <p>
                  Née d&apos;une passion profonde pour l&apos;architecture
                  intérieure, la matière brute et la lumière changeante du
                  littoral atlantique, l&apos;agence Éloïse Bergerou Décoration
                  conçoit des intérieurs chaleureux, épurés et profondément
                  habités.
                </p>
                <p>
                  <strong className="font-medium text-[#22201E]">
                    Chez vous au Pays Basque, ou à distance grâce aux outils
                    3D :
                  </strong>{" "}
                  que votre bien se situe à Biarritz, Bayonne, Saint-Jean-de-Luz,
                  Anglet ou à l&apos;autre bout de la France, chaque projet
                  bénéficie du même niveau d&apos;exigence esthétique, de
                  planches matières tangibles et de modélisations 3D
                  photoréalistes.
                </p>
                <p>
                  Loin des tendances éphémères, le studio privilégie les lignes
                  architecturales sereines, les teintes minérales apaisantes et
                  les matériaux qui patinent avec élégance au fil des années.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <LuxuryLink href="#contact" variant="primary">
                  Échanger sur votre projet
                </LuxuryLink>
                <LuxuryLink href="#tarifs" variant="secondary">
                  Découvrir les formules
                </LuxuryLink>
              </div>
            </EditorialReveal>
          </div>
        </div>

        {/* 3 Minimalist Trust Pillars */}
        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-24">
          {TRUST_PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <EditorialReveal
                key={pillar.number}
                delay={0.08 * index}
                className="rounded-3xl border border-[#E8E2D9] bg-[#FFFFFF] p-7 sm:p-8 shadow-luxury"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8E2D9] bg-[#FAF8F5] text-[#B69B74]">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.25} />
                  </div>
                  <span className="font-serif text-xl italic text-[#B69B74]">
                    {pillar.number}
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-2xl font-normal text-[#22201E]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[14px] font-light leading-[1.75] text-[#6E685F]">
                  {pillar.description}
                </p>
              </EditorialReveal>
            );
          })}
        </div>

        {/* Full-Width Editorial Quote Band (mirroring madamebelle.fr mid-page banner) */}
        <EditorialReveal
          delay={0.12}
          className="mt-20 overflow-hidden rounded-3xl border border-[#E8E2D9] bg-[#F3EFEA] px-6 py-14 text-center sm:px-12 sm:py-16 lg:mt-24"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69B74]">
            Philosophie du Studio
          </p>
          <blockquote className="mx-auto mt-4 max-w-3xl font-serif text-3xl font-light italic leading-[1.3] text-[#22201E] sm:text-4xl lg:text-[42px]">
            &laquo;&nbsp;Un intérieur juste ne cherche pas à impressionner : il
            accueille la lumière, apaise le regard et accompagne votre vie avec
            grâce.&nbsp;&raquo;
          </blockquote>
          <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#6E685F]">
            Éloïse Bergerou · @eloisebinterior
          </p>
        </EditorialReveal>
      </div>
    </section>
  );
}
