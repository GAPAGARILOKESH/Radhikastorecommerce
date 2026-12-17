"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MessageCircle, Plus, Check } from "lucide-react";
import { Product } from "@/types";
import { buildWhatsAppUrl } from "@/config/site";
import { useEnquiry } from "@/context/EnquiryContext";

export function ProductCard({ product }: { product: Product }) {
  const { addItem, items } = useEnquiry();
  const inBag = items.some((i) => i.product.id === product.id);

  const whatsappHref = buildWhatsAppUrl(
    `Hello RadhikaStarCommerce, I am interested in "${product.name}" (${product.brandName} • ${product.directionLabel}). Could you share details and availability?`
  );

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-charcoal/8 shadow-[0_8px_30px_rgba(14,42,34,0.05)] hover:shadow-[0_20px_50px_rgba(14,42,34,0.12)] transition-all duration-500 flex flex-col">
      {/* Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] overflow-hidden bg-linen block"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full bg-cream/92 backdrop-blur-xs text-emerald-deep text-[10px] font-semibold uppercase tracking-wider">
            {product.directionLabel}
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-gold-dark font-semibold">
            <span>{product.brandName}</span>
            <span className="text-charcoal/50 font-normal normal-case tracking-normal">
              {product.category}
            </span>
          </div>

          <Link href={`/products/${product.slug}`} className="block mt-1.5 group/title">
            <h3 className="font-serif text-xl font-semibold text-emerald-deep group-hover/title:text-gold-dark transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-charcoal/70 mt-1.5 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-charcoal/8 space-y-3">
          <div className="flex items-center justify-between text-[11px] text-charcoal/55">
            <span>{product.unit}</span>
            <span>{product.origin}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => addItem(product, true)}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                inBag
                  ? "bg-linen text-emerald-deep border border-emerald-deep/20"
                  : "bg-emerald-deep text-cream hover:bg-emerald-rich"
              }`}
            >
              {inBag ? (
                <>
                  <Check className="w-3.5 h-3.5 text-gold-dark" />
                  <span>In Enquiry</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 text-gold-light" />
                  <span>Enquire</span>
                </>
              )}
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp enquiry for ${product.name}`}
              title="WhatsApp Enquiry"
              className="p-2 rounded-full border border-gold/40 text-emerald-deep hover:bg-gold/15 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-gold-dark" />
            </a>

            <Link
              href={`/products/${product.slug}`}
              aria-label={`View details for ${product.name}`}
              title="Details"
              className="inline-flex items-center gap-1 py-2 px-3 rounded-full border border-charcoal/12 text-charcoal/80 hover:text-emerald-deep hover:border-emerald-deep/30 text-[11px] font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
