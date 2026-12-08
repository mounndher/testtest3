"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight, X, Columns2, Plus, Minus } from "lucide-react";
import { PROJECTS, PORTFOLIO_CATEGORIES, type ProjectCategory } from "@/data/projects";
import { StudioDialog } from "@/components/ui/StudioDialog";
import type { ProjectInquiryInput } from "@/lib/validations";

export function PortfolioSection({ onDiscussProject }: { onDiscussProject: (type: ProjectInquiryInput["prestationType"]) => void }) {
  const [category, setCategory] = useState<ProjectCategory>("Tout");
  const [all, setAll] = useState(false);
  const [index, setIndex] = useState<number | null>(null);
  const [compare, setCompare] = useState(false);
  const [position, setPosition] = useState(50);
  const filtered = PROJECTS.filter(p => category === "Tout" || p.category === category);
  const shown = category === "Tout" && !all ? filtered.slice(0, 3) : filtered;
  const project = index === null ? null : shown[index];
  const open = (i: number) => { setCompare(false); setPosition(50); setIndex(i); };
  return <section id="realisations" className="portfolio-section" aria-labelledby="portfolio-title">
    <div className="studio-shell">
      <p className="eyebrow lined-label">Le portfolio</p>
      <div className="portfolio-heading"><h2 className="editorial-h2" id="portfolio-title">Projets & <em>inspirations.</em></h2>
        <div className="portfolio-filters" role="group" aria-label="Filtrer les inspirations">{PORTFOLIO_CATEGORIES.map(c => <button type="button" key={c} aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>)}</div>
      </div>
      <div className="project-grid">{shown.map((p,i) => <button key={p.id} type="button" className="project-preview" onClick={() => open(i)} aria-label={`Découvrir ${p.title}`}>
        <div className="project-picture"><Image src={p.image} alt={p.alt} fill sizes="(max-width: 620px) 90vw, (max-width: 900px) 45vw, 30vw"/><span className="project-tag">{p.category}</span><span className="project-open"><ArrowUpRight aria-hidden="true"/></span></div>
        <div className="project-caption"><div><span className="eyebrow">{p.label}</span><h3>{p.title}</h3></div><span className="project-number">N° {String(PROJECTS.indexOf(p)+1).padStart(2,"0")}</span></div>
      </button>)}</div>
      {category === "Tout" && <div className="portfolio-more"><button type="button" className="studio-text-link" aria-expanded={all} onClick={() => setAll(!all)}>{all ? "Revenir à la sélection" : "Voir toutes les inspirations"}{all ? <Minus/> : <Plus/>}</button></div>}
    </div>
    <StudioDialog open={!!project} onClose={() => setIndex(null)} titleId="folio-dialog-title" className="folio-dialog">
      {project && <><div className="dialog-heading"><span className="eyebrow">Le portfolio · {String((index ?? 0)+1).padStart(2,"0")} / {String(shown.length).padStart(2,"0")}</span><div className="dialog-controls"><button className="round-action" type="button" aria-label="Inspiration précédente" onClick={() => open(((index ?? 0)-1+shown.length)%shown.length)}><ChevronLeft/></button><button className="round-action" type="button" aria-label="Inspiration suivante" onClick={() => open(((index ?? 0)+1)%shown.length)}><ChevronRight/></button><button type="button" className="round-action" aria-label="Fermer le projet" onClick={() => setIndex(null)}><X/></button></div></div>
        <div className="folio-content"><div><div className="folio-image"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 700px) 88vw, 50vw" className="object-cover"/>
          {compare && <><div className="comparison-photo" style={{ clipPath:`inset(0 ${100-position}% 0 0)` }}><Image src={project.companion} alt={project.companionAlt} fill className="object-cover" sizes="(max-width: 700px) 88vw, 50vw"/></div><i className="compare-line" style={{left:`${position}%`}}><Columns2/></i><input type="range" aria-label="Comparer les deux inspirations" min="0" max="100" value={position} onChange={e => setPosition(+e.target.value)} className="compare-range"/></>}
        </div><button type="button" className="comparison-toggle" aria-pressed={compare} onClick={() => setCompare(!compare)}><Columns2/>{compare ? "Fermer la comparaison" : "Comparer les palettes"}</button>{compare && <p className="compare-caption">{project.pair[0]} <span> / </span> {project.pair[1]}</p>}</div>
        <div className="folio-text"><p className="eyebrow lined-label">{project.label}</p><h3 id="folio-dialog-title">{project.title}</h3><p>{project.description}</p><div className="palette-notes">{project.palette.map(material => <span key={material}>{material}</span>)}</div><a className="studio-text-link" href={project.source} target="_blank" rel="noopener noreferrer">La publication originale <ArrowUpRight/></a><a className="studio-button" href="#contact" onClick={() => { onDiscussProject("Décoration"); setIndex(null); }}>Parlons de votre projet <ArrowRight/></a></div></div></>}
    </StudioDialog>
  </section>;
}
