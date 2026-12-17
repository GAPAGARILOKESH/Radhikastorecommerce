import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactFormClient } from "@/components/ContactFormClient";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact & Enquiry | India ⇄ UAE Trade Desk",
  description:
    "Contact RadhikaStarCommerce for product enquiries, wholesale orders, and cross-border shipping between India and the United Arab Emirates.",
};

export default function ContactPage() {
  return (
    <div className="pt-28 pb-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark mb-2">
            Concierge & Trade Desk
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-emerald-deep">
            Connect With Us
          </h1>
          <p className="text-base text-charcoal/75 mt-3 leading-relaxed">
            Reach out for product availability, custom gift boxes, or business
            import/export enquiries between India and the United Arab Emirates.
          </p>
        </Reveal>

        <Suspense
          fallback={
            <div className="py-16 text-center text-sm text-charcoal/60">
              Loading enquiry form...
            </div>
          }
        >
          <ContactFormClient />
        </Suspense>
      </div>
    </div>
  );
}
