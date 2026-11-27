import { NextResponse } from "next/server";
import { db } from "@/db";
import { mockOrders } from "@/db/schema";
import { ensureDatabaseReady } from "@/lib/db-products";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      city,
      country,
      items,
      subtotal,
      giftPackaging,
      engravingText,
    } = body;

    if (!customerName || !customerEmail || !shippingAddress || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Missing required checkout details." },
        { status: 400 }
      );
    }

    const orderNumber = `AUR-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      await ensureDatabaseReady();
      await db.insert(mockOrders).values({
        orderNumber,
        customerName,
        customerEmail,
        customerPhone: customerPhone || null,
        shippingAddress,
        city: city || "London",
        country: country || "United Kingdom",
        items,
        subtotal: Number(subtotal) || 0,
        giftPackaging: giftPackaging ?? true,
        engravingText: engravingText || null,
        status: "confirmed",
      });
    } catch (dbErr) {
      console.warn("Could not save to mock_orders table, continuing demo flow:", dbErr);
    }

    return NextResponse.json({
      success: true,
      orderNumber,
      message: "Order placed successfully. Thank you for choosing AURELLE.",
      orderSummary: {
        orderNumber,
        date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
        total: subtotal,
        itemCount: items.length,
      },
    });
  } catch (error) {
    console.error("Order processing error:", error);
    return NextResponse.json({ success: false, error: "Failed to process order" }, { status: 500 });
  }
}
