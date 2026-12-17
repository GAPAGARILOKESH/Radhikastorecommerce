import { EnquiryItem } from "@/context/EnquiryContext";

/**
 * Formats a product's price cleanly for retail storefront display.
 */
export function formatProductPrice(samplePriceDisplay: string): string {
  return samplePriceDisplay.replace("Sample Est. ", "");
}

export interface BagTotals {
  aedTotal: number;
  inrTotal: number;
  formattedTotal: string;
}

/**
 * Computes currency-aware totals for items in the shopping bag.
 */
export function computeBagTotals(items: EnquiryItem[]): BagTotals {
  let aedTotal = 0;
  let inrTotal = 0;

  for (const { product, quantity } of items) {
    const price = product.numericSamplePrice ?? 0;
    if (product.direction === "india-to-uae") {
      aedTotal += price * quantity;
    } else {
      inrTotal += price * quantity;
    }
  }

  const parts: string[] = [];
  if (aedTotal > 0) parts.push(`AED ${aedTotal.toLocaleString()}`);
  if (inrTotal > 0) parts.push(`₹${inrTotal.toLocaleString()}`);

  return {
    aedTotal,
    inrTotal,
    formattedTotal: parts.length > 0 ? parts.join(" + ") : "AED 0",
  };
}
