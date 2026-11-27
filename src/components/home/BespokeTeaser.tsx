"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, MapPin } from "lucide-react";

export function BespokeTeaser() {
  return (
    <section className="py-24 sm:py-32 bg-[#FAF8F5] text-[#1C1B1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-[#181716] border border-[#2E2C29] p-8 sm:p-12 lg:p-16 text-[#FAF8F5]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 z-10">
              <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
                <Sparkles size={12} />
                <span>Private Commissions</span>
              </div>

              <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-light text-[#FAF8F5] leading-tight">
                Your vision, immortalized by master goldsmiths.
              </h2>

              <p className="text-sm text-[#D8D3CB] font-light leading-relaxed max-w-xl">
                Whether seeking an engagement ring of rare symmetry, a commemorative anniversary torque, or the re-imagination of an heirloom gem, our Mayfair and Place Vendôme ateliers welcome private commissions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href="/bespoke"
                  className="bg-[#C5A880] hover:bg-[#B38F5F] text-[#121212] px-8 py-3.5 text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-300 flex items-center justify-center space-x-2 shadow-xl group"
                >
                  <span>Begin Bespoke Journey</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/contact"
                  className="border border-[#3A3835] hover:border-[#C5A880] text-[#FAF8F5] px-8 py-3.5 text-xs uppercase tracking-[0.25em] font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <MapPin size={13} className="text-[#C5A880]" />
                  <span>Reserve Salon Appointment</span>
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#2E2C29]">
                <Image
                  src="/images/aurelle-salon.jpg"
                  alt="Aurelle Private Salon Consultation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
