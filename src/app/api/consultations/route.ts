import { and, gte, lte } from "drizzle-orm";
import { db } from "@/db";
import { consultationRequests } from "@/db/schema";
import { consultationSchema, consultationWindow, SLOTS, TIME_ZONE } from "@/lib/consultations";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };

export async function GET() {
  try {
    const dates = consultationWindow();
    const reserved = await db.select({ slot: consultationRequests.slot }).from(consultationRequests)
      .where(and(gte(consultationRequests.slot, dates[0]), lte(consultationRequests.slot, `${dates.at(-1)} 23:59`)));
    const taken = new Set(reserved.map(r => r.slot));
    const days = dates.map(date => ({ date, times: SLOTS.filter(t => !taken.has(`${date} ${t}`)) }));
    return Response.json({ days, timeZone: TIME_ZONE }, { headers });
  } catch {
    return Response.json({ error: "Le calendrier est momentanément indisponible." }, { status: 503, headers });
  }
}

export async function POST(req: Request) {
  const data = consultationSchema.safeParse(await req.json().catch(() => null));
  if (!data.success) return Response.json({ error: "Vérifiez vos coordonnées, la date et l’heure choisies." }, { status: 400, headers });
  const { date, time, name, email, channel, phone, note } = data.data;
  if (!consultationWindow().includes(date)) return Response.json({ error: "Cette date n’est plus proposée. Veuillez choisir un autre jour." }, { status: 409, headers });
  try {
    const [row] = await db.insert(consultationRequests).values({
      slot: `${date} ${time}`, name, email: email.toLowerCase(), phone: phone || null, note: note || null, channel,
    }).onConflictDoNothing({ target: consultationRequests.slot }).returning({ id: consultationRequests.id });
    if (!row) return Response.json({ error: "Ce créneau vient d’être demandé. Choisissez un autre horaire." }, { status: 409, headers });
    return Response.json({ ok: true, reference: `EB-${String(row.id).padStart(4, "0")}`, status: "requested" }, { status: 201, headers });
  } catch {
    return Response.json({ error: "Votre demande n’a pas pu être enregistrée. Réessayez ou écrivez directement au studio." }, { status: 503, headers });
  }
}
