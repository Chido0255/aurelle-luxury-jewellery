"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";
import { useCurrency } from "@/context/CurrencyContext";
import type { Product } from "@/db/schema";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const { formatPrice } = useCurrency();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/products?search=${encodeURIComponent(query.trim())}`);
        const data = await res.json();
        if (data.success) {
          setResults(data.products || []);
        }
      } catch (e) {
        console.error("Search fetch failed", e);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  const popularSearches = [
    "Pavé Solitaire Ring",
    "Emerald Statement",
    "Gold Cuff",
    "Tahitian Pearl",
    "Drop Earrings",
    "18k Gold Collar",
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#121212]/85 backdrop-blur-md animate-fadeIn">
      <div className="min-h-screen px-4 pt-16 pb-20 text-center sm:p-0">
        <div className="relative inline-block w-full max-w-3xl my-8 overflow-hidden text-left align-middle transition-all transform bg-[#181716] border border-[#2E2C29] shadow-2xl">
          {/* Search Header */}
          <div className="relative p-6 border-b border-[#2C2A27]">
            <div className="flex items-center space-x-3">
              <Search className="text-[#C5A880]" size={22} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by piece name, stone, collection or metal..."
                className="w-full bg-transparent text-lg sm:text-xl font-light text-[#FAF8F5] placeholder-[#7E7971] focus:outline-none"
              />
              <button
                onClick={onClose}
                className="p-1 text-[#A19C94] hover:text-[#FAF8F5] transition-colors"
                aria-label="Close search"
              >
                <X size={22} />
              </button>
            </div>
          </div>

          {/* Quick search suggestions */}
          {!query && (
            <div className="p-6">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#A19C94] mb-3">
                Curated Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((item) => (
                  <button
                    key={item}
                    onClick={() => setQuery(item)}
                    className="text-xs bg-[#1F1E1C] hover:bg-[#2A2825] text-[#D8D3CB] hover:text-[#DFCAAD] px-3 py-1.5 border border-[#2E2C29] transition-colors flex items-center space-x-1.5"
                  >
                    <Sparkles size={11} className="text-[#C5A880]" />
                    <span>{item}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search results */}
          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {loading ? (
              <div className="py-12 text-center text-xs text-[#A19C94]">
                Searching the Aurelle archives...
              </div>
            ) : query && results.length === 0 ? (
              <div className="py-12 text-center space-y-2">
                <p className="font-serif-luxury text-xl text-[#FAF8F5]">
                  No matching pieces found for &ldquo;{query}&rdquo;
                </p>
                <p className="text-xs text-[#A19C94]">
                  Please contact our Mayfair salon for bespoke commission requests.
                </p>
              </div>
            ) : results.length > 0 ? (
              <div className="space-y-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A880] mb-2 font-medium">
                  {results.length} Pieces Discovered
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {results.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/shop/${p.slug}`}
                      onClick={onClose}
                      className="group flex space-x-3.5 p-3 bg-[#1C1B1A] hover:bg-[#22201E] border border-[#2E2C29] hover:border-[#C5A880]/40 transition-all"
                    >
                      <div className="w-16 h-20 relative bg-[#121212] flex-shrink-0 overflow-hidden">
                        <Image
                          src={p.images[0] || "/images/aurelle-hero.jpg"}
                          alt={p.name}
                          fill
                          sizes="64px"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          unoptimized
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-0.5">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A880]">
                            {p.collection}
                          </p>
                          <h4 className="font-serif-luxury text-base text-[#FAF8F5] group-hover:text-[#DFCAAD] transition-colors leading-tight mt-0.5">
                            {p.name}
                          </h4>
                          <p className="text-[11px] text-[#A19C94] line-clamp-1 mt-0.5">
                            {p.gemstone}
                          </p>
                        </div>
                        <div className="flex items-center justify-between text-xs text-[#FAF8F5] pt-1">
                          <span className="font-medium">{formatPrice(p.price)}</span>
                          <span className="text-[10px] text-[#C5A880] flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                            <span>View</span>
                            <ArrowRight size={11} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
