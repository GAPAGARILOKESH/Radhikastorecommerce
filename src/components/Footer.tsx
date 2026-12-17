import Link from "next/link";
import { Globe2, Mail, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { brandsData } from "@/data/brands";

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello RadhikaStarCommerce, I would like to enquire about your India ⇄ UAE products."
  );

  return (
    <footer className="bg-emerald-deep text-cream relative overflow-hidden">
      <div className="gold-divider opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-gold/50 bg-emerald-rich flex items-center justify-center text-gold-light">
                <Globe2 className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <div>
                <p className="font-serif text-lg tracking-[0.06em] text-cream font-semibold">
                  {siteConfig.name}
                </p>
                <p className="text-[9px] tracking-[0.18em] uppercase text-gold-light">
                  International Trade House
                </p>
              </div>
            </Link>
            <p className="text-sm text-cream/75 leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Concierge</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/35 text-cream text-xs font-medium hover:bg-white/5 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-gold-light" />
                <span>Email Us</span>
              </a>
            </div>
          </div>

          {/* Corridors & Brands */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Corridors
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/75">
              <li>
                <Link href="/india-to-uae" className="hover:text-gold-light transition-colors">
                  India → UAE
                </Link>
              </li>
              <li>
                <Link href="/uae-to-india" className="hover:text-gold-light transition-colors">
                  UAE → India
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-gold-light transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/brands" className="hover:text-gold-light transition-colors">
                  Brand Directory
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Featured Brands
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/75">
              {brandsData.map((brand) => (
                <li key={brand.slug}>
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="inline-flex items-center gap-1.5 hover:text-gold-light transition-colors"
                  >
                    <span>{brand.name}</span>
                    <span className="text-[11px] text-cream/45">
                      ({brand.directionLabel})
                    </span>
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Trade Hubs (Sample)
            </h3>
            <div className="space-y-3 text-xs text-cream/75 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-cream">
                    {siteConfig.offices.uae.city}
                  </p>
                  <p>{siteConfig.offices.uae.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-cream">
                    {siteConfig.offices.india.city}
                  </p>
                  <p>{siteConfig.offices.india.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-gold/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/55">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. Sample storefront showcase.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-gold-light transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-gold-light transition-colors">
              Enquiry & Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
