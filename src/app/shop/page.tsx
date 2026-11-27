import { Suspense } from "react";
import { getAllProducts } from "@/lib/db-products";
import { ShopClient } from "@/components/shop/ShopClient";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Collections & High Joaillerie | AURELLE",
  description:
    "Explore our complete catalogue of contemporary luxury rings, necklaces, earrings, and bracelets handcrafted in 18k solid gold and certified diamonds.",
};

export default async function ShopPage() {
  const products = await getAllProducts();

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
          <div className="text-center space-y-2">
            <span className="w-6 h-6 border-2 border-[#C5A880] border-t-transparent rounded-full animate-spin inline-block"></span>
            <p className="text-xs uppercase tracking-widest text-[#7A746A]">
              Opening the Aurelle Collections...
            </p>
          </div>
        </div>
      }
    >
      <ShopClient initialProducts={products} />
    </Suspense>
  );
}
