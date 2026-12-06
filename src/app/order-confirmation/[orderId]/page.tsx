"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2, PackageCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNpr } from "@/lib/format";

export default function OrderConfirmationPage() {
  const params = useParams<{ orderId: string }>();
  const { getOrderById } = useStore();
  const order = getOrderById(params.orderId);

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-gold-300 bg-white p-10 luxury-card-shadow">
          <h1 className="font-serif text-3xl font-semibold text-rose-900">
            Order Confirmation
          </h1>
          <p className="mt-2 text-xs text-rose-700">
            We could not locate this order ID in your current session.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-full border border-gold-400 bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-rose-900"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-gold-400/80 bg-white shadow-2xl">
        <div className="bg-gradient-to-r from-rose-700 via-rose-500 to-blush-400 px-6 py-10 text-center text-white">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-200 bg-white/15 backdrop-blur-xs">
            <CheckCircle2 className="h-9 w-9 text-gold-100" />
          </div>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-100">
            Order Confirmed • Thank You!
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold sm:text-4xl">
            Your Luxury Beauty Parcel Is Reserved
          </h1>
          <p className="mt-2 text-xs text-blush-50">
            Order Reference: <strong className="text-gold-100">{order.orderNumber}</strong>
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-blush-200 bg-blush-50/70 p-4 text-xs sm:grid-cols-3">
            <div>
              <p className="font-semibold uppercase tracking-wider text-gold-700">Customer</p>
              <p className="mt-1 font-semibold text-rose-900">{order.customerName}</p>
              <p className="text-rose-700">{order.customerPhone}</p>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-wider text-gold-700">Delivery To</p>
              <p className="mt-1 font-semibold text-rose-900">{order.city}</p>
              <p className="text-rose-700">{order.address}</p>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-wider text-gold-700">Payment</p>
              <p className="mt-1 font-semibold text-rose-900">{order.paymentMethod}</p>
              <p className="inline-flex items-center gap-1 text-gold-700">
                <PackageCheck className="h-3.5 w-3.5" /> {order.status}
              </p>
            </div>
          </div>

          <ul className="mt-6 divide-y divide-blush-100">
            {order.items.map((item, idx) => (
              <li key={idx} className="flex items-center gap-4 py-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-blush-200">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="font-serif text-base font-semibold text-rose-900">
                    {item.name}
                  </p>
                  <p className="text-xs text-rose-700">
                    {item.variantLabel} × {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-bold text-rose-900">
                  {formatNpr(item.priceNpr * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-1.5 border-t border-blush-200 pt-4 text-xs text-rose-800">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatNpr(order.subtotalNpr)}</span>
            </div>
            {order.discountNpr > 0 ? (
              <div className="flex justify-between text-gold-700">
                <span>Promo Savings</span>
                <span>-{formatNpr(order.discountNpr)}</span>
              </div>
            ) : null}
            <div className="flex justify-between">
              <span>Delivery</span>
              <span>
                {order.deliveryFeeNpr === 0 ? "Complimentary" : formatNpr(order.deliveryFeeNpr)}
              </span>
            </div>
            <div className="flex justify-between border-t border-blush-200 pt-2 text-base font-bold text-rose-900">
              <span>Order total</span>
              <span>{formatNpr(order.totalNpr)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-gold-400 bg-white px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-rose-900 hover:bg-blush-50"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
