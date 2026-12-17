"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Brand } from "@/types";

export function BrandCard({ brand }: { brand: Brand }) {
  return (
    <article className="group relative bg-white rounded-3xl overflow-hidden border border-charcoal/8 shadow-[0_12px_40px_rgba(14,42,34,0.06)] hover:shadow-[0_24px_60px_rgba(14,42,34,0.14)] transition-all duration-500 flex flex-col">
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-emerald-deep">
        <Image
          src={brand.cardImage}
          alt={`${brand.name} — ${brand.subtitle}`}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-cream/90 backdrop-blur-md text-emerald-deep text-[11px] font-semibold uppercase tracking-wider">
            {brand.directionLabel}
          </span>
          {brand.isSampleContent && (
            <span className="px-2.5 py-1 rounded-full bg-charcoal/70 backdrop-blur-md text-gold-light text-[10px] font-medium uppercase tracking-wider border border-gold/30">
              Sample Profile
            </span>
          )}
        </div>

        <div className="absolute bottom-4 left-5 right-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-light font-medium">
            {brand.category}
          </p>
          <h3 className="font-serif text-3xl font-semibold text-cream mt-0.5">
            {brand.name}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <p className="text-sm font-medium text-emerald-deep flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-gold-dark shrink-0" />
            <span>{brand.subtitle}</span>
          </p>
          <p className="text-sm text-charcoal/75 leading-relaxed">
            {brand.description}
          </p>
        </div>

        <div className="pt-4 border-t border-charcoal/8 flex items-center justify-between gap-4">
          <span className="text-xs text-charcoal/55">
            Origin: {brand.origin}
          </span>
          <Link
            href={`/brands/${brand.slug}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-deep text-cream text-xs font-semibold uppercase tracking-wider hover:bg-emerald-rich transition-colors btn-luxury shrink-0"
          >
            <span>Explore Brand</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
