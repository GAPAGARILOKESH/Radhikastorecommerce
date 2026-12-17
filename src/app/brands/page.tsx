import type { Metadata } from "next";
import { brandsData } from "@/data/brands";
import { BrandCard } from "@/components/BrandCard";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Our Brands | SPICES, 1GM Gold Chain, Kajura & Perfumes",
  description:
    "Discover the curated portfolio of luxury and heritage brands travelling between India and the United Arab Emirates.",
};

export default function BrandsDirectoryPage() {
  const indiaToUae = brandsData.filter((b) => b.direction === "india-to-uae");
  const uaeToIndia = brandsData.filter((b) => b.direction === "uae-to-india");

  return (
    <div className="pt-28 pb-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark mb-2">
            Brand Portfolio
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-emerald-deep">
            Curated Across Two Continents
          </h1>
          <p className="text-base text-charcoal/75 mt-4 leading-relaxed">
            Explore our four flagship partner brands—two bringing Indian
            heritage to the UAE, and two bringing Emirates luxury to
            India. All brand profiles display sample catalog details until final
            specifications are confirmed.
          </p>
        </Reveal>

        <section className="space-y-8">
          <Reveal>
            <div className="flex items-center gap-4">
              <h2 className="font-serif text-3xl font-semibold text-emerald-deep">
                India → UAE
              </h2>
              <div className="h-px flex-1 bg-gold/30" />
            </div>
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {indiaToUae.map((brand) => (
              <StaggerItem key={brand.slug}>
                <BrandCard brand={brand} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        <section className="space-y-8">
          <Reveal>
            <div className="flex items-center gap-4">
              <h2 className="font-serif text-3xl font-semibold text-emerald-deep">
                UAE → India
              </h2>
              <div className="h-px flex-1 bg-gold/30" />
            </div>
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {uaeToIndia.map((brand) => (
              <StaggerItem key={brand.slug}>
                <BrandCard brand={brand} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      </div>
    </div>
  );
}
