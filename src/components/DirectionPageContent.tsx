import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Globe2, MessageCircle } from "lucide-react";
import { getBrandsByDirection } from "@/data/brands";
import { getProductsByDirection } from "@/data/products";
import { BrandCard } from "@/components/BrandCard";
import { ProductCard } from "@/components/ProductCard";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { buildWhatsAppUrl } from "@/config/site";
import { ShippingDirection } from "@/types";

interface DirectionPageContentProps {
  direction: ShippingDirection;
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  highlights: string[];
  oppositeHref: string;
  oppositeLabel: string;
}

export function DirectionPageContent({
  direction,
  eyebrow,
  title,
  subtitle,
  heroImage,
  highlights,
  oppositeHref,
  oppositeLabel,
}: DirectionPageContentProps) {
  const brands = getBrandsByDirection(direction);
  const products = getProductsByDirection(direction);
  const whatsappHref = buildWhatsAppUrl(
    `Hello RadhikaStarCommerce, I would like to enquire about ${title} products.`
  );

  return (
    <div className="pt-20">
      {/* Banner */}
      <section className="relative bg-emerald-deep text-cream py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt={title}
            fill
            priority
            className="object-cover opacity-40"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-emerald-deep/85 to-charcoal/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-dark border border-gold/35 text-xs uppercase tracking-[0.22em] text-gold-light">
              <Globe2 className="w-3.5 h-3.5" />
              <span>{eyebrow}</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold leading-tight">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-cream/80 leading-relaxed">
              {subtitle}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-xs sm:text-sm text-cream/85"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold-light shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <Link
                href={`/contact?direction=${direction}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors btn-luxury"
              >
                <span>Enquire for This Corridor</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/40 text-cream text-xs font-semibold uppercase tracking-wider hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-light" />
                <span>WhatsApp Desk</span>
              </a>
              <Link
                href={oppositeHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-gold-light text-xs font-medium hover:underline"
              >
                <span>Switch to {oppositeLabel}</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Brands in this Corridor */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark mb-2">
              Curated Brands
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-emerald-deep">
              Featured Brands ({brands.length})
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {brands.map((brand) => (
              <StaggerItem key={brand.slug}>
                <BrandCard brand={brand} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Products in this Corridor */}
      <section className="py-16 lg:py-24 bg-linen/60 border-t border-charcoal/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark mb-2">
                Sample Catalog
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-emerald-deep">
                Available Selections ({products.length})
              </h2>
            </div>
            <Link
              href={`/products?direction=${direction}`}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-deep hover:text-gold-dark"
            >
              <span>Filter in Full Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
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
    </div>
  );
}
