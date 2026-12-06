"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { BRANDS } from "@/data/brands";
import { BrandTier } from "@/types/store";

const TIERS: BrandTier[] = [
  "Luxury Brands",
  "Popular Makeup Brands",
  "Skincare Brands",
  "Haircare and Fragrance Brands",
  "South Asian & Global Brands",
];

export default function BrandsPage() {
  const [query, setQuery] = useState("");
  const [selectedTier, setSelectedTier] = useState<"All" | BrandTier>("All");

  const filteredBrands = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BRANDS.filter((b) => {
      const matchTier = selectedTier === "All" || b.tier === selectedTier;
      const matchQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.origin.toLowerCase().includes(q) ||
        b.tagline.toLowerCase().includes(q);
      return matchTier && matchQuery;
    });
  }, [query, selectedTier]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-gold-300/70 bg-gradient-to-r from-blush-100/80 via-white to-blush-100/80 px-6 py-10 text-center sm:px-10">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">
          <Sparkles className="h-3.5 w-3.5 text-gold-600" />
          Global & South Asian Brand Directory
        </span>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-rose-900 sm:text-5xl">
          Explore Your Favourite Beauty Brands
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-rose-700 sm:text-sm">
          40 globally adored luxury, makeup, K-beauty, dermatologist skincare, haircare, and designer fragrance houses—100% authentic and curated in Kathmandu.
        </p>

        <div className="mx-auto mt-6 max-w-md">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-600" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brand name or origin (e.g. Dior, Seoul, Paris)..."
              className="w-full rounded-full border border-gold-300 bg-white py-3 pl-11 pr-4 text-xs text-rose-900 placeholder:text-rose-400 focus:border-gold-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {(["All", ...TIERS] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setSelectedTier(tier)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                selectedTier === tier
                  ? "border-gold-500 gold-shimmer-btn text-white"
                  : "border-gold-300 bg-white text-rose-800 hover:bg-blush-50"
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      {TIERS.filter((t) => selectedTier === "All" || selectedTier === t).map((tier) => {
        const tierBrands = filteredBrands.filter((b) => b.tier === tier);
        if (tierBrands.length === 0) return null;

        return (
          <section key={tier} className="mt-12">
            <div className="flex items-center justify-between border-b border-blush-200 pb-3">
              <h2 className="font-serif text-2xl font-semibold text-rose-900 sm:text-3xl">
                {tier}
              </h2>
              <span className="text-xs font-semibold text-gold-700">
                {tierBrands.length} Brands
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {tierBrands.map((brand) => (
                <Link
                  key={brand.id}
                  href={`/shop?brand=${encodeURIComponent(brand.id)}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-blush-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gold-400 luxury-card-shadow"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-blush-50">
                    <Image
                      src={brand.image}
                      alt={brand.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-rose-950/35">
                      <span className="rounded-full border border-gold-300/80 bg-white/90 px-4 py-1.5 font-serif text-sm font-bold tracking-[0.18em] text-rose-900 shadow-sm">
                        {brand.monogram}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-700">
                      {brand.origin}
                    </p>
                    <h3 className="mt-0.5 font-serif text-lg font-semibold text-rose-900 group-hover:text-rose-600">
                      {brand.name}
                    </h3>
                    <p className="mt-1 flex-1 text-[11px] leading-relaxed text-rose-700">
                      {brand.tagline}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-rose-800 group-hover:text-gold-700">
                      Shop Brand <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
