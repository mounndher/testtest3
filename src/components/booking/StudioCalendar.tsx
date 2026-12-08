"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, Globe2 } from "lucide-react";
import { CHANNELS, consultationSchema, frenchDate, type AvailableDay } from "@/lib/consultations";
import { STUDIO, type ConsultationChannel } from "@/lib/studio";

interface Receipt { reference: string; name: string; date: string; time: string; channel: string; email: string }
const weekdays = ["L", "M", "M", "J", "V", "S", "D"];
const pad = (n: number) => String(n).padStart(2,"0");

export function StudioCalendar({ channel, setChannel }: { channel: ConsultationChannel; setChannel: (c: ConsultationChannel) => void }) {
  const [days, setDays] = useState<AvailableDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [month, setMonth] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [fields, setFields] = useState({ name: "", email: "", phone: "", note: "" });
  const nameRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const reload = useCallback(async (signal?: AbortSignal) => {
    setLoading(true); setLoadError(false);
    try {
      const res = await fetch("/api/consultations", { cache: "no-store", signal });
      if (!res.ok) throw new Error();
      const data: { days: AvailableDay[] } = await res.json();
      if (signal?.aborted) return;
      const first = data.days.find(d => d.times.length);
      setDays(data.days); setDate(first?.date || ""); setMonth(first?.date.slice(0,7) || ""); setTime("");
    } catch { if (!signal?.aborted) setLoadError(true); }
    finally { if (!signal?.aborted) setLoading(false); }
  }, []);
  useEffect(() => { const c = new AbortController(); void reload(c.signal); return () => c.abort(); }, [reload]);
  useEffect(() => { if (step === 2) nameRef.current?.focus({ preventScroll: true }); }, [step]);
  useEffect(() => { if (receipt) successRef.current?.focus({ preventScroll: true }); }, [receipt]);
  const months = [...new Set(days.filter(d => d.times.length).map(d => d.date.slice(0,7)))];
  const mi = months.indexOf(month);
  const monthStart = new Date(`${month || "2000-01"}-01T12:00:00Z`);
  const offset = (monthStart.getUTCDay()+6)%7;
  const monthLength = new Date(Date.UTC(monthStart.getUTCFullYear(), monthStart.getUTCMonth()+1, 0)).getUTCDate();
  const options = days.find(d => d.date === date)?.times || [];
  function goMonth(m: string) { setMonth(m); setDate(days.find(d => d.date.startsWith(m) && d.times.length)?.date || ""); setTime(""); setError(""); }
  async function submit(e: FormEvent) {
    e.preventDefault(); if (busy) return;
    const parsed = consultationSchema.safeParse({ ...fields, email: fields.email.trim(), date, time, channel });
    if (!parsed.success) { setError(parsed.error.issues[0].message); return; }
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/consultations", { method:"POST", headers: {"Content-Type":"application/json"}, body:JSON.stringify(parsed.data) });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (response.status === 409) { setStep(1); await reload(); }
        setError(data.error || "Impossible d’enregistrer la demande. Veuillez réessayer."); return;
      }
      setReceipt({ reference:data.reference, name:fields.name, date,time,channel,email:fields.email });
    } catch { setError("La connexion a été interrompue. Votre demande n’est pas confirmée. Réessayez ou contactez le studio par e-mail."); }
    finally { setBusy(false); }
  }
  if (receipt) return <div className="calendar-card booking-receipt" role="status">
    <span className="receipt-check"><Check/></span><p className="eyebrow">Demande enregistrée · {receipt.reference}</p><h3 ref={successRef} tabIndex={-1}>Merci, {receipt.name.split(" ")[0]}.</h3>
    <p>Votre préférence a bien été transmise au studio. Le rendez-vous reste à confirmer par Éloïse à <strong>{receipt.email}</strong>.</p>
    <div className="slot-summary"><CalendarDays/><span>{frenchDate(receipt.date)} · {receipt.time}<small>{receipt.channel} · Heure de Paris</small></span></div>
    <button className="studio-text-link" type="button" onClick={() => { setReceipt(null); setStep(1); setError(""); setFields({name:"",email:"",phone:"",note:""}); void reload(); }}>Choisir un autre créneau <ArrowRight/></button>
  </div>;
  return <div className="calendar-card" aria-label="Agenda de demande de conseil">
    <div className="calendar-kicker"><span className="eyebrow">L’agenda du studio</span><span>0{step} / 02</span></div>
    <h3>{step === 1 ? "Choisir une date et une heure." : "Vos coordonnées."}</h3>
    <p className="calendar-subtitle">{step === 1 ? "Un créneau à proposer pour notre premier échange." : "Quelques mots pour préparer notre échange."}</p>
    {step === 1 ? <>
      {loading ? <div className="calendar-notice" role="status"><CalendarDays/> Chargement des créneaux…</div> : loadError ? <div className="calendar-notice"><p role="alert">Le calendrier ne peut pas se charger pour le moment.</p><button className="studio-text-link" type="button" onClick={() => void reload()}>Réessayer <ArrowRight/></button><a href={`mailto:${STUDIO.email}`}>Écrire au studio</a></div> : !month ? <div className="calendar-notice">Aucun créneau proposé pour le moment. <a className="studio-text-link" href="#contact">Contacter le studio <ArrowRight/></a></div> : <>
        <div className="date-time-grid">
          <div className="days-panel"><div className="month-controls"><strong aria-live="polite">{frenchDate(`${month}-01`, {month:"long",year:"numeric"})}</strong><div><button title="Mois précédent" aria-label="Mois précédent" type="button" disabled={mi <= 0} onClick={() => goMonth(months[mi-1])}><ChevronLeft/></button><button aria-label="Mois suivant" title="Mois suivant" type="button" disabled={mi < 0 || mi >= months.length-1} onClick={() => goMonth(months[mi+1])}><ChevronRight/></button></div></div>
            <div className="date-grid" role="group" aria-label="Dates proposées">{weekdays.map((d,i) => <span key={`week${i}`} className="weekday" aria-hidden="true">{d}</span>)}{Array.from({length:offset},(_,i) => <span key={`blank${i}`}/>)}{Array.from({length:monthLength},(_,i) => { const iso = `${month}-${pad(i+1)}`; const enabled = days.some(d => d.date===iso && d.times.length); return <button type="button" key={iso} disabled={!enabled} aria-pressed={date===iso} aria-label={frenchDate(iso)} onClick={() => { setDate(iso); setTime(""); setError(""); }}>{i+1}</button>; })}</div>
          </div>
          <div className="times-panel"><p className="eyebrow">Horaires proposés</p><p className="chosen-day" aria-live="polite">{date && frenchDate(date, {weekday:"short",day:"numeric",month:"short"})}</p><div className="time-options" role="group" aria-label="Choisir une heure">{options.map(t => <button type="button" key={t} aria-pressed={time === t} onClick={() => { setTime(t); setError(""); }}>{t}{time===t && <Check aria-hidden="true"/>}</button>)}</div></div>
        </div>
        <div className="calendar-foot"><span><Globe2/> Heure de Paris</span><button className="studio-button" type="button" disabled={!date || !time} onClick={() => setStep(2)}>Continuer <ArrowRight/></button></div>
      </>}
    </> : <form onSubmit={submit} className="consultation-form">
      <div className="slot-summary"><CalendarDays/><span>{frenchDate(date)} · {time}<small>30 minutes · Europe/Paris</small></span><button disabled={busy} type="button" aria-label="Modifier la date et l’heure" onClick={() => setStep(1)}>Modifier</button></div>
      <div className="booking-input-row"><label>Nom et prénom <input ref={nameRef} autoComplete="name" required minLength={2} maxLength={120} name="name" value={fields.name} onChange={e => setFields({...fields,name:e.target.value})}/></label><label>Adresse e-mail <input autoComplete="email" type="email" required maxLength={254} name="email" value={fields.email} onChange={e => setFields({...fields,email:e.target.value})}/></label></div>
      <div className="booking-input-row"><label>Mode d’échange <select value={channel} onChange={e => setChannel(e.target.value as ConsultationChannel)}>{CHANNELS.map(c => <option key={c}>{c}</option>)}</select></label><label>Votre numéro {channel === "Visioconférence" ? "(facultatif)" : ""}<input type="tel" name="phone" autoComplete="tel" required={channel !== "Visioconférence"} maxLength={30} value={fields.phone} onChange={e => setFields({...fields,phone:e.target.value})}/></label></div>
      <label>Votre projet <span className="field-optional">(facultatif)</span><textarea name="note" rows={2} maxLength={1500} placeholder="Une pièce, une envie, une question…" value={fields.note} onChange={e => setFields({...fields,note:e.target.value})}/></label>
      <p className="request-notice">Ce créneau est une demande, et non une réservation confirmée. Le studio reviendra vers vous par e-mail.</p>
      <div className="calendar-foot"><button type="button" disabled={busy} className="studio-text-link" onClick={() => setStep(1)}><ArrowLeft/> Retour</button><button className="studio-button" type="submit" disabled={busy}>{busy ? "Envoi en cours…" : "Envoyer ma demande"}<ArrowRight/></button></div>
    </form>}
    {error && <p className="booking-error" role="alert">{error}</p>}
    <noscript><p>Pour demander un créneau sans JavaScript, <a href={`mailto:${STUDIO.email}`}>écrivez au studio</a>.</p></noscript>
    <div className="calendar-fineprint"><Clock3/>{channel === "WhatsApp" ? "Échange souhaité sur WhatsApp" : channel === "Téléphone" ? "Rappel téléphonique souhaité" : "Échange en visioconférence"}</div>
  </div>;
}
