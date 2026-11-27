"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Gift, ShieldCheck, FileCheck2, Sparkles } from "lucide-react";

export function PackagingSection() {
  return (
    <section className="py-24 sm:py-32 bg-[#FAF8F5] text-[#1C1B1A] border-t border-[#E8E3DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block">
              The Unboxing Ceremony
            </span>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-light text-[#1C1B1A] leading-tight">
              An Arrival Befitting the Creation Inside
            </h2>

            <p className="text-sm text-[#7A746A] leading-relaxed font-light">
              Every order from Aurelle arrives in our signature presentation chest: deeply textured charcoal Italian bookcloth linen, stamped with subtle champagne gold foil, tied with a warm ivory grosgrain ribbon, and lined in alabaster micro-suede.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E8E3DA]">
              <div className="flex items-start space-x-3">
                <Gift className="text-[#C5A880] flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1C1B1A]">
                    Signature Velvet Coffret
                  </h4>
                  <p className="text-[11px] text-[#7A746A] mt-0.5 font-light">
                    Heirloom jewellery box crafted to protect your piece for generations.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <FileCheck2 className="text-[#C5A880] flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1C1B1A]">
                    Heritage Dossier
                  </h4>
                  <p className="text-[11px] text-[#7A746A] mt-0.5 font-light">
                    Includes gemological grading certificate and goldsmith hallmark record.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <ShieldCheck className="text-[#C5A880] flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1C1B1A]">
                    Discreet Insured Transit
                  </h4>
                  <p className="text-[11px] text-[#7A746A] mt-0.5 font-light">
                    Unbranded exterior security packaging for discreet, safe arrival.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Sparkles className="text-[#C5A880] flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1C1B1A]">
                    Calligraphy Note
                  </h4>
                  <p className="text-[11px] text-[#7A746A] mt-0.5 font-light">
                    Complimentary personalized handwritten card with every gift commission.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-xs text-[#8C857B] italic">
                * Complimentary with every creation. Selected automatically during bag review.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] sm:aspect-square w-full overflow-hidden bg-[#181716] border border-[#2E2C29] shadow-2xl">
              <Image
                src="/images/aurelle-packaging.jpg"
                alt="Signature Aurelle Luxury Packaging"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
