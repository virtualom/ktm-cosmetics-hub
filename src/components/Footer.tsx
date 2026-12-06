"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Instagram, Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-gold-300/70 bg-gradient-to-b from-blush-50 via-white to-blush-100/70 text-rose-900">
      {/* Newsletter Strip */}
      <div className="border-b border-blush-200 bg-gradient-to-r from-blush-100/80 via-white to-blush-100/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:px-8">
          <div className="max-w-lg text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-700">
              <Sparkles className="h-3.5 w-3.5 text-gold-600" />
              KTM Beauty Insider Club
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-rose-900 sm:text-3xl">
              Exclusive Luxury Drops
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-rose-700">
              Receive curated K-beauty restock alerts, bridal glow tips, and VIP member offers straight to your inbox.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row">
            {subscribed ? (
              <div className="flex w-full items-center justify-center gap-2 rounded-full border border-gold-400 bg-white px-5 py-3 text-xs font-semibold text-gold-700 shadow-xs">
                <Check className="h-4 w-4 text-gold-600" />
                Welcome to the Beauty Club!
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email for newsletter"
                  className="flex-1 rounded-full border border-gold-300 bg-white px-5 py-3 text-xs text-rose-900 placeholder:text-rose-400 focus:border-gold-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full gold-shimmer-btn px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-md"
                >
                  <Send className="h-3.5 w-3.5" />
                  Subscribe
                </button>
              </>
            )}
          </form>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <BrandLogo />
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-rose-800">
            Kathmandu&rsquo;s premier luxury cosmetics destination. Curating 100% authentic international makeup, Korean skincare, haircare elixirs, and designer fragrances.
          </p>

          <div className="mt-5 space-y-2 text-xs text-rose-800">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" />
              <span>Birendra Marg, Birendra Chowk, Kadaghari, 44600, Nepal • Open Daily 8:00 AM – 8:00 PM • (Near Everest Bank Limited), Ground Floor</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-gold-600" />
              +977 9744463330
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 shrink-0 text-gold-600" />
              ktmcosmeticshub@gmail.com
            </p>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-300 bg-white text-rose-800 transition hover:border-gold-500 hover:bg-blush-50"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61596847575655"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-300 bg-white text-rose-800 transition hover:border-gold-500 hover:bg-blush-50"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2z" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@ktm.cosmetics.hub?is_from_webapp=1&sender_device=pc"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-300 bg-white text-rose-800 transition hover:border-gold-500 hover:bg-blush-50"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Shop Categories */}
        <div>
          <h4 className="font-serif text-lg font-semibold text-rose-900">Shop Categories</h4>
          <ul className="mt-3 space-y-2 text-xs text-rose-800">
            <li><Link href="/shop?category=face-makeup" className="hover:text-gold-700">Face Makeup</Link></li>
            <li><Link href="/shop?category=eye-makeup" className="hover:text-gold-700">Eye Makeup</Link></li>
            <li><Link href="/shop?category=lip-makeup" className="hover:text-gold-700">Lip Makeup</Link></li>
            <li><Link href="/shop?category=skincare" className="hover:text-gold-700">Skincare</Link></li>
            <li><Link href="/shop?category=sunscreen" className="hover:text-gold-700">Sunscreen</Link></li>
            <li><Link href="/shop?category=haircare" className="hover:text-gold-700">Haircare</Link></li>
            <li><Link href="/shop?category=perfumes-fragrances" className="hover:text-gold-700">Perfumes & Fragrances</Link></li>
            <li><Link href="/shop?category=makeup-tools" className="hover:text-gold-700">Makeup Tools</Link></li>
          </ul>
        </div>

        {/* Popular Brands */}
        <div>
          <h4 className="font-serif text-lg font-semibold text-rose-900">Popular Brands</h4>
          <ul className="mt-3 space-y-2 text-xs text-rose-800">
            <li><Link href="/shop?brand=mac-cosmetics" className="hover:text-gold-700">MAC Cosmetics</Link></li>
            <li><Link href="/shop?brand=charlotte-tilbury" className="hover:text-gold-700">Charlotte Tilbury</Link></li>
            <li><Link href="/shop?brand=dior-beauty" className="hover:text-gold-700">Dior Beauty</Link></li>
            <li><Link href="/shop?brand=estee-lauder" className="hover:text-gold-700">Estée Lauder</Link></li>
            <li><Link href="/shop?brand=cosrx" className="hover:text-gold-700">COSRX</Link></li>
            <li><Link href="/shop?brand=the-ordinary" className="hover:text-gold-700">The Ordinary</Link></li>
            <li><Link href="/shop?brand=beauty-of-joseon" className="hover:text-gold-700">Beauty of Joseon</Link></li>
            <li><Link href="/brands" className="font-semibold text-gold-700 hover:text-rose-700">Explore All 40 Brands →</Link></li>
          </ul>
        </div>

        {/* Support & Policies */}
        <div>
          <h4 className="font-serif text-lg font-semibold text-rose-900">Customer Care</h4>
          <ul className="mt-3 space-y-2 text-xs text-rose-800">
            <li><Link href="/about" className="hover:text-gold-700">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-gold-700">Contact & Store Locator</Link></li>
            <li><Link href="/wishlist" className="hover:text-gold-700">My Wishlist</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-gold-700">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-gold-700">Terms & Conditions</Link></li>
            <li><Link href="/return-policy" className="hover:text-gold-700">Return & Refund Policy</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold-300/50 bg-blush-100/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-[11px] text-rose-800 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} KTM COSMETICS HUB — BEAUTY . STYLE . YOU. All rights reserved.</p>
          <p className="font-medium text-gold-700">
            Kathmandu, Nepal
          </p>
        </div>
      </div>
    </footer>
  );
}
