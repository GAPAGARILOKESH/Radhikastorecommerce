import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Quote,
  Sparkles,
} from "lucide-react";
import { brandsData, getBrandBySlug } from "@/data/brands";
import { getProductsByBrand } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { BrandCard } from "@/components/BrandCard";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { buildWhatsAppUrl } from "@/config/site";

export async function generateStaticParams() {
  return brandsData.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) return { title: "Brand Not Found" };
  return {
    title: `${brand.name} — ${brand.subtitle} (${brand.directionLabel})`,
    description: brand.description,
  };
}

export default async function BrandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  const products = getProductsByBrand(brand.slug);
  const relatedBrands = brandsData.filter((b) => b.slug !== brand.slug).slice(0, 2);
  const whatsappHref = buildWhatsAppUrl(
    `Hello RadhikaStarCommerce, I would like to enquire about the ${brand.name} (${brand.directionLabel}) collection.`
  );

  return (
    <div className="pt-20">
      {/* Brand Banner */}
      <section className="relative bg-emerald-deep text-cream py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={brand.bannerImage}
            alt={brand.name}
            fill
            priority
            className="object-cover opacity-40"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-emerald-deep/80 to-charcoal/75" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={brand.direction === "india-to-uae" ? "/india-to-uae" : "/uae-to-india"}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-light hover:text-cream mb-8 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {brand.directionLabel}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <Reveal className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1 rounded-full bg-gold text-emerald-deep text-[11px] font-bold uppercase tracking-wider">
                  {brand.directionLabel}
                </span>
                <span className="px-3.5 py-1 rounded-full glass-dark border border-gold/30 text-gold-light text-[11px] uppercase tracking-wider">
                  {brand.category}
                </span>
                {brand.isSampleContent && (
                  <span className="px-3 py-1 rounded-full bg-white/10 text-cream/80 text-[10px] uppercase tracking-wider">
                    Sample Brand Content
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl border border-gold/50 bg-charcoal/60 flex items-center justify-center font-serif text-2xl font-bold text-gold-light shrink-0">
                  {brand.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h1 className="font-serif text-4xl sm:text-6xl font-semibold tracking-tight">
                    {brand.name}
                  </h1>
                  <p className="text-gold-light text-sm sm:text-base font-medium">
                    {brand.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-base sm:text-lg text-cream/85 max-w-2xl leading-relaxed">
                {brand.tagline}
              </p>
            </Reveal>

            <Reveal delay={0.15} className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href={`/contact?direction=${brand.direction}&brand=${encodeURIComponent(
                  brand.name
                )}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gold text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors btn-luxury"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-gold/40 text-cream text-xs font-semibold uppercase tracking-wider hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-light" />
                <span>WhatsApp Brand Desk</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Brand Story & Highlights */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Brand Introduction
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-emerald-deep">
              Crafted for {brand.destination}
            </h2>
            <p className="text-base text-charcoal/80 leading-relaxed">
              {brand.story}
            </p>

            <div className="pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55 mb-3">
                Collections
              </p>
              <div className="flex flex-wrap gap-2.5">
                {brand.collections.map((col) => (
                  <span
                    key={col}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-charcoal/10 text-xs font-medium text-emerald-deep"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
                    {col}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-charcoal/10 p-7 space-y-4 shadow-sm">
              <h3 className="font-serif text-2xl font-semibold text-emerald-deep">
                Key Highlights
              </h3>
              <ul className="space-y-3">
                {brand.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-charcoal/80">
                    <CheckCircle2 className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-charcoal/8 text-xs text-charcoal/60 flex justify-between">
                <span>Origin: {brand.origin}</span>
                <span>Corridor: {brand.directionLabel}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Product Collection Grid */}
      <section className="py-16 lg:py-24 bg-linen/60 border-y border-charcoal/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark mb-2">
              Sample Collection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-emerald-deep">
              {brand.name} Products ({products.length})
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 lg:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark mb-2">
              Visual Showcase
            </p>
            <h2 className="font-serif text-3xl font-semibold text-emerald-deep">
              Brand Gallery
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {brand.gallery.map((img, idx) => (
              <div
                key={`${img}-${idx}`}
                className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-linen border border-charcoal/8 group"
              >
                <Image
                  src={img}
                  alt={`${brand.name} gallery view ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Testimonials */}
      <section className="py-16 lg:py-20 bg-emerald-deep text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light mb-2">
              Client Perspectives (Sample)
            </p>
            <h2 className="font-serif text-3xl font-semibold">
              What Customers Say About {brand.name}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {brand.testimonials.map((t) => (
              <div
                key={t.id}
                className="p-7 rounded-3xl bg-white/5 border border-gold/25 space-y-4"
              >
                <Quote className="w-6 h-6 text-gold-light opacity-75" />
                <p className="text-sm sm:text-base text-cream/85 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="pt-2 text-xs text-gold-light font-medium">
                  {t.author} &bull; <span className="text-cream/60">{t.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Brands */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark mb-2">
                Continue Exploring
              </p>
              <h2 className="font-serif text-3xl font-semibold text-emerald-deep">
                Related Brands
              </h2>
            </div>
            <Link
              href="/brands"
              className="text-xs font-semibold uppercase tracking-wider text-emerald-deep hover:text-gold-dark inline-flex items-center gap-1.5"
            >
              All Brands <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {relatedBrands.map((b) => (
              <BrandCard key={b.slug} brand={b} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
