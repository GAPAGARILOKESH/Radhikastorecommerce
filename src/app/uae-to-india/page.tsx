import type { Metadata } from "next";
import { DirectionPageContent } from "@/components/DirectionPageContent";

export const metadata: Metadata = {
  title: "UAE → India Kajura & Perfumes | Kajura & Perfumes",
  description:
    "Explore curated UAE-sourced Kajura dates and luxury Arabian Perfumes for India, featuring Kajura and Perfumes.",
};

export default function UaeToIndiaPage() {
  return (
    <DirectionPageContent
      direction="uae-to-india"
      eyebrow="Corridor 02 • UAE → India"
      title="UAE to India"
      subtitle="Curating reserve Emirates Kajura dates and luxury Arabian oud perfumes from the UAE for discerning households and gifting in India."
      heroImage="/images/uae-perfumes.jpg"
      highlights={[
        "Kajura reserve Emirates Medjool & Khalas dates (Sample)",
        "Perfumes authentic Dubai oud & attar fragrances (Sample)",
        "Climate-conscious air transit to Indian cities",
        "Private client & corporate gift coffret enquiries",
      ]}
      oppositeHref="/india-to-uae"
      oppositeLabel="India → UAE"
    />
  );
}
