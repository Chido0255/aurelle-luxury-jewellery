import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Gem, Sparkles, Feather, Compass, HeartHandshake } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story & Atelier Philosophy | AURELLE",
  description:
    "Discover the craftsmanship, ethical charter, and architectural heritage behind AURELLE Haute Joaillerie.",
};

export default function StoryPage() {
  return (
    <div className="bg-[#FAF8F5] text-[#1C1B1A]">
      {/* Editorial Header */}
      <section className="bg-[#121212] text-[#FAF8F5] py-24 sm:py-32 relative overflow-hidden border-b border-[#242220]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <span className="text-[11px] uppercase tracking-[0.35em] text-[#C5A880] font-semibold block">
            The Maison Origin
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl font-light text-[#FAF8F5] leading-tight">
            Founded on the conviction that jewellery is worn sculpture.
          </h1>
          <p className="text-sm sm:text-base text-[#D8D3CB] font-light leading-relaxed max-w-2xl mx-auto">
            AURELLE was born from an intimate dialogue between Parisian high joaillerie tradition and London&apos;s architectural modernism.
          </p>
        </div>
      </section>

      {/* Narrative Split: The Genesis */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#181716] border border-[#2E2C29] shadow-xl">
              <Image
                src="/images/aurelle-salon.jpg"
                alt="Aurelle Atelier Salon"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-[#181716] text-[#FAF8F5] p-6 border border-[#C5A880]/30 shadow-2xl max-w-xs hidden sm:block">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880]">The Founding Principle</p>
              <p className="font-serif-luxury text-lg mt-1 font-light">
                &ldquo;Form follows the intimacy of touch.&rdquo;
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block">
              Chapter I
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#1C1B1A] font-light leading-tight">
              An Antidote to the Ephemeral
            </h2>
            <p className="text-sm text-[#7A746A] leading-relaxed font-light">
              In an era dominated by fleeting fashion cycles and hollow castings, Aurelle emerged as a deliberate sanctuary for permanence. We set out to create pieces of uncompromising heft and refined elegance — jewellery that does not shout across a ballroom, but quietly commands admiration up close.
            </p>
            <p className="text-sm text-[#7A746A] leading-relaxed font-light">
              Every ring shank is contoured with a comfort radius perfected over years of bench experimentation. Every setting is engineered with microscopic galleries that allow daylight to awaken each diamond from within.
            </p>
            <blockquote className="border-l-2 border-[#C5A880] pl-4 italic text-sm text-[#1C1B1A] font-serif-luxury">
              &ldquo;Made to become part of your story.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* Craftsmanship Narrative Anchor */}
      <section id="craftsmanship" className="py-24 sm:py-32 bg-[#181716] text-[#FAF8F5] border-y border-[#262422]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-2xl space-y-4">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block">
              Chapter II • Craftsmanship
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-[#FAF8F5]">
              Mastery at the Jeweler&apos;s Bench
            </h2>
            <p className="text-sm text-[#A19C94] font-light leading-relaxed">
              True luxury lives where technology surrenders to human dexterity. While 3D precision assists our initial structural engineering, no Aurelle piece leaves our Mayfair atelier without scores of hours of manual bench goldsmithing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#1F1E1C] p-8 border border-[#2E2C29] space-y-4">
              <span className="font-serif-luxury text-3xl text-[#C5A880]">01</span>
              <h3 className="font-serif-luxury text-xl text-[#FAF8F5]">Lost-Wax Casting</h3>
              <p className="text-xs text-[#A19C94] font-light leading-relaxed">
                Hand-carved wax models provide the organic warmth that pure CAD software can never replicate. Molten 18k solid gold is cast under vacuum pressure to eliminate micro-voids.
              </p>
            </div>

            <div className="bg-[#1F1E1C] p-8 border border-[#2E2C29] space-y-4">
              <span className="font-serif-luxury text-3xl text-[#C5A880]">02</span>
              <h3 className="font-serif-luxury text-xl text-[#FAF8F5]">Micro-Pavé Setting</h3>
              <p className="text-xs text-[#A19C94] font-light leading-relaxed">
                Diamonds as minute as 0.8 millimeters are set under 40x stereoscopic magnification. Graver chisels raise microscopic golden claws that secure each stone invisibly without snagging silk.
              </p>
            </div>

            <div className="bg-[#1F1E1C] p-8 border border-[#2E2C29] space-y-4">
              <span className="font-serif-luxury text-3xl text-[#C5A880]">03</span>
              <h3 className="font-serif-luxury text-xl text-[#FAF8F5]">Hand Burnish & Hallmarking</h3>
              <p className="text-xs text-[#A19C94] font-light leading-relaxed">
                Multi-stage polishing with tripoli, rouge, and untamed wool buffs generates our signature soft mirror sheen, followed by official assay stamping at the London Assay Office.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability & Ethical Charter Anchor */}
      <section id="sustainability" className="py-24 sm:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block">
              Chapter III • Ethical Charter
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#1C1B1A] font-light leading-tight">
              Precious materials should honour the earth from which they emerge.
            </h2>
            <p className="text-sm text-[#7A746A] leading-relaxed font-light">
              We reject the opacity of traditional jewellery supply networks. Every ounce of gold cast in our ateliers is 100% certified recycled, reducing carbon emissions by over 98% compared to virgin mining without compromising chemical purity.
            </p>

            <div className="space-y-4 pt-4 border-t border-[#E8E3DA]">
              <div className="flex items-start space-x-3">
                <ShieldCheck size={18} className="text-[#C5A880] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1C1B1A]">
                    Kimberley Process Compliant
                  </h4>
                  <p className="text-[11px] text-[#7A746A] font-light mt-0.5">
                    Strict adherence guaranteeing our diamonds originate from conflict-free sovereign states.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Gem size={18} className="text-[#C5A880] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1C1B1A]">
                    Traceable Gemstone Cooperatives
                  </h4>
                  <p className="text-[11px] text-[#7A746A] font-light mt-0.5">
                    Untreated Colombian emeralds and Tahitian pearls sourced directly from ethical family-run concessions.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Sparkles size={18} className="text-[#C5A880] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1C1B1A]">
                    Circular Heirloom Program
                  </h4>
                  <p className="text-[11px] text-[#7A746A] font-light mt-0.5">
                    We welcome clients wishing to melt ancestral gold and reset vintage gemstones into new Aurelle bespoke silhouettes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] sm:aspect-square w-full overflow-hidden bg-[#181716] border border-[#2E2C29]">
              <Image
                src="/images/aurelle-craftsmanship.jpg"
                alt="Ethical goldsmithing at Aurelle"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-20 bg-[#F5F2EB] border-t border-[#E8E3DA] text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-6">
          <h3 className="font-serif-luxury text-3xl text-[#1C1B1A] font-light">
            Become Part of the Aurelle Continuum
          </h3>
          <p className="text-xs sm:text-sm text-[#7A746A] font-light">
            Experience our creations in person at our London or Paris salons, or explore the online collection.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/shop"
              className="bg-[#181716] hover:bg-[#282624] text-[#FAF8F5] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors"
            >
              Explore Collections
            </Link>
            <Link
              href="/contact"
              className="border border-[#1C1B1A] hover:bg-[#1C1B1A] hover:text-[#FAF8F5] text-[#1C1B1A] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors"
            >
              Book Salon Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
