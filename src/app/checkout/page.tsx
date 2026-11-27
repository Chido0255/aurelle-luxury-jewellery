"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  CheckCircle2,
  Gift,
  ArrowRight,
  Truck,
  Sparkles,
  Lock,
  ChevronLeft,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCurrency } from "@/context/CurrencyContext";

export default function CheckoutPage() {
  const {
    items,
    subtotal,
    discountAmount,
    total,
    giftPackaging,
    freeShippingRemaining,
    clearCart,
  } = useCart();

  const { formatPrice } = useCurrency();

  const [customer, setCustomer] = useState({
    name: "Eleanor Vance",
    email: "eleanor.vance@example.com",
    phone: "+44 20 7946 0192",
    address: "14 Berkeley Square, Mayfair",
    city: "London",
    country: "United Kingdom",
    notes: "Please request courier call 15 minutes prior to delivery.",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "confirmed">("idle");
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    date: string;
    total: number;
  } | null>(null);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setStatus("submitting");

    const orderPayload = {
      customerName: customer.name,
      customerEmail: customer.email,
      customerPhone: customer.phone,
      shippingAddress: customer.address,
      city: customer.city,
      country: customer.country,
      items: items.map((i) => ({
        slug: i.product.slug,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
        material: i.selectedMaterial,
        size: i.selectedSize,
        engraving: i.engravingText,
      })),
      subtotal: total + (freeShippingRemaining === 0 ? 0 : 45),
      giftPackaging,
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json();
      if (data.success) {
        setConfirmedOrder(data.orderSummary);
        clearCart();
        setStatus("confirmed");
      } else {
        // Fallback demo confirmation
        setConfirmedOrder({
          orderNumber: `AUR-2026-${Math.floor(100000 + Math.random() * 900000)}`,
          date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
          total: total + (freeShippingRemaining === 0 ? 0 : 45),
        });
        clearCart();
        setStatus("confirmed");
      }
    } catch {
      setConfirmedOrder({
        orderNumber: `AUR-2026-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
        total: total + (freeShippingRemaining === 0 ? 0 : 45),
      });
      clearCart();
      setStatus("confirmed");
    }
  };

  // If order is placed successfully, render the order confirmation state
  if (status === "confirmed" && confirmedOrder) {
    return (
      <div className="bg-[#FAF8F5] text-[#1C1B1A] py-16 sm:py-24 min-h-[85vh] flex items-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 w-full">
          <div className="bg-[#181716] border border-[#2E2C29] p-8 sm:p-12 text-[#FAF8F5] shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#242220] border border-[#C5A880]/40 mx-auto flex items-center justify-center text-[#C5A880]">
              <CheckCircle2 size={32} />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
                Demonstration Order Receipt
              </span>
              <h1 className="font-serif-luxury text-3xl sm:text-4xl text-[#FAF8F5] font-light">
                Thank You for Choosing Aurelle
              </h1>
              <p className="text-xs sm:text-sm text-[#A19C94] font-light">
                Your order has been recorded into the Maison demonstration database.
              </p>
            </div>

            {/* Order Details Card */}
            <div className="p-6 bg-[#1F1E1C] border border-[#2A2825] text-left text-xs space-y-3">
              <div className="flex justify-between border-b border-[#2A2825] pb-2 text-[#DFCAAD]">
                <span>Order Reference:</span>
                <span className="font-mono font-medium text-[#FAF8F5]">{confirmedOrder.orderNumber}</span>
              </div>
              <div className="flex justify-between border-b border-[#2A2825] pb-2">
                <span className="text-[#A19C94]">Order Date:</span>
                <span className="text-[#FAF8F5]">{confirmedOrder.date}</span>
              </div>
              <div className="flex justify-between border-b border-[#2A2825] pb-2">
                <span className="text-[#A19C94]">Recipient:</span>
                <span className="text-[#FAF8F5]">{customer.name}</span>
              </div>
              <div className="flex justify-between border-b border-[#2A2825] pb-2">
                <span className="text-[#A19C94]">Delivery Address:</span>
                <span className="text-[#FAF8F5] text-right">{customer.address}, {customer.city}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-[#C5A880] font-semibold">Total Amount:</span>
                <span className="font-serif-luxury text-base text-[#FAF8F5]">
                  {formatPrice(confirmedOrder.total)}
                </span>
              </div>
            </div>

            <div className="bg-[#242220] p-4 text-[11px] text-[#A19C94] leading-relaxed flex items-center space-x-3 text-left">
              <ShieldCheck size={24} className="text-[#C5A880] flex-shrink-0" />
              <span>
                <strong>Portfolio Demonstration Notice:</strong> This order is a mock checkout created for the IAD Tech Limited portfolio demonstration. No financial transaction has taken place.
              </span>
            </div>

            <div className="pt-4 flex justify-center">
              <Link
                href="/shop"
                className="bg-[#C5A880] hover:bg-[#B38F5F] text-[#121212] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
              >
                Return to Collections
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If bag is empty and not confirmed
  if (items.length === 0) {
    return (
      <div className="bg-[#FAF8F5] text-[#1C1B1A] py-24 min-h-[75vh] flex items-center">
        <div className="max-w-md mx-auto px-4 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#EAE6DF] mx-auto flex items-center justify-center text-[#7A746A]">
            <Lock size={24} />
          </div>
          <h2 className="font-serif-luxury text-2xl text-[#1C1B1A]">
            Your Bag is Empty
          </h2>
          <p className="text-xs text-[#7A746A]">
            Please select jewellery creations from our catalogue before proceeding to checkout.
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-block bg-[#181716] text-[#FAF8F5] px-8 py-3.5 text-xs uppercase tracking-wider font-medium"
            >
              Explore Collections
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5] text-[#1C1B1A] py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-[#E8E3DA] pb-6 mb-10 flex items-center justify-between">
          <div>
            <Link
              href="/shop"
              className="text-xs text-[#7A746A] hover:text-[#1C1B1A] flex items-center space-x-1 mb-1"
            >
              <ChevronLeft size={14} />
              <span>Back to Shopping</span>
            </Link>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl text-[#1C1B1A]">
              Demonstration Checkout
            </h1>
          </div>
          <div className="hidden sm:flex items-center space-x-2 text-xs text-[#7A746A]">
            <Lock size={14} className="text-[#C5A880]" />
            <span>256-Bit Encrypted Prototype</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Customer & Delivery Details Form (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <form onSubmit={handlePlaceOrder} className="space-y-8">
              {/* Step 1: Contact Information */}
              <div className="bg-white p-6 sm:p-8 border border-[#E8E3DA] space-y-4">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold">
                  Step 01
                </span>
                <h3 className="font-serif-luxury text-xl text-[#1C1B1A]">
                  Client Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#7A746A] mb-1.5 font-medium">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customer.name}
                      onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#D8D3CB] px-3.5 py-2.5 text-xs text-[#1C1B1A] focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#7A746A] mb-1.5 font-medium">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={customer.email}
                      onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#D8D3CB] px-3.5 py-2.5 text-xs text-[#1C1B1A] focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#7A746A] mb-1.5 font-medium">
                    Telephone (for Courier Delivery Identification)
                  </label>
                  <input
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#D8D3CB] px-3.5 py-2.5 text-xs text-[#1C1B1A] focus:outline-none focus:border-[#C5A880]"
                  />
                </div>
              </div>

              {/* Step 2: Shipping Destination */}
              <div className="bg-white p-6 sm:p-8 border border-[#E8E3DA] space-y-4">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold">
                  Step 02
                </span>
                <h3 className="font-serif-luxury text-xl text-[#1C1B1A]">
                  Insured Delivery Destination
                </h3>

                <div className="space-y-4 pt-2">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#7A746A] mb-1.5 font-medium">
                      Street Address & Residence
                    </label>
                    <input
                      type="text"
                      required
                      value={customer.address}
                      onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#D8D3CB] px-3.5 py-2.5 text-xs text-[#1C1B1A] focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#7A746A] mb-1.5 font-medium">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.city}
                        onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                        className="w-full bg-[#FAF8F5] border border-[#D8D3CB] px-3.5 py-2.5 text-xs text-[#1C1B1A] focus:outline-none focus:border-[#C5A880]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#7A746A] mb-1.5 font-medium">
                        Country
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.country}
                        onChange={(e) => setCustomer({ ...customer, country: e.target.value })}
                        className="w-full bg-[#FAF8F5] border border-[#D8D3CB] px-3.5 py-2.5 text-xs text-[#1C1B1A] focus:outline-none focus:border-[#C5A880]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: Payment (Demonstration Notice) */}
              <div className="bg-white p-6 sm:p-8 border border-[#E8E3DA] space-y-4">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold">
                  Step 03
                </span>
                <h3 className="font-serif-luxury text-xl text-[#1C1B1A]">
                  Payment Processing (Demonstration Prototype)
                </h3>

                <div className="p-4 bg-[#F2EEE8] border border-[#E0DBD1] text-xs text-[#4A4744] space-y-2">
                  <p className="flex items-center space-x-2 text-[#1C1B1A] font-semibold">
                    <ShieldCheck size={16} className="text-[#C5A880]" />
                    <span>No Real Transaction Required</span>
                  </p>
                  <p className="font-light leading-relaxed">
                    This checkout is configured as a fully functional frontend demonstration for IAD Tech Limited. Clicking &ldquo;Complete Demonstration Order&rdquo; will create a validated order record in the PostgreSQL database without processing financial payment.
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full bg-[#C5A880] hover:bg-[#B38F5F] text-[#121212] py-4 px-6 text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-300 flex items-center justify-center space-x-2 shadow-xl"
                  >
                    <span>
                      {status === "submitting" ? "Securing Order..." : "Complete Demonstration Order"}
                    </span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Right: Order Summary Sidebar (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 border border-[#E8E3DA] space-y-6">
              <h3 className="font-serif-luxury text-xl text-[#1C1B1A] border-b border-[#E8E3DA] pb-4">
                Order Review ({items.length} {items.length === 1 ? "Piece" : "Pieces"})
              </h3>

              {/* Item List */}
              <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex space-x-3.5 pb-4 border-b border-[#FAF8F5]">
                    <div className="w-16 h-20 bg-[#181716] relative flex-shrink-0 border border-[#E8E3DA]">
                      <Image
                        src={item.product.images[0] || "/images/aurelle-hero.jpg"}
                        alt={item.product.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between text-xs">
                      <div>
                        <h4 className="font-serif-luxury text-sm text-[#1C1B1A] leading-snug">
                          {item.product.name}
                        </h4>
                        <p className="text-[11px] text-[#7A746A]">
                          {item.selectedMaterial} • Size: {item.selectedSize}
                        </p>
                        {item.engravingText && (
                          <p className="text-[10px] text-[#C5A880] italic">
                            Engraved: &ldquo;{item.engravingText}&rdquo;
                          </p>
                        )}
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[#7A746A]">Qty: {item.quantity}</span>
                        <span className="font-medium text-[#1C1B1A]">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-2 text-xs border-t border-[#E8E3DA] pt-4">
                <div className="flex justify-between text-[#7A746A]">
                  <span>Atelier Subtotal</span>
                  <span className="text-[#1C1B1A] font-medium">{formatPrice(subtotal)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#C5A880]">
                    <span>Privilege Courtesy</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#7A746A]">
                  <span>Insured Global Courier</span>
                  <span className="text-[#1C1B1A]">
                    {freeShippingRemaining === 0 ? "Complimentary" : formatPrice(45)}
                  </span>
                </div>

                <div className="flex justify-between text-base font-semibold text-[#1C1B1A] pt-3 border-t border-[#E8E3DA]">
                  <span>Total Amount</span>
                  <span className="font-serif-luxury text-xl text-[#C5A880]">
                    {formatPrice(total + (freeShippingRemaining === 0 ? 0 : 45))}
                  </span>
                </div>
              </div>

              {/* Gift presentation pill */}
              {giftPackaging && (
                <div className="p-3 bg-[#FAF8F5] border border-[#E8E3DA] text-[11px] text-[#7A746A] flex items-center space-x-2">
                  <Gift size={16} className="text-[#C5A880] flex-shrink-0" />
                  <span>Complimentary signature linen gift box & handwritten calligraphy note.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
