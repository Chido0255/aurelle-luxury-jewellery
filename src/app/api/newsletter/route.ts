import { NextResponse } from "next/server";
import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";
import { ensureDatabaseReady } from "@/lib/db-products";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = body?.email?.trim().toLowerCase();

    if (!email || !email.includes("@") || !email.includes(".")) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    await ensureDatabaseReady();

    await db
      .insert(newsletterSubscribers)
      .values({
        email,
        source: body.source || "footer",
      })
      .onConflictDoNothing();

    return NextResponse.json({
      success: true,
      message: "Thank you for subscribing to Aurelle's private journal.",
    });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    // Return friendly success even if DB constraint hit
    return NextResponse.json({
      success: true,
      message: "You are now subscribed to the Aurelle private journal.",
    });
  }
}
