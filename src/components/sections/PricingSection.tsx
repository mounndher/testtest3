"use client";

import { ArrowRight, Check } from "lucide-react";
import { PRICING_TIERS } from "@/data/pricing";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";
import type { ProjectInquiryInput } from "@/lib/validations";

interface PricingSectionProps {
  onSelectTier: (type: ProjectInquiryInput["prestationType"]) => void;
}

export function PricingSection({ onSelectTier }: PricingSectionProps) {
  return (
    <section
      id="tarifs"
      className="bg-[#FAF8F5] py-20 sm:py-28 lg:py-32"
      aria-labelledby="tarifs-heading"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <EditorialReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B69B74]">
            Tarifs &amp; Formules
          </p>
          <h2
            id="tarifs-heading"
            className="mt-4 font-serif text-4xl font-light leading-[1.12] tracking-[-0.02em] text-[#22201E] sm:text-5xl"
          >
            Un accompagnement clair,{" "}
            <span className="italic">à votre rythme</span>
          </h2>
          <p className="mt-4 text-[15px] font-light leading-[1.75] text-[#6E685F]">
            Chaque projet fait l&apos;objet d&apos;une proposition transparente
            adaptée à la surface, au niveau de détail souhaité et à votre
            localisation.
          </p>
        </EditorialReveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-stretch">
          {PRICING_TIERS.map((tier, index) => (
            <EditorialReveal
              key={tier.id}
              delay={0.08 * index}
              className={cn(
                "flex flex-col justify-between rounded-3xl border p-8 sm:p-10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1",
                tier.highlighted
                  ? "border-[#B69B74]/60 bg-[#F3EFEA] shadow-luxury-hover"
                  : "border-[#E8E2D9] bg-[#FFFFFF] shadow-luxury hover:shadow-luxury-hover"
              )}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#B69B74]">
                    {tier.badge}
                  </span>
                  {tier.highlighted && (
                    <span className="rounded-full bg-[#22201E] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#FAF8F5]">
                      Signature
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-serif text-3xl font-normal text-[#22201E]">
                  {tier.name}
                </h3>

                <div className="mt-5 border-y border-[#E8E2D9] py-5">
                  <p className="font-serif text-3xl font-light tracking-[-0.015em] text-[#22201E]">
                    {tier.priceLabel}
                  </p>
                  <p className="mt-1 text-xs font-light text-[#6E685F]">
                    {tier.priceDetail}
                  </p>
                </div>

                <p className="mt-6 text-[14.5px] font-light leading-[1.75] text-[#6E685F]">
                  {tier.description}
                </p>

                <ul className="mt-7 space-y-3.5">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-[13.5px] font-light text-[#22201E]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B69B74]"
                        strokeWidth={1.35}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 pt-2">
                <a
                  href="#contact"
                  onClick={() => onSelectTier(tier.prestationPreset)}
                  className={cn(
                    "inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-medium tracking-[0.06em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    tier.highlighted
                      ? "bg-[#22201E] text-[#FAF8F5] hover:bg-[#3A3531] shadow-[0_14px_28px_-10px_rgba(34,32,30,0.3)]"
                      : "border border-[#22201E]/25 bg-transparent text-[#22201E] hover:border-[#B69B74] hover:bg-[#FAF8F5]"
                  )}
                >
                  {tier.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                </a>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
