import Image from "next/image";
import Link from "next/link";
import { Award, Heart, ShieldCheck, Sparkles } from "lucide-react";

export const metadata = {
  title: "About Us | KTM COSMETICS HUB — BEAUTY . STYLE . YOU",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl border border-gold-300/70 bg-white p-6 shadow-xl sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">
            <Sparkles className="h-3.5 w-3.5 text-gold-600" />
            Our Story • Kathmandu, Nepal
          </span>
          <h1 className="mt-2 font-serif text-4xl font-semibold leading-tight text-rose-900 sm:text-5xl">
            Where Luxury Beauty Meets Authenticity
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-rose-800">
            Born in the heart of Kathmandu, <strong>KTM COSMETICS HUB</strong> was founded with a singular mission: to give beauty lovers across Nepal effortless access to 100% authentic international makeup, clinical & Korean skincare, salon haircare, and signature designer fragrances—without compromise.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-rose-800">
            Guided by our philosophy <strong>BEAUTY . STYLE . YOU</strong>, every product in our Birendra Marg, Kadaghari boutique and online storefront is sourced directly from authorized global distributors, inspected for batch authenticity, and delivered in our signature blush-pink and metallic-gold packaging.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="rounded-full gold-shimmer-btn px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md"
            >
              Shop Collection
            </Link>
            <Link
              href="/brands"
              className="rounded-full border border-gold-400 bg-blush-50 px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-rose-900 hover:bg-blush-100"
            >
              Explore 40+ Brands
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold-300 lg:col-span-6">
          <Image
            src="/images/editorial-flatlay.jpg"
            alt="KTM Cosmetics Hub curated luxury makeup and skincare"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          {
            icon: ShieldCheck,
            title: "100% Batch-Verified Originals",
            body: "Every lipstick, serum, sunscreen, and perfume flacon carries verifiable original manufacturer batch codes.",
          },
          {
            icon: Award,
            title: "40+ Global Beauty Houses",
            body: "From Charlotte Tilbury, Dior, and MAC to COSRX, Beauty of Joseon, Olaplex, and Kérastase.",
          },
          {
            icon: Heart,
            title: "Personalized Beauty Concierge",
            body: "Unsure about undertones or skin barrier care? Our Kathmandu beauty advisors guide you via WhatsApp and in-store.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-blush-200 bg-white p-6 luxury-card-shadow"
          >
            <item.icon className="h-7 w-7 text-gold-600" />
            <h2 className="mt-3 font-serif text-2xl font-semibold text-rose-900">
              {item.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-rose-700">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
