import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/db";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { ensureDatabaseReady } from "@/lib/db-products";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, category, preferredSalon, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Please provide your name, email, and message." },
        { status: 400 }
      );
    }

    // Validate email format
    if (!email.includes("@") || !email.includes(".")) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        {
          success: false,
          error: "Enquiry storage is unavailable in demo mode. Please contact us directly at concierge@aurelle.com",
          demoMode: true,
        },
        { status: 503 }
      );
    }

    try {
      await ensureDatabaseReady();
      await db.insert(enquiries).values({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone?.trim() || null,
        category: category || "General Enquiry",
        preferredSalon: preferredSalon || "London Mayfair",
        message: message.trim(),
        status: "new",
      });

      return NextResponse.json({
        success: true,
        message: "Your message has been received by our private concierge. We will respond within 24 hours.",
      });
    } catch (dbError) {
      console.error("Database error storing enquiry:", dbError);
      return NextResponse.json(
        {
          success: false,
          error: "We were unable to store your enquiry. Please try again or contact us directly.",
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Enquiry submission error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to process your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}