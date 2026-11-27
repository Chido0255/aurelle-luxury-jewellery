"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    publication: "Vogue Haute Joaillerie",
    quote: "Aurelle has accomplished what few contemporary maisons dare: stripping away ornate excess to reveal the sublime architectural purity of 18k solid gold.",
    author: "Fashion & Jewellery Director",
  },
  {
    publication: "Financial Times — How To Spend It",
    quote: "Quiet luxury in its most genuine expression. The Solstice ring is already poised to become an enduring 21st-century modern classic.",
    author: "Luxury Market Critic",
  },
  {
    publication: "Harper's Bazaar",
    quote: "The weight and tactile balance of Aurelle's cuffs are unmatched. You wear the piece; the piece does not wear you.",
    author: "Fine Jewellery Editor",
  },
];

export function PressTestimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="py-24 sm:py-28 bg-[#141312] text-[#FAF8F5] border-t border-[#262422]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="flex items-center justify-center space-x-1 text-[#C5A880]">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill="currentColor" />
          ))}
        </div>

        <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
          Critical Acclaim
        </p>

        <div className="min-h-[140px] flex items-center justify-center">
          <blockquote className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl font-light text-[#FAF8F5] leading-relaxed transition-all duration-500">
            &ldquo;{TESTIMONIALS[activeIdx].quote}&rdquo;
          </blockquote>
        </div>

        <div className="space-y-1">
          <p className="text-xs uppercase tracking-[0.25em] text-[#DFCAAD] font-medium">
            {TESTIMONIALS[activeIdx].publication}
          </p>
          <p className="text-[11px] text-[#7E7971]">
            {TESTIMONIALS[activeIdx].author}
          </p>
        </div>

        {/* Carousel buttons */}
        <div className="flex justify-center space-x-2 pt-4">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`h-1.5 transition-all duration-300 ${
                activeIdx === i ? "w-8 bg-[#C5A880]" : "w-2 bg-[#3A3835] hover:bg-[#524E48]"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
