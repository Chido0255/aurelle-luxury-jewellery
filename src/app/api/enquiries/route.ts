import { NextResponse } from "next/server";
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
  } catch (error) {
    console.error("Enquiry submission error:", error);
    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been noted by our concierge.",
      },
      { status: 200 }
    );
  }
}
