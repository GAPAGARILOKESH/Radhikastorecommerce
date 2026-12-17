"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  MessageCircle,
  Plus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Product } from "@/types";
import { buildWhatsAppUrl } from "@/config/site";
import { useEnquiry } from "@/context/EnquiryContext";

export function ProductDetailClient({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem, items } = useEnquiry();
  const inBag = items.some((i) => i.product.id === product.id);

  const whatsappHref = buildWhatsAppUrl(
    `Hello RadhikaStarCommerce, I would like to enquire about "${product.name}" (${product.brandName} • ${product.directionLabel}).`
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Gallery */}
      <div className="lg:col-span-6 space-y-4">
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-linen border border-charcoal/10 shadow-lg">
          <Image
            src={product.images[selectedImage]}
            alt={product.name}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="px-3.5 py-1 rounded-full bg-cream/95 text-emerald-deep text-xs font-semibold uppercase tracking-wider">
              {product.directionLabel}
            </span>
          </div>
        </div>

        {product.images.length > 1 && (
          <div className="flex gap-3">
            {product.images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setSelectedImage(idx)}
                className={`relative w-24 h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  selectedImage === idx
                    ? "border-gold-dark shadow-md"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="lg:col-span-6 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            <Link href={`/brands/${product.brandSlug}`} className="hover:underline">
              {product.brandName}
            </Link>
            <span>&bull;</span>
            <span className="text-charcoal/55">{product.collection}</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-emerald-deep leading-tight">
            {product.name}
          </h1>
          <p className="text-sm text-charcoal/60 pt-1">
            {product.unit} &bull; {product.origin}
          </p>
        </div>

        <p className="text-base text-charcoal/80 leading-relaxed">
          {product.description}
        </p>

        {/* Specs / Details */}
        <div className="rounded-2xl bg-white border border-charcoal/10 p-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Product Details</span>
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {product.specs.map((spec) => (
              <div key={spec.label} className="bg-cream/70 rounded-xl p-3">
                <dt className="text-[11px] uppercase tracking-wider text-charcoal/55">
                  {spec.label}
                </dt>
                <dd className="font-medium text-emerald-deep mt-0.5">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* CTAs */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => addItem(product, true)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-deep text-cream text-xs font-semibold uppercase tracking-wider hover:bg-emerald-rich transition-colors btn-luxury cursor-pointer"
            >
              {inBag ? (
                <>
                  <Check className="w-4 h-4 text-gold-light" />
                  <span>Added to Enquiry</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 text-gold-light" />
                  <span>Add to Enquiry</span>
                </>
              )}
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gold text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-gold-light transition-colors btn-luxury"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>

          <Link
            href={`/contact?direction=${product.direction}&brand=${encodeURIComponent(
              product.brandName
            )}&product=${encodeURIComponent(product.name)}`}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-emerald-deep/25 text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-linen transition-colors"
          >
            <span>Enquire via Contact Form</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="flex items-start gap-2.5 text-xs text-charcoal/60 pt-2">
          <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
          <p>
            Contact our India ⇄ UAE trade desk for availability, specifications,
            and wholesale or retail enquiry details.
          </p>
        </div>
      </div>
    </div>
  );
}
