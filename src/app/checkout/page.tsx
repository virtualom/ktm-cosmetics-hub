"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock, ShieldCheck, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNpr } from "@/lib/format";
import { isValidEmail, isValidNepalPhone } from "@/lib/validation";
import { Order } from "@/types/store";

const NEPAL_CITIES = [
  "Kathmandu",
  "Lalitpur",
  "Bhaktapur",
  "Pokhara",
  "Chitwan",
  "Biratnagar",
  "Butwal",
  "Dharan",
];

const PAYMENT_METHODS: Order["paymentMethod"][] = [
  "Cash on Delivery",
  "eSewa",
  "Khalti",
  "Fonepay / Card",
];

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    user,
    subtotalNpr,
    discountNpr,
    deliveryFeeNpr,
    totalNpr,
    placeOrder,
  } = useStore();

  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [city, setCity] = useState(user?.city ?? "Kathmandu");
  const [address, setAddress] = useState(user?.address ?? "");
  const [paymentMethod, setPaymentMethod] =
    useState<Order["paymentMethod"]>("Cash on Delivery");
  const [formError, setFormError] = useState<string | null>(null);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-gold-300 bg-white p-12 luxury-card-shadow">
          <h1 className="font-serif text-3xl font-semibold text-rose-900">
            Your beauty bag is empty
          </h1>
          <p className="mt-2 text-xs text-rose-700">
            Add products to your shopping bag before proceeding to checkout.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-block rounded-full gold-shimmer-btn px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white"
          >
            Browse Cosmetics
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setFormError("Please enter your full name.");
      return;
    }
    if (!isValidNepalPhone(phone)) {
      setFormError("Please enter a valid contact phone number (at least 7 digits).");
      return;
    }
    if (!isValidEmail(email)) {
      setFormError("Please enter a valid email address.");
      return;
    }
    if (address.trim().length < 5) {
      setFormError("Please enter a complete street address and landmark.");
      return;
    }
    setFormError(null);
    const createdOrder = placeOrder({
      customerName: fullName.trim(),
      customerEmail: email.trim(),
      customerPhone: phone.trim(),
      city,
      address: address.trim(),
      paymentMethod,
    });
    router.push(`/order-confirmation/${createdOrder.id}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-blush-200 pb-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-700">
          Secure Express Checkout
        </span>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-rose-900">
          Complete Your Beauty Order
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Shipping & Payment */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border border-gold-300/70 bg-white p-6 luxury-card-shadow">
            <h2 className="font-serif text-2xl font-semibold text-rose-900">
              1. Delivery Details (Nepal)
            </h2>
            {formError ? (
              <p className="mt-3 rounded-xl border border-rose-300 bg-blush-100 px-4 py-2 text-xs font-semibold text-rose-800">
                {formError}
              </p>
            ) : null}
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-rose-800">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Ananya Shrestha"
                  className="mt-1 w-full rounded-xl border border-blush-200 bg-blush-50/40 px-4 py-2.5 text-xs text-rose-900 focus:border-gold-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-rose-800">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+977 98XXXXXXXX"
                  className="mt-1 w-full rounded-xl border border-blush-200 bg-blush-50/40 px-4 py-2.5 text-xs text-rose-900 focus:border-gold-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-rose-800">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-xl border border-blush-200 bg-blush-50/40 px-4 py-2.5 text-xs text-rose-900 focus:border-gold-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-rose-800">City / Valley</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-blush-200 bg-blush-50/40 px-4 py-2.5 text-xs text-rose-900 focus:border-gold-400 focus:outline-none"
                >
                  {NEPAL_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-rose-800">
                  Street Address & Landmark
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ward, Tole, House No., Nearby Landmark"
                  className="mt-1 w-full rounded-xl border border-blush-200 bg-blush-50/40 px-4 py-2.5 text-xs text-rose-900 focus:border-gold-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-gold-300/70 bg-white p-6 luxury-card-shadow">
            <h2 className="font-serif text-2xl font-semibold text-rose-900">
              2. Payment Method
            </h2>
            <p className="mt-1 text-xs text-rose-700">
              Demo checkout ready for future eSewa, Khalti, Fonepay & gateway integration.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method}
                  className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition ${
                    paymentMethod === method
                      ? "border-gold-500 bg-blush-50 shadow-xs"
                      : "border-blush-200 bg-white hover:border-gold-300"
                  }`}
                >
                  <span className="text-xs font-semibold text-rose-900">{method}</span>
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                    className="h-4 w-4 accent-rose-600"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Order Review */}
        <aside className="lg:col-span-5">
          <div className="rounded-3xl border border-gold-300 bg-white p-6 luxury-card-shadow">
            <h2 className="font-serif text-2xl font-semibold text-rose-900">
              Order Review
            </h2>

            <ul className="mt-4 divide-y divide-blush-100">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.variantId}`}
                  className="flex items-center gap-3 py-3"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-blush-200">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-sm font-semibold text-rose-900">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-rose-700">
                      {item.variantLabel} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-rose-900">
                    {formatNpr(item.priceNpr * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-blush-200 pt-4 text-xs text-rose-800">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold">{formatNpr(subtotalNpr)}</span>
              </div>
              {discountNpr > 0 ? (
                <div className="flex justify-between text-gold-700">
                  <span>Promo Discount</span>
                  <span className="font-semibold">-{formatNpr(discountNpr)}</span>
                </div>
              ) : null}
              <div className="flex justify-between">
                <span>Delivery ({city})</span>
                <span className="font-semibold">
                  {deliveryFeeNpr === 0 ? "Complimentary" : formatNpr(deliveryFeeNpr)}
                </span>
              </div>
              <div className="flex justify-between border-t border-blush-200 pt-3 text-base font-bold text-rose-900">
                <span>Order total</span>
                <span>{formatNpr(totalNpr)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full gold-shimmer-btn px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-lg"
            >
              <Lock className="h-4 w-4" />
              Confirm & Place Order
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-rose-700">
              <ShieldCheck className="h-4 w-4 text-gold-600" />
              Complimentary pink-and-gold gift packaging included
              <Sparkles className="h-3.5 w-3.5 text-gold-600" />
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
