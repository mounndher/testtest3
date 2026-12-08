import { useId } from "react";

export function MonogramMark({ className = "brand-mark" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 58 56" fill="none" aria-hidden="true">
    <g fill="currentColor" fontFamily="var(--font-cormorant), Georgia, serif" fontWeight="400">
      <text x="0" y="39" fontSize="47">E</text><text x="22" y="49" fontSize="43">B</text>
    </g>
    <path d="M8 49 45 6" stroke="currentColor" strokeWidth=".65" />
  </svg>;
}

export function StudioBrand() {
  return <a href="#accueil" aria-label="Éloïse Bergerou Décoration — accueil" className="studio-brand">
    <MonogramMark />
    <span className="brand-type"><span>ÉLOÏSE BERGEROU</span><small>DÉCORATION D’INTÉRIEUR</small></span>
  </a>;
}

export function AtelierSeal() {
  const id = useId();
  return <svg viewBox="0 0 100 100" className="atelier-seal" aria-hidden="true">
    <circle cx="50" cy="50" r="48.5" fill="#f7f2e9" stroke="#a99a81" strokeWidth=".7" />
    <circle cx="50" cy="50" r="43.7" fill="none" stroke="#c8bca8" strokeWidth=".6" />
    <defs><path id={id} d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0" /></defs>
    <text fill="#6b5943" fontFamily="var(--font-jakarta), sans-serif" fontSize="6.7" letterSpacing="2.05"><textPath href={`#${id}`} textLength="211.3">ÉLOÏSE BERGEROU · PAYS BASQUE · </textPath></text>
    <g fill="#66533c" fontFamily="var(--font-cormorant), Georgia, serif"><text x="28" y="59" fontSize="35">E</text><text x="45" y="67" fontSize="33">B</text></g>
    <path d="m37 67 26-37" stroke="#66533c" strokeWidth=".6" />
  </svg>;
}
