import { z } from "zod";

export const TIME_ZONE = "Europe/Paris";
export const SLOTS = ["09:30", "11:00", "14:00", "16:00"] as const;
export const CHANNELS = ["Téléphone", "WhatsApp", "Visioconférence"] as const;
export interface AvailableDay { date: string; times: string[] }

// Use Paris civil dates, not the server's or visitor's midnight. Noon UTC
// arithmetic remains stable through summer/winter clock changes.
export function consultationWindow(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const value = (type: string) => parts.find(p => p.type === type)!.value;
  const start = new Date(`${value("year")}-${value("month")}-${value("day")}T12:00:00Z`);
  const dates: string[] = [];
  for (let i = 1; i <= 60; i++) {
    const d = new Date(start.getTime() + i * 86_400_000);
    if (d.getUTCDay() !== 0 && d.getUTCDay() !== 6) dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
}

export const consultationSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.enum(SLOTS),
  channel: z.enum(CHANNELS),
  name: z.string().trim().min(2, "Indiquez votre nom.").max(120),
  email: z.email("Veuillez indiquer une adresse e-mail valide.").max(254),
  phone: z.string().trim().max(30),
  note: z.string().trim().max(1500).optional(),
}).superRefine((data, ctx) => {
  if ((data.channel !== "Visioconférence" || data.phone) && !/^\+?\d{8,15}$/.test(data.phone.replace(/[\s().-]/g, ""))) {
    ctx.addIssue({ code: "custom", path: ["phone"], message: "Indiquez un numéro de téléphone valide pour être contacté." });
  }
});

export function frenchDate(date: string, options: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long" }) {
  return new Intl.DateTimeFormat("fr-FR", { ...options, timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}
