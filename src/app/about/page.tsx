import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Globe2,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  AnimatedCounter,
  Reveal,
  RouteCorridorSvg,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us | Our India ⇄ UAE Trading Vision",
  description:
    "Learn about RadhikaStarCommerce's international trading vision, India-UAE business connection, ethical sourcing, and luxury customer experience.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Authenticity First",
    description:
      "Every partner brand is vetted for origin integrity, thoughtful packaging, and consistent presentation across borders.",
  },
  {
    icon: Compass,
    title: "Dual-Corridor Expertise",
    description:
      "Dedicated operational focus on India → UAE exports and UAE → India imports ensures clarity for retail and trade clients.",
  },
  {
    icon: HeartHandshake,
    title: "Concierge Relationships",
    description:
      "From personal gifting to boutique wholesale enquiries, we prioritize responsive, human-centered communication.",
  },
  {
    icon: Sparkles,
    title: "Elevated Presentation",
    description:
      "We believe international goods should arrive feeling celebratory—never ordinary.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative bg-emerald-deep text-cream py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/indian-spices.jpg"
            alt="RadhikaStarCommerce international India and UAE trade story"
            fill
            priority
            className="object-cover opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-emerald-deep/85 to-charcoal/95" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-dark border border-gold/35 text-xs uppercase tracking-[0.22em] text-gold-light">
              <Globe2 className="w-3.5 h-3.5" />
              <span>Our Story & Vision</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold leading-tight">
              Connecting Heritage & Modern Luxury Between{" "}
              <span className="italic text-gold-light font-normal">
                India and the UAE.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-cream/80 leading-relaxed">
              RadhikaStarCommerce was envisioned as a trusted international trade
              house dedicated to two vibrant markets—bringing India&rsquo;s
              cherished spices and 1GM Gold Chain craftsmanship to the UAE, and
              the Emirates&rsquo; finest Kajura dates and luxury Perfumes to
              India.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 max-w-2xl">
            <RouteCorridorSvg />
          </Reveal>
        </div>
      </section>

      {/* Story & Sourcing */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              The India–UAE Connection
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-emerald-deep leading-tight">
              Curated Sourcing, Seamless Logistics
            </h2>
            <p className="text-base text-charcoal/80 leading-relaxed">
              Cross-border shopping and wholesale sourcing often suffer from
              fragmented supply chains and inconsistent quality. Our model
              focuses exclusively on curated heritage categories across
              four flagship brands—<strong>SPICES</strong> and{" "}
              <strong>1GM Gold Chain</strong> travelling from India to the
              United Arab Emirates, and <strong>Kajura</strong> and{" "}
              <strong>Perfumes</strong> travelling from the UAE to India.
            </p>
            <p className="text-base text-charcoal/80 leading-relaxed">
              By concentrating on specialized India–UAE corridors rather
              than generic marketplaces, we maintain close relationships with
              artisans, spice growers, and perfumers, protect quality in
              transit, and offer direct concierge support for every enquiry.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/brands"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-deep text-cream text-xs font-semibold uppercase tracking-wider hover:bg-emerald-rich transition-colors btn-luxury"
              >
                <span>Explore Our Brands</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-emerald-deep/25 text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-linen transition-colors"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg">
              <Image
                src="/images/gold-chain.jpg"
                alt="India to UAE 1GM Gold Chain craftsmanship"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg mt-8">
              <Image
                src="/images/indian-spices.jpg"
                alt="Curated Indian and international spices"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Placeholder Statistics */}
      <section className="py-16 bg-emerald-deep text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-10 border-b border-gold/20 pb-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              Corridor Benchmarks
            </h2>
            <span className="text-xs uppercase tracking-[0.2em] text-gold-light">
              Placeholder Metrics (Sample Data)
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="font-serif text-4xl sm:text-5xl font-semibold text-gold-light">
                <AnimatedCounter value={4} />
              </p>
              <p className="text-sm text-cream/75 mt-1">Signature Brands</p>
            </div>
            <div>
              <p className="font-serif text-4xl sm:text-5xl font-semibold text-gold-light">
                <AnimatedCounter value={16} suffix="+" />
              </p>
              <p className="text-sm text-cream/75 mt-1">
                Sample Catalog SKUs
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl sm:text-5xl font-semibold text-gold-light">
                <AnimatedCounter value={2} />
              </p>
              <p className="text-sm text-cream/75 mt-1">
                Continental Trade Hubs
              </p>
            </div>
            <div>
              <p className="font-serif text-4xl sm:text-5xl font-semibold text-gold-light">
                <AnimatedCounter value={100} suffix="%" />
              </p>
              <p className="text-sm text-cream/75 mt-1">
                Concierge-Guided Enquiries
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-24 bg-linen/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark mb-2">
              Our Principles
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-emerald-deep">
              Values That Guide Every Shipment
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <StaggerItem key={v.title}>
                  <div className="h-full p-6 rounded-3xl bg-white border border-charcoal/8 shadow-xs space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-linen flex items-center justify-center text-emerald-deep">
                      <Icon className="w-5 h-5 text-gold-dark" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-emerald-deep">
                      {v.title}
                    </h3>
                    <p className="text-sm text-charcoal/70 leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
