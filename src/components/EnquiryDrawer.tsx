"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Trash2, Plus, Minus, MessageCircle, ArrowRight, ShoppingBag } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { buildWhatsAppUrl } from "@/config/site";

export function EnquiryDrawer() {
  const {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    removeItem,
    updateQuantity,
    clearItems,
  } = useEnquiry();

  const whatsappSummary = items
    .map(
      (item) =>
        `• ${item.product.name} (${item.product.brandName}, ${item.product.directionLabel}) x ${item.quantity}`
    )
    .join("\n");

  const whatsappHref = buildWhatsAppUrl(
    `Hello RadhikaStarCommerce, I would like to enquire about the following items:\n${whatsappSummary}`
  );

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-cream border-l border-charcoal/10 shadow-2xl flex flex-col"
            aria-label="Enquiry Selection"
          >
            <div className="px-6 py-5 bg-white border-b border-charcoal/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-emerald-deep" />
                <div>
                  <h2 className="font-serif text-xl font-semibold text-emerald-deep">
                    Enquiry Selection
                  </h2>
                  <p className="text-[11px] text-charcoal/60">
                    Curate items for a unified trade or product enquiry
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close enquiry drawer"
                className="p-2 rounded-full hover:bg-linen text-charcoal/70 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-16 px-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-linen flex items-center justify-center text-gold-dark mb-4">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <p className="font-serif text-xl text-emerald-deep mb-2">
                    Your enquiry selection is empty
                  </p>
                  <p className="text-sm text-charcoal/65 mb-6">
                    Browse our India → UAE and UAE → India brands to add products for an enquiry.
                  </p>
                  <Link
                    href="/products"
                    onClick={() => setIsDrawerOpen(false)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-deep text-cream text-xs font-semibold uppercase tracking-wider hover:bg-emerald-rich transition-colors"
                  >
                    Explore Catalog <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-charcoal/8 shadow-xs"
                  >
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-linen">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                        {product.brandName} • {product.directionLabel}
                      </p>
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={() => setIsDrawerOpen(false)}
                        className="font-serif text-base font-semibold text-emerald-deep hover:underline line-clamp-1"
                      >
                        {product.name}
                      </Link>
                      <p className="text-xs text-charcoal/60 mt-0.5">
                        {product.unit}
                      </p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-2 py-0.5 bg-cream">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            aria-label="Decrease quantity"
                            className="p-0.5 text-charcoal/70 hover:text-emerald-deep cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold w-4 text-center">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label="Increase quantity"
                            className="p-0.5 text-charcoal/70 hover:text-emerald-deep cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          aria-label="Remove item"
                          className="text-charcoal/45 hover:text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-charcoal/10 space-y-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-emerald-deep text-cream text-xs font-semibold uppercase tracking-wider hover:bg-emerald-rich transition-colors btn-luxury"
                >
                  <MessageCircle className="w-4 h-4 text-gold-light" />
                  <span>Enquire via WhatsApp</span>
                </a>
                <div className="flex gap-2">
                  <Link
                    href={`/contact?product=${encodeURIComponent(
                      items.map((i) => `${i.product.name} (x${i.quantity})`).join(", ")
                    )}`}
                    onClick={() => setIsDrawerOpen(false)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full border border-emerald-deep/25 text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-linen transition-colors"
                  >
                    <span>Email Form</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={clearItems}
                    className="px-4 py-2.5 rounded-full border border-charcoal/15 text-charcoal/65 text-xs font-medium hover:bg-linen transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
