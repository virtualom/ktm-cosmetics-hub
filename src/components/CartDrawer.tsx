"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNpr } from "@/lib/format";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    subtotalNpr,
    deliveryFeeNpr,
    totalNpr,
  } = useStore();

  if (!isCartOpen) return null;

  const freeDeliveryThreshold = 5000;
  const remainingForFree = Math.max(0, freeDeliveryThreshold - subtotalNpr);
  const progressPct = Math.min(100, Math.round((subtotalNpr / freeDeliveryThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-rose-950/35 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <aside
        aria-label="Shopping Bag"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-gold-300/60 bg-ivory shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-blush-200 bg-gradient-to-r from-blush-50 via-white to-blush-50 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-gold-600" />
            <h2 className="font-serif text-2xl font-semibold text-rose-900">
              Your Beauty Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-blush-200 bg-white text-rose-800 transition hover:border-gold-400 hover:bg-blush-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        <div className="border-b border-blush-200 bg-blush-50/70 px-6 py-3">
          <p className="text-xs font-medium text-rose-800">
            {remainingForFree === 0 ? (
              <span className="flex items-center gap-1.5 font-semibold text-gold-700">
                <Sparkles className="h-3.5 w-3.5 text-gold-600" />
                Complimentary Kathmandu Valley delivery unlocked!
              </span>
            ) : (
              <>
                Complimentary delivery is available on eligible orders
              </>
            )}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-blush-200">
            <div
              className="h-full rounded-full gold-gradient-bg transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-300 bg-blush-50">
                <ShoppingBag className="h-7 w-7 text-gold-600" />
              </div>
              <p className="mt-4 font-serif text-xl font-semibold text-rose-900">
                Your beauty bag is empty
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-rose-700">
                Explore authentic international makeup, Korean skincare, and designer fragrances curated for Nepal.
              </p>
              <Link
                href="/shop"
                onClick={() => setIsCartOpen(false)}
                className="mt-6 rounded-full gold-shimmer-btn px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-md"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-blush-200">
              {cart.map((item) => (
                <li key={`${item.productId}-${item.variantId}`} className="flex gap-4 py-4">
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-blush-200 bg-blush-50"
                  >
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-gold-700">
                          {item.brandName}
                        </p>
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-serif text-base font-semibold leading-tight text-rose-900 hover:text-rose-600"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-[11px] text-rose-700">{item.variantLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variantId)}
                        aria-label={`Remove ${item.name}`}
                        className="text-rose-500 transition hover:text-rose-800"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-gold-300/80 bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.variantId, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="p-1.5 text-rose-800 hover:text-rose-600"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[24px] text-center text-xs font-semibold text-rose-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.variantId, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="p-1.5 text-rose-800 hover:text-rose-600"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-rose-900">
                        {formatNpr(item.priceNpr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 ? (
          <div className="border-t border-blush-200 bg-blush-50/80 px-6 py-5">
            <div className="space-y-1.5 text-xs text-rose-800">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold">{formatNpr(subtotalNpr)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery (Nepal)</span>
                <span className="font-semibold">
                  {deliveryFeeNpr === 0 ? "Complimentary" : formatNpr(deliveryFeeNpr)}
                </span>
              </div>
              <div className="flex justify-between border-t border-blush-200 pt-2 text-sm font-bold text-rose-900">
                <span>Order total</span>
                <span>{formatNpr(totalNpr)}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={() => setIsCartOpen(false)}
                className="flex items-center justify-center rounded-full border border-gold-400 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-rose-900 transition hover:bg-blush-50"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="flex items-center justify-center rounded-full gold-shimmer-btn px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-md"
              >
                Checkout
              </Link>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
