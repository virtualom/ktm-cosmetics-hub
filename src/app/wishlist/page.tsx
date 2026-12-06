"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { formatNpr } from "@/lib/format";

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-blush-200 pb-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-700">
          Saved Beauty Favorites
        </span>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-rose-900">
          My Wishlist ({savedProducts.length})
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-gold-300/60 bg-white p-14 text-center luxury-card-shadow">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-300 bg-blush-50">
            <Heart className="h-7 w-7 text-rose-600" />
          </div>
          <h2 className="mt-4 font-serif text-2xl font-semibold text-rose-900">
            No saved favorites yet
          </h2>
          <p className="mt-1 max-w-md text-xs text-rose-700">
            Tap the heart icon on any cosmetic or skincare essential to keep your wish list handy.
          </p>
          <Link
            href="/shop"
            className="mt-6 rounded-full gold-shimmer-btn px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-blush-200 bg-white luxury-card-shadow"
            >
              <Link
                href={`/product/${product.slug}`}
                className="relative aspect-square bg-blush-50"
              >
                <Image src={product.image} alt={product.name} fill className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                  {product.brandName}
                </p>
                <Link
                  href={`/product/${product.slug}`}
                  className="mt-1 font-serif text-lg font-semibold text-rose-900 hover:text-rose-600"
                >
                  {product.name}
                </Link>
                <p className="mt-2 text-base font-bold text-rose-900">
                  {formatNpr(product.priceNpr)}
                </p>

                <div className="mt-auto flex items-center gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Remove from wishlist"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-blush-200 text-rose-600 hover:bg-blush-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
