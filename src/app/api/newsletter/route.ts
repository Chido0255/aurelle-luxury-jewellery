import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/db";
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

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        {
          success: false,
          error: "Newsletter subscription storage is unavailable in demo mode.",
          demoMode: true,
        },
        { status: 503 }
      );
    }

    try {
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
    } catch (dbError) {
      console.error("Database error storing newsletter subscription:", dbError);
      return NextResponse.json(
        {
          success: false,
          error: "We were unable to process your subscription. Please try again.",
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to process subscription. Please try again.",
      },
      { status: 500 }
    );
  }
}