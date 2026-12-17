export const siteConfig = {
  name: "RadhikaStarCommerce",
  legalName: "RadhikaStarCommerce Global Trading Co.",
  tagline: "Bringing Premium Brands Across Borders.",
  description:
    "Discover exceptional products travelling between India and the UAE, curated for quality, authenticity, and convenience.",
  url: "https://radhikastarcommerce.com",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "971541393336", // Configurable WhatsApp number (digits only)
  whatsappDisplay: "+971 54 139 3336",
  email: "nagularadhika99@gmail.com",
  phone: "+971 54 139 3336",
  offices: {
    uae: {
      city: "Ajman, UAE",
      label: "UAE Distribution Hub",
      address:
        "B Block, Flat 1702, City Tower, Ajman, United Arab Emirates",
      hours: "Mon – Fri, 9:00 AM – 6:00 PM GST",
    },
    india: {
      city: "Ravulapalem, Andhra Pradesh",
      label: "India Export & Sourcing Office",
      address:
        "Sri Srinwasa Heights, 3rd Floor, F.No. 301, Kasamma Nagar, Ravulapalem, Dr. B.R. Ambedkar Konaseema, PIN: 533238, Andhra Pradesh, India",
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
