"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Check, ShieldCheck, ArrowRight, Minus, Plus } from "lucide-react";
import { useQuickView } from "@/context/QuickViewContext";
import { useCurrency } from "@/context/CurrencyContext";
import { useCart } from "@/context/CartContext";

export function QuickViewModal() {
  const { product, closeQuickView } = useQuickView();
  const { formatPrice } = useCurrency();
  const { addItem } = useCart();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImageIndex(0);
      setSelectedMaterial(product.materials[0] || "18k Champagne Gold");
      setSelectedSize(product.availableSizes[0] || "Standard");
      setQuantity(1);
      setAdded(false);
    }
  }, [product]);

  if (!product) return null;

  const handleAdd = () => {
    addItem(product, quantity, selectedSize, selectedMaterial);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      closeQuickView();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#121212]/85 backdrop-blur-md animate-fadeIn flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl bg-[#181716] border border-[#2E2C29] text-[#D8D3CB] shadow-2xl overflow-hidden">
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-20 p-2 text-[#A19C94] hover:text-[#FAF8F5] bg-[#121212]/60 backdrop-blur-sm transition-colors"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Gallery */}
          <div className="p-6 flex flex-col justify-between bg-[#121212]">
            <div className="relative aspect-square w-full overflow-hidden border border-[#262422]">
              <Image
                src={product.images[activeImageIndex] || product.images[0] || "/images/aurelle-hero.jpg"}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />
            </div>

            {/* Thumbnail selector */}
            {product.images.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-16 h-16 flex-shrink-0 border transition-all ${
                      activeImageIndex === idx
                        ? "border-[#C5A880] ring-1 ring-[#C5A880]"
                        : "border-[#2A2825] opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      sizes="64px"
                      className="object-cover"
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Specification & Add */}
          <div className="p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold">
                  {product.collection} Collection • {product.category}
                </p>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#FAF8F5] mt-1 font-light leading-tight">
                  {product.name}
                </h3>
                <div className="mt-2 flex items-baseline space-x-3">
                  <span className="text-xl font-medium text-[#FAF8F5]">
                    {formatPrice(product.price)}
                  </span>
                  {product.compareAtPrice && (
                    <span className="text-sm text-[#7E7971] line-through">
                      {formatPrice(product.compareAtPrice)}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-xs text-[#A19C94] leading-relaxed line-clamp-3 font-light">
                {product.description}
              </p>

              {/* Material Selector */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                  Precious Metal: <span className="text-[#C5A880]">{selectedMaterial}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.materials.map((mat) => (
                    <button
                      key={mat}
                      onClick={() => setSelectedMaterial(mat)}
                      className={`text-xs px-3 py-1.5 border transition-all ${
                        selectedMaterial === mat
                          ? "border-[#C5A880] text-[#FAF8F5] bg-[#242220]"
                          : "border-[#2E2C29] text-[#A19C94] hover:text-[#D8D3CB] hover:border-[#423E3A]"
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <div className="flex justify-between text-[11px] uppercase tracking-wider mb-2">
                  <span className="text-[#D8D3CB] font-medium">
                    Select Size: <span className="text-[#C5A880]">{selectedSize}</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.availableSizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`text-xs px-3 py-1.5 border transition-all ${
                        selectedSize === sz
                          ? "border-[#C5A880] text-[#FAF8F5] bg-[#242220]"
                          : "border-[#2E2C29] text-[#A19C94] hover:text-[#D8D3CB]"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="pt-2 flex items-center space-x-4">
                <span className="text-[11px] uppercase tracking-wider text-[#D8D3CB]">Quantity</span>
                <div className="flex items-center border border-[#2E2C29] bg-[#141312]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-[#A19C94] hover:text-[#FAF8F5]"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="px-4 text-xs font-medium text-[#FAF8F5]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-[#A19C94] hover:text-[#FAF8F5]"
                  >
                    <Plus size={12} />
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-[#262422] space-y-3">
              <button
                onClick={handleAdd}
                className="w-full bg-[#C5A880] hover:bg-[#B38F5F] text-[#121212] py-3.5 px-4 text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-300 flex items-center justify-center space-x-2"
              >
                {added ? (
                  <>
                    <Check size={14} />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <span>Add to Shopping Bag</span>
                )}
              </button>

              <div className="flex items-center justify-between text-xs text-[#A19C94] pt-1">
                <Link
                  href={`/shop/${product.slug}`}
                  onClick={closeQuickView}
                  className="text-[#DFCAAD] hover:underline flex items-center space-x-1"
                >
                  <span>View Complete Atelier Specifications</span>
                  <ArrowRight size={12} />
                </Link>
                <span className="flex items-center gap-1 text-[11px]">
                  <ShieldCheck size={13} className="text-[#C5A880]" />
                  Insured Delivery
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
