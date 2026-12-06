export type CategorySlug =
  | "face-makeup"
  | "eye-makeup"
  | "lip-makeup"
  | "skincare"
  | "sunscreen"
  | "haircare"
  | "perfumes-fragrances"
  | "beauty-accessories"
  | "body-care"
  | "makeup-tools";

export type BrandTier =
  | "Luxury Brands"
  | "Popular Makeup Brands"
  | "Skincare Brands"
  | "Haircare and Fragrance Brands"
  | "South Asian & Global Brands";

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  group: "makeup" | "skincare" | "haircare" | "fragrance" | "accessories";
  description: string;
  image: string;
  productCount: number;
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  monogram: string;
  tier: BrandTier;
  origin: string;
  tagline: string;
  image: string;
  featured?: boolean;
}

export interface ProductVariant {
  id: string;
  label: string;
  swatchHex?: string;
  priceNpr: number;
  originalPriceNpr?: number;
  stock: number;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  skinOrHairType: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brandId: string;
  brandName: string;
  categorySlug: CategorySlug;
  categoryName: string;
  priceNpr: number;
  originalPriceNpr?: number;
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  keyBenefits: string[];
  ingredients: string;
  howToUse: string;
  variants: ProductVariant[];
  tags: ("trending" | "bestseller" | "new-arrival" | "featured" | "offer")[];
  stock: number;
  sku: string;
  reviews: ProductReview[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  variantLabel: string;
  name: string;
  brandName: string;
  priceNpr: number;
  originalPriceNpr?: number;
  image: string;
  slug: string;
  quantity: number;
}

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  brandName: string;
  variantLabel: string;
  priceNpr: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: "Confirmed" | "Preparing" | "Out for Delivery" | "Delivered";
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  city: string;
  address: string;
  paymentMethod: "Cash on Delivery" | "eSewa" | "Khalti" | "Fonepay / Card";
  promoCode?: string;
  subtotalNpr: number;
  discountNpr: number;
  deliveryFeeNpr: number;
  totalNpr: number;
  items: OrderItemSnapshot[];
}

export interface CustomerUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  joinedAt: string;
}

export interface BeautyTip {
  id: string;
  slug: string;
  category: string;
  title: string;
  readTime: string;
  excerpt: string;
  image: string;
  steps: string[];
  recommendedProductSlugs: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  purchasedProduct: string;
  quote: string;
  verifiedLabel: string;
}
