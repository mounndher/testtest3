"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { INSTAGRAM_MEDIA, INSTAGRAM_PROFILE, type InstagramMedia } from "@/data/instagram";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { StudioDialog } from "@/components/ui/StudioDialog";

const FILTERS = [{id:"all",label:"Tout"},{id:"reel",label:"Reels"},{id:"carousel",label:"Carrousel"}] as const;
export function InstagramSection() {
  const [filter,setFilter] = useState<"all"|"reel"|"carousel">("all");
  const [active,setActive] = useState<InstagramMedia | null>(null);
  const items = INSTAGRAM_MEDIA.filter(i => filter === "all" || i.kind === filter);
  return <section id="instagram" className="portfolio-section" aria-labelledby="instagram-heading"><div className="studio-shell">
    <p className="eyebrow lined-label">Le journal visuel</p><div className="portfolio-heading"><h2 id="instagram-heading" className="editorial-h2">Dans l’œil <em>d’Éloïse.</em></h2><a href={INSTAGRAM_PROFILE} target="_blank" rel="noopener noreferrer" className="studio-text-link"><InstagramIcon/> @eloisebinterior <ArrowUpRight/></a></div>
    <p className="max-w-xl text-sm leading-relaxed text-stone">Notes de couleur, détails de matière et carnets de voyage. Une sélection des publications du studio, à retrouver dans leur format original.</p>
    <div role="group" aria-label="Filtrer les publications Instagram" className="portfolio-filters mt-5 mb-5">{FILTERS.map(f => <button type="button" key={f.id} aria-pressed={f.id===filter} onClick={() => setFilter(f.id)}>{f.label}</button>)}</div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{items.map(i => <button type="button" key={i.id} onClick={() => setActive(i)} aria-label={`Ouvrir ${i.label}`} className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-linen text-left">
      <Image src={i.src} alt={i.alt} fill sizes="(max-width:640px) 44vw,(max-width:1024px) 30vw,23vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"/>
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-3 pt-10 text-white sm:p-5 sm:pt-12"><small className="text-[8px] uppercase tracking-[.18em]">{i.kind === "reel" ? "Reel" : "Carrousel"}</small><span className="block font-serif text-xl leading-tight sm:text-2xl">{i.label}</span></span>
    </button>)}</div>
    <p className="mt-4 text-xs text-stone">{items.length} visuels · Sélection du journal Instagram</p>
  </div><StudioDialog open={!!active} onClose={() => setActive(null)} titleId="ig-title" className="folio-dialog"><div className="dialog-heading"><span className="eyebrow">Journal · @eloisebinterior</span><button className="round-action" type="button" aria-label="Fermer la publication" onClick={() => setActive(null)}><X/></button></div>
    {active && <div className="folio-content"><div className="relative h-[min(52dvh,420px)] bg-linen rounded-lg overflow-hidden"><Image src={active.src} alt={active.alt} fill className="object-contain" sizes="(max-width:760px) 90vw,45vw"/></div><div className="folio-text"><p className="eyebrow lined-label">{active.kind === "reel" ? "Reel" : "Planche du carrousel"}</p><h3 id="ig-title">{active.label}</h3><p>{active.caption}</p><a className="studio-button" href={active.permalink} target="_blank" rel="noopener noreferrer">Voir la publication <ArrowUpRight/></a></div></div>}
  </StudioDialog></section>;
}
