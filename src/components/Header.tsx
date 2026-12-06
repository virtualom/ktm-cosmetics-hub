"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Heart, Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop All", href: "/shop" },
  { label: "Makeup", href: "/shop?group=makeup" },
  { label: "Skincare", href: "/shop?group=skincare" },
  { label: "Haircare", href: "/shop?category=haircare" },
  { label: "Fragrances", href: "/shop?category=perfumes-fragrances" },
  { label: "Brands", href: "/brands" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Luxury Announcement Strip */}
      <div className="border-b border-gold-300/60 bg-gradient-to-r from-rose-700 via-rose-600 to-rose-700 px-3 py-1.5 text-center text-[10px] font-medium tracking-[0.08em] text-white sm:px-4 sm:text-[11px] sm:tracking-[0.14em]">
        <span className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          <Sparkles className="hidden h-3 w-3 text-gold-200 sm:inline" />
          <span className="hidden sm:inline">100% AUTHENTIC INTERNATIONAL COSMETICS IN NEPAL •</span>
          <span>•</span>
          <Sparkles className="hidden h-3 w-3 text-gold-200 sm:inline" />
        </span>
      </div>

      {/* Main Sticky Navigation */}
      <div className="border-b border-gold-300/50 blush-glass shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold-300/80 bg-white text-rose-900 sm:h-9 sm:w-9 xl:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <BrandLogo compact />
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden items-center gap-4 xl:flex 2xl:gap-5">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href.split("?")[0]);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                    isActive
                      ? "text-rose-700"
                      : "text-rose-900/85 hover:text-gold-700"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-300/70 bg-white text-rose-900 transition hover:border-gold-500 hover:bg-blush-50 sm:h-9 sm:w-9"
            >
              <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-8 w-8 items-center justify-center rounded-full border border-gold-300/70 bg-white text-rose-900 transition hover:border-gold-500 hover:bg-blush-50 sm:h-9 sm:w-9"
            >
              <Heart className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              {wishlist.length > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              ) : null}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping cart"
              className="relative flex h-8 w-8 items-center justify-center rounded-full border border-gold-400 bg-gradient-to-br from-blush-50 to-white text-rose-900 transition hover:border-gold-600 hover:bg-gold-100/50 sm:h-9 sm:w-9"
            >
              <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full gold-gradient-bg px-1 text-[10px] font-bold text-white shadow-xs">
                  {cartCount}
                </span>
              ) : null}
            </button>

          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileOpen ? (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-blush-200 bg-white px-4 py-4 xl:hidden"
          >
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-blush-200 bg-blush-50/70 px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-rose-900 transition hover:border-gold-400 hover:bg-blush-100"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
