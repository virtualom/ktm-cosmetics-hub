"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowRight, Search, Sparkles, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { formatNpr } from "@/lib/format";

const QUICK_SEARCH_TERMS = [
  "MAC Lipstick",
  "Snail Mucin",
  "Sunscreen",
  "Charlotte Tilbury",
  "Niacinamide",
  "Perfume",
  "Olaplex",
  "Foundation",
];

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const router = useRouter();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brandName.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);
    router.push(`/shop${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24">
      <div
        className="fixed inset-0 bg-rose-950/40 backdrop-blur-xs"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-gold-300 bg-white shadow-2xl">
        <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-blush-200 px-5 py-4">
          <Search className="h-5 w-5 text-gold-600" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search MAC, COSRX, Dior, sunscreen, serum..."
            className="flex-1 bg-transparent text-sm text-rose-900 placeholder:text-rose-400 focus:outline-none sm:text-base"
          />
          <button
            type="submit"
            className="rounded-full gold-shimmer-btn px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white"
          >
            Search
          </button>
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-blush-200 text-rose-700 hover:bg-blush-50"
          >
            <X className="h-4 w-4" />
          </button>
        </form>

        <div className="p-5">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-700">
              <Sparkles className="h-3 w-3" /> Popular Searches:
            </span>
            {QUICK_SEARCH_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded-full border border-blush-200 bg-blush-50 px-3 py-1 text-xs font-medium text-rose-800 transition hover:border-gold-400 hover:bg-gold-100/50"
              >
                {term}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {matches.map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.slug}`}
                onClick={() => setIsSearchOpen(false)}
                className="flex items-center gap-3 rounded-2xl border border-blush-200/80 bg-blush-50/50 p-2.5 transition hover:border-gold-400 hover:bg-white"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-blush-200">
                  <Image src={p.image} alt={p.name} fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                    {p.brandName}
                  </p>
                  <p className="truncate font-serif text-sm font-semibold text-rose-900">
                    {p.name}
                  </p>
                  <p className="text-xs font-bold text-rose-800">{formatNpr(p.priceNpr)}</p>
                </div>
              </Link>
            ))}
          </div>

          {matches.length === 0 ? (
            <p className="py-6 text-center text-sm text-rose-700">
              No beauty products matched &ldquo;{query}&rdquo;. Try browsing all categories!
            </p>
          ) : null}

          <div className="mt-4 flex justify-end border-t border-blush-100 pt-3">
            <Link
              href={`/shop${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`}
              onClick={() => setIsSearchOpen(false)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-rose-800 hover:text-gold-700"
            >
              View all results in Shop <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
