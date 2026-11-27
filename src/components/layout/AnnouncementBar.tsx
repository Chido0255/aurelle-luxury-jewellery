"use client";

import React, { useState, useEffect } from "react";
import { useCurrency, type Currency } from "@/context/CurrencyContext";

const ANNOUNCEMENTS = [
  "Complimentary Insured Worldwide Delivery & 30-Day Returns",
  "Bespoke Commissions & Salon Appointments in London, Paris & New York",
  "Use privilege code AURELLE10 for 10% on your first commission",
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#121212] text-[#DFCAAD] text-[11px] tracking-[0.16em] uppercase py-2.5 px-4 border-b border-[#2A2825] transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left: Maison Hotline */}
        <div className="hidden md:flex items-center space-x-3 text-[#A19C94] text-[10px]">
          <span>CONCIERGE ATELIER</span>
          <span className="text-[#4A4744]">•</span>
          <span className="tracking-widest">+44 (0) 20 7946 0912</span>
        </div>

        {/* Center: Rotating messages */}
        <div className="flex-1 text-center font-medium overflow-hidden transition-all duration-500">
          <p key={index} className="inline-block transition-opacity duration-700 animate-fadeIn">
            {ANNOUNCEMENTS[index]}
          </p>
        </div>

        {/* Right: Currency switcher */}
        <div className="flex items-center space-x-2 text-[10px] text-[#A19C94]">
          <span className="hidden sm:inline">CURRENCY:</span>
          {(["USD", "GBP", "EUR"] as Currency[]).map((c) => (
            <button
              key={c}
              onClick={() => setCurrency(c)}
              className={`px-1.5 py-0.5 rounded transition-colors ${
                currency === c
                  ? "text-[#DFCAAD] font-bold border-b border-[#DFCAAD]"
                  : "text-[#7E7971] hover:text-[#FAF8F5]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
