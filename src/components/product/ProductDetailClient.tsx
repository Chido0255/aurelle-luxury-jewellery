"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Minus,
  Plus,
  Check,
  Ruler,
  Star,
  Share2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useCurrency } from "@/context/CurrencyContext";
import { RingSizeModal } from "@/components/product/RingSizeModal";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/db/schema";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { formatPrice } = useCurrency();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedMaterial, setSelectedMaterial] = useState(product.materials[0] || "18k Champagne Gold");
  const [selectedSize, setSelectedSize] = useState(product.availableSizes[0] || "Standard");
  const [quantity, setQuantity] = useState(1);
  const [engravingText, setEngravingText] = useState("");
  const [showEngravingInput, setShowEngravingInput] = useState(false);
  const [added, setAdded] = useState(false);
  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Accordion state
  const [openAccordion, setOpenAccordion] = useState<string | null>("details");

  const isFavorited = isInWishlist(product.slug);

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const handleAddToBag = () => {
    addItem(product, quantity, selectedSize, selectedMaterial, engravingText.trim() || undefined);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const isRing = product.category === "rings";

  return (
    <div className="bg-[#FAF8F5] text-[#1C1B1A]">
      {/* Breadcrumbs */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-[#7A746A] border-b border-[#E8E3DA]">
        <ol className="flex items-center space-x-2">
          <li>
            <Link href="/" className="hover:text-[#1C1B1A] transition-colors">
              Home
            </Link>
          </li>
          <li>•</li>
          <li>
            <Link href="/shop" className="hover:text-[#1C1B1A] transition-colors">
              Collections
            </Link>
          </li>
          <li>•</li>
          <li>
            <Link
              href={`/shop?category=${product.category}`}
              className="hover:text-[#1C1B1A] transition-colors capitalize"
            >
              {product.category}
            </Link>
          </li>
          <li>•</li>
          <li className="text-[#1C1B1A] font-medium truncate max-w-[200px] sm:max-w-xs">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Main Product Showcase Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Image Gallery (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Primary Large Image */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#181716] border border-[#2E2C29]">
              <Image
                src={product.images[activeImageIdx] || product.images[0] || "/images/aurelle-hero.jpg"}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
                unoptimized
              />

              {/* Floating badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="bg-[#121212]/90 backdrop-blur-sm text-[#DFCAAD] text-[9px] uppercase tracking-[0.25em] px-3 py-1 font-medium border border-[#3A3835]">
                    New Season
                  </span>
                )}
                {product.isBestseller && (
                  <span className="bg-[#181716]/90 backdrop-blur-sm text-[#FAF8F5] text-[9px] uppercase tracking-[0.25em] px-3 py-1 font-medium border border-[#C5A880]/40">
                    Bestseller
                  </span>
                )}
              </div>

              {/* Wishlist and Share triggers */}
              <div className="absolute top-4 right-4 flex space-x-2">
                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-full bg-[#181716]/80 backdrop-blur-sm text-[#D8D3CB] hover:text-[#FAF8F5] border border-[#3A3835] transition-colors"
                  title="Share link"
                  aria-label="Share product"
                >
                  <Share2 size={16} />
                </button>
                <button
                  onClick={() => toggleWishlist(product.slug)}
                  className={`p-2.5 rounded-full backdrop-blur-sm border transition-all ${
                    isFavorited
                      ? "bg-[#C5A880] text-[#121212] border-[#C5A880]"
                      : "bg-[#181716]/80 text-[#D8D3CB] hover:text-[#FAF8F5] border-[#3A3835]"
                  }`}
                  aria-label={isFavorited ? "In Wishlist" : "Add to Wishlist"}
                >
                  <Heart size={16} fill={isFavorited ? "currentColor" : "none"} />
                </button>
              </div>

              {copiedLink && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#121212] text-[#DFCAAD] text-xs px-4 py-1.5 border border-[#C5A880] shadow-lg animate-fadeIn">
                  Link copied to clipboard
                </div>
              )}
            </div>

            {/* Thumbnail Row */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative aspect-square overflow-hidden bg-[#181716] border transition-all ${
                      activeImageIdx === idx
                        ? "border-[#C5A880] ring-1 ring-[#C5A880]"
                        : "border-[#2E2C29] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      fill
                      sizes="150px"
                      className="object-cover"
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Specifications & Add to Bag (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {/* Header Details */}
              <div className="border-b border-[#E8E3DA] pb-6">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold mb-2">
                  <span>{product.collection} Collection</span>
                  <div className="flex items-center space-x-1 text-[#7A746A]">
                    <Star size={12} fill="#C5A880" stroke="#C5A880" />
                    <span className="text-[#1C1B1A] font-medium">{product.rating}</span>
                    <span>({product.reviewCount})</span>
                  </div>
                </div>

                <h1 className="font-serif-luxury text-3xl sm:text-4xl text-[#1C1B1A] font-light leading-tight">
                  {product.name}
                </h1>

                <p className="text-xs text-[#7A746A] italic mt-1 font-light">
                  {product.tagline}
                </p>

                <div className="mt-4 flex items-baseline space-x-3">
                  <span className="text-2xl sm:text-3xl font-medium text-[#1C1B1A]">
                    {formatPrice(product.price)}
                  </span>
                  {product.compareAtPrice && (
                    <span className="text-base text-[#8C857B] line-through">
                      {formatPrice(product.compareAtPrice)}
                    </span>
                  )}
                  <span className="text-[11px] text-[#7A746A] uppercase tracking-wider font-light">
                    • Duties & Taxes Included
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#4A4744] font-light leading-relaxed">
                {product.description}
              </p>

              {/* Metal Finish Selector */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#1C1B1A] mb-2.5">
                  Precious Metal: <span className="font-normal text-[#C5A880]">{selectedMaterial}</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {product.materials.map((mat) => (
                    <button
                      key={mat}
                      onClick={() => setSelectedMaterial(mat)}
                      className={`text-xs py-2.5 px-3 border transition-all text-left flex items-center justify-between ${
                        selectedMaterial === mat
                          ? "border-[#C5A880] bg-[#181716] text-[#FAF8F5] font-medium"
                          : "border-[#D8D3CB] bg-white text-[#4A4744] hover:border-[#1C1B1A]"
                      }`}
                    >
                      <span className="truncate">{mat}</span>
                      {selectedMaterial === mat && <Check size={12} className="text-[#C5A880]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <label className="text-xs uppercase tracking-wider font-semibold text-[#1C1B1A]">
                    {isRing ? "Ring Size (US):" : "Length / Dimension:"}{" "}
                    <span className="font-normal text-[#C5A880]">{selectedSize}</span>
                  </label>
                  {isRing && (
                    <button
                      onClick={() => setSizeModalOpen(true)}
                      className="text-[11px] text-[#C5A880] hover:text-[#9C7F5A] flex items-center space-x-1 underline font-medium"
                    >
                      <Ruler size={12} />
                      <span>Size Guide</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.availableSizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`min-w-[44px] py-2 px-3 text-xs border transition-all ${
                        selectedSize === sz
                          ? "border-[#1C1B1A] bg-[#1C1B1A] text-[#FAF8F5] font-medium"
                          : "border-[#D8D3CB] bg-white text-[#4A4744] hover:border-[#1C1B1A]"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Laser Engraving option */}
              <div className="pt-2 border-t border-[#E8E3DA]">
                <button
                  type="button"
                  onClick={() => setShowEngravingInput(!showEngravingInput)}
                  className="flex items-center justify-between w-full text-xs uppercase tracking-wider text-[#1C1B1A] hover:text-[#C5A880] font-medium py-1"
                >
                  <span className="flex items-center space-x-2">
                    <Sparkles size={14} className="text-[#C5A880]" />
                    <span>Complimentary Laser Engraving (Optional)</span>
                  </span>
                  <span>{showEngravingInput ? "−" : "+"}</span>
                </button>

                {showEngravingInput && (
                  <div className="mt-3 p-3 bg-[#F2EEE8] border border-[#E0DBD1] space-y-2 animate-fadeIn">
                    <label className="block text-[11px] text-[#7A746A]">
                      Engrave initials, date, or a personal talisman (max 20 characters):
                    </label>
                    <input
                      type="text"
                      maxLength={20}
                      value={engravingText}
                      onChange={(e) => setEngravingText(e.target.value)}
                      placeholder="e.g. A • M • 2026"
                      className="w-full bg-white border border-[#D8D3CB] px-3 py-2 text-xs text-[#1C1B1A] focus:outline-none focus:border-[#C5A880]"
                    />
                    {engravingText && (
                      <p className="text-[11px] text-[#C5A880] italic">
                        Engraving preview: &ldquo;{engravingText}&rdquo;
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Quantity and Add to Bag */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="flex items-center border border-[#D8D3CB] bg-white justify-between sm:justify-start">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-[#7A746A] hover:text-[#1C1B1A] transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-4 text-xs font-semibold text-[#1C1B1A]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-[#7A746A] hover:text-[#1C1B1A] transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  onClick={handleAddToBag}
                  className="flex-1 bg-[#C5A880] hover:bg-[#B38F5F] text-[#121212] py-4 px-6 text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-300 flex items-center justify-center space-x-2 shadow-xl"
                >
                  {added ? (
                    <>
                      <Check size={16} />
                      <span>Added to Shopping Bag</span>
                    </>
                  ) : (
                    <span>Add to Shopping Bag</span>
                  )}
                </button>
              </div>

              {/* Reassurance Badges */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#E8E3DA] text-[11px] text-[#7A746A]">
                <div className="flex items-center space-x-2">
                  <Truck size={14} className="text-[#C5A880] flex-shrink-0" />
                  <span>Complimentary Insured Courier</span>
                </div>
                <div className="flex items-center space-x-2">
                  <RotateCcw size={14} className="text-[#C5A880] flex-shrink-0" />
                  <span>30-Day Complimentary Returns</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ShieldCheck size={14} className="text-[#C5A880] flex-shrink-0" />
                  <span>Lifetime Atelier Warranty</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Sparkles size={14} className="text-[#C5A880] flex-shrink-0" />
                  <span>Velvet Box & Provenance Card</span>
                </div>
              </div>
            </div>

            {/* Accordions */}
            <div className="pt-8 border-t border-[#E8E3DA] space-y-3">
              {/* Accordion 1: Craftsmanship & Details */}
              <div className="border border-[#E8E3DA] bg-white">
                <button
                  onClick={() => toggleAccordion("details")}
                  className="w-full flex items-center justify-between p-4 text-xs uppercase tracking-wider font-semibold text-[#1C1B1A]"
                >
                  <span>Atelier Specifications</span>
                  {openAccordion === "details" ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openAccordion === "details" && (
                  <div className="p-4 pt-0 text-xs text-[#7A746A] space-y-2 border-t border-[#FAF8F5]">
                    <ul className="list-disc list-inside space-y-1">
                      {product.details.map((detail, idx) => (
                        <li key={idx}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Accordion 2: Gemstone & Materials */}
              <div className="border border-[#E8E3DA] bg-white">
                <button
                  onClick={() => toggleAccordion("gemstones")}
                  className="w-full flex items-center justify-between p-4 text-xs uppercase tracking-wider font-semibold text-[#1C1B1A]"
                >
                  <span>Gemstone & Certification</span>
                  {openAccordion === "gemstones" ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openAccordion === "gemstones" && (
                  <div className="p-4 pt-0 text-xs text-[#7A746A] space-y-2 border-t border-[#FAF8F5]">
                    <p>
                      <strong>Gemstone:</strong> {product.gemstone}
                    </p>
                    {product.caratWeight && (
                      <p>
                        <strong>Weight:</strong> {product.caratWeight}
                      </p>
                    )}
                    <p className="font-light leading-relaxed">
                      All Aurelle diamonds and colored stones adhere to the Kimberley Process, certified 100% conflict-free and traceable to ethical mining cooperatives.
                    </p>
                  </div>
                )}
              </div>

              {/* Accordion 3: Delivery & Returns */}
              <div className="border border-[#E8E3DA] bg-white">
                <button
                  onClick={() => toggleAccordion("shipping")}
                  className="w-full flex items-center justify-between p-4 text-xs uppercase tracking-wider font-semibold text-[#1C1B1A]"
                >
                  <span>White-Glove Shipping & Returns</span>
                  {openAccordion === "shipping" ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openAccordion === "shipping" && (
                  <div className="p-4 pt-0 text-xs text-[#7A746A] space-y-2 border-t border-[#FAF8F5] font-light leading-relaxed">
                    <p>
                      Each order is hand-packaged inside our discreet armored security mailer and dispatched via tracked, fully insured courier requiring an adult signature upon delivery.
                    </p>
                    <p>
                      We gladly offer complimentary exchanges and returns within 30 days of receipt, provided the security seal remains intact.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Narrative Split Story */}
        <div className="mt-24 pt-16 border-t border-[#E8E3DA]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block">
                Atelier Narrative
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-light text-[#1C1B1A]">
                The Story Behind {product.name}
              </h2>
              <p className="text-sm text-[#7A746A] leading-relaxed font-light">
                {product.story}
              </p>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden bg-[#181716] border border-[#2E2C29]">
              <Image
                src={product.images[1] || product.images[0] || "/images/aurelle-craftsmanship.jpg"}
                alt={`${product.name} craftsmanship perspective`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 pt-16 border-t border-[#E8E3DA]">
            <div className="flex items-center justify-between mb-10">
              <div>
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold block">
                  Curated Pairings
                </span>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#1C1B1A] font-light">
                  You May Also Admire
                </h3>
              </div>
              <Link
                href="/shop"
                className="text-xs uppercase tracking-wider text-[#1C1B1A] hover:text-[#C5A880] transition-colors"
              >
                View Collection →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.slice(0, 3).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Ring Size Modal */}
      <RingSizeModal isOpen={sizeModalOpen} onClose={() => setSizeModalOpen(false)} />
    </div>
  );
}
