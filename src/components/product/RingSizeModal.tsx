"use client";

import React from "react";
import { X, Check, ShieldCheck, Ruler } from "lucide-react";

interface RingSizeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RingSizeModal({ isOpen, onClose }: RingSizeModalProps) {
  if (!isOpen) return null;

  const sizeChart = [
    { us: "4.5", uk: "I 1/2", eu: "48", mm: "15.3 mm" },
    { us: "5.0", uk: "J 1/2", eu: "49.3", mm: "15.7 mm" },
    { us: "5.5", uk: "L", eu: "50.6", mm: "16.1 mm" },
    { us: "6.0", uk: "M", eu: "51.9", mm: "16.5 mm" },
    { us: "6.5", uk: "N", eu: "53.1", mm: "16.9 mm" },
    { us: "7.0", uk: "O", eu: "54.4", mm: "17.3 mm" },
    { us: "7.5", uk: "P", eu: "55.7", mm: "17.7 mm" },
    { us: "8.0", uk: "Q", eu: "57.0", mm: "18.1 mm" },
    { us: "8.5", uk: "R", eu: "58.3", mm: "18.5 mm" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121212]/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#181716] border border-[#2E2C29] max-w-xl w-full p-6 sm:p-8 text-[#D8D3CB] shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#A19C94] hover:text-[#FAF8F5] p-1"
          aria-label="Close Ring Size Guide"
        >
          <X size={20} />
        </button>

        <div>
          <div className="flex items-center space-x-2 text-[10px] tracking-[0.25em] uppercase text-[#C5A880] font-semibold mb-1">
            <Ruler size={13} />
            <span>Maison Size Consultant</span>
          </div>
          <h3 className="font-serif-luxury text-2xl text-[#FAF8F5] font-light">
            International Ring Size Conversion
          </h3>
          <p className="text-xs text-[#A19C94] mt-1 font-light">
            Each AURELLE band is crafted to British and French high jewellery tolerances.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#2C2A27] text-[#C5A880] uppercase tracking-wider text-[10px]">
                  <th className="py-2.5 px-3">US / Canada</th>
                  <th className="py-2.5 px-3">UK / Australia</th>
                  <th className="py-2.5 px-3">EU Circumference</th>
                  <th className="py-2.5 px-3">Inside Diameter</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242220]">
                {sizeChart.map((row) => (
                  <tr key={row.us} className="hover:bg-[#1F1E1C] transition-colors">
                    <td className="py-2 px-3 font-medium text-[#FAF8F5]">{row.us}</td>
                    <td className="py-2 px-3 text-[#D8D3CB]">{row.uk}</td>
                    <td className="py-2 px-3 text-[#A19C94]">{row.eu}</td>
                    <td className="py-2 px-3 text-[#C5A880]">{row.mm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 p-4 bg-[#141312] border border-[#242220] space-y-2">
            <div className="flex items-center space-x-2 text-xs text-[#DFCAAD] font-medium">
              <ShieldCheck size={16} className="text-[#C5A880]" />
              <span>Complimentary Atelier Resizing Guarantee</span>
            </div>
            <p className="text-[11px] text-[#A19C94] leading-relaxed">
              If your chosen size is not a sublime fit, we provide complimentary one-time resizing on all gold and platinum rings within 90 days of delivery, including insured return transit.
            </p>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="bg-[#C5A880] hover:bg-[#B38F5F] text-[#121212] px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors"
            >
              Return to Selection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
