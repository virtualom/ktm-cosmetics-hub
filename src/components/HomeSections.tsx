"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  X,
} from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { BRANDS } from "@/data/brands";
import { CATEGORIES } from "@/data/categories";
import { BEAUTY_TIPS, TESTIMONIALS } from "@/data/editorial";
import { PRODUCTS, getProductsByTag } from "@/data/products";
import { formatNpr } from "@/lib/format";
import { BeautyTip, BrandTier } from "@/types/store";

const BRAND_TIERS: ("All" | BrandTier)[] = [
  "All",
  "Luxury Brands",
  "Popular Makeup Brands",
  "Skincare Brands",
  "Haircare and Fragrance Brands",
  "South Asian & Global Brands",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-gold-300/60 bg-blush-50">
      {/* Background luxury cosmetics photo */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-luxury.jpg"
          alt="Luxury cosmetics, lipsticks, perfumes, and skincare bottles on blush marble"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-blush-50/85 to-blush-100/25 lg:via-blush-50/75" />
      </div>

      {/* Pink & Gold Decorative Elements */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blush-300/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-gold-200/40 blur-3xl" />

      <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-center px-4 py-16 sm:min-h-[620px] sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/80 bg-white/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700 shadow-xs backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-gold-600" />
            KTM COSMETICS HUB • BEAUTY . STYLE . YOU
          </div>

          <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-rose-900 sm:text-6xl lg:text-[64px]">
            Discover Your Beauty,{" "}
            <span className="gold-gradient-text italic">Define Your Style.</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-rose-800 sm:text-base">
            Explore the world&rsquo;s most loved beauty and skincare brands, all in one place. Curated luxury makeup, K-beauty skincare, and signature designer fragrances delivered across Nepal.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2.5 rounded-full gold-shimmer-btn px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-lg"
            >
              SHOP NOW
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/brands"
              className="inline-flex items-center gap-2.5 rounded-full border border-gold-500 bg-white/95 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-rose-900 shadow-sm transition hover:bg-blush-100"
            >
              EXPLORE BRANDS
            </Link>
          </div>

          {/* Luxury Trust Strip */}
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 rounded-2xl border border-gold-300/60 bg-white/85 p-3.5 backdrop-blur-md sm:gap-5 sm:p-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 shrink-0 text-gold-600" />
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-rose-900">100% Authentic</p>
                <p className="text-[10px] text-rose-700">Batch-verified originals</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Truck className="h-5 w-5 shrink-0 text-gold-600" />
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-rose-900">Fast Nepal Delivery</p>
                <p className="text-[10px] text-rose-700">Same-day in Kathmandu</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 shrink-0 text-gold-600" />
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-rose-900">40+ Global Brands</p>
                <p className="text-[10px] text-rose-700">Curated for Nepal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CategoriesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">
            Curated Beauty Aisles
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-rose-900 sm:text-4xl">
            Shop by Category
          </h2>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-rose-800 hover:text-gold-700"
        >
          View All Products <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:gap-5">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            href={`/shop?category=${cat.slug}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-blush-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400 luxury-card-shadow"
          >
            <div className="relative aspect-square w-full overflow-hidden bg-blush-50">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 50vw, 20vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-950/35 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
            </div>
            <div className="flex flex-1 flex-col justify-between p-3.5 text-center">
              <h3 className="font-serif text-base font-semibold text-rose-900 sm:text-lg">
                {cat.name}
              </h3>
              <span className="mt-2 inline-flex items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-rose-700">
                Explore <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function BrandsSection() {
  const [activeTier, setActiveTier] = useState<"All" | BrandTier>("All");

  const visibleBrands =
    activeTier === "All"
      ? BRANDS
      : BRANDS.filter((b) => b.tier === activeTier);

  return (
    <section className="border-y border-blush-200 bg-gradient-to-b from-blush-50/70 via-white to-blush-50/70 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">
            Global Prestige & Cult Favorites
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-rose-900 sm:text-4xl">
            Explore Your Favourite Beauty Brands
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-rose-700 sm:text-sm">
            40+ iconic international houses across luxury couture, everyday makeup, dermatologist-backed skincare, salon haircare, and designer fragrances.
          </p>
        </div>

        {/* Tier Filter Tabs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {BRAND_TIERS.map((tier) => {
            const active = activeTier === tier;
            return (
              <button
                key={tier}
                type="button"
                onClick={() => setActiveTier(tier)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition ${
                  active
                    ? "border-gold-500 gold-shimmer-btn text-white shadow-sm"
                    : "border-gold-300/70 bg-white text-rose-800 hover:border-gold-500 hover:bg-blush-50"
                }`}
              >
                {tier}
              </button>
            );
          })}
        </div>

        {/* Brands Grid */}
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {visibleBrands.map((brand) => (
            <Link
              key={brand.id}
              href={`/shop?brand=${encodeURIComponent(brand.id)}`}
              className="group flex items-center gap-3 rounded-2xl border border-blush-200 bg-white p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-400 luxury-card-shadow"
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-gold-300/70 bg-blush-50">
                <Image
                  src={brand.image}
                  alt={brand.name}
                  fill
                  sizes="48px"
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-rose-950/35 font-serif text-[11px] font-bold tracking-wider text-white">
                  {brand.monogram}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-serif text-sm font-semibold text-rose-900 group-hover:text-rose-600">
                  {brand.name}
                </p>
                <p className="truncate text-[10px] font-medium uppercase tracking-wider text-gold-700">
                  {brand.origin}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 rounded-full border border-gold-500 bg-white px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-rose-900 shadow-xs transition hover:bg-blush-100"
          >
            View Full Brand Directory <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function FeaturedProductsSection() {
  const featured = getProductsByTag("featured").slice(0, 8);
  const remainingFeatured = getProductsByTag("featured").slice(8, 10);
  const allTen = [...featured, ...remainingFeatured];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">
            Editor&rsquo;s Selection
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-rose-900 sm:text-4xl">
            Featured Beauty Icons
          </h2>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-rose-800 hover:text-gold-700"
        >
          Shop All Products <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {allTen.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Highlight the remaining 2 iconic featured products in a refined 2-column showcase */}
      {remainingFeatured.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {remainingFeatured.map((product) => (
            <div
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-gold-300/70 bg-gradient-to-r from-white via-blush-50/60 to-white sm:flex-row luxury-card-shadow"
            >
              <Link
                href={`/product/${product.slug}`}
                className="relative aspect-square w-full shrink-0 overflow-hidden bg-blush-50 sm:w-48"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-700">
                    {product.brandName} • Luxury Icon
                  </span>
                  <Link
                    href={`/product/${product.slug}`}
                    className="mt-1 block font-serif text-xl font-semibold text-rose-900 hover:text-rose-600"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1.5 text-xs leading-relaxed text-rose-700">
                    {product.shortDescription}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-rose-900">
                      {formatNpr(product.priceNpr)}
                    </span>
                    {product.originalPriceNpr ? (
                      <span className="text-xs text-rose-500 line-through">
                        {formatNpr(product.originalPriceNpr)}
                      </span>
                    ) : null}
                  </div>
                  <Link
                    href={`/product/${product.slug}`}
                    className="rounded-full border border-gold-400 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-rose-900 hover:bg-blush-100"
                  >
                    Explore
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export function ExclusiveOfferBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-gold-400/80 bg-gradient-to-r from-rose-700 via-rose-500 to-blush-400 p-8 text-white shadow-2xl sm:p-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-64 w-64 rounded-full bg-white/20 blur-3xl" />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-200/70 bg-white/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-100 backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-gold-200" />
              Exclusive Offers • Limited Time
            </span>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              Glow More, Spend Less!
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-blush-50 sm:text-base">
              Get up to <strong className="text-gold-200">30% OFF</strong> on selected beauty essentials—plus extra 10% savings with code{" "}
              <span className="rounded-full border border-gold-200/70 bg-white/15 px-2.5 py-0.5 font-bold text-gold-100">
                GLOW10
              </span>
              .
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/shop?offers=true"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-rose-900 shadow-lg transition hover:bg-gold-100"
              >
                Shop Exclusive Offers <ArrowRight className="h-4 w-4 text-gold-600" />
              </Link>
              <Link
                href="/shop?category=skincare"
                className="inline-flex items-center gap-2 rounded-full border border-gold-200/80 bg-white/15 px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-xs transition hover:bg-white/25"
              >
                Explore Skincare Deals
              </Link>
            </div>
          </div>

          <div className="relative h-56 overflow-hidden rounded-2xl border border-gold-200/70 shadow-xl sm:h-64 lg:col-span-5">
            <Image
              src="/images/editorial-flatlay.jpg"
              alt="Luxury pink and gold cosmetics essentials"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CuratedCollectionsTabs() {
  const [tab, setTab] = useState<"trending" | "bestseller" | "new-arrival">("trending");

  const trendingProducts = getProductsByTag("trending").slice(0, 4);
  const bestSellerProducts = getProductsByTag("bestseller").slice(0, 4);
  const newArrivalProducts = getProductsByTag("new-arrival").slice(0, 4);

  const activeList =
    tab === "trending"
      ? trendingProducts
      : tab === "bestseller"
      ? bestSellerProducts
      : newArrivalProducts;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Three Dedicated Showcases in a clean tabbed + preview experience */}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">
            What Kathmandu Loves Right Now
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-rose-900 sm:text-4xl">
            Trending, Best Sellers & New Arrivals
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "trending" as const, label: "Trending Now" },
            { id: "bestseller" as const, label: "Best Sellers" },
            { id: "new-arrival" as const, label: "New Arrivals" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                tab === item.id
                  ? "border-gold-500 gold-shimmer-btn text-white shadow-sm"
                  : "border-gold-300 bg-white text-rose-800 hover:bg-blush-50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {activeList.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            badgeLabel={
              tab === "trending"
                ? "Trending Now"
                : tab === "bestseller"
                ? "Best Seller"
                : "New Arrival"
            }
          />
        ))}
      </div>
    </section>
  );
}

export function BeautyTipsSection() {
  const [selectedTip, setSelectedTip] = useState<BeautyTip | null>(null);

  return (
    <section className="border-y border-blush-200 bg-blush-50/70 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">
            The KTM Beauty Journal
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-rose-900 sm:text-4xl">
            Beauty Tips & Inspiration
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-rose-700 sm:text-sm">
            Skincare rituals, soft rose-gold makeup tutorials, and expert product pairings curated for glowing skin in every season.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BEAUTY_TIPS.map((tip) => (
            <article
              key={tip.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-blush-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gold-400 luxury-card-shadow"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-blush-100">
                <Image
                  src={tip.image}
                  alt={tip.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-gold-300 bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                  {tip.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-medium text-rose-600">{tip.readTime}</p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-rose-900">
                  {tip.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-rose-700">
                  {tip.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedTip(tip)}
                  className="mt-5 inline-flex items-center gap-2 self-start rounded-full border border-gold-400 bg-blush-50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-rose-900 transition hover:bg-gold-100/60"
                >
                  <BookOpen className="h-3.5 w-3.5 text-gold-600" />
                  Read Routine
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedTip ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-rose-950/45 backdrop-blur-xs"
            onClick={() => setSelectedTip(null)}
          />
          <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold-300 bg-white p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setSelectedTip(null)}
              aria-label="Close beauty tip"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-blush-200 bg-white text-rose-800 hover:bg-blush-50"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
              {selectedTip.category} • {selectedTip.readTime}
            </span>
            <h3 className="mt-1 font-serif text-3xl font-semibold text-rose-900">
              {selectedTip.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-rose-800">
              {selectedTip.excerpt}
            </p>

            <ol className="mt-5 space-y-3 rounded-2xl border border-blush-200 bg-blush-50/70 p-5">
              {selectedTip.steps.map((step, i) => (
                <li key={step} className="flex gap-3 text-xs leading-relaxed text-rose-900 sm:text-sm">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full gold-gradient-bg text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
                Recommended Products in This Ritual
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PRODUCTS.filter((p) =>
                  selectedTip.recommendedProductSlugs.includes(p.slug)
                ).map((prod) => (
                  <Link
                    key={prod.id}
                    href={`/product/${prod.slug}`}
                    onClick={() => setSelectedTip(null)}
                    className="flex items-center gap-3 rounded-2xl border border-blush-200 p-2.5 transition hover:border-gold-400 hover:bg-blush-50"
                  >
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                      <Image src={prod.image} alt={prod.name} fill className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-serif text-sm font-semibold text-rose-900">
                        {prod.name}
                      </p>
                      <p className="text-xs font-bold text-gold-700">
                        {formatNpr(prod.priceNpr)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

export function CustomerReviewsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">
          Loved Across Nepal
        </span>
        <h2 className="mt-1 font-serif text-3xl font-semibold text-rose-900 sm:text-4xl">
          Customer Reviews
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TESTIMONIALS.map((rev) => (
          <div
            key={rev.id}
            className="flex flex-col justify-between rounded-3xl border border-gold-300/60 bg-white p-6 luxury-card-shadow"
          >
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: rev.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-gold-500 text-gold-500" />
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-rose-800">
                &ldquo;{rev.quote}&rdquo;
              </p>
            </div>

            <div className="mt-5 border-t border-blush-100 pt-4">
              <p className="font-serif text-base font-semibold text-rose-900">{rev.name}</p>
              <p className="text-[11px] text-rose-600">{rev.city}</p>
              <p className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-gold-700">
                <CheckCircle2 className="h-3 w-3 text-gold-600" />
                {rev.verifiedLabel} • {rev.purchasedProduct}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function StoreContactSection() {
  return (
    <section className="border-t border-blush-200 bg-gradient-to-b from-white to-blush-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 overflow-hidden rounded-3xl border border-gold-300/80 bg-white p-6 shadow-xl sm:p-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">
                Visit Our Flagship Boutique
              </span>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-rose-900 sm:text-4xl">
                KTM COSMETICS HUB
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-rose-700 sm:text-sm">
                Experience personalized shade matching, fragrance layering, and authentic international beauty collections at our Kathmandu boutique or message our concierge anytime.
              </p>

              <div className="mt-6 space-y-3.5 text-sm text-rose-900">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="font-semibold">Store Address</p>
                    <p className="hidden text-xs text-rose-700">
                      Birendra Marg, Birendra Chowk, Har Har Mahadev, Kathmandu 44600, Nepal (Open Daily 8:00 AM – 8:00 PM)
                    </p>
                    <p className="text-xs text-rose-700">
                      Birendra Marg, Birendra Chowk, Kadaghari, 44600, Nepal • Open Daily 8:00 AM – 8:00 PM • (Near Everest Bank Limited), Ground Floor
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="font-semibold">Contact Number</p>
                    <p className="text-xs text-rose-700">+977 9744463330</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="font-semibold">Concierge Email</p>
                    <p className="text-xs text-rose-700">ktmcosmeticshub@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/9779744463330?text=Namaste%20KTM%20Cosmetics%20Hub!"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full gold-shimmer-btn px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Contact
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-300 bg-blush-50 px-4 py-2.5 text-xs font-semibold text-rose-900 hover:bg-blush-100"
              >
                <Instagram className="h-3.5 w-3.5 text-gold-600" /> Instagram
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61596847575655"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-300 bg-blush-50 px-4 py-2.5 text-xs font-semibold text-rose-900 hover:bg-blush-100"
              >
                Facebook
              </a>
              <a
                href="https://www.tiktok.com/@ktm.cosmetics.hub?is_from_webapp=1&sender_device=pc"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-300 bg-blush-50 px-4 py-2.5 text-xs font-semibold text-rose-900 hover:bg-blush-100"
              >
                TikTok
              </a>
            </div>
          </div>

          {/* Styled Google Maps Integration Card */}
          <div className="relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-gold-300 bg-gradient-to-br from-blush-100 via-blush-50 to-gold-100/50 p-6 text-center lg:col-span-6">
            <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(#d4af37_1px,transparent_1px)] [background-size:20px_20px]" />
            <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold-400 bg-white shadow-lg animate-float-slow">
              <MapPin className="h-7 w-7 text-rose-600" />
            </div>
            <h3 className="relative z-10 mt-4 font-serif text-xl font-semibold text-rose-900 sm:text-2xl">
              Birendra Marg, Birendra Chowk, Kadaghari
            </h3>
            <p className="relative z-10 mt-1 max-w-xs text-xs text-rose-700">
              44600, Nepal • Open Daily 8:00 AM – 8:00 PM • (Near Everest Bank Limited), Ground Floor
            </p>
            <p className="hidden relative z-10 mt-1 max-w-xs text-xs text-rose-700">
              Kathmandu 44600, Nepal • Open Daily 8:00 AM – 8:00 PM • Flagship Beauty Lounge & Click-and-Collect
            </p>
            <a
              href="https://maps.google.com/?q=Birendra+Marg,+Birendra+Chowk,+Kadaghari,+44600,+Nepal"
              target="_blank"
              rel="noreferrer"
              className="relative z-10 mt-5 inline-flex items-center gap-2 rounded-full border border-gold-500 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-rose-900 shadow-sm transition hover:bg-blush-50"
            >
              Open in Google Maps <ArrowRight className="h-3.5 w-3.5 text-gold-600" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
