export const siteConfig = {
  name: "RadhikaStarCommerce",
  legalName: "RadhikaStarCommerce Global Trading Co.",
  tagline: "Bringing Premium Brands Across Borders.",
  description:
    "Discover exceptional products travelling between India and the UAE, curated for quality, authenticity, and convenience.",
  url: "https://radhikastarcommerce.com",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "15550192834", // Configurable WhatsApp number (digits only)
  whatsappDisplay: "+1 (555) 019-2834",
  email: "concierge@radhikastarcommerce.com",
  phone: "+1 (555) 019-2834",
  offices: {
    uae: {
      city: "Ras Al Khaimah, UAE",
      label: "UAE Distribution Hub",
      address:
        "CWIP2443, Compass building - Al Hulaila, Al Hulaila Industrial Zone-FZ, Ras Al Khaimah, United Arab Emirates",
      hours: "Mon – Fri, 9:00 AM – 6:00 PM GST",
    },
    india: {
      city: "Mumbai & Kochi",
      label: "India Export & Sourcing Office",
      address: "Level 8, Ballard Estate Commerce House, Mumbai 400001 (Sample Address)",
      hours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
    },
  },
  social: {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
