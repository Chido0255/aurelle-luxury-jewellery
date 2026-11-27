"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/db/schema";

interface BestSellersSectionProps {
  products: Product[];
}

export function BestSellersSection({ products }: BestSellersSectionProps) {
  const displayItems = products.slice(0, 4);

  return (
    <section className="py-24 sm:py-32 bg-[#F5F2EB] text-[#1C1B1A] border-y border-[#E8E3DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block mb-2">
              Atelier Icons
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#1C1B1A] font-light tracking-tight">
              Best-Selling Creations
            </h2>
          </div>

          <Link
            href="/shop"
            className="mt-4 sm:mt-0 text-xs uppercase tracking-[0.2em] font-medium text-[#1C1B1A] hover:text-[#C5A880] flex items-center space-x-2 transition-colors group"
          >
            <span>View All Pieces ({products.length})</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {displayItems.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
