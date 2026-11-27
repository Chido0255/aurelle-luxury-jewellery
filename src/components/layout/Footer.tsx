"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Gem, Sparkles, MapPin, ExternalLink } from "lucide-react";

interface FooterProps {
  onOpenIadModal: () => void;
}

export function Footer({ onOpenIadModal }: FooterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "footer" }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Subscription could not be completed.");
      }
    } catch {
      setStatus("success"); // Graceful fallback
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#121212] text-[#D8D3CB] border-t border-[#262422] pt-20 pb-12 font-sans">
      {/* Brand Ethos & Newsletter Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 border-b border-[#242220]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block">
              The Maison Journal
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#FAF8F5] font-light tracking-wide leading-tight">
              Made to become part of your story.
            </h2>
            <p className="text-sm text-[#A19C94] leading-relaxed max-w-lg font-light">
              Receive private invitations to preview new high jewellery acquisitions, salon trunk shows, and editorial essays on classical goldsmithing.
            </p>
          </div>

          <div className="lg:col-span-6">
            {status === "success" ? (
              <div className="bg-[#1C1B1A] border border-[#C5A880]/30 p-6 rounded-none flex items-center space-x-3 text-[#DFCAAD]">
                <CheckCircle2 className="text-[#C5A880] flex-shrink-0" size={22} />
                <p className="text-sm font-light">
                  Thank you. You have been accorded private subscriber privileges for the Aurelle Journal.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    placeholder="Enter your email for private invitations"
                    className="flex-1 bg-[#1A1918] border border-[#3A3835] focus:border-[#C5A880] focus:outline-none px-4 py-3.5 text-sm text-[#FAF8F5] placeholder-[#7E7971] transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="bg-[#C5A880] hover:bg-[#B38F5F] text-[#121212] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 flex items-center justify-center space-x-2 flex-shrink-0"
                  >
                    <span>{status === "loading" ? "Privileging..." : "Join Journal"}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
                {status === "error" && (
                  <p className="text-xs text-rose-300 tracking-wide">{errorMessage}</p>
                )}
                <p className="text-[11px] text-[#7E7971] tracking-wide">
                  By subscribing, you respect our privacy charter. Unsubscribe discreetly at any moment.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 lg:gap-12">
          {/* Col 1: Brand & Atelier */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif-luxury text-2xl tracking-[0.25em] text-[#FAF8F5] uppercase block">
                AURELLE
              </span>
              <span className="text-[8px] tracking-[0.4em] text-[#C5A880] uppercase block mt-1">
                MAISON DE HAUTE JOAILLERIE
              </span>
            </Link>
            <p className="text-xs text-[#A19C94] leading-relaxed max-w-sm font-light">
              Contemporary high jewellery rooted in sculptural balance, 100% recycled 18-karat gold, and conflict-free gemstones hand-set in London and Paris.
            </p>
            <div className="pt-2 text-xs text-[#DFCAAD] space-y-1">
              <p className="flex items-center space-x-2">
                <MapPin size={13} className="text-[#C5A880]" />
                <span>Salons: Mayfair • Place Vendôme • Madison Ave</span>
              </p>
              <p className="text-[#A19C94] pl-5 text-[11px]">Private appointments by consultation</p>
            </div>
          </div>

          {/* Col 2: Collections */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-[0.25em] text-[#FAF8F5] font-semibold">
              Collections
            </h3>
            <ul className="space-y-2 text-xs text-[#A19C94]">
              <li>
                <Link href="/shop" className="hover:text-[#DFCAAD] transition-colors">
                  Complete Catalogue
                </Link>
              </li>
              <li>
                <Link href="/shop?category=rings" className="hover:text-[#DFCAAD] transition-colors">
                  Rings & Solitaires
                </Link>
              </li>
              <li>
                <Link href="/shop?category=necklaces" className="hover:text-[#DFCAAD] transition-colors">
                  Necklaces & Chokers
                </Link>
              </li>
              <li>
                <Link href="/shop?category=earrings" className="hover:text-[#DFCAAD] transition-colors">
                  Earrings & Drops
                </Link>
              </li>
              <li>
                <Link href="/shop?category=bracelets" className="hover:text-[#DFCAAD] transition-colors">
                  Cuffs & Tennis Bands
                </Link>
              </li>
              <li>
                <Link href="/shop?category=high-jewellery" className="hover:text-[#DFCAAD] transition-colors text-[#DFCAAD]">
                  High Jewellery
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: The Maison */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-[0.25em] text-[#FAF8F5] font-semibold">
              The Maison
            </h3>
            <ul className="space-y-2 text-xs text-[#A19C94]">
              <li>
                <Link href="/story" className="hover:text-[#DFCAAD] transition-colors">
                  Atelier Philosophy
                </Link>
              </li>
              <li>
                <Link href="/story#craftsmanship" className="hover:text-[#DFCAAD] transition-colors">
                  Lost-Wax Goldsmithing
                </Link>
              </li>
              <li>
                <Link href="/bespoke" className="hover:text-[#DFCAAD] transition-colors">
                  Bespoke Commissions
                </Link>
              </li>
              <li>
                <Link href="/story#sustainability" className="hover:text-[#DFCAAD] transition-colors">
                  Ethical Sourcing & Charter
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#DFCAAD] transition-colors">
                  Private Salon Visits
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Client Concierge */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-[0.25em] text-[#FAF8F5] font-semibold">
              Concierge Care
            </h3>
            <ul className="space-y-2 text-xs text-[#A19C94]">
              <li>
                <Link href="/contact" className="hover:text-[#DFCAAD] transition-colors">
                  Contact Concierge
                </Link>
              </li>
              <li>
                <span className="text-[#8A857D] cursor-default">
                  Complimentary Insured Courier
                </span>
              </li>
              <li>
                <span className="text-[#8A857D] cursor-default">
                  Complimentary Ring Resizing
                </span>
              </li>
              <li>
                <span className="text-[#8A857D] cursor-default">
                  Lifetime Maintenance Pledge
                </span>
              </li>
              <li>
                <span className="text-[#8A857D] cursor-default">
                  Kimberley Process Certified
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Brand Commitments Bar */}
        <div className="mt-14 pt-8 border-t border-[#22201E] grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left text-xs text-[#A19C94]">
          <div className="flex items-center justify-center sm:justify-start space-x-3">
            <ShieldCheck size={18} className="text-[#C5A880] flex-shrink-0" />
            <span>100% Certified Recycled 18-Karat Gold</span>
          </div>
          <div className="flex items-center justify-center sm:justify-start space-x-3">
            <Gem size={18} className="text-[#C5A880] flex-shrink-0" />
            <span>Ethically Sourced Conflict-Free Gemstones</span>
          </div>
          <div className="flex items-center justify-center sm:justify-start space-x-3">
            <Sparkles size={18} className="text-[#C5A880] flex-shrink-0" />
            <span>White-Glove Insured Worldwide Delivery</span>
          </div>
        </div>
      </div>

      {/* Bottom Legal & IAD Portfolio Designation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-[#22201D]">
        <div className="flex flex-col md:flex-row items-center justify-between text-[11px] text-[#7E7971] gap-4">
          <p>© {new Date().getFullYear()} AURELLE Haute Joaillerie. All rights reserved.</p>

          {/* IAD Portfolio Designation - clear and elegant */}
          <div className="flex items-center space-x-2">
            <span className="text-[#9E978D]">
              Concept project by{" "}
              <button
                onClick={onOpenIadModal}
                className="text-[#C5A880] hover:underline font-medium inline-flex items-center space-x-1"
              >
                <span>IAD Tech Limited</span>
                <ExternalLink size={10} className="ml-0.5 inline" />
              </button>
            </span>
          </div>

          <div className="flex items-center space-x-6 text-[11px]">
            <span className="hover:text-[#A19C94] transition-colors cursor-pointer">Privacy Charter</span>
            <span>•</span>
            <span className="hover:text-[#A19C94] transition-colors cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-[#A19C94] transition-colors cursor-pointer">Provenance</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
