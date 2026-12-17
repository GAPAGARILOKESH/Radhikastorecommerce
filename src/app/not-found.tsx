import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center bg-cream px-4 text-center pt-20">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark mb-3">
        404 &bull; Route Not Found
      </p>
      <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-emerald-deep mb-4">
        Across Borders, Yet Off the Map
      </h1>
      <p className="text-sm sm:text-base text-charcoal/70 max-w-md mb-8">
        The page you are looking for may have moved. Explore our curated
        India ⇄ UAE corridors or browse all brands.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-deep text-cream text-xs font-semibold uppercase tracking-wider hover:bg-emerald-rich transition-colors"
        >
          <span>Return Home</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-emerald-deep/25 text-emerald-deep text-xs font-semibold uppercase tracking-wider hover:bg-linen transition-colors"
        >
          <span>Browse Products</span>
        </Link>
      </div>
    </div>
  );
}
