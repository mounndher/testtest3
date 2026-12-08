import { NextResponse } from "next/server";
import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";
import { newsletterSchema } from "@/lib/validations";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Veuillez saisir une adresse email valide.",
        },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();

    const existing = await db
      .select({ id: newsletterSubscribers.id })
      .from(newsletterSubscribers)
      .where(eq(newsletterSubscribers.email, email))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json({
        ok: true,
        alreadySubscribed: true,
        message: "Vous êtes déjà inscrit(e) aux lettres confidentielles du studio.",
      });
    }

    await db.insert(newsletterSubscribers).values({ email });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Merci. Vous recevrez prochainement nos inspirations basques et réalisations inédites.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/newsletter] Error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Impossible d'enregistrer votre inscription pour le moment.",
      },
      { status: 500 }
    );
  }
}
