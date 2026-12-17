"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Globe2,
  Menu,
  Search,
  ShoppingBag,
  X,
  ArrowRight,
  Plane,
} from "lucide-react";
import { brandsData } from "@/data/brands";
import { productsData } from "@/data/products";
import { useEnquiry } from "@/context/EnquiryContext";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalCount, setIsDrawerOpen } = useEnquiry();

  const [scrolled, setScrolled] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setBrandsOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  const useLightText = isHome && !scrolled;

  const filteredProducts = searchQuery.trim()
    ? productsData
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const filteredBrands = searchQuery.trim()
    ? brandsData.filter(
        (b) =>
          b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchOpen(false);
  };

  const navLinkClass = (href: string) => {
    const active = pathname === href;
    if (useLightText) {
      return `text-sm tracking-wide transition-colors duration-200 ${
        active
          ? "text-gold-light font-medium"
          : "text-cream/90 hover:text-gold-light"
      }`;
    }
    return `text-sm tracking-wide transition-colors duration-200 ${
      active
        ? "text-emerald-deep font-semibold"
        : "text-charcoal/80 hover:text-emerald-deep"
    }`;
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass-panel border-b border-charcoal/10 shadow-[0_8px_30px_rgba(14,42,34,0.06)] py-3"
            : isHome
            ? "bg-gradient-to-b from-charcoal/65 via-charcoal/30 to-transparent py-5"
            : "bg-cream/95 backdrop-blur-md border-b border-charcoal/10 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Identity */}
          <Link href="/" className="flex items-center gap-3 group">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
                useLightText
                  ? "border-gold/60 bg-emerald-deep/70 text-gold-light group-hover:border-gold-light"
                  : "border-gold/50 bg-emerald-deep text-gold-light group-hover:bg-emerald-rich"
              }`}
            >
              <Globe2 className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={`font-serif text-sm sm:text-base font-semibold tracking-[0.05em] transition-colors whitespace-nowrap ${
                  useLightText ? "text-cream" : "text-emerald-deep"
                }`}
              >
                {siteConfig.name}
              </span>
              <span
                className={`text-[9px] tracking-[0.18em] uppercase mt-0.5 ${
                  useLightText ? "text-gold-light/85" : "text-gold-dark"
                }`}
              >
                India ⇄ UAE Trade
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            <Link href="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link href="/india-to-uae" className={navLinkClass("/india-to-uae")}>
              India → UAE
            </Link>
            <Link href="/uae-to-india" className={navLinkClass("/uae-to-india")}>
              UAE → India
            </Link>

            {/* Brands Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setBrandsOpen(true)}
              onMouseLeave={() => setBrandsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setBrandsOpen((o) => !o)}
                className={`flex items-center gap-1 text-sm tracking-wide transition-colors cursor-pointer ${
                  pathname.startsWith("/brands")
                    ? useLightText
                      ? "text-gold-light font-medium"
                      : "text-emerald-deep font-semibold"
                    : useLightText
                    ? "text-cream/90 hover:text-gold-light"
                    : "text-charcoal/80 hover:text-emerald-deep"
                }`}
                aria-expanded={brandsOpen}
              >
                <span>Brands</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    brandsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {brandsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[440px]"
                  >
                    <div className="bg-white rounded-2xl border border-charcoal/10 shadow-[0_24px_60px_rgba(14,42,34,0.16)] p-5 text-charcoal">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark mb-2.5">
                            India → UAE
                          </p>
                          <div className="space-y-2">
                            {brandsData
                              .filter((b) => b.direction === "india-to-uae")
                              .map((brand) => (
                                <Link
                                  key={brand.slug}
                                  href={`/brands/${brand.slug}`}
                                  className="block p-2.5 rounded-xl hover:bg-linen/80 transition-colors group"
                                >
                                  <p className="font-serif text-base font-semibold text-emerald-deep group-hover:text-gold-dark transition-colors">
                                    {brand.name}
                                  </p>
                                  <p className="text-xs text-charcoal/65 line-clamp-1">
                                    {brand.subtitle}
                                  </p>
                                </Link>
                              ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark mb-2.5">
                            UAE → India
                          </p>
                          <div className="space-y-2">
                            {brandsData
                              .filter((b) => b.direction === "uae-to-india")
                              .map((brand) => (
                                <Link
                                  key={brand.slug}
                                  href={`/brands/${brand.slug}`}
                                  className="block p-2.5 rounded-xl hover:bg-linen/80 transition-colors group"
                                >
                                  <p className="font-serif text-base font-semibold text-emerald-deep group-hover:text-gold-dark transition-colors">
                                    {brand.name}
                                  </p>
                                  <p className="text-xs text-charcoal/65 line-clamp-1">
                                    {brand.subtitle}
                                  </p>
                                </Link>
                              ))}
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 pt-3 border-t border-charcoal/10 flex items-center justify-between">
                        <Link
                          href="/brands"
                          className="text-xs font-semibold uppercase tracking-wider text-emerald-deep hover:text-gold-dark flex items-center gap-1.5"
                        >
                          View All Brands <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href="/products"
                          className="text-xs font-semibold uppercase tracking-wider text-gold-dark hover:text-emerald-deep"
                        >
                          Full Catalog
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/products" className={navLinkClass("/products")}>
              Products
            </Link>
            <Link href="/about" className={navLinkClass("/about")}>
              About Us
            </Link>
            <Link href="/contact" className={navLinkClass("/contact")}>
              Contact
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products and brands"
              className={`p-2.5 rounded-full transition-colors cursor-pointer ${
                useLightText
                  ? "text-cream hover:bg-white/10"
                  : "text-charcoal hover:bg-linen"
              }`}
            >
              <Search className="w-4.5 h-4.5" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Open Enquiry Bag"
              className={`relative p-2.5 rounded-full transition-colors cursor-pointer ${
                useLightText
                  ? "text-cream hover:bg-white/10"
                  : "text-charcoal hover:bg-linen"
              }`}
            >
              <ShoppingBag className="w-4.5 h-4.5" strokeWidth={1.8} />
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-gold text-emerald-deep text-[10px] font-bold flex items-center justify-center shadow-sm">
                  {totalCount}
                </span>
              )}
            </button>

            <Link
              href={totalCount > 0 ? "/checkout" : "/products"}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors btn-luxury shadow-sm"
            >
              <span>{totalCount > 0 ? "Checkout" : "Shop Now"}</span>
              <Plane className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`lg:hidden p-2 rounded-full transition-colors cursor-pointer ${
                useLightText
                  ? "text-cream hover:bg-white/10"
                  : "text-charcoal hover:bg-linen"
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-emerald-deep text-cream flex flex-col p-6 overflow-y-auto lg:hidden"
          >
            <div className="flex items-center justify-between pb-6 border-b border-gold/20">
              <span className="font-serif text-base tracking-[0.05em] text-gold-light">
                {siteConfig.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close mobile menu"
                className="p-2 rounded-full bg-white/10 text-cream"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-4 py-8 text-lg font-serif">
              <Link href="/" className="py-1.5 hover:text-gold-light">
                Home
              </Link>
              <Link href="/india-to-uae" className="py-1.5 hover:text-gold-light">
                India → UAE Exports
              </Link>
              <Link href="/uae-to-india" className="py-1.5 hover:text-gold-light">
                UAE → India Imports
              </Link>
              <Link href="/brands" className="py-1.5 hover:text-gold-light">
                All Brands
              </Link>
              <div className="pl-4 flex flex-col gap-2 text-sm font-sans text-cream/80 border-l border-gold/30">
                {brandsData.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/brands/${b.slug}`}
                    className="py-1 hover:text-gold-light"
                  >
                    {b.name} — {b.directionLabel}
                  </Link>
                ))}
              </div>
              <Link href="/products" className="py-1.5 hover:text-gold-light">
                Product Catalog
              </Link>
              <Link href="/about" className="py-1.5 hover:text-gold-light">
                About Us
              </Link>
              <Link href="/contact" className="py-1.5 hover:text-gold-light">
                Contact & Enquiry
              </Link>
            </nav>

            <div className="mt-auto pt-6 border-t border-gold/20">
              <Link
                href="/checkout"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-gold text-emerald-deep font-semibold text-sm uppercase tracking-wider"
              >
                View Bag &amp; Checkout
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/70 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-cream rounded-2xl shadow-2xl border border-gold/30 overflow-hidden"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-3 px-5 py-4 border-b border-charcoal/10 bg-white"
              >
                <Search className="w-5 h-5 text-gold-dark shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search brands (SPICES, 1GM Gold Chain, Kajura, Perfumes) or products..."
                  className="w-full bg-transparent text-charcoal placeholder:text-charcoal/45 focus:outline-none text-sm sm:text-base"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1.5 rounded-full hover:bg-linen text-charcoal/60 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>

              <div className="p-5 max-h-[60vh] overflow-y-auto space-y-5">
                {!searchQuery.trim() ? (
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-charcoal/50 font-semibold mb-3">
                      Quick Explore
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["Spices", "1GM Gold Chain", "Kajura", "Perfumes", "Saffron", "Oud"].map(
                        (term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => setSearchQuery(term)}
                            className="px-3.5 py-1.5 rounded-full bg-white border border-charcoal/10 text-xs font-medium text-emerald-deep hover:border-gold transition-colors cursor-pointer"
                          >
                            {term}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                ) : (
                  <>
                    {filteredBrands.length > 0 && (
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold mb-2">
                          Brands
                        </p>
                        <div className="space-y-1.5">
                          {filteredBrands.map((b) => (
                            <Link
                              key={b.slug}
                              href={`/brands/${b.slug}`}
                              className="flex items-center justify-between p-2.5 rounded-xl bg-white hover:bg-linen transition-colors"
                            >
                              <div>
                                <p className="font-serif font-semibold text-emerald-deep">
                                  {b.name}
                                </p>
                                <p className="text-xs text-charcoal/60">
                                  {b.subtitle} • {b.directionLabel}
                                </p>
                              </div>
                              <ArrowRight className="w-4 h-4 text-gold-dark" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold mb-2">
                        Products ({filteredProducts.length})
                      </p>
                      {filteredProducts.length === 0 ? (
                        <p className="text-sm text-charcoal/60 py-2">
                          No matching sample products found. Try searching another term or browse the catalog.
                        </p>
                      ) : (
                        <div className="space-y-1.5">
                          {filteredProducts.map((p) => (
                            <Link
                              key={p.id}
                              href={`/products/${p.slug}`}
                              className="flex items-center justify-between p-2.5 rounded-xl bg-white hover:bg-linen transition-colors"
                            >
                              <div>
                                <p className="text-sm font-medium text-charcoal">
                                  {p.name}
                                </p>
                                <p className="text-xs text-charcoal/60">
                                  {p.brandName} • {p.directionLabel}
                                </p>
                              </div>
                              <span className="text-xs font-semibold text-gold-dark">
                                {p.samplePriceDisplay}
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
