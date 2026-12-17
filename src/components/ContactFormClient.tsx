"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  AlertCircle,
  Send,
  MessageCircle,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { brandsData } from "@/data/brands";
import { submitEnquiry } from "@/lib/api";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { ShippingDirection } from "@/types";

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const initialDirection =
    (searchParams.get("direction") as ShippingDirection | "both") ||
    "india-to-uae";
  const initialBrand = searchParams.get("brand") || "";
  const initialProduct = searchParams.get("product") || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("United Arab Emirates");
  const [direction, setDirection] = useState<ShippingDirection | "both">(
    initialDirection
  );
  const [brand, setBrand] = useState(initialBrand);
  const [product, setProduct] = useState(initialProduct);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    message: string;
    referenceId?: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessInfo(null);

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (phone.trim().length < 6) {
      setErrorMsg("Please enter a valid phone or WhatsApp number.");
      return;
    }
    if (message.trim().length < 8) {
      setErrorMsg("Please share a few details about your enquiry.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitEnquiry({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        country,
        direction,
        brand: brand || "General",
        product: product.trim() || undefined,
        message: message.trim(),
      });
      setSuccessInfo({
        message: res.message,
        referenceId: res.referenceId,
      });
      setMessage("");
      setProduct("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = buildWhatsAppUrl(
    `Hello RadhikaStarCommerce, I would like to enquire about ${
      brand || "your India ⇄ UAE brands"
    }${product ? ` (${product})` : ""}.`
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Form */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-charcoal/10 p-6 sm:p-10 shadow-[0_16px_50px_rgba(14,42,34,0.06)]">
        <h2 className="font-serif text-3xl font-semibold text-emerald-deep mb-2">
          Send a Trade or Product Enquiry
        </h2>
        <p className="text-sm text-charcoal/65 mb-8">
          Complete the form below for retail orders, gifting hampers, or
          wholesale distribution across India and the United Arab Emirates.
        </p>

        {errorMsg && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successInfo && (
          <div
            role="status"
            className="mb-6 p-5 rounded-2xl bg-emerald-deep text-cream text-sm space-y-1.5"
          >
            <div className="flex items-center gap-2 font-semibold text-gold-light">
              <CheckCircle2 className="w-4 h-4" />
              <span>Enquiry Received</span>
              {successInfo.referenceId && (
                <span className="ml-auto text-xs font-mono bg-white/10 px-2.5 py-0.5 rounded-full">
                  Ref: {successInfo.referenceId}
                </span>
              )}
            </div>
            <p className="text-cream/85">{successInfo.message}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+971 / +91 ..."
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                Country
              </label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold cursor-pointer"
              >
                <option value="United Arab Emirates">United Arab Emirates</option>
                <option value="India">India</option>
                <option value="Other">Other International</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                Shipping Direction
              </label>
              <select
                value={direction}
                onChange={(e) =>
                  setDirection(e.target.value as ShippingDirection | "both")
                }
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold cursor-pointer"
              >
                <option value="india-to-uae">India → UAE</option>
                <option value="uae-to-india">UAE → India</option>
                <option value="both">Both Corridors</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                Brand Selection
              </label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold cursor-pointer"
              >
                <option value="">Any / Multiple Brands</option>
                {brandsData.map((b) => (
                  <option key={b.slug} value={b.name}>
                    {b.name} ({b.directionLabel})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
              Product Enquiry (Optional)
            </label>
            <input
              type="text"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder="e.g., Kashmiri Saffron, 1GM Gold Chain, Kajura Dates, Oud Perfume..."
              className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
              Message & Quantity / Delivery Notes *
            </label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what you are looking for, destination city, or wholesale volume..."
              className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/12 text-sm focus:outline-none focus:border-gold resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-emerald-deep text-cream text-xs font-semibold uppercase tracking-wider hover:bg-emerald-rich transition-colors btn-luxury disabled:opacity-60 cursor-pointer"
          >
            <Send className="w-4 h-4 text-gold-light" />
            <span>{submitting ? "Submitting Enquiry..." : "Submit Enquiry"}</span>
          </button>
        </form>
      </div>

      {/* Direct Contact Channels */}
      <div className="lg:col-span-5 space-y-6">
        <div className="rounded-3xl bg-emerald-deep text-cream p-7 sm:p-8 space-y-5 shadow-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            Direct Concierge
          </p>
          <h3 className="font-serif text-3xl font-semibold">
            Prefer Instant Messaging?
          </h3>
          <p className="text-sm text-cream/80 leading-relaxed">
            Connect directly with our cross-border trade desk on WhatsApp for
            rapid product availability, sample requests, and shipping timelines.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gold text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors btn-luxury"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp ({siteConfig.whatsappDisplay})</span>
          </a>
        </div>

        <div className="rounded-3xl bg-white border border-charcoal/10 p-7 space-y-5">
          <h3 className="font-serif text-2xl font-semibold text-emerald-deep">
            Business Details (Configurable)
          </h3>
          <div className="space-y-4 text-sm text-charcoal/80">
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
              <div>
                <p className="text-xs uppercase tracking-wider text-charcoal/50 font-semibold">
                  Email
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-emerald-deep hover:underline"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
              <div>
                <p className="text-xs uppercase tracking-wider text-charcoal/50 font-semibold">
                  Phone / WhatsApp
                </p>
                <p className="font-medium text-emerald-deep">
                  {siteConfig.phone}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-charcoal/8 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-emerald-deep">
                    {siteConfig.offices.uae.label}
                  </p>
                  <p className="text-xs text-charcoal/65">
                    {siteConfig.offices.uae.address}
                  </p>
                  <p className="text-[11px] text-gold-dark mt-0.5">
                    {siteConfig.offices.uae.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-emerald-deep">
                    {siteConfig.offices.india.label}
                  </p>
                  <p className="text-xs text-charcoal/65">
                    {siteConfig.offices.india.address}
                  </p>
                  <p className="text-[11px] text-gold-dark mt-0.5">
                    {siteConfig.offices.india.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
