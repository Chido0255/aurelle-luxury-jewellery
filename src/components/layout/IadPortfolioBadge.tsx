"use client";

import React, { useState } from "react";
import { Info, X, ExternalLink, Sparkles, CheckCircle2, Shield, Code, Palette, Laptop } from "lucide-react";

interface IadPortfolioBadgeProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export function IadPortfolioBadge({ isOpen, onClose, onOpen }: IadPortfolioBadgeProps) {
  return (
    <>
      {/* Floating Subtle Portfolio Pill */}
      <aside aria-label="Portfolio Info" className="fixed bottom-4 right-4 z-30">
        <button
          onClick={onOpen}
          className="group flex items-center space-x-2.5 bg-[#181716]/95 hover:bg-[#22201E] text-[#D8D3CB] border border-[#C5A880]/30 hover:border-[#C5A880] px-3.5 py-2 rounded-full shadow-2xl backdrop-blur-md transition-all duration-300 text-xs tracking-wider"
          title="View IAD Tech Limited Project Details"
        >
          <span className="w-2 h-2 rounded-full bg-[#C5A880] animate-pulse"></span>
          <span className="text-[11px] font-medium text-[#FAF8F5]">
            IAD Tech Limited
          </span>
          <span className="text-[10px] text-[#A19C94] hidden sm:inline">
            • Concept Project
          </span>
          <Info size={13} className="text-[#C5A880] group-hover:scale-110 transition-transform" />
        </button>
      </aside>

      {/* Portfolio Showcase Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121212]/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#181716] border border-[#C5A880]/40 max-w-2xl w-full p-6 sm:p-8 shadow-2xl text-[#D8D3CB] max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-[#A19C94] hover:text-[#FAF8F5] p-1"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            <div className="space-y-6">
              {/* Header */}
              <div className="border-b border-[#2A2825] pb-4">
                <div className="flex items-center space-x-2 text-[10px] tracking-[0.25em] uppercase text-[#C5A880] font-semibold mb-1">
                  <Sparkles size={12} />
                  <span>IAD Portfolio Showcase</span>
                </div>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#FAF8F5] font-light">
                  AURELLE Haute Joaillerie
                </h3>
                <p className="text-xs text-[#A19C94] mt-1 font-light italic">
                  &ldquo;Made to become part of your story.&rdquo; — Concept project by IAD Tech Limited
                </p>
              </div>

              {/* Context Summary */}
              <div className="text-xs text-[#D8D3CB] leading-relaxed space-y-3 font-light">
                <p>
                  This project demonstrates IAD Tech Limited&apos;s capabilities in conceptualizing, designing, and engineering high-impact, editorial-grade luxury e-commerce platforms. Rather than using conventional templates, AURELLE was crafted from the ground up with custom typography, deliberate whitespace, and tactile interactions tailored to ultra-high-net-worth fine jewellery clientele.
                </p>
              </div>

              {/* Grid of Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#1F1E1C] p-4 border border-[#2E2C29]">
                  <div className="flex items-center space-x-2 text-[#C5A880] text-xs font-medium uppercase tracking-wider mb-2">
                    <Palette size={14} />
                    <span>Visual Identity & UI</span>
                  </div>
                  <ul className="text-[11px] text-[#A19C94] space-y-1.5 list-disc list-inside">
                    <li>Deep obsidian, champagne gold, and warm alabaster</li>
                    <li>Cormorant Garamond display serif & clean sans-serif</li>
                    <li>Editorial photography with responsive secondary hover</li>
                    <li>Minimalist, distraction-free architectural layout</li>
                  </ul>
                </div>

                <div className="bg-[#1F1E1C] p-4 border border-[#2E2C29]">
                  <div className="flex items-center space-x-2 text-[#C5A880] text-xs font-medium uppercase tracking-wider mb-2">
                    <Code size={14} />
                    <span>Engineering Stack</span>
                  </div>
                  <ul className="text-[11px] text-[#A19C94] space-y-1.5 list-disc list-inside">
                    <li>Next.js App Router & React 19</li>
                    <li>TypeScript & Tailwind CSS</li>
                    <li>PostgreSQL Database with Drizzle ORM</li>
                    <li>Full keyboard accessibility & SEO OpenGraph</li>
                  </ul>
                </div>

                <div className="bg-[#1F1E1C] p-4 border border-[#2E2C29]">
                  <div className="flex items-center space-x-2 text-[#C5A880] text-xs font-medium uppercase tracking-wider mb-2">
                    <Laptop size={14} />
                    <span>Interactive Features</span>
                  </div>
                  <ul className="text-[11px] text-[#A19C94] space-y-1.5 list-disc list-inside">
                    <li>Slide-over Shopping Bag with live subtotals</li>
                    <li>Multi-currency conversion (USD $, GBP £, EUR €)</li>
                    <li>Live filter, category switch, and price sorting</li>
                    <li>Engraving customizer with live preview</li>
                  </ul>
                </div>

                <div className="bg-[#1F1E1C] p-4 border border-[#2E2C29]">
                  <div className="flex items-center space-x-2 text-[#C5A880] text-xs font-medium uppercase tracking-wider mb-2">
                    <Shield size={14} />
                    <span>Demonstration Prototype</span>
                  </div>
                  <p className="text-[11px] text-[#A19C94] leading-relaxed">
                    All products, prices, and atelier stories are fictional showcase assets. No real credit card transactions occur. Orders generate a demonstration confirmation receipt.
                  </p>
                </div>
              </div>

              {/* Close Button */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={onClose}
                  className="bg-[#C5A880] hover:bg-[#B38F5F] text-[#121212] px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors"
                >
                  Continue Exploring
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
