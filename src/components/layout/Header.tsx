"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, Heart, Menu, X, Sparkles, MapPin } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface HeaderProps {
  onOpenSearch: () => void;
}

export function Header({ onOpenSearch }: HeaderProps) {
  const pathname = usePathname();
  const { itemCount, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/shop", label: "Collections" },
    { href: "/shop?category=rings", label: "Rings" },
    { href: "/shop?category=necklaces", label: "Necklaces" },
    { href: "/shop?category=high-jewellery", label: "High Jewellery" },
    { href: "/bespoke", label: "Bespoke" },
    { href: "/story", label: "Our Story" },
    { href: "/contact", label: "Salons" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#121212]/95 backdrop-blur-md shadow-md py-3.5 border-b border-[#262422]"
            : "bg-[#121212] py-5 border-b border-[#22201D]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-[#DFCAAD] p-1.5 focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <button
                onClick={onOpenSearch}
                className="text-[#DFCAAD] p-1.5 ml-2 focus:outline-none"
                aria-label="Search Collection"
              >
                <Search size={20} />
              </button>
            </div>

            {/* Left Desktop Nav Links */}
            <nav className="hidden lg:flex items-center space-x-7">
              <Link
                href="/shop"
                className={`text-[12px] uppercase tracking-[0.2em] font-medium transition-colors ${
                  pathname === "/shop"
                    ? "text-[#DFCAAD] border-b border-[#DFCAAD] pb-0.5"
                    : "text-[#D8D3CB] hover:text-[#DFCAAD]"
                }`}
              >
                Collections
              </Link>
              <Link
                href="/shop?category=rings"
                className="text-[12px] uppercase tracking-[0.2em] font-medium text-[#A19C94] hover:text-[#DFCAAD] transition-colors"
              >
                Rings
              </Link>
              <Link
                href="/shop?category=necklaces"
                className="text-[12px] uppercase tracking-[0.2em] font-medium text-[#A19C94] hover:text-[#DFCAAD] transition-colors"
              >
                Necklaces
              </Link>
              <Link
                href="/shop?category=high-jewellery"
                className="text-[12px] uppercase tracking-[0.2em] font-medium text-[#A19C94] hover:text-[#DFCAAD] transition-colors flex items-center space-x-1"
              >
                <Sparkles size={12} className="text-[#C5A880]" />
                <span>High Jewellery</span>
              </Link>
            </nav>

            {/* Center Brand Identity Logo */}
            <div className="text-center">
              <Link href="/" className="inline-block group">
                <span className="block font-serif-luxury text-[26px] sm:text-[32px] tracking-[0.28em] text-[#FAF8F5] uppercase leading-none font-light group-hover:text-[#DFCAAD] transition-colors">
                  AURELLE
                </span>
                <span className="block text-[8px] sm:text-[9px] tracking-[0.4em] text-[#C5A880] uppercase mt-1 font-medium">
                  HAUTE JOAILLERIE
                </span>
              </Link>
            </div>

            {/* Right Desktop Nav Links & Actions */}
            <div className="flex items-center space-x-5 sm:space-x-6">
              <nav className="hidden lg:flex items-center space-x-7 mr-2">
                <Link
                  href="/bespoke"
                  className={`text-[12px] uppercase tracking-[0.2em] font-medium transition-colors ${
                    pathname === "/bespoke"
                      ? "text-[#DFCAAD] border-b border-[#DFCAAD] pb-0.5"
                      : "text-[#D8D3CB] hover:text-[#DFCAAD]"
                  }`}
                >
                  Bespoke
                </Link>
                <Link
                  href="/story"
                  className={`text-[12px] uppercase tracking-[0.2em] font-medium transition-colors ${
                    pathname === "/story"
                      ? "text-[#DFCAAD] border-b border-[#DFCAAD] pb-0.5"
                      : "text-[#D8D3CB] hover:text-[#DFCAAD]"
                  }`}
                >
                  Our Story
                </Link>
                <Link
                  href="/contact"
                  className={`text-[12px] uppercase tracking-[0.2em] font-medium transition-colors ${
                    pathname === "/contact"
                      ? "text-[#DFCAAD] border-b border-[#DFCAAD] pb-0.5"
                      : "text-[#D8D3CB] hover:text-[#DFCAAD]"
                  }`}
                >
                  Salons
                </Link>
              </nav>

              {/* Desktop Search Button */}
              <button
                onClick={onOpenSearch}
                className="hidden lg:flex items-center text-[#D8D3CB] hover:text-[#DFCAAD] transition-colors"
                title="Search collection"
                aria-label="Search collection"
              >
                <Search size={18} />
              </button>

              {/* Wishlist Link */}
              <Link
                href="/wishlist"
                className="relative text-[#D8D3CB] hover:text-[#DFCAAD] transition-colors p-1"
                title="View Wishlist"
                aria-label="View Wishlist"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#C5A880] text-[#121212] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart Drawer Trigger */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative text-[#DFCAAD] hover:text-[#FAF8F5] transition-colors p-1 flex items-center"
                aria-label="Shopping Bag"
              >
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1.5 bg-[#C5A880] text-[#121212] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#121212]/80 backdrop-blur-sm lg:hidden">
          <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-[#181716] border-r border-[#2C2A27] p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#2C2A27]">
                <div className="text-left">
                  <span className="font-serif-luxury text-xl tracking-[0.25em] text-[#FAF8F5] uppercase">
                    AURELLE
                  </span>
                  <span className="block text-[8px] tracking-[0.3em] text-[#C5A880] uppercase">
                    MAISON DE JOAILLERIE
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[#DFCAAD] p-1"
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="mt-8 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm uppercase tracking-[0.2em] text-[#D8D3CB] hover:text-[#DFCAAD] py-2 border-b border-[#242220] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-8 pt-6 border-t border-[#2C2A27] space-y-3">
                <Link
                  href="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-xs uppercase tracking-widest text-[#A19C94] hover:text-[#DFCAAD]"
                >
                  <span>Your Wishlist</span>
                  <span className="bg-[#2A2825] px-2 py-0.5 rounded text-[#DFCAAD] text-[10px]">
                    {wishlistCount}
                  </span>
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSearch();
                  }}
                  className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#A19C94] hover:text-[#DFCAAD] w-full text-left"
                >
                  <Search size={14} />
                  <span>Search Jewellery</span>
                </button>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#2C2A27] text-[11px] text-[#7E7971] space-y-2">
              <div className="flex items-center space-x-2 text-[#DFCAAD]">
                <MapPin size={13} />
                <span>Mayfair • Place Vendôme • Madison Ave</span>
              </div>
              <p className="tracking-widest">PRIVATE SALON CONCIERGE</p>
              <p className="text-[#A19C94] font-medium">+44 (0) 20 7946 0912</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
