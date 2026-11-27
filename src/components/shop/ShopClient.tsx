"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, ChevronDown, Grid3X3, LayoutGrid, RotateCcw, Sparkles } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/db/schema";

interface ShopClientProps {
  initialProducts: Product[];
}

export function ShopClient({ initialProducts }: ShopClientProps) {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category");
  const urlCollection = searchParams.get("collection");

  const [selectedCategory, setSelectedCategory] = useState<string>(urlCategory || "all");
  const [selectedCollection, setSelectedCollection] = useState<string>(urlCollection || "all");
  const [selectedMetal, setSelectedMetal] = useState<string>("all");
  const [selectedSort, setSelectedSort] = useState<string>("featured");
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);
  const [columns, setColumns] = useState<3 | 4>(3);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync state if URL query params change
  useEffect(() => {
    if (urlCategory) setSelectedCategory(urlCategory);
    if (urlCollection) setSelectedCollection(urlCollection);
  }, [urlCategory, urlCollection]);

  const categories = [
    { id: "all", label: "All Collections" },
    { id: "rings", label: "Rings" },
    { id: "necklaces", label: "Necklaces & Pendants" },
    { id: "earrings", label: "Earrings" },
    { id: "bracelets", label: "Bracelets & Cuffs" },
    { id: "high-jewellery", label: "High Jewellery" },
  ];

  const collections = ["all", "Solstice", "Aurelia", "L'Étoile", "Éternité", "Lumière"];
  const metals = ["all", "18k Champagne Gold", "18k White Gold", "18k Rose Gold", "Platinum 950"];

  // Filtered & Sorted products
  const filteredProducts = useMemo(() => {
    return initialProducts.filter((p) => {
      // Category match
      if (selectedCategory !== "all" && p.category.toLowerCase() !== selectedCategory.toLowerCase()) {
        return false;
      }
      // Collection match
      if (selectedCollection !== "all" && p.collection.toLowerCase() !== selectedCollection.toLowerCase()) {
        return false;
      }
      // Metal match
      if (selectedMetal !== "all" && !p.materials.some((m) => m.toLowerCase().includes(selectedMetal.toLowerCase()))) {
        return false;
      }
      // Bestseller filter
      if (onlyBestsellers && !p.isBestseller) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (selectedSort === "price-asc") return a.price - b.price;
      if (selectedSort === "price-desc") return b.price - a.price;
      if (selectedSort === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      // Default: featured first
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [initialProducts, selectedCategory, selectedCollection, selectedMetal, onlyBestsellers, selectedSort]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedCollection("all");
    setSelectedMetal("all");
    setOnlyBestsellers(false);
    setSelectedSort("featured");
  };

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedCollection !== "all" ||
    selectedMetal !== "all" ||
    onlyBestsellers;

  return (
    <div className="bg-[#FAF8F5] text-[#1C1B1A] min-h-screen">
      {/* Category Hero / Title Bar */}
      <section className="bg-[#121212] text-[#FAF8F5] py-16 sm:py-20 border-b border-[#242220]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-[11px] uppercase tracking-[0.35em] text-[#C5A880] font-semibold block">
            Maison Catalogue
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light text-[#FAF8F5] tracking-tight">
            {selectedCategory === "all"
              ? "All Jewellery Creations"
              : categories.find((c) => c.id === selectedCategory)?.label || "Fine Jewellery"}
          </h1>
          <p className="text-xs sm:text-sm text-[#A19C94] max-w-xl mx-auto font-light leading-relaxed">
            Handcrafted from 100% recycled 18-karat gold and certified conflict-free diamonds. Each piece is hallmarked in London and Paris.
          </p>

          {/* Quick Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`text-xs px-4 py-2 uppercase tracking-[0.2em] transition-all border ${
                  selectedCategory === c.id
                    ? "bg-[#C5A880] text-[#121212] border-[#C5A880] font-semibold shadow-md"
                    : "bg-[#181716] text-[#A19C94] border-[#2C2A27] hover:text-[#FAF8F5] hover:border-[#44403C]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Filter & Grid Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Controls Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E8E3DA]">
          {/* Left: Mobile Filter trigger & Count */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center space-x-2 bg-[#181716] text-[#FAF8F5] px-4 py-2.5 text-xs uppercase tracking-wider font-medium"
            >
              <SlidersHorizontal size={14} className="text-[#C5A880]" />
              <span>Filters {hasActiveFilters ? "• Active" : ""}</span>
            </button>

            <p className="text-xs text-[#7A746A] tracking-wider uppercase font-medium">
              Showing <span className="text-[#1C1B1A] font-semibold">{filteredProducts.length}</span>{" "}
              {filteredProducts.length === 1 ? "Creation" : "Creations"}
            </p>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-xs text-[#C5A880] hover:text-[#9C7F5A] flex items-center space-x-1 underline font-medium"
              >
                <RotateCcw size={12} />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          {/* Right: Sorting and Column Toggle */}
          <div className="flex items-center space-x-4 self-end sm:self-auto">
            {/* Sort Dropdown */}
            <div className="flex items-center space-x-2">
              <span className="text-xs text-[#7A746A] uppercase tracking-wider hidden sm:inline">Sort:</span>
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="bg-transparent border border-[#D8D3CB] text-xs py-2 px-3 focus:outline-none focus:border-[#C5A880] text-[#1C1B1A] font-medium"
              >
                <option value="featured">Featured Curations</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Desktop Column Grid Toggle */}
            <div className="hidden sm:flex items-center space-x-1 border border-[#D8D3CB] p-0.5">
              <button
                onClick={() => setColumns(3)}
                className={`p-1.5 transition-colors ${
                  columns === 3 ? "bg-[#181716] text-[#FAF8F5]" : "text-[#7A746A] hover:text-[#1C1B1A]"
                }`}
                title="3 Columns"
              >
                <Grid3X3 size={15} />
              </button>
              <button
                onClick={() => setColumns(4)}
                className={`p-1.5 transition-colors ${
                  columns === 4 ? "bg-[#181716] text-[#FAF8F5]" : "text-[#7A746A] hover:text-[#1C1B1A]"
                }`}
                title="4 Columns"
              >
                <LayoutGrid size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Filter Pills */}
        <div className="hidden lg:flex items-center space-x-8 py-4 border-b border-[#E8E3DA] text-xs">
          {/* Collection Filter */}
          <div className="flex items-center space-x-2">
            <span className="text-[#7A746A] uppercase tracking-wider font-semibold text-[10px]">Collection:</span>
            <div className="flex gap-1.5">
              {collections.map((col) => (
                <button
                  key={col}
                  onClick={() => setSelectedCollection(col)}
                  className={`px-2.5 py-1 text-xs transition-colors ${
                    selectedCollection === col
                      ? "bg-[#181716] text-[#DFCAAD] font-medium"
                      : "text-[#7A746A] hover:text-[#1C1B1A]"
                  }`}
                >
                  {col === "all" ? "All Series" : col}
                </button>
              ))}
            </div>
          </div>

          {/* Metal Filter */}
          <div className="flex items-center space-x-2">
            <span className="text-[#7A746A] uppercase tracking-wider font-semibold text-[10px]">Metal:</span>
            <div className="flex gap-1.5">
              {metals.map((m) => (
                <button
                  key={m}
                  onClick={() => setSelectedMetal(m)}
                  className={`px-2.5 py-1 text-xs transition-colors ${
                    selectedMetal === m
                      ? "bg-[#181716] text-[#DFCAAD] font-medium"
                      : "text-[#7A746A] hover:text-[#1C1B1A]"
                  }`}
                >
                  {m === "all" ? "All Metals" : m.replace("18k ", "")}
                </button>
              ))}
            </div>
          </div>

          {/* Bestseller Toggle */}
          <button
            onClick={() => setOnlyBestsellers(!onlyBestsellers)}
            className={`px-2.5 py-1 text-xs border transition-colors ml-auto ${
              onlyBestsellers
                ? "bg-[#C5A880] text-[#121212] border-[#C5A880] font-medium"
                : "border-[#D8D3CB] text-[#7A746A] hover:text-[#1C1B1A]"
            }`}
          >
            Bestsellers Only
          </button>
        </div>

        {/* Products Grid */}
        <div className="pt-10">
          {filteredProducts.length === 0 ? (
            <div className="py-24 text-center space-y-4 bg-[#F5F2EB] border border-[#E8E3DA] p-12">
              <Sparkles size={32} className="mx-auto text-[#C5A880]" />
              <h3 className="font-serif-luxury text-2xl text-[#1C1B1A] font-light">
                No Creations Match Your Selected Criteria
              </h3>
              <p className="text-xs text-[#7A746A] max-w-sm mx-auto leading-relaxed">
                Adjust your filter selections or contact our concierge to enquire about custom commissions.
              </p>
              <div className="pt-2">
                <button
                  onClick={resetFilters}
                  className="bg-[#181716] hover:bg-[#282624] text-[#FAF8F5] px-6 py-2.5 text-xs uppercase tracking-wider font-medium transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            </div>
          ) : (
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
              } gap-8 lg:gap-10`}
            >
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} priority={idx < 4} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Slide-out Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-[#121212]/80 backdrop-blur-sm lg:hidden flex justify-end">
          <div className="w-full max-w-xs bg-[#FAF8F5] p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E8E3DA]">
                <h3 className="font-serif-luxury text-xl text-[#1C1B1A]">Refine Selection</h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="text-[#7A746A] hover:text-[#1C1B1A] p-1"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Category options */}
              <div className="py-4 border-b border-[#E8E3DA]">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1B1A] mb-2.5">
                  Category
                </p>
                <div className="space-y-1.5">
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCategory(c.id)}
                      className={`block w-full text-left py-1 text-xs ${
                        selectedCategory === c.id
                          ? "text-[#C5A880] font-bold"
                          : "text-[#7A746A] hover:text-[#1C1B1A]"
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Collection options */}
              <div className="py-4 border-b border-[#E8E3DA]">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1B1A] mb-2.5">
                  Collection
                </p>
                <div className="space-y-1.5">
                  {collections.map((col) => (
                    <button
                      key={col}
                      onClick={() => setSelectedCollection(col)}
                      className={`block w-full text-left py-1 text-xs ${
                        selectedCollection === col
                          ? "text-[#C5A880] font-bold"
                          : "text-[#7A746A] hover:text-[#1C1B1A]"
                      }`}
                    >
                      {col === "all" ? "All Series" : col}
                    </button>
                  ))}
                </div>
              </div>

              {/* Metal options */}
              <div className="py-4 border-b border-[#E8E3DA]">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1B1A] mb-2.5">
                  Precious Metal
                </p>
                <div className="space-y-1.5">
                  {metals.map((m) => (
                    <button
                      key={m}
                      onClick={() => setSelectedMetal(m)}
                      className={`block w-full text-left py-1 text-xs ${
                        selectedMetal === m
                          ? "text-[#C5A880] font-bold"
                          : "text-[#7A746A] hover:text-[#1C1B1A]"
                      }`}
                    >
                      {m === "all" ? "All Metals" : m}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 space-y-2">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full bg-[#181716] text-[#FAF8F5] py-3 text-xs uppercase tracking-wider font-medium"
              >
                Apply Filters ({filteredProducts.length})
              </button>
              {hasActiveFilters && (
                <button
                  onClick={() => {
                    resetFilters();
                    setMobileFilterOpen(false);
                  }}
                  className="w-full text-center py-2 text-xs text-[#7A746A] hover:underline"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
