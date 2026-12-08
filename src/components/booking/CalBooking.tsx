"use client";

import { useEffect, useState } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { ArrowUpRight, CalendarDays } from "lucide-react";

const NAMESPACE = "eloise-conseil";
const COLORS = {
  "cal-brand": "#91573e",
  "cal-brand-emphasis": "#73412c",
  "cal-brand-text": "#ffffff",
  "cal-bg": "#fffdf9",
  "cal-bg-subtle": "#f6f2eb",
  "cal-text": "#51473b",
  "cal-text-emphasis": "#302c27",
  "cal-border": "#ded7cd",
  "cal-border-booker": "#ded7cd",
};

function ConnectedCalendar({ url }: { url: string }) {
  const [state, setState] = useState<"loading" | "ready" | "slow" | "error">("loading");
  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    const timer = window.setTimeout(() => { if (active) setState(s => s === "loading" ? "slow" : s); }, 15_000);
    void getCalApi({ namespace: NAMESPACE }).then(cal => {
      if (!active) return;
      const ready = () => { if (active) { window.clearTimeout(timer); setState("ready"); } };
      const failed = () => { if (active) { window.clearTimeout(timer); setState("error"); } };
      cal("on", { action: "linkReady", callback: ready });
      cal("on", { action: "linkFailed", callback: failed });
      cal("ui", {
        theme: "light", layout: "month_view", hideEventTypeDetails: false,
        cssVarsPerTheme: { light: COLORS, dark: COLORS },
      });
      unsubscribe = () => {
        cal("off", { action: "linkReady", callback: ready });
        cal("off", { action: "linkFailed", callback: failed });
      };
    }).catch(() => { if (active) setState("error"); });
    return () => { active = false; window.clearTimeout(timer); unsubscribe?.(); };
  }, []);
  const link = new URL(url);
  return <div className="cal-embed-area">
    {state === "loading" && <p role="status" className="cal-load-status">Chargement des disponibilités Cal.com…</p>}
    {(state === "slow" || state === "error") && <p role="status" className="booking-error">{state === "slow" ? "Le calendrier met plus de temps à se charger." : "Le calendrier intégré est momentanément indisponible."} Vous pouvez ouvrir le même agenda avec le lien ci-dessous.</p>}
    <Cal
      namespace={NAMESPACE}
      calOrigin={link.origin}
      calLink={`${link.pathname.slice(1)}${link.search}`}
      config={{
        theme: "light", layout: "month_view",
        iframeAttrs: { title: "Cal.com — rendez-vous de 30 minutes avec Éloïse Bergerou" },
      }}
      className="cal-embed-widget"
      style={{ width: "100%", height: "100%", overflow: "auto" }}
    />
  </div>;
}

export function CalBooking({ url, onLocal }: { url: string; onLocal: () => void }) {
  const [consent, setConsent] = useState(false);
  return <div className="calendar-card cal-booking-card">
    <div className="calendar-kicker"><span className="eyebrow lined-label">Agenda Cal.com</span><span>30 MIN</span></div>
    <h3>Choisir une date et une heure.</h3>
    <p>Retrouvez les disponibilités d’Éloïse et réservez votre premier échange directement dans son agenda Cal.com.</p>
    {!consent ? <>
      <button className="studio-button" type="button" onClick={() => setConsent(true)} aria-controls="cal-studio-calendar">Afficher le calendrier <CalendarDays aria-hidden="true"/></button>
      <p className="cal-consent-note">Le calendrier externe Cal.com se charge uniquement à votre demande. Vos informations de réservation sont traitées par Cal.com.</p>
    </> : <div id="cal-studio-calendar"><ConnectedCalendar url={url}/></div>}
    <div className="calendar-other-links">
      <a className="studio-text-link" href={url} target="_blank" rel="noopener noreferrer">Ouvrir Cal.com <ArrowUpRight aria-hidden="true"/></a>
      <button className="studio-text-link" type="button" onClick={onLocal}>Préférer une demande au studio</button>
    </div>
  </div>;
}
