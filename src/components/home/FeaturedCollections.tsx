"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface CollectionItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  href: string;
}

const COLLECTIONS: CollectionItem[] = [
  {
    id: "solstice",
    name: "The Solstice Collection",
    subtitle: "Architectural Rings & Solitaires",
    description: "Knife-edge tension and micro-pavé halos celebrating solar geometry.",
    image: "https://images.pexels.com/photos/30541170/pexels-photo-30541170.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
    href: "/shop?collection=Solstice",
  },
  {
    id: "aurelia",
    name: "The Aurelia Series",
    subtitle: "Fluid Sculptural Gold",
    description: "Heavy solid 18k gold cast into liquid organic contours for wrists and neck.",
    image: "/images/aurelle-hero.jpg",
    href: "/shop?collection=Aurelia",
  },
  {
    id: "letoile",
    name: "L'Étoile Atelier",
    subtitle: "Cascade Pavé & High Radiance",
    description: "Articulated diamond drops that sway with nocturnal brilliance.",
    image: "https://images.pexels.com/photos/20033873/pexels-photo-20033873.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
    href: "/shop?collection=L'Étoile",
  },
  {
    id: "lumiere",
    name: "Lumière High Joaillerie",
    subtitle: "Emeralds & South Sea Pearls",
    description: "Singular, numbered masterworks featuring untreated natural gemstones.",
    image: "https://images.pexels.com/photos/32988525/pexels-photo-32988525.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1000",
    href: "/shop?collection=Lumière",
  },
];

export function FeaturedCollections() {
  return (
    <section className="py-24 sm:py-32 bg-[#FAF8F5] text-[#1C1B1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#E8E3DA] pb-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block mb-2">
              Curated Visions
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#1C1B1A] font-light tracking-tight">
              Featured Collections
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs sm:text-sm text-[#7A746A] max-w-md font-light leading-relaxed">
            Every Aurelle series originates as a sculptural inquiry into how precious metal embraces the contours of the body.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.id}
              href={col.href}
              className="group block relative bg-[#181716] overflow-hidden border border-[#2E2C29] transition-all duration-500"
            >
              {/* Image Container with smooth zoom */}
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={col.image}
                  alt={col.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-[0.88]"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/95 via-[#121212]/40 to-transparent" />
              </div>

              {/* Text Content Overlay */}
              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end text-[#FAF8F5]">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-medium">
                    {col.subtitle}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#181716]/80 border border-[#3A3835] group-hover:border-[#C5A880] flex items-center justify-center transition-colors">
                    <ArrowUpRight size={14} className="text-[#C5A880] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light text-[#FAF8F5] group-hover:text-[#DFCAAD] transition-colors mt-1">
                  {col.name}
                </h3>

                <p className="text-xs text-[#D8D3CB] mt-2 line-clamp-2 font-light max-w-md">
                  {col.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
