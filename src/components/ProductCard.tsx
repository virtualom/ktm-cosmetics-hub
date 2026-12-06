"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, Star } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNpr } from "@/lib/format";
import { Product } from "@/types/store";

interface ProductCardProps {
  product: Product;
  badgeLabel?: string;
}

export function ProductCard({ product, badgeLabel }: ProductCardProps) {
  const { toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const wishlisted = isWishlisted(product.id);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-blush-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/80 luxury-card-shadow">
      {/* Image area */}
      <div className="relative aspect-square w-full overflow-hidden bg-blush-50">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {badgeLabel ? (
            <span className="inline-flex items-center rounded-full border border-gold-300 bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-700 shadow-sm">
              {badgeLabel}
            </span>
          ) : null}
        </div>

        {/* Wishlist & Quick View Buttons */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
              wishlisted
                ? "border-rose-500 bg-rose-600 text-white shadow-md"
                : "border-gold-300/80 bg-white/90 text-rose-700 hover:border-rose-500 hover:bg-blush-50"
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? "fill-white" : ""}`} />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-300/80 bg-white/90 text-rose-800 shadow-sm transition-all duration-200 hover:border-gold-500 hover:bg-gold-100"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        {/* Quick View subtle bottom bar on hover */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="pointer-events-auto rounded-full border border-gold-400/80 bg-white/95 px-4 py-1.5 text-xs font-semibold tracking-wider text-rose-900 shadow-md backdrop-blur-sm transition hover:bg-blush-50"
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <Link
            href={`/shop?brand=${encodeURIComponent(product.brandId)}`}
            className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700 hover:text-rose-700"
          >
            {product.brandName}
          </Link>
          <div className="flex items-center gap-1 text-xs font-medium text-rose-800">
            <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="text-rose-500">({product.reviewCount})</span>
          </div>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="mt-1.5 line-clamp-2 font-serif text-lg font-semibold leading-snug text-rose-900 transition-colors hover:text-rose-600"
        >
          {product.name}
        </Link>

        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-rose-700/85">
          {product.shortDescription}
        </p>

        {/* Shade dots preview if multiple variants have swatches */}
        {product.variants.some((v) => v.swatchHex) ? (
          <div className="mt-2.5 flex items-center gap-1.5">
            {product.variants.slice(0, 4).map((v) => (
              <span
                key={v.id}
                title={v.label}
                className="h-3.5 w-3.5 rounded-full border border-gold-400/60 shadow-inner"
                style={{ backgroundColor: v.swatchHex || "#F3A6BF" }}
              />
            ))}
            <span className="text-[11px] text-rose-600">
              {product.variants.length} shades
            </span>
          </div>
        ) : null}

        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-rose-900 sm:text-lg">
              {formatNpr(product.priceNpr)}
            </span>
            {product.originalPriceNpr ? (
              <span className="text-xs text-rose-500 line-through">
                {formatNpr(product.originalPriceNpr)}
              </span>
            ) : null}
          </div>

        </div>
      </div>
    </article>
  );
}
