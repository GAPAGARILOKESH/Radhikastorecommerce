import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Globe2,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  Plane,
  PackageCheck,
} from "lucide-react";
import { getBrandsByDirection } from "@/data/brands";
import { getFeaturedProducts } from "@/data/products";
import { BrandCard } from "@/components/BrandCard";
import { ProductCard } from "@/components/ProductCard";
import {
  AnimatedCounter,
  Reveal,
  RouteCorridorSvg,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { buildWhatsAppUrl } from "@/config/site";

export default function HomePage() {
  const indiaToUaeBrands = getBrandsByDirection("india-to-uae");
  const uaeToIndiaBrands = getBrandsByDirection("uae-to-india");
  const featuredProducts = getFeaturedProducts();

  const whatsappHref = buildWhatsAppUrl(
    "Hello RadhikaStarCommerce, I would like to explore your India ⇄ UAE brands and place an enquiry."
  );

  return (
    <div className="flex flex-col">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-[96vh] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-emerald-deep text-cream">
        {/* Background Image with Editorial Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/indian-spices.jpg"
            alt="Luxury international trade between India and the UAE"
            fill
            priority
            className="object-cover object-center scale-105 opacity-45"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-emerald-deep/75 to-charcoal/95" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,162,83,0.18),transparent_55%)]" />
        </div>

        {/* Subtle Floating Decorative Orbs */}
        <div
          className="absolute top-32 right-12 w-64 h-64 rounded-full bg-gold/10 blur-3xl animate-float-slow pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-16 left-8 w-72 h-72 rounded-full bg-emerald-rich/40 blur-3xl animate-float-slow pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Reveal delay={0.05}>
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-dark border border-gold/35 text-xs uppercase tracking-[0.24em] text-gold-light">
                <Globe2 className="w-3.5 h-3.5" />
                <span>India ⇄ UAE Curated Trade</span>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.06] text-cream">
                Bringing Premium Brands{" "}
                <span className="italic text-gold-light font-normal">
                  Across Borders.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-base sm:text-lg text-cream/80 max-w-2xl mx-auto leading-relaxed font-light">
                Discover exceptional products travelling between India and the
                United Arab Emirates, curated for quality, authenticity, and
                convenience.
              </p>
            </Reveal>

            {/* Animated Trade Corridor Visual */}
            <Reveal delay={0.26} className="max-w-xl mx-auto pt-2">
              <RouteCorridorSvg />
            </Reveal>
          </div>

          {/* Two Prominent Interactive CTA Cards */}
          <div className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {/* India -> UAE Card */}
            <Reveal delay={0.3} direction="left">
              <Link
                href="/india-to-uae"
                className="group relative block rounded-3xl overflow-hidden border border-gold/35 bg-charcoal/60 shadow-[0_24px_60px_rgba(0,0,0,0.4)] hover:border-gold-light transition-all duration-500"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <Image
                    src="/images/gold-chain.jpg"
                    alt="India to UAE Spices and 1GM Gold Chain"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-transparent" />

                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full glass-dark border border-gold/30 text-[11px] font-semibold tracking-wider uppercase text-gold-light">
                    <span>IN</span>
                    <ArrowRight className="w-3 h-3" />
                    <span>UAE</span>
                  </div>

                  <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-gold-light font-semibold">
                        Heritage Spices &amp; 1GM Gold
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-cream mt-0.5">
                        India → UAE
                      </h2>
                      <p className="text-xs sm:text-sm text-cream/75 mt-1">
                        SPICES &bull; 1GM Gold Chain
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gold text-emerald-deep text-xs font-semibold uppercase tracking-wider group-hover:bg-gold-light transition-colors shrink-0 btn-luxury">
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>

            {/* UAE -> India Card */}
            <Reveal delay={0.35} direction="right">
              <Link
                href="/uae-to-india"
                className="group relative block rounded-3xl overflow-hidden border border-gold/35 bg-charcoal/60 shadow-[0_24px_60px_rgba(0,0,0,0.4)] hover:border-gold-light transition-all duration-500"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <Image
                    src="/images/uae-perfumes.jpg"
                    alt="UAE to India Kajura dates and Perfumes"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-transparent" />

                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full glass-dark border border-gold/30 text-[11px] font-semibold tracking-wider uppercase text-gold-light">
                    <span>UAE</span>
                    <ArrowRight className="w-3 h-3" />
                    <span>IN</span>
                  </div>

                  <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-gold-light font-semibold">
                        Emirates Dates &amp; Oud
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-cream mt-0.5">
                        UAE → India
                      </h2>
                      <p className="text-xs sm:text-sm text-cream/75 mt-1">
                        Kajura &bull; Perfumes
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gold text-emerald-deep text-xs font-semibold uppercase tracking-wider group-hover:bg-gold-light transition-colors shrink-0 btn-luxury">
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. INDIA -> UAE BRANDS SECTION */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark mb-2">
                  Shipping Direction 01 &bull; India → UAE
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-emerald-deep">
                  Indian Heritage for the UAE
                </h2>
                <p className="text-sm sm:text-base text-charcoal/70 mt-3 leading-relaxed">
                  Authentic single-origin Indian spices and 1 gram gold-plated
                  chains, curated and dispatched for customers and boutique
                  buyers across the United Arab Emirates.
                </p>
              </div>
              <Link
                href="/india-to-uae"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-emerald-deep/25 text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-emerald-deep hover:text-cream transition-colors shrink-0 self-start md:self-auto"
              >
                <span>View India → UAE</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {indiaToUaeBrands.map((brand) => (
              <StaggerItem key={brand.slug}>
                <BrandCard brand={brand} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. UAE -> INDIA BRANDS SECTION */}
      <section className="py-20 lg:py-28 bg-linen/70 border-y border-charcoal/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark mb-2">
                  Shipping Direction 02 &bull; UAE → India
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-emerald-deep">
                  Emirates Luxury Curated for India
                </h2>
                <p className="text-sm sm:text-base text-charcoal/70 mt-3 leading-relaxed">
                  Reserve UAE Kajura dates and authentic Arabian oud perfumes
                  sourced through our Dubai distribution hub for discerning
                  clients across India.
                </p>
              </div>
              <Link
                href="/uae-to-india"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-emerald-deep/25 text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-emerald-deep hover:text-cream transition-colors shrink-0 self-start md:self-auto"
              >
                <span>View UAE → India</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {uaeToIndiaBrands.map((brand) => (
              <StaggerItem key={brand.slug}>
                <BrandCard brand={brand} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS PREVIEW */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark mb-2">
                  Curated Sample Catalog
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-emerald-deep">
                  Signature Selections
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-deep text-cream text-xs font-semibold uppercase tracking-wider hover:bg-emerald-rich transition-colors btn-luxury self-start md:self-auto"
              >
                <span>Browse All Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. ABOUT / COMPANY STORY PREVIEW */}
      <section className="py-20 lg:py-28 bg-emerald-deep text-cream relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_bottom_left,rgba(198,162,83,0.35),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light">
                Our International Vision
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight">
                Two Nations. One{" "}
                <span className="italic text-gold-light font-normal">
                  Standard of Excellence.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-cream/80 leading-relaxed">
                RadhikaStarCommerce bridges heritage and luxury corridors between
                India and the UAE—specializing in SPICES, 1GM Gold Chain, Kajura,
                and Perfumes across our four flagship brands. Every brand is
                vetted for origin authenticity, careful preservation, and
                concierge-level fulfillment.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white/5 border border-gold/20">
                  <ShieldCheck className="w-5 h-5 text-gold-light mb-2" />
                  <p className="text-sm font-semibold">Vetted Sourcing</p>
                  <p className="text-xs text-cream/65 mt-1">
                    Direct brand & origin partnerships
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-gold/20">
                  <Plane className="w-5 h-5 text-gold-light mb-2" />
                  <p className="text-sm font-semibold">Dual Corridors</p>
                  <p className="text-xs text-cream/65 mt-1">
                    Dedicated India ⇄ UAE logistics
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-gold/20">
                  <PackageCheck className="w-5 h-5 text-gold-light mb-2" />
                  <p className="text-sm font-semibold">Concierge Care</p>
                  <p className="text-xs text-cream/65 mt-1">
                    Tailored retail & bulk enquiries
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors btn-luxury"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            {/* Animated Placeholder Stats */}
            <Reveal delay={0.15} className="lg:col-span-6">
              <div className="rounded-3xl bg-white/5 border border-gold/25 p-8 sm:p-10 space-y-6">
                <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                  <span className="text-xs uppercase tracking-[0.2em] text-gold-light font-semibold">
                    Trade Snapshot (Sample Metrics)
                  </span>
                  <Sparkles className="w-4 h-4 text-gold-light" />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="font-serif text-4xl sm:text-5xl font-semibold text-gold-light">
                      <AnimatedCounter value={4} />
                    </p>
                    <p className="text-xs sm:text-sm text-cream/75 mt-1">
                      Flagship Partner Brands
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-4xl sm:text-5xl font-semibold text-gold-light">
                      <AnimatedCounter value={2} />
                    </p>
                    <p className="text-xs sm:text-sm text-cream/75 mt-1">
                      Dedicated Trade Corridors
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-4xl sm:text-5xl font-semibold text-gold-light">
                      <AnimatedCounter value={50} suffix="+" />
                    </p>
                    <p className="text-xs sm:text-sm text-cream/75 mt-1">
                      Cities Served (Sample Target)
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-4xl sm:text-5xl font-semibold text-gold-light">
                      <AnimatedCounter value={24} suffix="h" />
                    </p>
                    <p className="text-xs sm:text-sm text-cream/75 mt-1">
                      Concierge Enquiry Response
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. CONCIERGE ENQUIRY CTA */}
      <section className="py-20 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-linen border border-gold/35 p-8 sm:p-14 text-center space-y-6 shadow-[0_20px_60px_rgba(14,42,34,0.06)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
                Private & Wholesale Enquiries
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-emerald-deep">
                Ready to Source Across Borders?
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 max-w-xl mx-auto leading-relaxed">
                Whether you are ordering a signature gift in the UAE, sourcing
                luxury items for India, or exploring distribution partnerships,
                our trade concierge is ready to assist.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-emerald-deep text-cream text-xs font-semibold uppercase tracking-wider hover:bg-emerald-rich transition-colors btn-luxury"
                >
                  <span>Submit Trade Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gold text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors btn-luxury"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
