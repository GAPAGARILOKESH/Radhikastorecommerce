import { Product } from "@/types";

export const productsData: Product[] = [
  // SPICES (India -> UAE)
  {
    id: "spices-01",
    slug: "spices-kashmiri-reserve-saffron",
    name: "Kashmiri Reserve Saffron Threads",
    brandSlug: "spices",
    brandName: "SPICES",
    direction: "india-to-uae",
    directionLabel: "India → UAE",
    category: "Spices",
    collection: "Signature Saffron",
    shortDescription:
      "Sample Item: Deep crimson saffron filaments presented in an aroma-sealed glass & brass apothecary jar.",
    description:
      "Sample Product Description: Hand-harvested saffron strands curated for culinary brilliance, infusions, and celebratory dishes. Presented in UV-shielded glass with a brushed brass lid for UAE kitchens. All details are sample placeholders until verified specifications are added.",
    samplePriceDisplay: "Sample Est. AED 175",
    numericSamplePrice: 175,
    unit: "5g Reserve Jar (Sample)",
    origin: "Pampore, Kashmir (Sample)",
    images: ["/images/indian-spices.jpg", "/images/spices-bowls.jpg"],
    specs: [
      { label: "Origin", value: "Kashmir, India (Sample)" },
      { label: "Packaging", value: "Glass Apothecary Jar (Sample)" },
      { label: "Direction", value: "India → UAE" },
      { label: "Status", value: "Sample Catalog Item" },
    ],
    featured: true,
    inStockSample: true,
    isSampleContent: true,
  },
  {
    id: "spices-02",
    slug: "spices-malabar-green-cardamom",
    name: "Malabar Estate Green Cardamom",
    brandSlug: "spices",
    brandName: "SPICES",
    direction: "india-to-uae",
    directionLabel: "India → UAE",
    category: "Spices",
    collection: "Reserve Whole Spices",
    shortDescription:
      "Sample Item: Bold, fragrant green cardamom pods selected for tea, desserts, and spiced cuisine.",
    description:
      "Sample Product Description: Vibrant green whole cardamom pods with rich essential oil aroma, packaged to retain freshness during India-to-UAE transit. Placeholder listing pending final harvest specs.",
    samplePriceDisplay: "Sample Est. AED 95",
    numericSamplePrice: 95,
    unit: "150g Jar (Sample)",
    origin: "Idukki, Kerala (Sample)",
    images: ["/images/spices-bowls.jpg", "/images/indian-spices.jpg"],
    specs: [
      { label: "Origin", value: "Kerala, India (Sample)" },
      { label: "Grade", value: "Bold 8mm+ Sample" },
      { label: "Direction", value: "India → UAE" },
      { label: "Status", value: "Sample Catalog Item" },
    ],
    featured: true,
    inStockSample: true,
    isSampleContent: true,
  },
  {
    id: "spices-03",
    slug: "spices-tellicherry-black-pepper",
    name: "Tellicherry Reserve Black Peppercorns",
    brandSlug: "spices",
    brandName: "SPICES",
    direction: "india-to-uae",
    directionLabel: "India → UAE",
    category: "Spices",
    collection: "Reserve Whole Spices",
    shortDescription:
      "Sample Item: Sun-dried Malabar peppercorns with complex citrusy heat and woody warmth.",
    description:
      "Sample Product Description: Late-harvested whole peppercorns celebrated by chefs for balanced pungency and aromatic depth. Sample placeholder content.",
    samplePriceDisplay: "Sample Est. AED 80",
    numericSamplePrice: 80,
    unit: "200g Jar (Sample)",
    origin: "Malabar Coast, India (Sample)",
    images: ["/images/spice-sacks.jpg", "/images/indian-spices.jpg"],
    specs: [
      { label: "Origin", value: "Malabar, India (Sample)" },
      { label: "Form", value: "Whole Berries (Sample)" },
      { label: "Direction", value: "India → UAE" },
      { label: "Status", value: "Sample Catalog Item" },
    ],
    featured: false,
    inStockSample: true,
    isSampleContent: true,
  },

  // 1GM Gold Chain (India -> UAE)
  {
    id: "gold-01",
    slug: "1gm-gold-heritage-box-chain",
    name: "Heritage Micro-Plated 1GM Gold Box Chain",
    brandSlug: "1gm-gold-chain",
    brandName: "1GM Gold Chain",
    direction: "india-to-uae",
    directionLabel: "India → UAE",
    category: "1GM Gold Chain",
    collection: "Heritage Box Chains",
    shortDescription:
      "Sample Item: Classic 22-inch Indian 1 gram gold-plated box chain with traditional hook clasp.",
    description:
      "Sample Product Description: Expertly crafted in India with a lustrous 1 gram gold micro-plated finish, designed for everyday elegance and festive wear in the UAE. Presented in a velvet-lined keepsake box. Sample placeholder content.",
    samplePriceDisplay: "Sample Est. AED 145",
    numericSamplePrice: 145,
    unit: "22-inch Chain (Sample)",
    origin: "Coimbatore, India (Sample)",
    images: ["/images/gold-chain.jpg"],
    specs: [
      { label: "Origin", value: "India (Sample)" },
      { label: "Finish", value: "1GM Gold Micro-Plated (Sample)" },
      { label: "Length", value: "22 Inches (Sample)" },
      { label: "Direction", value: "India → UAE" },
    ],
    featured: true,
    inStockSample: true,
    isSampleContent: true,
  },
  {
    id: "gold-02",
    slug: "1gm-gold-royal-rope-chain",
    name: "Royal Twisted Rope 1GM Gold Chain",
    brandSlug: "1gm-gold-chain",
    brandName: "1GM Gold Chain",
    direction: "india-to-uae",
    directionLabel: "India → UAE",
    category: "1GM Gold Chain",
    collection: "Festive Rope Chains",
    shortDescription:
      "Sample Item: Hand-braided rope-link 1 gram gold chain with anti-tarnish protective lacquer.",
    description:
      "Sample Product Description: A bold, reflective twisted rope chain offering the radiance of solid gold at accessible value for UAE shoppers and gifting. Placeholder listing pending final catalog specs.",
    samplePriceDisplay: "Sample Est. AED 185",
    numericSamplePrice: 185,
    unit: "24-inch Chain (Sample)",
    origin: "Mumbai, India (Sample)",
    images: ["/images/gold-rope-chain.jpg"],
    specs: [
      { label: "Origin", value: "Mumbai, India (Sample)" },
      { label: "Finish", value: "1GM Gold Micro-Plated (Sample)" },
      { label: "Length", value: "24 Inches (Sample)" },
      { label: "Direction", value: "India → UAE" },
    ],
    featured: true,
    inStockSample: true,
    isSampleContent: true,
  },
  {
    id: "gold-03",
    slug: "1gm-gold-temple-link-necklace",
    name: "Temple Filigree 1GM Gold Link Chain",
    brandSlug: "1gm-gold-chain",
    brandName: "1GM Gold Chain",
    direction: "india-to-uae",
    directionLabel: "India → UAE",
    category: "1GM Gold Chain",
    collection: "Temple Link Editions",
    shortDescription:
      "Sample Item: Intricate floral and leaf-link 1 gram gold chain crafted for weddings and festive gifting.",
    description:
      "Sample Product Description: Inspired by South Indian temple jewelry motifs, this statement chain pairs fine filigree links with durable 1 gram gold plating. Sample placeholder listing.",
    samplePriceDisplay: "Sample Est. AED 220",
    numericSamplePrice: 220,
    unit: "20-inch Chain (Sample)",
    origin: "Coimbatore, India (Sample)",
    images: ["/images/gold-temple-chain.jpg"],
    specs: [
      { label: "Origin", value: "India (Sample)" },
      { label: "Style", value: "Temple Filigree Link (Sample)" },
      { label: "Direction", value: "India → UAE" },
      { label: "Status", value: "Sample Catalog Item" },
    ],
    featured: false,
    inStockSample: true,
    isSampleContent: true,
  },

  // Kajura (UAE -> India)
  {
    id: "kajura-01",
    slug: "kajura-royal-medjool-reserve",
    name: "Royal Emirates Medjool Kajura Box",
    brandSlug: "kajura",
    brandName: "Kajura",
    direction: "uae-to-india",
    directionLabel: "UAE → India",
    category: "Kajura",
    collection: "Royal Medjool Reserve",
    shortDescription:
      "Sample Item: Jumbo, caramel-soft UAE Medjool dates arranged in a brushed-brass keepsake box.",
    description:
      "Sample Product Description: Hand-graded jumbo Medjool dates harvested in the UAE, prized for their rich natural sweetness and velvety texture. Shipped in climate-protected packaging to India. Sample placeholder content.",
    samplePriceDisplay: "Sample Est. ₹3,200",
    numericSamplePrice: 3200,
    unit: "1kg Gift Box (Sample)",
    origin: "Al Ain, UAE (Sample)",
    images: ["/images/kajura-dates.jpg"],
    specs: [
      { label: "Origin", value: "Al Ain, UAE (Sample)" },
      { label: "Variety", value: "Jumbo Medjool (Sample)" },
      { label: "Weight", value: "1kg Keepsake Box (Sample)" },
      { label: "Direction", value: "UAE → India" },
    ],
    featured: true,
    inStockSample: true,
    isSampleContent: true,
  },
  {
    id: "kajura-02",
    slug: "kajura-almond-saffron-stuffed",
    name: "Almond & Saffron Stuffed Kajura Assortment",
    brandSlug: "kajura",
    brandName: "Kajura",
    direction: "uae-to-india",
    directionLabel: "UAE → India",
    category: "Kajura",
    collection: "Nut-Stuffed Kajura",
    shortDescription:
      "Sample Item: Emirati Khajoor dates filled with roasted almonds and garnished with saffron strands.",
    description:
      "Sample Product Description: A luxurious festive assortment pairing plump UAE dates with whole roasted almonds and aromatic saffron, curated for weddings and corporate gifting in India. Sample placeholder.",
    samplePriceDisplay: "Sample Est. ₹2,650",
    numericSamplePrice: 2650,
    unit: "750g Brass Box (Sample)",
    origin: "Liwa Oasis, UAE (Sample)",
    images: ["/images/kajura-stuffed.jpg"],
    specs: [
      { label: "Origin", value: "UAE (Sample)" },
      { label: "Filling", value: "Roasted Almond & Saffron (Sample)" },
      { label: "Direction", value: "UAE → India" },
      { label: "Status", value: "Sample Catalog Item" },
    ],
    featured: true,
    inStockSample: true,
    isSampleContent: true,
  },
  {
    id: "kajura-03",
    slug: "kajura-khalas-oasis-coffret",
    name: "Khalas Oasis Heritage Kajura Coffret",
    brandSlug: "kajura",
    brandName: "Kajura",
    direction: "uae-to-india",
    directionLabel: "UAE → India",
    category: "Kajura",
    collection: "Festive Gift Coffrets",
    shortDescription:
      "Sample Item: Golden-amber Khalas dates from UAE oasis groves, vacuum-sealed for peak freshness.",
    description:
      "Sample Product Description: Celebrated across the Emirates for their honeyed flavor and tender bite, these Khalas dates are packed for direct UAE-to-India delivery. Sample placeholder.",
    samplePriceDisplay: "Sample Est. ₹1,950",
    numericSamplePrice: 1950,
    unit: "500g Gift Box (Sample)",
    origin: "UAE (Sample)",
    images: ["/images/kajura-khalas.jpg"],
    specs: [
      { label: "Origin", value: "UAE (Sample)" },
      { label: "Variety", value: "Khalas Dates (Sample)" },
      { label: "Direction", value: "UAE → India" },
      { label: "Status", value: "Sample Catalog Item" },
    ],
    featured: false,
    inStockSample: true,
    isSampleContent: true,
  },

  // Perfumes (UAE -> India)
  {
    id: "perfumes-01",
    slug: "perfumes-royal-oud-extrait",
    name: "Royal Dubai Oud Extrait de Parfum",
    brandSlug: "perfumes",
    brandName: "Perfumes",
    direction: "uae-to-india",
    directionLabel: "UAE → India",
    category: "Perfumes",
    collection: "Royal Oud Extrait",
    shortDescription:
      "Sample Item: Aged agarwood, warm amber, and smoky saffron in a faceted crystal & gold bottle.",
    description:
      "Sample Product Description: A signature Emirati fragrance crafted in Dubai with rich oud wood, Damascus rose, and golden amber for exceptional longevity in Indian climates. Sample placeholder listing.",
    samplePriceDisplay: "Sample Est. ₹7,800",
    numericSamplePrice: 7800,
    unit: "100ml Crystal Flacon (Sample)",
    origin: "Dubai, UAE (Sample)",
    images: ["/images/perfumes-oud-single.jpg"],
    specs: [
      { label: "Origin", value: "Dubai, UAE (Sample)" },
      { label: "Concentration", value: "Extrait de Parfum (Sample)" },
      { label: "Volume", value: "100ml (Sample)" },
      { label: "Direction", value: "UAE → India" },
    ],
    featured: true,
    inStockSample: true,
    isSampleContent: true,
  },
  {
    id: "perfumes-02",
    slug: "perfumes-amber-rose-attar",
    name: "Desert Amber & Rose Concentrated Attar",
    brandSlug: "perfumes",
    brandName: "Perfumes",
    direction: "uae-to-india",
    directionLabel: "UAE → India",
    category: "Perfumes",
    collection: "Dubai Amber & Rose",
    shortDescription:
      "Sample Item: Alcohol-free concentrated perfume oil blending Taif rose, white musk, and sandalwood.",
    description:
      "Sample Product Description: Traditional Arabian attar housed in an ornate filigree gold-capped crystal bottle, offering a soft, enduring skin scent. Sample placeholder.",
    samplePriceDisplay: "Sample Est. ₹4,900",
    numericSamplePrice: 4900,
    unit: "24ml Crystal Attar (Sample)",
    origin: "Dubai, UAE (Sample)",
    images: ["/images/perfumes-attar.jpg"],
    specs: [
      { label: "Origin", value: "Dubai, UAE (Sample)" },
      { label: "Type", value: "Alcohol-Free Attar Oil (Sample)" },
      { label: "Direction", value: "UAE → India" },
      { label: "Status", value: "Sample Catalog Item" },
    ],
    featured: true,
    inStockSample: true,
    isSampleContent: true,
  },
  {
    id: "perfumes-03",
    slug: "perfumes-velvet-musk-coffret",
    name: "Emirates Velvet Musk & Oud Trio",
    brandSlug: "perfumes",
    brandName: "Perfumes",
    direction: "uae-to-india",
    directionLabel: "UAE → India",
    category: "Perfumes",
    collection: "Discovery Gift Sets",
    shortDescription:
      "Sample Item: Three-bottle luxury UAE fragrance gift set featuring Oud, Amber, and White Musk.",
    description:
      "Sample Product Description: An opulent discovery coffret curated in Dubai for luxury gifting and personal layering across India. Sample placeholder content.",
    samplePriceDisplay: "Sample Est. ₹9,500",
    numericSamplePrice: 9500,
    unit: "3 × 30ml Gift Set (Sample)",
    origin: "Dubai, UAE (Sample)",
    images: ["/images/uae-perfumes.jpg"],
    specs: [
      { label: "Origin", value: "Dubai, UAE (Sample)" },
      { label: "Contents", value: "3 × 30ml Flacons (Sample)" },
      { label: "Direction", value: "UAE → India" },
      { label: "Status", value: "Sample Catalog Item" },
    ],
    featured: false,
    inStockSample: true,
    isSampleContent: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return productsData.find((p) => p.slug === slug);
}

export function getProductsByBrand(brandSlug: string): Product[] {
  return productsData.filter((p) => p.brandSlug === brandSlug);
}

export function getProductsByDirection(
  direction: "india-to-uae" | "uae-to-india"
): Product[] {
  return productsData.filter((p) => p.direction === direction);
}

export function getFeaturedProducts(): Product[] {
  return productsData.filter((p) => p.featured);
}
