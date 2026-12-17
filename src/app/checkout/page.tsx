import type { Metadata } from "next";
import { CheckoutClient } from "@/components/CheckoutClient";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Checkout | Complete Your Order",
  description:
    "Review your Shopping Bag, enter delivery details, choose a payment method, and place your order with RadhikaStarCommerce.",
};

export default function CheckoutPage() {
  return (
    <div className="pt-28 pb-24 bg-cream min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark mb-2">
            Express Checkout
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-emerald-deep">
            Complete Your Order
          </h1>
          <p className="text-sm sm:text-base text-charcoal/70 mt-2">
            Enter your delivery address and select a payment method to place your order.
          </p>
        </Reveal>

        <CheckoutClient />
      </div>
    </div>
  );
}
