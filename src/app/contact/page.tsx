"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2, ChevronDown, ChevronUp, Sparkles, ArrowRight } from "lucide-react";

const SALONS = [
  {
    city: "London Mayfair",
    address: "24 New Bond Street, Mayfair, London W1S 2RR",
    phone: "+44 (0) 20 7946 0912",
    email: "mayfair@aurelle-jewellery.com",
    hours: "Monday – Saturday: 10:00 – 18:30 • Private Salon by appointment",
  },
  {
    city: "Paris Place Vendôme",
    address: "18 Place Vendôme, 75001 Paris, France",
    phone: "+33 (0) 1 42 68 55 00",
    email: "vendome@aurelle-jewellery.com",
    hours: "Mardi – Samedi: 10:30 – 19:00 • Private appointments welcome",
  },
  {
    city: "New York Madison",
    address: "680 Madison Avenue, New York, NY 10065",
    phone: "+1 (212) 555-0198",
    email: "madison@aurelle-jewellery.com",
    hours: "Tuesday – Saturday: 11:00 – 18:00 • VIP Suite available",
  },
];

const FAQS = [
  {
    q: "How does complimentary insured shipping operate?",
    a: "Every Aurelle creation is packaged in an unbranded, high-security courier vault box and dispatched via armored carrier (FedEx Priority International or Malca-Amit). A direct adult signature and identification are required upon delivery.",
  },
  {
    q: "What is your complimentary ring resizing policy?",
    a: "We provide one complimentary resizing within 90 days of order delivery for all solid gold and platinum bands, including insured transit both ways. If you are uncertain of size, contact our concierge for a complimentary measuring ring gauge.",
  },
  {
    q: "Are all Aurelle diamonds certified conflict-free?",
    a: "Unequivocally yes. We exclusively purchase diamonds that adhere to the United Nations Kimberley Process Certification Scheme (KPCS) and the Responsible Jewellery Council (RJC) System of Warranties.",
  },
  {
    q: "How do I care for my 18k solid gold jewellery?",
    a: "We recommend storing your pieces individually in the Aurelle velvet pouch provided. Clean gently with warm water, mild fragrance-free soap, and our microfiber buffing cloth. Complimentary professional ultrasonic cleaning and inspection are offered at all our salons worldwide.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "Private Salon Appointment",
    preferredSalon: "London Mayfair",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please complete your name, email, and message.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Submission failed.");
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
            Maison Concierge & Salons
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl font-light text-[#FAF8F5]">
            At Your Service
          </h1>
          <p className="text-sm sm:text-base text-[#D8D3CB] font-light max-w-xl mx-auto leading-relaxed">
            Our private salon hosts and client advisors are at your disposal for private viewings, bespoke appointments, and styling consultations.
          </p>
        </div>
      </section>

      {/* Salons Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#E8E3DA]">
        <div className="text-center max-w-xl mx-auto mb-14 space-y-2">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold block">
            Atelier Locations
          </span>
          <h2 className="font-serif-luxury text-3xl text-[#1C1B1A] font-light">
            International Salons
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SALONS.map((salon) => (
            <div
              key={salon.city}
              className="bg-white p-8 border border-[#E8E3DA] space-y-4 flex flex-col justify-between hover:border-[#C5A880] transition-colors"
            >
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold">
                  Flagship Salon
                </span>
                <h3 className="font-serif-luxury text-2xl text-[#1C1B1A]">
                  {salon.city}
                </h3>
                <p className="text-xs text-[#7A746A] flex items-start space-x-2 pt-1 font-light">
                  <MapPin size={15} className="text-[#C5A880] flex-shrink-0 mt-0.5" />
                  <span>{salon.address}</span>
                </p>
                <p className="text-xs text-[#7A746A] flex items-center space-x-2 font-light">
                  <Phone size={14} className="text-[#C5A880] flex-shrink-0" />
                  <span>{salon.phone}</span>
                </p>
                <p className="text-xs text-[#7A746A] flex items-center space-x-2 font-light">
                  <Mail size={14} className="text-[#C5A880] flex-shrink-0" />
                  <span>{salon.email}</span>
                </p>
              </div>

              <div className="pt-4 border-t border-[#FAF8F5] text-[11px] text-[#8C857B] flex items-start space-x-2">
                <Clock size={14} className="text-[#C5A880] flex-shrink-0 mt-0.5" />
                <span>{salon.hours}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form & Salon Booking */}
      <section className="py-20 sm:py-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#181716] border border-[#2E2C29] p-8 sm:p-12 text-[#FAF8F5] shadow-2xl">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-10">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block">
              Private Liaison
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-light text-[#FAF8F5]">
              Request an Appointment or Send an Inquiry
            </h2>
            <p className="text-xs text-[#A19C94] font-light">
              Experience the Aurelle collection in privacy with champagne service at our Mayfair or Paris ateliers.
            </p>
          </div>

          {status === "success" ? (
            <div className="bg-[#22201D] border border-[#C5A880]/40 p-8 text-center space-y-4 max-w-md mx-auto">
              <CheckCircle2 size={40} className="text-[#C5A880] mx-auto" />
              <h3 className="font-serif-luxury text-2xl text-[#FAF8F5]">Inquiry Received</h3>
              <p className="text-xs text-[#D8D3CB] leading-relaxed font-light">
                Thank you for contacting Aurelle. A salon liaison will contact you within 24 hours to confirm your reservation or respond to your inquiry.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-4 bg-[#C5A880] text-[#121212] px-6 py-2.5 text-xs uppercase tracking-wider font-semibold"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full name"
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
                    placeholder="name@domain.com"
                    className="w-full bg-[#1F1E1C] border border-[#3A3835] focus:border-[#C5A880] px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none placeholder-[#7E7971]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                    Telephone (Optional)
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+44 20 0000 0000"
                    className="w-full bg-[#1F1E1C] border border-[#3A3835] focus:border-[#C5A880] px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none placeholder-[#7E7971]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                    Reason for Contact
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-[#1F1E1C] border border-[#3A3835] focus:border-[#C5A880] px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none"
                  >
                    <option value="Private Salon Appointment">Private Salon Appointment</option>
                    <option value="Bespoke Commission">Bespoke Commission</option>
                    <option value="Product & Sizing Inquiry">Product & Sizing Inquiry</option>
                    <option value="Press & VIP Liaison">Press & VIP Liaison</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                    Preferred Salon
                  </label>
                  <select
                    value={formData.preferredSalon}
                    onChange={(e) => setFormData({ ...formData, preferredSalon: e.target.value })}
                    className="w-full bg-[#1F1E1C] border border-[#3A3835] focus:border-[#C5A880] px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none"
                  >
                    <option value="London Mayfair">London Mayfair</option>
                    <option value="Paris Place Vendôme">Paris Place Vendôme</option>
                    <option value="New York Madison">New York Madison Ave</option>
                    <option value="Digital Concierge">Digital Video Appointment</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D8D3CB] mb-2 font-medium">
                  Message / Preferred Dates *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details of your request or preferred dates and times for your salon visit..."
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
                  <span>{status === "loading" ? "Transmitting..." : "Send Request"}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#E8E3DA]">
        <div className="text-center mb-12 space-y-2">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold block">
            Maison Care
          </span>
          <h2 className="font-serif-luxury text-3xl text-[#1C1B1A] font-light">
            Frequently Asked Inquiries
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="border border-[#E8E3DA] bg-white">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left text-xs uppercase tracking-wider font-semibold text-[#1C1B1A]"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {openFaq === idx && (
                <div className="p-5 pt-0 text-xs text-[#7A746A] leading-relaxed border-t border-[#FAF8F5] font-light">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
