import { NextResponse } from "next/server";
import { getAllProducts } from "@/lib/db-products";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const collection = searchParams.get("collection");
    const sort = searchParams.get("sort");
    const search = searchParams.get("search")?.toLowerCase().trim();

    let items = await getAllProducts();

    if (category && category !== "all") {
      items = items.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }

    if (collection && collection !== "all") {
      items = items.filter((p) => p.collection.toLowerCase() === collection.toLowerCase());
    }

    if (search) {
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          p.tagline.toLowerCase().includes(search) ||
          p.gemstone.toLowerCase().includes(search) ||
          p.collection.toLowerCase().includes(search) ||
          p.category.toLowerCase().includes(search)
      );
    }

    if (sort === "price-asc") {
      items.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      items.sort((a, b) => b.price - a.price);
    } else if (sort === "newest") {
      items.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (sort === "bestsellers") {
      items.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
    }

    return NextResponse.json({
      success: true,
      count: items.length,
      products: items,
    });
  } catch (error) {
    console.error("API products error:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch products" }, { status: 500 });
  }
}
