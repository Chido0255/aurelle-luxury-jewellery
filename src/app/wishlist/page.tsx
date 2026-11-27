"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, Sparkles, ArrowRight } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/db/schema";

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWishlistProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (data.success) {
          const matching = (data.products as Product[]).filter((p) =>
            wishlist.includes(p.slug)
          );
          setProducts(matching);
        }
      } catch (e) {
        console.error("Failed to load wishlist products", e);
      } finally {
        setLoading(false);
      }
    }

    loadWishlistProducts();
  }, [wishlist]);

  return (
    <div className="bg-[#FAF8F5] text-[#1C1B1A] min-h-[80vh]">
      {/* Header */}
      <section className="bg-[#121212] text-[#FAF8F5] py-16 border-b border-[#242220]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block">
            Private Curation
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#FAF8F5]">
            Your Saved Masterpieces
          </h1>
          <p className="text-xs text-[#A19C94] uppercase tracking-widest">
            {wishlist.length} {wishlist.length === 1 ? "Piece" : "Pieces"} Curated
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="py-20 text-center">
            <span className="w-6 h-6 border-2 border-[#C5A880] border-t-transparent rounded-full animate-spin inline-block"></span>
          </div>
        ) : products.length === 0 ? (
          <div className="py-24 text-center max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#EAE6DF] mx-auto flex items-center justify-center text-[#7A746A]">
              <Heart size={24} />
            </div>
            <h2 className="font-serif-luxury text-2xl text-[#1C1B1A]">
              Your Wishlist is Awaiting Inspiration
            </h2>
            <p className="text-xs text-[#7A746A] leading-relaxed">
              Explore our collections and tap the heart icon on any creation to save it to your private portfolio.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center space-x-2 bg-[#181716] hover:bg-[#282624] text-[#FAF8F5] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors"
              >
                <span>Discover Creations</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
