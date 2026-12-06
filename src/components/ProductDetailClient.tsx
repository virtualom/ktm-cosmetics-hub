"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Check,
  ChevronRight,
  Heart,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";
import { formatNpr } from "@/lib/format";
import { Product, ProductReview } from "@/types/store";

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { toggleWishlist, isWishlisted, showToast } = useStore();
  const [activeImage, setActiveImage] = useState(product.gallery[0] ?? product.image);
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id ?? "");
  const [activeTab, setActiveTab] = useState<"details" | "ingredients" | "usage" | "reviews">(
    "details"
  );
  const [localReviews, setLocalReviews] = useState<ProductReview[]>(product.reviews);
  const [reviewName, setReviewName] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const wishlisted = isWishlisted(product.id);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;
    const newRev: ProductReview = {
      id: `rev-${Date.now()}`,
      author: reviewName.trim(),
      location: "Kathmandu, Nepal",
      rating: reviewRating,
      date: new Date().toISOString().slice(0, 10),
      skinOrHairType: "Verified Customer",
      comment: reviewComment.trim(),
      verified: true,
    };
    setLocalReviews((prev) => [newRev, ...prev]);
    setReviewName("");
    setReviewComment("");
    showToast("Thank you for sharing your beauty review!");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-rose-700">
        <Link href="/" className="hover:text-gold-700">Home</Link>
        <ChevronRight className="h-3.5 w-3.5 text-gold-500" />
        <Link href={`/shop?category=${product.categorySlug}`} className="hover:text-gold-700">
          {product.categoryName}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-gold-500" />
        <span className="font-semibold text-rose-900">{product.name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Gallery */}
        <div className="lg:col-span-6">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-gold-300/70 bg-blush-50 luxury-card-shadow">
            <Image
              src={activeImage}
              alt={product.name}
              fill
              priority
              className="object-cover"
            />
          </div>

          {product.gallery.length > 1 ? (
            <div className="mt-4 flex gap-3">
              {product.gallery.map((imgUrl) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  className={`relative h-20 w-20 overflow-hidden rounded-2xl border-2 transition ${
                    activeImage === imgUrl
                      ? "border-gold-500 shadow-md"
                      : "border-blush-200 opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image src={imgUrl} alt={product.name} fill className="object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Info */}
        <div className="flex flex-col lg:col-span-6">
          <Link
            href={`/shop?brand=${encodeURIComponent(product.brandId)}`}
            className="text-xs font-bold uppercase tracking-[0.22em] text-gold-700 hover:text-rose-700"
          >
            {product.brandName}
          </Link>

          <h1 className="mt-1.5 font-serif text-3xl font-semibold text-rose-900 sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-rose-800">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(product.rating)
                      ? "fill-gold-500 text-gold-500"
                      : "text-blush-300"
                  }`}
                />
              ))}
            </div>
            <span className="font-bold">{product.rating.toFixed(1)}</span>
            <span className="text-rose-600">({product.reviewCount + localReviews.length} reviews)</span>
            <span className="rounded-full border border-gold-300 bg-blush-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-700">
              SKU: {product.sku}
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-rose-900">
              {formatNpr(activeVariant?.priceNpr ?? product.priceNpr)}
            </span>
            {activeVariant?.originalPriceNpr ?? product.originalPriceNpr ? (
              <span className="text-base text-rose-500 line-through">
                {formatNpr(activeVariant?.originalPriceNpr ?? product.originalPriceNpr!)}
              </span>
            ) : null}
            <span className="text-xs font-semibold text-gold-700">
              In Stock ({activeVariant?.stock ?? product.stock} units ready in Kathmandu)
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-rose-800">
            {product.description}
          </p>

          {/* Variants */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-700">
              Select Shade / Size:{" "}
              <span className="text-rose-900">{activeVariant?.label}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.variants.map((v) => {
                const selected = v.id === activeVariant?.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantId(v.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                      selected
                        ? "border-gold-500 bg-blush-100 text-rose-900 shadow-sm"
                        : "border-blush-200 bg-white text-rose-700 hover:border-gold-300"
                    }`}
                  >
                    {v.swatchHex ? (
                      <span
                        className="h-4 w-4 rounded-full border border-gold-400/70"
                        style={{ backgroundColor: v.swatchHex }}
                      />
                    ) : null}
                    {v.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Wishlist */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`flex h-12 w-12 items-center justify-center rounded-full border transition ${
                wishlisted
                  ? "border-rose-600 bg-rose-600 text-white"
                  : "border-gold-300 bg-white text-rose-900 hover:bg-blush-50"
              }`}
            >
              <Heart className={`h-5 w-5 ${wishlisted ? "fill-white" : ""}`} />
            </button>
          </div>

          {/* Guarantees */}
          <div className="mt-7 grid grid-cols-1 gap-3 rounded-2xl border border-blush-200 bg-blush-50/70 p-4 sm:grid-cols-2">
            <div className="flex items-center gap-2.5 text-xs text-rose-800">
              <ShieldCheck className="h-5 w-5 shrink-0 text-gold-600" />
              <span>100% Authentic Sealed Product Guarantee</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-rose-800">
              <Truck className="h-5 w-5 shrink-0 text-gold-600" />
              <span>Same-Day Kathmandu Valley Delivery Available</span>
            </div>
          </div>

          {/* Info Tabs */}
          <div className="mt-8">
            <div className="flex flex-wrap gap-2 border-b border-blush-200 pb-3">
              {[
                { id: "details" as const, label: "Key Benefits" },
                { id: "ingredients" as const, label: "Ingredients" },
                { id: "usage" as const, label: "How to Use" },
                { id: "reviews" as const, label: `Reviews (${localReviews.length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    activeTab === t.id
                      ? "bg-rose-600 text-white"
                      : "bg-blush-50 text-rose-800 hover:bg-blush-100"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="pt-4 text-xs leading-relaxed text-rose-800 sm:text-sm">
              {activeTab === "details" ? (
                <ul className="space-y-2">
                  {product.keyBenefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {activeTab === "ingredients" ? <p>{product.ingredients}</p> : null}

              {activeTab === "usage" ? <p>{product.howToUse}</p> : null}

              {activeTab === "reviews" ? (
                <div className="space-y-5">
                  <form
                    onSubmit={handleReviewSubmit}
                    className="space-y-3 rounded-2xl border border-blush-200 bg-blush-50/70 p-4"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-rose-900">
                      Write a Review
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs">Rating:</span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                        >
                          <Star
                            className={`h-4 w-4 ${
                              star <= reviewRating
                                ? "fill-gold-500 text-gold-500"
                                : "text-blush-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      required
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-blush-200 bg-white px-3 py-2 text-xs text-rose-900 focus:border-gold-400 focus:outline-none"
                    />
                    <textarea
                      required
                      rows={2}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Share your experience with this product..."
                      className="w-full rounded-xl border border-blush-200 bg-white px-3 py-2 text-xs text-rose-900 focus:border-gold-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-full gold-shimmer-btn px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white"
                    >
                      Submit Review
                    </button>
                  </form>

                  {localReviews.length === 0 ? (
                    <p className="text-xs text-rose-600">
                      Be the first to review {product.name}.
                    </p>
                  ) : (
                    localReviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="rounded-2xl border border-blush-200 bg-white p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-rose-900">{rev.author}</span>
                          <span className="text-[11px] text-rose-500">{rev.date}</span>
                        </div>
                        <div className="mt-1 flex items-center gap-0.5">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
                          ))}
                        </div>
                        <p className="mt-2 text-xs text-rose-800">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-16 border-t border-blush-200 pt-12">
        <h2 className="font-serif text-3xl font-semibold text-rose-900">
          You May Also Love
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
