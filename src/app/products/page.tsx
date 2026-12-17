import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsCatalogClient } from "@/components/ProductsCatalogClient";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Product Catalog | India ⇄ UAE Curated Selections",
  description:
    "Browse curated sample products across SPICES, 1GM Gold Chain, Kajura, and Perfumes with filtering by shipping direction, brand, and category.",
};

export default function ProductsPage() {
  return (
    <div className="pt-28 pb-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark mb-2">
            International Catalog
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-emerald-deep">
            Curated Product Selections
          </h1>
          <p className="text-base text-charcoal/75 mt-3 leading-relaxed">
            Filter by shipping corridor, brand, or category. Add items to your
            Enquiry Selection or connect directly via WhatsApp for availability
            and custom quotes.
          </p>
        </Reveal>

        <Suspense
          fallback={
            <div className="py-20 text-center text-sm text-charcoal/60">
              Loading product catalog...
            </div>
          }
        >
          <ProductsCatalogClient />
        </Suspense>
      </div>
    </div>
  );
}
