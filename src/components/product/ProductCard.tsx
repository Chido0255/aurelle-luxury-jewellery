"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Eye, ShoppingBag, Check } from "lucide-react";
import { useCurrency } from "@/context/CurrencyContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useQuickView } from "@/context/QuickViewContext";
import type { Product } from "@/db/schema";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [addedDirectly, setAddedDirectly] = useState(false);
  const { formatPrice } = useCurrency();
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { openQuickView } = useQuickView();

  const isFavorited = isInWishlist(product.slug);
  const primaryImage = product.images[0] || "/images/aurelle-hero.jpg";
  const secondaryImage = product.images[1] || primaryImage;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultMaterial = product.materials[0] || "18k Champagne Gold";
    const defaultSize = product.availableSizes[0] || "Standard";
    addItem(product, 1, defaultSize, defaultMaterial);
    setAddedDirectly(true);
    setTimeout(() => setAddedDirectly(false), 2000);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.slug);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  return (
    <div
      className="group relative flex flex-col transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#161514] border border-[#262422]">
        <Link href={`/shop/${product.slug}`} className="block w-full h-full relative">
          {/* Primary image */}
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
            className={`object-cover transition-opacity duration-700 ease-in-out ${
              isHovered && secondaryImage !== primaryImage ? "opacity-0" : "opacity-100"
            }`}
            unoptimized
          />

          {/* Secondary hover image */}
          {secondaryImage !== primaryImage && (
            <Image
              src={secondaryImage}
              alt={`${product.name} alternate view`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={`object-cover transition-opacity duration-700 ease-in-out ${
                isHovered ? "opacity-100" : "opacity-0"
              }`}
              unoptimized
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.isNew && (
            <span className="bg-[#121212]/90 backdrop-blur-sm text-[#DFCAAD] text-[9px] uppercase tracking-[0.25em] px-2.5 py-1 font-medium border border-[#3A3835]">
              New Arrival
            </span>
          )}
          {product.isBestseller && (
            <span className="bg-[#181716]/90 backdrop-blur-sm text-[#FAF8F5] text-[9px] uppercase tracking-[0.25em] px-2.5 py-1 font-medium border border-[#C5A880]/40">
              Bestseller
            </span>
          )}
          {product.category === "high-jewellery" && (
            <span className="bg-[#C5A880] text-[#121212] text-[9px] uppercase tracking-[0.25em] px-2.5 py-1 font-semibold">
              High Jewellery
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-300 ${
            isFavorited
              ? "bg-[#C5A880] text-[#121212] shadow-md"
              : "bg-[#181716]/70 backdrop-blur-sm text-[#D8D3CB] hover:text-[#FAF8F5] hover:bg-[#181716]"
          }`}
        >
          <Heart size={16} fill={isFavorited ? "currentColor" : "none"} />
        </button>

        {/* Quick View and Quick Add Hover Overlay */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleQuickView}
            className="flex-1 bg-[#181716]/95 hover:bg-[#22201E] text-[#FAF8F5] py-2.5 px-3 text-[10px] uppercase tracking-[0.2em] font-medium border border-[#3A3835] flex items-center justify-center space-x-1.5 transition-colors shadow-lg"
          >
            <Eye size={13} className="text-[#C5A880]" />
            <span>Quick View</span>
          </button>

          <button
            onClick={handleQuickAdd}
            className="flex-1 bg-[#C5A880] hover:bg-[#B38F5F] text-[#121212] py-2.5 px-3 text-[10px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center space-x-1.5 transition-colors shadow-lg"
          >
            {addedDirectly ? (
              <>
                <Check size={13} />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag size={13} />
                <span>Quick Add</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Metadata / Details */}
      <div className="pt-4 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#C5A880] font-medium mb-1">
            <span>{product.collection} Collection</span>
            {product.caratWeight && (
              <span className="text-[#A19C94] normal-case tracking-normal">{product.caratWeight}</span>
            )}
          </div>

          <h3 className="font-serif-luxury text-lg text-[#1C1B1A] dark:text-[#FAF8F5] group-hover:text-[#C5A880] transition-colors leading-snug">
            <Link href={`/shop/${product.slug}`}>{product.name}</Link>
          </h3>

          <p className="text-xs text-[#7A746A] dark:text-[#A19C94] mt-1 line-clamp-1 font-light">
            {product.gemstone}
          </p>
        </div>

        {/* Pricing & Metal Options Preview */}
        <div className="mt-3 pt-3 border-t border-[#E8E3DA] dark:border-[#262422] flex items-center justify-between">
          <div className="flex items-baseline space-x-2">
            <span className="text-sm font-medium text-[#1C1B1A] dark:text-[#FAF8F5]">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-[#8C857B] line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          {/* Small metal dots indicator */}
          <div className="flex items-center space-x-1" title={product.materials.join(", ")}>
            <span className="w-2.5 h-2.5 rounded-full bg-[#DFCAAD] border border-[#B38F5F]/50" title="Champagne Gold" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5E5E5] border border-gray-400/50" title="White Gold / Platinum" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E8C2B0] border border-[#B88673]/50" title="Rose Gold" />
          </div>
        </div>
      </div>
    </div>
  );
}
