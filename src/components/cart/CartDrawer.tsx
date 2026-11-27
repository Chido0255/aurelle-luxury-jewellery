"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Gift, Check, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCurrency } from "@/context/CurrencyContext";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeItem,
    updateQuantity,
    subtotal,
    discountAmount,
    total,
    freeShippingThreshold,
    freeShippingRemaining,
    giftPackaging,
    setGiftPackaging,
    appliedPromo,
    applyPromo,
    removePromo,
  } = useCart();

  const { formatPrice } = useCurrency();
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<{ success: boolean; message: string } | null>(null);

  if (!isCartOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput) return;
    const res = applyPromo(promoInput);
    setPromoFeedback(res);
    if (res.success) {
      setPromoInput("");
    }
  };

  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-[#121212]/80 backdrop-blur-sm transition-opacity duration-300"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#181716] border-l border-[#2C2A27] text-[#D8D3CB] flex flex-col justify-between shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-[#2C2A27]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif-luxury text-2xl text-[#FAF8F5] font-light tracking-wide">
                  Shopping Bag
                </h2>
                <p className="text-[11px] text-[#A19C94] uppercase tracking-widest mt-0.5">
                  {items.length} {items.length === 1 ? "Creation" : "Creations"}
                </p>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-[#A19C94] hover:text-[#FAF8F5] p-1.5 transition-colors"
                aria-label="Close Shopping Bag"
              >
                <X size={22} />
              </button>
            </div>

            {/* Complimentary Insured Shipping Progress */}
            <div className="mt-4 pt-3 border-t border-[#262422]">
              <div className="flex items-center justify-between text-[11px] text-[#DFCAAD] mb-1.5 font-light">
                <span>
                  {freeShippingRemaining === 0 ? (
                    <span className="text-[#C5A880] flex items-center gap-1 font-medium">
                      <Check size={12} /> Complimentary Insured Shipping Unlocked
                    </span>
                  ) : (
                    <>
                      Add <strong className="font-medium text-[#FAF8F5]">{formatPrice(freeShippingRemaining)}</strong> for Complimentary Insured Courier
                    </>
                  )}
                </span>
              </div>
              <div className="w-full bg-[#242220] h-1.5 overflow-hidden">
                <div
                  className="bg-[#C5A880] h-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#22201D] flex items-center justify-center text-[#C5A880]">
                  <Gift size={28} />
                </div>
                <p className="font-serif-luxury text-2xl text-[#FAF8F5] font-light">
                  Your bag is currently empty.
                </p>
                <p className="text-xs text-[#A19C94] max-w-xs mx-auto leading-relaxed">
                  Discover our curated high jewellery, hand-sculpted rings, and radiant diamond necklaces.
                </p>
                <div className="pt-2">
                  <Link
                    href="/shop"
                    onClick={() => setIsCartOpen(false)}
                    className="inline-block bg-[#C5A880] hover:bg-[#B38F5F] text-[#121212] px-6 py-3 text-xs uppercase tracking-[0.2em] font-medium transition-colors"
                  >
                    Explore Collections
                  </Link>
                </div>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex space-x-4 pb-6 border-b border-[#242220] last:border-b-0"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-24 bg-[#121212] flex-shrink-0 relative overflow-hidden border border-[#2A2825]">
                    <Image
                      src={item.product.images[0] || "/images/aurelle-hero.jpg"}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                      unoptimized
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <Link
                          href={`/shop/${item.product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-serif-luxury text-base text-[#FAF8F5] hover:text-[#DFCAAD] transition-colors leading-snug"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-[#7E7971] hover:text-rose-400 p-1 transition-colors"
                          title="Remove piece"
                          aria-label="Remove item"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <p className="text-[11px] text-[#A19C94] mt-1">
                        {item.selectedMaterial} • Size: {item.selectedSize}
                      </p>

                      {item.engravingText && (
                        <p className="text-[10px] text-[#C5A880] mt-0.5 tracking-wider italic">
                          Engraved: &ldquo;{item.engravingText}&rdquo;
                        </p>
                      )}
                    </div>

                    {/* Price and Quantity */}
                    <div className="flex items-center justify-between pt-3">
                      <div className="flex items-center border border-[#2E2C29] bg-[#141312]">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-[#A19C94] hover:text-[#FAF8F5] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-xs text-[#FAF8F5] font-medium font-sans">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 text-[#A19C94] hover:text-[#FAF8F5] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-medium text-[#FAF8F5]">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Area */}
          {items.length > 0 && (
            <div className="p-6 border-t border-[#2C2A27] bg-[#141312] space-y-4">
              {/* Gift packaging toggle */}
              <div className="flex items-center justify-between py-2 px-3 bg-[#1C1B1A] border border-[#2A2825]">
                <div className="flex items-center space-x-2.5">
                  <Gift size={16} className="text-[#C5A880]" />
                  <span className="text-xs text-[#D8D3CB]">Signature Luxury Box & Ribbon</span>
                </div>
                <button
                  type="button"
                  onClick={() => setGiftPackaging(!giftPackaging)}
                  className={`text-[11px] uppercase tracking-wider px-2 py-0.5 font-medium transition-colors ${
                    giftPackaging
                      ? "text-[#C5A880] border-b border-[#C5A880]"
                      : "text-[#7E7971] hover:text-[#D8D3CB]"
                  }`}
                >
                  {giftPackaging ? "Included (Complimentary)" : "Decline"}
                </button>
              </div>

              {/* Privilege code accordion / input */}
              <div className="pt-1">
                {appliedPromo ? (
                  <div className="flex items-center justify-between text-xs bg-[#1F1E1C] px-3 py-2 border border-[#C5A880]/30 text-[#DFCAAD]">
                    <div className="flex items-center space-x-1.5">
                      <Tag size={13} className="text-[#C5A880]" />
                      <span>Privilege Code: <strong>{appliedPromo}</strong></span>
                    </div>
                    <button
                      onClick={removePromo}
                      className="text-[11px] text-[#A19C94] hover:text-rose-300 underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Privilege code (e.g. AURELLE10)"
                      className="flex-1 bg-[#1A1918] border border-[#2E2C29] px-3 py-1.5 text-xs text-[#FAF8F5] uppercase placeholder:normal-case placeholder-[#7E7971] focus:border-[#C5A880] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-[#262421] hover:bg-[#322F2B] text-[#DFCAAD] px-3 py-1.5 text-xs uppercase tracking-wider transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {promoFeedback && !appliedPromo && (
                  <p className="text-[11px] text-rose-300 mt-1">{promoFeedback.message}</p>
                )}
              </div>

              {/* Subtotal & Totals */}
              <div className="space-y-1.5 text-xs pt-1 border-t border-[#262422]">
                <div className="flex justify-between text-[#A19C94]">
                  <span>Atelier Subtotal</span>
                  <span className="text-[#FAF8F5]">{formatPrice(subtotal)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#C5A880]">
                    <span>Privilege Privilege Discount</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#A19C94]">
                  <span>Insured Courier Delivery</span>
                  <span className="text-[#DFCAAD]">
                    {freeShippingRemaining === 0 ? "Complimentary" : formatPrice(45)}
                  </span>
                </div>

                <div className="flex justify-between text-sm font-medium text-[#FAF8F5] pt-2 border-t border-[#262422]">
                  <span>Estimated Total</span>
                  <span className="font-serif-luxury text-lg text-[#C5A880]">
                    {formatPrice(total + (freeShippingRemaining === 0 ? 0 : 45))}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <div className="pt-2">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full bg-[#C5A880] hover:bg-[#B38F5F] text-[#121212] py-3.5 px-4 text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Proceed to Demonstration Checkout</span>
                  <ArrowRight size={15} />
                </Link>
                <p className="text-[10px] text-center text-[#7E7971] mt-2 flex items-center justify-center gap-1.5">
                  <ShieldCheck size={12} className="text-[#C5A880]" />
                  Demonstration Prototype • No actual transaction charged
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
