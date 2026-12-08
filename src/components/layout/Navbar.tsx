"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays, Menu, X } from "lucide-react";
import { StudioBrand } from "@/components/ui/StudioBrand";
import { StudioDialog } from "@/components/ui/StudioDialog";
import { ContactActions } from "@/components/ui/ContactActions";
export { MonogramMark } from "@/components/ui/StudioBrand";

const MAIN = [
  { label: "Le studio", href: "#approche" },
  { label: "Projets", href: "#realisations" },
  { label: "Prestations", href: "#prestations" },
];
const MORE = [
  { label: "Les formules", href: "#tarifs" },
  { label: "Le journal Instagram", href: "#instagram" },
  { label: "Contact", href: "#contact" },
];
export function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 900px)");
    const resize = () => { if (media.matches) setOpen(false); };
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);
  return <>
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <header className="studio-header">
      <div className="studio-shell header-inner">
        <StudioBrand />
        <nav className="desktop-nav" aria-label="Navigation principale">{MAIN.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <div className="header-actions">
          <a className="header-appointment" href="#conseil" aria-label="Demander conseil : choisir une date et une heure"><CalendarDays aria-hidden="true"/><span>Demander conseil</span><span className="short-cta-label">Conseil</span><ArrowUpRight className="appointment-arrow" aria-hidden="true"/></a>
          <button type="button" className="menu-toggle" aria-label="Ouvrir le menu" aria-controls="menu-links" aria-expanded={open} onClick={() => setOpen(true)}><Menu aria-hidden="true"/></button>
        </div>
      </div>
    </header>
    <StudioDialog open={open} onClose={() => setOpen(false)} titleId="menu-title" className="menu-dialog">
      <div className="mobile-menu-top"><span id="menu-title" className="eyebrow">Sommaire du studio</span><button type="button" className="round-action" onClick={() => setOpen(false)} aria-label="Fermer le menu"><X/></button></div>
      <nav id="menu-links" className="mobile-menu-links" aria-label="Navigation mobile">{[...MAIN, ...MORE].map((link, i) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}><span className="menu-number">0{i+1}</span>{link.label}<ArrowUpRight aria-hidden="true"/></a>)}</nav>
      <a className="studio-button" href="#conseil" onClick={() => setOpen(false)}>Demander conseil <CalendarDays/></a>
      <ContactActions onNavigate={() => setOpen(false)}/>
    </StudioDialog>
  </>;
}
