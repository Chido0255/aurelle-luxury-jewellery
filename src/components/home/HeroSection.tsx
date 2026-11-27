"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center bg-[#121212] overflow-hidden text-[#FAF8F5]">
      {/* Background Hero Image with Chiaroscuro Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/aurelle-hero.jpg"
          alt="AURELLE Haute Joaillerie Editorial Campaign"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.82] contrast-[1.05]"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#121212]/95 via-[#121212]/60 to-transparent lg:w-3/4" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent h-40 bottom-0" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 w-full">
        <div className="max-w-2xl space-y-8">
          {/* Eyebrow */}
          <div className="inline-flex items-center space-x-2.5 bg-[#1F1E1C]/80 border border-[#C5A880]/30 px-3.5 py-1.5 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880]"></span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#DFCAAD] font-medium">
              Autumn / Winter 2026 Collection
            </span>
          </div>

          {/* Main Display Headline */}
          <div className="space-y-4">
            <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-light text-[#FAF8F5] leading-[1.08] tracking-tight">
              Made to become part of your story.
            </h1>
            <p className="text-sm sm:text-base text-[#D8D3CB] font-light leading-relaxed max-w-xl">
              Contemporary high jewellery cast in certified recycled 18-karat solid gold and conflict-free natural diamonds. Sculptural clarity designed for a lifetime of intimate significance.
            </p>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <Link
              href="/shop"
              className="bg-[#C5A880] hover:bg-[#B38F5F] text-[#121212] px-8 py-4 text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-300 flex items-center justify-center space-x-2 shadow-2xl group"
            >
              <span>Explore The Collection</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/bespoke"
              className="bg-[#181716]/80 hover:bg-[#1E1D1B] text-[#FAF8F5] border border-[#3A3835] hover:border-[#C5A880] px-8 py-4 text-xs uppercase tracking-[0.25em] font-medium transition-all duration-300 flex items-center justify-center space-x-2 backdrop-blur-md"
            >
              <span>Book Private Salon</span>
            </Link>
          </div>

          {/* Value Badges */}
          <div className="pt-8 border-t border-[#2A2825] grid grid-cols-3 gap-4 text-[11px] text-[#A19C94]">
            <div>
              <p className="text-[#FAF8F5] font-serif-luxury text-base sm:text-lg">100%</p>
              <p className="text-[10px] uppercase tracking-wider text-[#A19C94] mt-0.5">Recycled 18k Gold</p>
            </div>
            <div>
              <p className="text-[#FAF8F5] font-serif-luxury text-base sm:text-lg">Conflict-Free</p>
              <p className="text-[10px] uppercase tracking-wider text-[#A19C94] mt-0.5">Certified GIA Stones</p>
            </div>
            <div>
              <p className="text-[#FAF8F5] font-serif-luxury text-base sm:text-lg">London & Paris</p>
              <p className="text-[10px] uppercase tracking-wider text-[#A19C94] mt-0.5">Atelier Craftsmanship</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
