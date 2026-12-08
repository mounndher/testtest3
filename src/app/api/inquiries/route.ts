import { NextResponse } from "next/server";
import { db } from "@/db";
import { projectInquiries } from "@/db/schema";
import { projectInquirySchema } from "@/lib/validations";
import { desc, sql } from "drizzle-orm";
import { STUDIO } from "@/lib/studio";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = projectInquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Certains champs nécessitent votre attention.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const [created] = await db
      .insert(projectInquiries)
      .values({
        nomPrenom: data.nomPrenom,
        email: data.email,
        telephone: data.telephone,
        prestationType: data.prestationType,
        localisation: data.localisation,
        surfaceApprox: data.surfaceApprox || null,
        message: data.message,
      })
      .returning({
        id: projectInquiries.id,
        createdAt: projectInquiries.createdAt,
      });

    return NextResponse.json(
      {
        ok: true,
        id: created.id,
        message:
          "Merci pour votre confiance. Éloïse étudiera votre projet et vous répondra sous 48 heures ouvrées.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/inquiries] Error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          `La demande n’a pas pu être enregistrée. Vous pouvez aussi écrire au studio à ${STUDIO.email}.`,
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(projectInquiries);

    const recent = await db
      .select({
        id: projectInquiries.id,
        prestationType: projectInquiries.prestationType,
        localisation: projectInquiries.localisation,
        createdAt: projectInquiries.createdAt,
      })
      .from(projectInquiries)
      .orderBy(desc(projectInquiries.createdAt))
      .limit(5);

    return NextResponse.json({
      ok: true,
      totalInquiries: count,
      recent,
    });
  } catch (error) {
    console.error("[GET /api/inquiries] Error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
