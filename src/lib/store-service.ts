import { BRANDS } from "@/data/brands";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { Brand, Category, Product } from "@/types/store";

export interface ProductQueryOptions {
  search?: string;
  category?: string;
  group?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  offersOnly?: boolean;
  sortBy?: "featured" | "price-asc" | "price-desc" | "newest" | "rating";
}

export function getAllCategories(): Category[] {
  return CATEGORIES;
}

export function getAllBrands(): Brand[] {
  return BRANDS;
}

export function queryProducts(options: ProductQueryOptions = {}): Product[] {
  const {
    search,
    category,
    group,
    brand,
    minPrice,
    maxPrice,
    offersOnly,
    sortBy = "featured",
  } = options;

  let results = [...PRODUCTS];

  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brandName.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }

  if (category && category !== "all") {
    results = results.filter((p) => p.categorySlug === category);
  }

  if (group && group !== "all") {
    const slugsInGroup = CATEGORIES.filter((c) => c.group === group).map((c) => c.slug);
    results = results.filter((p) => slugsInGroup.includes(p.categorySlug));
  }

  if (brand && brand !== "all") {
    const bLower = brand.toLowerCase();
    results = results.filter(
      (p) =>
        p.brandId.toLowerCase() === bLower ||
        p.brandName.toLowerCase() === bLower
    );
  }

  if (typeof minPrice === "number") {
    results = results.filter((p) => p.priceNpr >= minPrice);
  }

  if (typeof maxPrice === "number") {
    results = results.filter((p) => p.priceNpr <= maxPrice);
  }

  if (offersOnly) {
    results = results.filter((p) => Boolean(p.discountPercent) || p.tags.includes("offer"));
  }

  switch (sortBy) {
    case "price-asc":
      results.sort((a, b) => a.priceNpr - b.priceNpr);
      break;
    case "price-desc":
      results.sort((a, b) => b.priceNpr - a.priceNpr);
      break;
    case "newest":
      results.sort((a, b) => {
        const aNew = a.tags.includes("new-arrival") ? 1 : 0;
        const bNew = b.tags.includes("new-arrival") ? 1 : 0;
        return bNew - aNew || b.reviewCount - a.reviewCount;
      });
      break;
    case "rating":
      results.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case "featured":
    default:
      results.sort((a, b) => {
        const aBest = a.tags.includes("bestseller") ? 2 : a.tags.includes("featured") ? 1 : 0;
        const bBest = b.tags.includes("bestseller") ? 2 : b.tags.includes("featured") ? 1 : 0;
        return bBest - aBest || b.reviewCount - a.reviewCount;
      });
      break;
  }

  return results;
}
