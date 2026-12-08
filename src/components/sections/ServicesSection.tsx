"use client";

import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES } from "@/data/services";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import type { ProjectInquiryInput } from "@/lib/validations";

interface ServicesSectionProps {
  onSelectPrestation: (type: ProjectInquiryInput["prestationType"]) => void;
}

const SERVICE_TO_PRESET: Record<string, ProjectInquiryInput["prestationType"]> = {
  "conseil-coaching": "Décoration",
  "conception-architecture": "Conception",
  "projection-3d": "Projection 3D",
  "accompagnement-cle-en-main": "Projet complet",
};

export function ServicesSection({ onSelectPrestation }: ServicesSectionProps) {
  return (
    <section
      id="prestations"
      className="bg-[#FAF8F5] py-20 sm:py-28 lg:py-32"
      aria-labelledby="prestations-heading"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Editorial Section Header */}
        <EditorialReveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B69B74]">
              Savoir-Faire &amp; Prestations
            </p>
            <h2
              id="prestations-heading"
              className="mt-4 font-serif text-4xl font-light leading-[1.12] tracking-[-0.02em] text-[#22201E] sm:text-5xl"
            >
              Quatre façons de donner vie à{" "}
              <span className="italic">votre espace</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-light leading-[1.75] text-[#6E685F]">
            Du simple regard d&apos;experte à la direction artistique complète,
            chaque accompagnement est pensé avec précision — sur place au Pays
            Basque ou en visioconférence.
          </p>
        </EditorialReveal>

        {/* 4 Core Pillars Grid matching madamebelle.fr card aesthetic */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4 xl:gap-7">
          {SERVICES.map((service, index) => (
            <EditorialReveal
              key={service.id}
              delay={0.08 * index}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#E8E2D9] bg-[#FFFFFF] shadow-luxury transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-luxury-hover"
            >
              {/* Framed Portrait Photograph */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F3EFEA]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#22201E]/35 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-75"
                />
                {/* Top Pill Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-full bg-[#FAF8F5]/90 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#22201E] backdrop-blur-sm">
                    {service.mode}
                  </span>
                  <span className="font-serif text-lg italic text-[#FAF8F5]/95">
                    {service.number}
                  </span>
                </div>

                {/* Bottom Overlay Kicker */}
                <div className="absolute bottom-4 left-5 right-5">
                  <span className="block text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#D8CBB8]">
                    {service.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-serif text-[26px] font-normal leading-[1.18] tracking-[-0.015em] text-[#22201E]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium tracking-[0.06em] text-[#B69B74]">
                    {service.subtitle}
                  </p>
                  <p className="mt-4 text-[14px] font-light leading-[1.7] text-[#6E685F]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#E8E2D9]/80 pt-4">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13px] font-light text-[#22201E]/85"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B69B74]"
                          strokeWidth={1.5}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href="#contact"
                    onClick={() =>
                      onSelectPrestation(
                        SERVICE_TO_PRESET[service.id] ?? "Décoration"
                      )
                    }
                    className="inline-flex items-center gap-2 text-[12.5px] font-medium tracking-[0.06em] text-[#22201E] transition-colors duration-300 group-hover:text-[#B69B74]"
                  >
                    <span>Demander cette prestation</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.25}
                    />
                  </a>
                </div>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
