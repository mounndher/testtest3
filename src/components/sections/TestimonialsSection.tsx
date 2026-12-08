"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { EditorialReveal, LUXURY_EASE } from "@/components/motion/MotionPrimitives";

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const activeTestimonial = TESTIMONIALS[currentIndex];
  const secondaryTestimonial =
    TESTIMONIALS[(currentIndex + 1) % TESTIMONIALS.length];

  return (
    <section
      aria-labelledby="temoignages-heading"
      className="bg-[#F3EFEA]/60 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <EditorialReveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B69B74]">
              Mots de Clients
            </p>
            <h2
              id="temoignages-heading"
              className="mt-4 font-serif text-4xl font-light leading-[1.12] tracking-[-0.02em] text-[#22201E] sm:text-5xl"
            >
              Ce qu&apos;ils disent de{" "}
              <span className="italic">l&apos;accompagnement</span>
            </h2>
            <p className="mt-3 text-sm font-light text-[#6E685F]">
              Regards sur les projets du studio, au Pays Basque et à distance.
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Témoignage précédent"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8E2D9] bg-[#FFFFFF] text-[#22201E] shadow-sm transition-all duration-300 hover:border-[#B69B74] hover:-translate-x-0.5 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.25} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Témoignage suivant"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8E2D9] bg-[#FFFFFF] text-[#22201E] shadow-sm transition-all duration-300 hover:border-[#B69B74] hover:translate-x-0.5 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.25} />
            </button>
          </div>
        </EditorialReveal>

        {/* Animated Editorial Slider (2-card desktop view / 1-card mobile) */}
        <div className="mt-12 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: LUXURY_EASE }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-2"
            >
              {[activeTestimonial, secondaryTestimonial].map((item, idx) => (
                <figure
                  key={item.id}
                  className={`flex flex-col justify-between rounded-3xl border border-[#E8E2D9] bg-[#FFFFFF] p-8 sm:p-10 shadow-luxury ${
                    idx === 1 ? "hidden lg:flex" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      {/* Brushed Gold Quotation Mark */}
                      <span
                        aria-hidden="true"
                        className="font-serif text-6xl leading-none text-[#B69B74]/80 select-none"
                      >
                        &ldquo;
                      </span>
                      {/* 5 Stars */}
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${item.rating} sur 5`}
                      >
                        {Array.from({ length: item.rating }).map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className="h-3.5 w-3.5 fill-[#B69B74] text-[#B69B74]"
                            strokeWidth={1.25}
                          />
                        ))}
                      </div>
                    </div>

                    <blockquote className="mt-4 font-serif text-[21px] font-light leading-[1.55] text-[#22201E] sm:text-[23px]">
                      {item.quote}
                    </blockquote>
                  </div>

                  <figcaption className="mt-8 flex flex-wrap gap-3 items-center justify-between border-t border-[#E8E2D9]/80 pt-5">
                    <div>
                      <span className="block text-[14px] font-medium text-[#22201E]">
                        {item.author}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] font-light text-[#6E685F]">
                        {item.projectType}
                      </span>
                    </div>
                    <span className="rounded-full bg-[#FAF8F5] px-3.5 py-1 text-[10.5px] uppercase tracking-[0.16em] text-[#B69B74]">
                      {item.date}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Minimalist Dot Indicators */}
        <div
          className="mt-8 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Sélectionner un témoignage"
        >
          {TESTIMONIALS.map((item, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Afficher le témoignage de ${item.author}`}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                  active
                    ? "w-8 bg-[#B69B74]"
                    : "w-2 bg-[#D8CBB8] hover:bg-[#B69B74]/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
