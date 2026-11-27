"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Wax Maquette & Proportions",
    desc: "Every design starts with hand-carved jeweler's wax. Our master sculptors evaluate ergonomics, wall thickness, and comfort against real anatomical forms before casting.",
    image: "https://images.pexels.com/photos/7167020/pexels-photo-7167020.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
  },
  {
    step: "02",
    title: "100% Recycled 18k Gold Casting",
    desc: "Molten 18-karat recycled gold is vacuum-cast in small batches. This preserves metal density, eliminates internal porosity, and guarantees lifelong structural integrity.",
    image: "/images/aurelle-craftsmanship.jpg",
  },
  {
    step: "03",
    title: "Microscope Gem Setting",
    desc: "Using 40x stereoscopic loupes, master stone setters raise microscopic gold beads over each diamond girdle. Prongs are hand-burnished to mirror smoothness.",
    image: "https://images.pexels.com/photos/6263060/pexels-photo-6263060.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
  },
  {
    step: "04",
    title: "Assay Hallmarking & Polish",
    desc: "Sent to the historic London Assay Office for official purity testing, each piece receives the royal leopard hallmark before its final multi-stage cotton-wheel mirror polish.",
    image: "https://images.pexels.com/photos/6263112/pexels-photo-6263112.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
  },
];

export function CraftsmanshipSection() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section className="py-24 sm:py-32 bg-[#181716] text-[#FAF8F5] border-t border-[#262422]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20 space-y-3">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block">
            Atelier Precision
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-[#FAF8F5] tracking-tight">
            The Art of Goldsmithing
          </h2>
          <p className="text-xs sm:text-sm text-[#A19C94] font-light leading-relaxed">
            Where ancestral techniques meet contemporary architectural geometry. Over 200 hours of bench dedication invested in every high jewellery acquisition.
          </p>
        </div>

        {/* Interactive Step Switcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Step selection buttons */}
          <div className="lg:col-span-5 space-y-4">
            {STEPS.map((item, idx) => (
              <button
                key={item.step}
                onClick={() => setActiveStep(idx)}
                className={`w-full text-left p-5 sm:p-6 transition-all border ${
                  activeStep === idx
                    ? "bg-[#22201D] border-[#C5A880]/60 shadow-xl"
                    : "bg-[#1C1B1A]/60 border-[#2A2825] hover:border-[#3D3A36] text-[#A19C94]"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-serif-luxury text-lg ${
                      activeStep === idx ? "text-[#C5A880]" : "text-[#7E7971]"
                    }`}
                  >
                    {item.step}
                  </span>
                  {activeStep === idx && (
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A880] bg-[#121212] px-2 py-0.5 border border-[#C5A880]/30 font-medium">
                      Active Stage
                    </span>
                  )}
                </div>
                <h3
                  className={`text-base font-serif-luxury ${
                    activeStep === idx ? "text-[#FAF8F5]" : "text-[#D8D3CB]"
                  }`}
                >
                  {item.title}
                </h3>
                <p className="text-xs text-[#A19C94] mt-1.5 font-light leading-relaxed">
                  {item.desc}
                </p>
              </button>
            ))}
          </div>

          {/* Right: Step image preview */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden bg-[#121212] border border-[#2E2C29]">
              <Image
                key={STEPS[activeStep].image}
                src={STEPS[activeStep].image}
                alt={STEPS[activeStep].title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-opacity duration-500"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-[#DFCAAD]">
                <span className="font-serif-luxury text-lg text-[#FAF8F5]">
                  {STEPS[activeStep].title}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#C5A880]">
                  Stage {STEPS[activeStep].step} of 04
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-[#A19C94] gap-4">
              <p className="font-light">
                All diamonds are hand-examined under 10x binocular gemological microscopes for optical purity.
              </p>
              <Link
                href="/story#craftsmanship"
                className="text-[#DFCAAD] hover:underline flex items-center space-x-1 flex-shrink-0"
              >
                <span>Read Full Craft Narrative</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
