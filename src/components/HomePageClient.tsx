"use client";

import { useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";
import type { ProjectInquiryInput } from "@/lib/validations";

export function HomePageClient({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<ProjectInquiryInput["prestationType"]>();
  return <MotionConfig reducedMotion="user"><div className="studio-site">
    <Navbar/><main id="contenu">{children}
      <PortfolioSection onDiscussProject={setSelected}/>
      <ConsultationSection/>
      <ServicesSection onSelectPrestation={setSelected}/>
      <AboutSection/><TestimonialsSection/><PricingSection onSelectTier={setSelected}/>
      <InstagramSection/><ContactSection selectedPrestation={selected}/>
    </main><Footer/>
  </div></MotionConfig>;
}
