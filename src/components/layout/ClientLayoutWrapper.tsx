"use client";

import React, { useState } from "react";
import { AnnouncementBar } from "./AnnouncementBar";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SearchModal } from "@/components/search/SearchModal";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import { IadPortfolioBadge } from "./IadPortfolioBadge";

export function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [iadModalOpen, setIadModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1B1A]">
      <AnnouncementBar />
      <Header onOpenSearch={() => setSearchOpen(true)} />

      <main className="flex-1">{children}</main>

      <Footer onOpenIadModal={() => setIadModalOpen(true)} />

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <QuickViewModal />
      <IadPortfolioBadge
        isOpen={iadModalOpen}
        onOpen={() => setIadModalOpen(true)}
        onClose={() => setIadModalOpen(false)}
      />
    </div>
  );
}
