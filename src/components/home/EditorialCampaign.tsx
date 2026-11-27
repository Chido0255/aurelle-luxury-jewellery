"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export function EditorialCampaign() {
  return (
    <section className="py-24 sm:py-32 bg-[#FAF8F5] text-[#1C1B1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Big Editorial Image */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full overflow-hidden bg-[#181716] border border-[#2E2C29]">
              <Image
                src="https://images.pexels.com/photos/32382395/pexels-photo-32382395.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1000&w=800"
                alt="AURELLE Editorial Campaign - Sculptural Elegance"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-top hover:scale-102 transition-transform duration-700"
                unoptimized
              />
            </div>
            {/* Subtle floating badge */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#181716] text-[#FAF8F5] p-6 border border-[#C5A880]/30 shadow-2xl max-w-xs">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880]">Editorial Lookbook</p>
              <p className="font-serif-luxury text-lg mt-1 font-light text-[#FAF8F5]">
                &ldquo;Tension between strength and softness.&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: Narrative & Links */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block mb-2">
                Autumn / Winter Campaign
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-light text-[#1C1B1A] leading-tight tracking-tight">
                Sculpted from Silence
              </h2>
            </div>

            <p className="text-sm text-[#7A746A] leading-relaxed font-light">
              Shot inside the brutalist travertine courtyards of southern France, our Autumn/Winter campaign captures the interplay of natural light across hand-burnished 18-karat gold and untreated step-cut diamonds.
            </p>

            <div className="space-y-4 pt-2 border-t border-[#E8E3DA]">
              <div className="flex items-start space-x-3.5">
                <span className="font-serif-luxury text-base text-[#C5A880] mt-0.5">01</span>
                <div>
                  <h4 className="text-sm font-medium text-[#1C1B1A]">Anatomical Alignment</h4>
                  <p className="text-xs text-[#7A746A] font-light mt-0.5">
                    Chokers and bangles engineered to hug the clavicle and wrist without restrictive clasps.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <span className="font-serif-luxury text-base text-[#C5A880] mt-0.5">02</span>
                <div>
                  <h4 className="text-sm font-medium text-[#1C1B1A]">Light Retention</h4>
                  <p className="text-xs text-[#7A746A] font-light mt-0.5">
                    Hollowed underneath galleries allow maximum daylight to illuminate every diamond pavilion.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <span className="font-serif-luxury text-base text-[#C5A880] mt-0.5">03</span>
                <div>
                  <h4 className="text-sm font-medium text-[#1C1B1A]">Tactile Heavyweight</h4>
                  <p className="text-xs text-[#7A746A] font-light mt-0.5">
                    Substantial gold mass that feels reassuringly present, never featherweight or fragile.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/shop"
                className="inline-flex items-center space-x-2 bg-[#181716] hover:bg-[#282624] text-[#FAF8F5] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors group"
              >
                <span>Discover Campaign Pieces</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
