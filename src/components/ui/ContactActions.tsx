"use client";

import { Phone, Mail } from "lucide-react";
import { CHANNEL_EVENT, STUDIO, type ConsultationChannel } from "@/lib/studio";

export function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.7 11.7a8.6 8.6 0 0 1-12.8 7.5l-4.8 1.3 1.3-4.6a8.6 8.6 0 1 1 16.3-4.2Z"/><path d="M8.6 7.1c-.4-.1-1.4.6-1.3 1.8.1 2.8 3.9 6.8 7 7.2 1.2.2 2.2-.7 2.3-1.4l-2.7-1.4-.8 1c-1.4-.5-3.1-2.1-3.8-3.6l.9-.9z"/></svg>;
}

export function ContactActions({ onNavigate }: { onNavigate?: () => void }) {
  function request(channel: ConsultationChannel) {
    onNavigate?.();
    window.dispatchEvent(new CustomEvent(CHANNEL_EVENT, { detail: channel }));
  }
  return <div className="contact-actions" aria-label="Contacter le studio">
    <a href={STUDIO.phone ? `tel:${STUDIO.phone}` : "#conseil"} onClick={() => STUDIO.phone ? onNavigate?.() : request("Téléphone")}
      aria-label={STUDIO.phone ? "Appeler le studio" : "Téléphone : demander à être rappelé"} title={STUDIO.phone ? "Appeler le studio" : "Demander un rappel"}>
      <span className="contact-symbol"><Phone aria-hidden="true" /></span><span>Téléphone</span>
    </a>
    <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(STUDIO.email)}&su=${encodeURIComponent("Mon projet de décoration")}`} target="_blank" rel="noopener noreferrer" aria-label="Écrire au studio avec Gmail (nouvel onglet)" title="Écrire avec Gmail" onClick={onNavigate}>
      <span className="contact-symbol"><Mail aria-hidden="true" /></span><span>Gmail</span>
    </a>
    <a href={STUDIO.whatsapp ? `https://wa.me/${STUDIO.whatsapp.slice(1)}?text=${encodeURIComponent("Bonjour Éloïse, j’aimerais échanger sur mon projet de décoration.")}` : "#conseil"}
      target={STUDIO.whatsapp ? "_blank" : undefined} rel={STUDIO.whatsapp ? "noopener noreferrer" : undefined}
      onClick={() => STUDIO.whatsapp ? onNavigate?.() : request("WhatsApp")} aria-label={STUDIO.whatsapp ? "Contacter le studio sur WhatsApp" : "Demander à être contacté sur WhatsApp"} title={STUDIO.whatsapp ? "Ouvrir WhatsApp" : "Demander un échange WhatsApp"}>
      <span className="contact-symbol"><WhatsAppIcon /></span><span>WhatsApp</span>
    </a>
  </div>;
}
