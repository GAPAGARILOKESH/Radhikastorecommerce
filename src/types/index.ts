export type ShippingDirection = "india-to-uae" | "uae-to-india";

export interface BrandTestimonial {
  id: string;
  author: string;
  location: string;
  quote: string;
  isSample: boolean;
}

export interface Brand {
  slug: string;
  name: string;
  subtitle: string;
  direction: ShippingDirection;
  directionLabel: string;
  category: string;
  tagline: string;
  description: string;
  story: string;
  origin: string;
  destination: string;
  bannerImage: string;
  cardImage: string;
  gallery: string[];
  highlights: string[];
  collections: string[];
  testimonials: BrandTestimonial[];
  isSampleContent: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brandSlug: string;
  brandName: string;
  direction: ShippingDirection;
  directionLabel: string;
  category: string;
  collection: string;
  shortDescription: string;
  description: string;
  samplePriceDisplay: string;
  numericSamplePrice: number | null;
  unit: string;
  origin: string;
  images: string[];
  specs: { label: string; value: string }[];
  featured: boolean;
  inStockSample: boolean;
  isSampleContent: boolean;
}

export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  country: string;
  direction: ShippingDirection | "both";
  brand: string;
  product?: string;
  message: string;
}

export interface EnquiryResponse {
  success: boolean;
  referenceId?: string;
  message: string;
}
