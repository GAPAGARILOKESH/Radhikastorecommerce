import type { Metadata } from "next";
import { DirectionPageContent } from "@/components/DirectionPageContent";

export const metadata: Metadata = {
  title: "India → UAE Spices & 1GM Gold Chain | SPICES & 1GM Gold Chain",
  description:
    "Explore authentic Indian spices and 1GM Gold Chain brands curated for customers in the United Arab Emirates, featuring SPICES and 1GM Gold Chain.",
};

export default function IndiaToUaePage() {
  return (
    <DirectionPageContent
      direction="india-to-uae"
      eyebrow="Corridor 01 • India → UAE"
      title="India to UAE"
      subtitle="Bringing India's finest single-origin whole spices and 1 gram gold-plated chains directly to households, boutiques, and collectors across the United Arab Emirates."
      heroImage="/images/indian-spices.jpg"
      highlights={[
        "SPICES single-origin Indian spices & saffron (Sample)",
        "1GM Gold Chain heritage micro-plated jewelry (Sample)",
        "Aroma-sealed & velvet-protected export packaging",
        "Retail, festive gifting & wholesale UAE enquiries",
      ]}
      oppositeHref="/uae-to-india"
      oppositeLabel="UAE → India"
    />
  );
}
