"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNpr } from "@/lib/format";

export default function CartPage() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    subtotalNpr,
    deliveryFeeNpr,
    totalNpr,
  } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-blush-200 pb-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-700">
          KTM COSMETICS HUB
        </span>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-rose-900">
          Your Shopping Bag
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-gold-300/60 bg-white p-14 text-center luxury-card-shadow">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-300 bg-blush-50">
            <ShoppingBag className="h-7 w-7 text-gold-600" />
          </div>
          <h2 className="mt-4 font-serif text-2xl font-semibold text-rose-900">
            Your beauty bag is currently empty
          </h2>
          <p className="mt-1 max-w-md text-xs text-rose-700">
            Discover our best-selling luxury lipsticks, serums, sunscreens, and designer fragrances.
          </p>
          <Link
            href="/shop"
            className="mt-6 rounded-full gold-shimmer-btn px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Bag Items */}
          <div className="space-y-4 lg:col-span-8">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="flex flex-col gap-4 rounded-3xl border border-blush-200 bg-white p-4 sm:flex-row sm:items-center sm:p-5 luxury-card-shadow"
              >
                <Link
                  href={`/product/${item.slug}`}
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-blush-200 bg-blush-50"
                >
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </Link>

                <div className="flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                    {item.brandName}
                  </p>
                  <Link
                    href={`/product/${item.slug}`}
                    className="font-serif text-xl font-semibold text-rose-900 hover:text-rose-600"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-rose-700">{item.variantLabel}</p>
                  <p className="mt-1 text-sm font-bold text-rose-900">
                    {formatNpr(item.priceNpr)} each
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <div className="inline-flex items-center rounded-full border border-gold-300 bg-blush-50 px-2 py-1">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.productId, item.variantId, item.quantity - 1)
                      }
                      aria-label="Decrease quantity"
                      className="p-1 text-rose-900"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[28px] text-center text-xs font-bold text-rose-900">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.productId, item.variantId, item.quantity + 1)
                      }
                      aria-label="Increase quantity"
                      className="p-1 text-rose-900"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-base font-bold text-rose-900">
                      {formatNpr(item.priceNpr * item.quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.variantId)}
                      aria-label="Remove item"
                      className="rounded-full p-1.5 text-rose-500 hover:bg-blush-50 hover:text-rose-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className="lg:col-span-4">
            <div className="rounded-3xl border border-gold-300 bg-white p-6 luxury-card-shadow">
              <h2 className="font-serif text-2xl font-semibold text-rose-900">Order Summary</h2>

              <div className="mt-5 space-y-2.5 border-t border-blush-200 pt-4 text-xs text-rose-800">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">{formatNpr(subtotalNpr)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-semibold">
                    {deliveryFeeNpr === 0 ? "Complimentary" : formatNpr(deliveryFeeNpr)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-blush-200 pt-3 text-base font-bold text-rose-900">
                  <span>Order total</span>
                  <span>{formatNpr(totalNpr)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full gold-shimmer-btn px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-lg"
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
