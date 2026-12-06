"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { BRANDS } from "@/data/brands";
import { CATEGORIES } from "@/data/categories";
import { queryProducts } from "@/lib/store-service";

export function ShopClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialQ = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category") ?? "all";
  const initialGroup = searchParams.get("group") ?? "all";
  const initialBrand = searchParams.get("brand") ?? "all";
  const initialOffers = searchParams.get("offers") === "true";

  const [search, setSearch] = useState(initialQ);
  const [category, setCategory] = useState(initialCategory);
  const [group, setGroup] = useState(initialGroup);
  const [brand, setBrand] = useState(initialBrand);
  const [maxPrice, setMaxPrice] = useState(25000);
  const [offersOnly, setOffersOnly] = useState(initialOffers);
  const [sortBy, setSortBy] = useState<
    "featured" | "price-asc" | "price-desc" | "newest" | "rating"
  >("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Keep local state synced when user navigates via header links with query params
  const urlKey = searchParams.toString();
  const [lastUrlKey, setLastUrlKey] = useState(urlKey);
  if (urlKey !== lastUrlKey) {
    setLastUrlKey(urlKey);
    setSearch(searchParams.get("q") ?? "");
    setCategory(searchParams.get("category") ?? "all");
    setGroup(searchParams.get("group") ?? "all");
    setBrand(searchParams.get("brand") ?? "all");
    setOffersOnly(searchParams.get("offers") === "true");
  }

  const products = useMemo(
    () =>
      queryProducts({
        search,
        category,
        group,
        brand,
        maxPrice,
        offersOnly,
        sortBy,
      }),
    [search, category, group, brand, maxPrice, offersOnly, sortBy]
  );

  const resetFilters = () => {
    setSearch("");
    setCategory("all");
    setGroup("all");
    setBrand("all");
    setMaxPrice(25000);
    setOffersOnly(false);
    setSortBy("featured");
    router.replace("/shop");
  };

  const activeBrandObj = BRANDS.find((b) => b.id === brand);
  const activeCategoryObj = CATEGORIES.find((c) => c.slug === category);

  const filterSidebar = (
    <div className="space-y-6 rounded-3xl border border-gold-300/70 bg-white p-5 luxury-card-shadow">
      <div className="flex items-center justify-between border-b border-blush-200 pb-3">
        <h2 className="font-serif text-xl font-semibold text-rose-900">Refine Selection</h2>
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-gold-700 hover:text-rose-700"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      {/* Search */}
      <div>
        <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-700">
          Search Products
        </label>
        <div className="relative mt-2">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gold-600" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Name, brand, concern..."
            className="w-full rounded-full border border-blush-200 bg-blush-50/50 py-2 pl-9 pr-3 text-xs text-rose-900 placeholder:text-rose-400 focus:border-gold-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-700">
          Category
        </label>
        <div className="mt-2 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setGroup("all");
            }}
            className={`rounded-xl px-3 py-1.5 text-left text-xs font-medium transition ${
              category === "all" && group === "all"
                ? "bg-blush-100 font-semibold text-rose-900"
                : "text-rose-700 hover:bg-blush-50"
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCategory(c.slug);
                setGroup("all");
              }}
              className={`rounded-xl px-3 py-1.5 text-left text-xs font-medium transition ${
                category === c.slug
                  ? "border border-gold-300 bg-blush-100 font-semibold text-rose-900"
                  : "text-rose-700 hover:bg-blush-50"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Filter */}
      <div>
        <label
          htmlFor="brand-select"
          className="text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-700"
        >
          Brand (40+ Houses)
        </label>
        <select
          id="brand-select"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="mt-2 w-full rounded-xl border border-gold-300/80 bg-blush-50/50 px-3 py-2 text-xs font-medium text-rose-900 focus:border-gold-500 focus:outline-none"
        >
          <option value="all">All International Brands</option>
          {BRANDS.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name} ({b.tier.replace(" Brands", "")})
            </option>
          ))}
        </select>
      </div>

      {/* Offers Toggle */}
      <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-blush-200 bg-blush-50/70 px-3.5 py-2.5">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-rose-900">
          <Sparkles className="h-3.5 w-3.5 text-gold-600" />
          Special Offers Only
        </span>
        <input
          type="checkbox"
          checked={offersOnly}
          onChange={(e) => setOffersOnly(e.target.checked)}
          className="h-4 w-4 accent-rose-600"
        />
      </label>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="rounded-3xl border border-gold-300/60 bg-gradient-to-r from-blush-100/70 via-white to-blush-100/70 px-6 py-8 sm:px-10">
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">
          KTM COSMETICS HUB • Authentic Collection
        </span>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-rose-900 sm:text-5xl">
          {activeBrandObj
            ? activeBrandObj.name
            : activeCategoryObj
            ? activeCategoryObj.name
            : group !== "all"
            ? `${group.charAt(0).toUpperCase() + group.slice(1)} Collection`
            : offersOnly
            ? "Exclusive Beauty Offers"
            : "Shop All Luxury Beauty"}
        </h1>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-rose-700 sm:text-sm">
          {activeBrandObj
            ? activeBrandObj.tagline
            : activeCategoryObj
            ? activeCategoryObj.description
            : "Browse 100% original international makeup, skincare, haircare, and fragrances."}
        </p>
      </div>

      {/* Controls Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400 bg-white px-4 py-2 text-xs font-semibold text-rose-900 lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-gold-600" />
            Filters
          </button>
          <p className="text-xs font-medium text-rose-700">
            Showing <strong className="text-rose-900">{products.length}</strong> curated products
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <label
            htmlFor="sort-select"
            className="text-xs font-semibold uppercase tracking-wider text-rose-700"
          >
            Sort by:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="rounded-full border border-gold-300 bg-white px-4 py-2 text-xs font-semibold text-rose-900 focus:border-gold-500 focus:outline-none"
          >
            <option value="featured">Popularity & Featured</option>
            <option value="newest">Newest Arrivals</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Main Grid */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">{filterSidebar}</aside>

        <div className="lg:col-span-9">
          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-blush-200 bg-white p-12 text-center">
              <p className="font-serif text-2xl font-semibold text-rose-900">
                No products match your current filters
              </p>
              <p className="mt-2 max-w-md text-xs text-rose-700">
                Try clearing your brand filter, or explore our full range of curated beauty essentials.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-full gold-shimmer-btn px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {mobileFiltersOpen ? (
        <div className="fixed inset-0 z-50 flex justify-start lg:hidden">
          <div
            className="fixed inset-0 bg-rose-950/40 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 h-full w-full max-w-xs overflow-y-auto bg-ivory p-4">
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-blush-200 bg-white text-rose-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {filterSidebar}
          </div>
        </div>
      ) : null}
    </div>
  );
}
