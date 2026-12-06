"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, Heart, Star, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNpr } from "@/lib/format";

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [selectedVariantId, setSelectedVariantId] = useState<string>("");

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedVariantId(quickViewProduct.variants[0]?.id ?? "");
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const activeVariant =
    quickViewProduct.variants.find((v) => v.id === selectedVariantId) ??
    quickViewProduct.variants[0];
  const wishlisted = isWishlisted(quickViewProduct.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-rose-950/45 backdrop-blur-xs"
        onClick={() => setQuickViewProduct(null)}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view ${quickViewProduct.name}`}
        className="relative z-10 grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-3xl border border-gold-300 bg-white shadow-2xl md:grid-cols-2"
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-blush-200 bg-white/95 text-rose-800 shadow-sm hover:border-gold-400 hover:bg-blush-50"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image */}
        <div className="relative aspect-square bg-blush-50">
          <Image
            src={quickViewProduct.image}
            alt={quickViewProduct.name}
            fill
            className="object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col p-6 sm:p-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
            {quickViewProduct.brandName}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-rose-900">
            {quickViewProduct.name}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-xs text-rose-800">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`h-3.5 w-3.5 ${
                    idx < Math.round(quickViewProduct.rating)
                      ? "fill-gold-500 text-gold-500"
                      : "text-blush-300"
                  }`}
                />
              ))}
            </div>
            <span className="font-semibold">{quickViewProduct.rating.toFixed(1)}</span>
            <span className="text-rose-500">({quickViewProduct.reviewCount} reviews)</span>
          </div>

          <div className="mt-4 flex items-baseline gap-2.5">
            <span className="text-2xl font-bold text-rose-900">
              {formatNpr(activeVariant?.priceNpr ?? quickViewProduct.priceNpr)}
            </span>
            {activeVariant?.originalPriceNpr ?? quickViewProduct.originalPriceNpr ? (
              <span className="text-sm text-rose-500 line-through">
                {formatNpr(
                  activeVariant?.originalPriceNpr ?? quickViewProduct.originalPriceNpr!
                )}
              </span>
            ) : null}
          </div>

          <p className="mt-3 text-xs leading-relaxed text-rose-800">
            {quickViewProduct.description}
          </p>

          {/* Variants */}
          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-700">
              Select Option: <span className="text-rose-900">{activeVariant?.label}</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {quickViewProduct.variants.map((v) => {
                const selected = v.id === activeVariant?.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantId(v.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      selected
                        ? "border-gold-500 bg-blush-100 text-rose-900 shadow-xs"
                        : "border-blush-200 bg-white text-rose-700 hover:border-gold-300"
                    }`}
                  >
                    {v.swatchHex ? (
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-gold-400/60"
                        style={{ backgroundColor: v.swatchHex }}
                      />
                    ) : null}
                    {v.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Benefits */}
          <ul className="mt-4 space-y-1.5 border-t border-blush-100 pt-3">
            {quickViewProduct.keyBenefits.slice(0, 3).map((b) => (
              <li key={b} className="flex items-start gap-2 text-xs text-rose-800">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
            <button
              type="button"
              onClick={() => toggleWishlist(quickViewProduct.id)}
              aria-label="Toggle wishlist"
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
                wishlisted
                  ? "border-rose-600 bg-rose-600 text-white"
                  : "border-gold-300 bg-white text-rose-800 hover:bg-blush-50"
              }`}
            >
              <Heart className={`h-4 w-4 ${wishlisted ? "fill-white" : ""}`} />
            </button>
          </div>

          <Link
            href={`/product/${quickViewProduct.slug}`}
            onClick={() => setQuickViewProduct(null)}
            className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-gold-700 underline decoration-gold-300 underline-offset-4 hover:text-rose-700"
          >
            View Full Product Page
          </Link>
        </div>
      </div>
    </div>
  );
}
