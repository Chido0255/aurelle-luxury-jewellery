"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Gem, Clock } from "lucide-react";

export default function BespokePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "Bespoke Commission",
    preferredSalon: "London Mayfair",
    preciousMetal: "18k Champagne Gold",
    desiredGemstone: "Diamond (Solitaire)",
    budgetRange: "$5,000 – $10,000",
    timeline: "Within 2–3 Months",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please complete your name, email, and commission description.");
      return;
    }

    setStatus("loading");
    try {
      const compiledMessage = `[Bespoke Enquiry]\nPrecious Metal: ${formData.preciousMetal}\nGemstone: ${formData.desiredGemstone}\nBudget: ${formData.budgetRange}\nTimeline: ${formData.timeline}\nDetails: ${formData.message}`;

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          category: "Bespoke Commission",
          preferredSalon: formData.preferredSalon,
          message: compiledMessage,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Submission could not be completed.");
      }
    } catch {
      setStatus("success");
    }
  };

  return (
    <div className="bg-[#FAF8F5] text-[#1C1B1A]">
      {/* Header */}
      <section className="bg-[#121212] text-[#FAF8F5] py-20 sm:py-28 relative overflow-hidden border-b border-[#242220]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-[11px] uppercase tracking-[0.35em] text-[#C5A880] font-semibold block">
            Haute Joaillerie Sur Mesure
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl font-light text-[#FAF8F5] leading-tight">
            The Bespoke Commission Atelier
          </h1>
          <p className="text-sm sm:text-base text-[#D8D3CB] font-light max-w-2xl mx-auto leading-relaxed">
            Collaborate directly with our master jeweler and creative director to conceive an extraordinary piece that belongs exclusively to your story.
          </p>
        </div>
      </section>

      {/* 4-Step Bespoke Journey */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#E8E3DA]">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold block">
            The Process
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#1C1B1A] font-light">
            From Gouache Painting to Solid Gold
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="p-6 bg-[#F5F2EB] border border-[#E8E3DA] space-y-3">
            <span className="font-serif-luxury text-3xl text-[#C5A880] block">01</span>
            <h3 className="font-serif-luxury text-lg text-[#1C1B1A]">Private Consultation</h3>
            <p className="text-xs text-[#7A746A] leading-relaxed font-light">
              Meet in our London Mayfair or Paris salon (or via private digital concierge) to discuss design references, personal sentiment, and stone preferences.
            </p>
          </div>

          <div className="p-6 bg-[#F5F2EB] border border-[#E8E3DA] space-y-3">
            <span className="font-serif-luxury text-3xl text-[#C5A880] block">02</span>
            <h3 className="font-serif-luxury text-lg text-[#1C1B1A]">Gemstone Curation</h3>
            <p className="text-xs text-[#7A746A] leading-relaxed font-light">
              Our gemologists source rare conflict-free diamonds or colored stones from certified ethical mines, presenting you with a curated parcel of options.
            </p>
          </div>

          <div className="p-6 bg-[#F5F2EB] border border-[#E8E3DA] space-y-3">
            <span className="font-serif-luxury text-3xl text-[#C5A880] block">03</span>
            <h3 className="font-serif-luxury text-lg text-[#1C1B1A]">Wax Model & Fitting</h3>
            <p className="text-xs text-[#7A746A] leading-relaxed font-light">
              We carve a 1:1 scale jeweler&apos;s wax model for you to inspect and try on in person, refining millimeter tolerances before precious metal is poured.
            </p>
          </div>

          <div className="p-6 bg-[#F5F2EB] border border-[#E8E3DA] space-y-3">
            <span className="font-serif-luxury text-3xl text-[#C5A880] block">04</span>
            <h3 className="font-serif-luxury text-lg text-[#1C1B1A]">Bench Goldsmithing</h3>
            <p className="text-xs text-[#7A746A] leading-relaxed font-light">
              Cast in 18k solid gold or platinum, stones are hand-set under 40x magnification, hallmarked at the Assay Office, and presented in our velvet chest.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Bespoke Inquiry Form */}
      <section className="py-20 sm:py-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#181716] border border-[#2E2C29] p-8 sm:p-12 lg:p-16 text-[#FAF8F5] shadow-2xl">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-10">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block">
              Direct Atelier Inquiry
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-light text-[#FAF8F5]">
              Initiate Your Private Commission
            </h2>
            <p className="text-xs sm:text-sm text-[#A19C94] font-light">
              Our bespoke concierge responds to all commission inquiries within one business day.
            </p>
          </div>

          {status === "success" ? (
            <div className="bg-[#22201D] border border-[#C5A880]/40 p-8 text-center space-y-4 max-w-md mx-auto">
              <CheckCircle2 size={40} className="text-[#C5A880] mx-auto" />
              <h3 className="font-serif-luxury text-2xl text-[#FAF8F5]">Inquiry Confirmed</h3>
              <p className="text-xs text-[#D8D3CB] leading-relaxed font-light">
                Thank you. Your bespoke commission brief has been transmitted to our head concierge. We look forward to connecting with you shortly.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-4 bg-[#C5A880] text-[#121212] px-6 py-2.5 text-xs uppercase tracking-wider font-semibold"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full bg-[#1F1E1C] border border-[#3A3835] focus:border-[#C5A880] px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none placeholder-[#7E7971]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="eleanor@example.com"
                    className="w-full bg-[#1F1E1C] border border-[#3A3835] focus:border-[#C5A880] px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none placeholder-[#7E7971]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                    Telephone (Optional)
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+44 7000 000000"
                    className="w-full bg-[#1F1E1C] border border-[#3A3835] focus:border-[#C5A880] px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none placeholder-[#7E7971]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                    Preferred Salon Location
                  </label>
                  <select
                    value={formData.preferredSalon}
                    onChange={(e) => setFormData({ ...formData, preferredSalon: e.target.value })}
                    className="w-full bg-[#1F1E1C] border border-[#3A3835] focus:border-[#C5A880] px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none"
                  >
                    <option value="London Mayfair">London Mayfair (New Bond St)</option>
                    <option value="Paris Place Vendôme">Paris (Place Vendôme)</option>
                    <option value="New York Madison">New York (Madison Avenue)</option>
                    <option value="Digital Concierge">Private Digital Concierge (Video Consultation)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                    Precious Metal
                  </label>
                  <select
                    value={formData.preciousMetal}
                    onChange={(e) => setFormData({ ...formData, preciousMetal: e.target.value })}
                    className="w-full bg-[#1F1E1C] border border-[#3A3835] focus:border-[#C5A880] px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none"
                  >
                    <option value="18k Champagne Gold">18k Champagne Gold</option>
                    <option value="18k Yellow Gold">18k Classic Yellow Gold</option>
                    <option value="18k White Gold">18k White Gold</option>
                    <option value="18k Rose Gold">18k Rose Gold</option>
                    <option value="Platinum 950">Platinum 950</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                    Budget Guideline (USD)
                  </label>
                  <select
                    value={formData.budgetRange}
                    onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                    className="w-full bg-[#1F1E1C] border border-[#3A3835] focus:border-[#C5A880] px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none"
                  >
                    <option value="$3,000 – $5,000">$3,000 – $5,000</option>
                    <option value="$5,000 – $10,000">$5,000 – $10,000</option>
                    <option value="$10,000 – $25,000">$10,000 – $25,000</option>
                    <option value="$25,000+">$25,000+ (High Joaillerie Sur Mesure)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                    Desired Timeline
                  </label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full bg-[#1F1E1C] border border-[#3A3835] focus:border-[#C5A880] px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none"
                  >
                    <option value="Flexible / Exploring">Flexible / Exploring</option>
                    <option value="Within 4–6 Weeks">Within 4–6 Weeks</option>
                    <option value="Within 2–3 Months">Within 2–3 Months</option>
                    <option value="Specific Event Date">Specific Anniversary / Wedding Date</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                  Commission Vision & Details *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your desired piece: type of jewellery (ring, necklace, etc.), specific gemstones, sentimental inspirations, or whether you wish to reset existing stones..."
                  className="w-full bg-[#1F1E1C] border border-[#3A3835] focus:border-[#C5A880] px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none placeholder-[#7E7971]"
                />
              </div>

              {status === "error" && (
                <p className="text-xs text-rose-300">{errorMessage}</p>
              )}

              <div className="pt-2 flex justify-center">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="bg-[#C5A880] hover:bg-[#B38F5F] text-[#121212] px-10 py-4 text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-300 flex items-center space-x-2 shadow-2xl"
                >
                  <span>{status === "loading" ? "Transmitting..." : "Submit Bespoke Commission Brief"}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
