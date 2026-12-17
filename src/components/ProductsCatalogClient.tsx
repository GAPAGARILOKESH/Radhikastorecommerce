"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { productsData } from "@/data/products";
import { brandsData } from "@/data/brands";
import { ProductCard } from "@/components/ProductCard";

type SortOption = "featured" | "name-asc" | "price-asc" | "price-desc";

export function ProductsCatalogClient() {
  const searchParams = useSearchParams();
  const initialDirection = searchParams.get("direction") || "all";
  const initialBrand = searchParams.get("brand") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [direction, setDirection] = useState(initialDirection);
  const [brandSlug, setBrandSlug] = useState(initialBrand);
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<SortOption>("featured");

  const categories = useMemo(() => {
    const set = new Set(productsData.map((p) => p.category));
    return ["all", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    let list = [...productsData];

    if (direction !== "all") {
      list = list.filter((p) => p.direction === direction);
    }
    if (brandSlug !== "all") {
      list = list.filter((p) => p.brandSlug === brandSlug);
    }
    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brandName.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }

    list.sort((a, b) => {
      if (sort === "featured") {
        return Number(b.featured) - Number(a.featured);
      }
      if (sort === "name-asc") {
        return a.name.localeCompare(b.name);
      }
      if (sort === "price-asc") {
        return (a.numericSamplePrice ?? 999999) - (b.numericSamplePrice ?? 999999);
      }
      if (sort === "price-desc") {
        return (b.numericSamplePrice ?? -1) - (a.numericSamplePrice ?? -1);
      }
      return 0;
    });

    return list;
  }, [direction, brandSlug, category, query, sort]);

  const resetFilters = () => {
    setQuery("");
    setDirection("all");
    setBrandSlug("all");
    setCategory("all");
    setSort("featured");
  };

  const hasActiveFilters =
    query.trim() !== "" ||
    direction !== "all" ||
    brandSlug !== "all" ||
    category !== "all";

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="bg-white rounded-3xl border border-charcoal/10 p-5 sm:p-6 shadow-xs space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-gold-dark absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search spices, 1GM Gold Chain, Kajura, Perfumes..."
              aria-label="Search products"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-cream border border-charcoal/10 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:border-gold"
            />
          </div>

          {/* Direction */}
          <div className="md:col-span-2">
            <select
              value={direction}
              onChange={(e) => setDirection(e.target.value)}
              aria-label="Filter by shipping direction"
              className="w-full px-4 py-3 rounded-full bg-cream border border-charcoal/10 text-sm text-charcoal focus:outline-none focus:border-gold cursor-pointer"
            >
              <option value="all">All Corridors</option>
              <option value="india-to-uae">India → UAE</option>
              <option value="uae-to-india">UAE → India</option>
            </select>
          </div>

          {/* Brand */}
          <div className="md:col-span-2">
            <select
              value={brandSlug}
              onChange={(e) => setBrandSlug(e.target.value)}
              aria-label="Filter by brand"
              className="w-full px-4 py-3 rounded-full bg-cream border border-charcoal/10 text-sm text-charcoal focus:outline-none focus:border-gold cursor-pointer"
            >
              <option value="all">All Brands</option>
              {brandsData.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="md:col-span-3">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              aria-label="Sort products"
              className="w-full px-4 py-3 rounded-full bg-cream border border-charcoal/10 text-sm text-charcoal focus:outline-none focus:border-gold cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="name-asc">Sort: Name (A–Z)</option>
              <option value="price-asc">Sample Est.: Low to High</option>
              <option value="price-desc">Sample Est.: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-charcoal/8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal/55 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-emerald-deep text-cream"
                    : "bg-cream text-charcoal/75 hover:bg-linen"
                }`}
              >
                {cat === "all" ? "All Categories" : cat}
              </button>
            ))}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-gold-dark hover:text-emerald-deep cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-charcoal/65">
        <span>
          Showing <strong>{filtered.length}</strong> sample{" "}
          {filtered.length === 1 ? "product" : "products"}
        </span>
        <span>All listings are sample placeholders until verified catalog pricing is set.</span>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-charcoal/10">
          <p className="font-serif text-2xl text-emerald-deep mb-2">
            No products match your selection
          </p>
          <p className="text-sm text-charcoal/65 mb-6">
            Try clearing one or more filters to explore our full India ⇄ USA catalog.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-6 py-2.5 rounded-full bg-emerald-deep text-cream text-xs font-semibold uppercase tracking-wider cursor-pointer"
          >
            Show All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
