"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import "@/app/booking.css";
import { Clock3, Video, Phone, MessageCircle, CalendarDays } from "lucide-react";
import { CHANNEL_EVENT, STUDIO, type ConsultationChannel } from "@/lib/studio";
import { CalBooking } from "@/components/booking/CalBooking";
import { StudioCalendar } from "@/components/booking/StudioCalendar";

export function ConsultationSection() {
  const [local, setLocal] = useState(false);
  const [channel, setChannel] = useState<ConsultationChannel>("Téléphone");
  const [requestId, setRequestId] = useState(0);
  useEffect(() => {
    const select = (event: Event) => {
      const value = (event as CustomEvent).detail;
      if (value === "Téléphone" || value === "WhatsApp") { setChannel(value); setLocal(true); setRequestId(id => id+1); }
    };
    window.addEventListener(CHANNEL_EVENT, select);
    return () => window.removeEventListener(CHANNEL_EVENT, select);
  }, []);
  return <section id="conseil" className="consultation-section" aria-labelledby="conseil-title">
    <div className="studio-shell consultation-layout">
      <div className="consultation-intro"><p className="eyebrow lined-label">Le premier échange</p><h2 id="conseil-title" className="editorial-h2">Demander <em>conseil.</em></h2>
        <p>Un lieu à repenser, une envie à préciser ? Prenons le temps d’en parler. Ce premier échange permet de faire connaissance et de dessiner les contours de votre projet.</p>
        <div className="consultation-facts"><span><Clock3 aria-hidden="true"/> 30 minutes</span><span>{!local ? <CalendarDays aria-hidden="true"/> : channel === "WhatsApp" ? <MessageCircle aria-hidden="true"/> : channel === "Téléphone" ? <Phone aria-hidden="true"/> : <Video aria-hidden="true"/>}{!local ? "Réservation sur Cal.com" : channel === "WhatsApp" ? "Sur WhatsApp" : channel === "Téléphone" ? "Par téléphone" : "En visioconférence"}</span></div>
        <div className="host-signature"><Image src="/images/instagram/portrait.jpg" alt="Éloïse Bergerou" width={54} height={54}/><div><p>Éloïse Bergerou</p><small>Votre décoratrice d’intérieur</small></div></div>
        {local && <button className="studio-text-link" type="button" onClick={() => setLocal(false)}>Voir les disponibilités sur Cal.com</button>}
      </div>
      {!local ? <CalBooking url={STUDIO.calcom} onLocal={() => setLocal(true)}/> : <StudioCalendar key={requestId} channel={channel} setChannel={setChannel}/>}
    </div>
  </section>;
}
