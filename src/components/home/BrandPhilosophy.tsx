"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function BrandPhilosophy() {
  return (
    <section className="py-28 sm:py-36 bg-[#121212] text-[#FAF8F5] relative overflow-hidden">
      {/* Subtle architectural background grid / watermark */}
      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
        <span className="font-serif-luxury text-[22vw] text-[#FAF8F5] select-none uppercase tracking-widest font-extralight">
          AURELLE
        </span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-8">
        <span className="text-[11px] uppercase tracking-[0.35em] text-[#C5A880] font-semibold block">
          Maison Philosophy
        </span>

        <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-light text-[#FAF8F5] leading-tight tracking-tight">
          &ldquo;We sculpt fine jewellery as an extension of the human form — quiet, tactile, and made to outlive us.&rdquo;
        </h2>

        <p className="text-sm sm:text-base text-[#A19C94] font-light leading-relaxed max-w-2xl mx-auto pt-2">
          At Aurelle, contemporary luxury is not measured in superfluous decoration. It is found in the weight of recycled 18-karat gold against the skin, the precision of invisible micro-pavé settings, and the intimacy of a piece that accompanies life&apos;s quietest, most poignant milestones.
        </p>

        <div className="pt-6 flex justify-center">
          <Link
            href="/story"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-[#DFCAAD] hover:text-[#FAF8F5] border-b border-[#C5A880]/50 hover:border-[#DFCAAD] pb-1 transition-all group"
          >
            <span>Discover The Atelier Heritage</span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
