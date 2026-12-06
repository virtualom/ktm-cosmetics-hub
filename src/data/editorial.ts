import { BeautyTip, Testimonial } from "@/types/store";

export const BEAUTY_TIPS: BeautyTip[] = [
  {
    id: "tip-1",
    slug: "kathmandu-glass-skin-morning-ritual",
    category: "Skincare Routine",
    title: "The 4-Step Kathmandu Glass-Skin Morning Ritual",
    readTime: "4 min read",
    excerpt:
      "Combat dry Himalayan mountain air and high-altitude UV rays with layered hydration and zero-white-cast Korean SPF.",
    image: "/images/cat-skincare.jpg",
    steps: [
      "Cleanse gently without stripping natural lipids to keep your skin barrier calm.",
      "Press two pumps of COSRX Snail 96 Mucin Essence onto damp skin for bouncy hydration.",
      "Target tone and pores with 3 drops of The Ordinary Niacinamide 10% + Zinc 1%.",
      "Seal everything with Beauty of Joseon Relief Sun SPF 50+ before applying makeup.",
    ],
    recommendedProductSlugs: [
      "cosrx-snail-mucin-essence",
      "the-ordinary-niacinamide-serum",
      "beauty-of-joseon-sunscreen",
    ],
  },
  {
    id: "tip-2",
    slug: "soft-rose-gold-festive-glam",
    category: "Makeup Tutorial",
    title: "Soft Rose-Gold Glam for Weddings & Evening Events",
    readTime: "5 min read",
    excerpt:
      "Create a luminous, camera-ready rose-pink and champagne gold look that lasts 16 hours without creasing.",
    image: "/images/cat-eye-makeup.jpg",
    steps: [
      "Buff Maybelline Fit Me Matte + Poreless Foundation with a damp beauty sponge for a seamless satin canvas.",
      "Sweep shimmering rose-quartz and champagne tones from the Huda Beauty Eyeshadow Palette across the lid.",
      "Lift lashes with two coats of L'Oréal Paris Lash Paradise Mascara and pair with MAC Velvet Matte Lipstick.",
      "Lock the look in place with Charlotte Tilbury Airbrush Flawless Setting Spray.",
    ],
    recommendedProductSlugs: [
      "maybelline-fit-me-foundation",
      "huda-beauty-eyeshadow-palette",
      "mac-matte-lipstick",
      "charlotte-tilbury-setting-spray",
    ],
  },
  {
    id: "tip-3",
    slug: "luxury-overnight-repair-and-silk-hair",
    category: "Beauty Advice",
    title: "Overnight Cellular Glow & Salon-Silk Hair Care",
    readTime: "3 min read",
    excerpt:
      "Maximize your beauty sleep with peptide night serums and golden camellia hair elixirs for effortless morning radiance.",
    image: "/images/cat-haircare.jpg",
    steps: [
      "Massage Estée Lauder Advanced Night Repair onto cleansed face and neck in upward motions.",
      "Warm two drops of Kérastase Elixir Ultime L'Huile Originale between palms and smooth over mid-lengths and ends.",
      "Secure hair loosely with a pure mulberry silk scrunchie to prevent friction and frizz overnight.",
    ],
    recommendedProductSlugs: [
      "estee-lauder-advanced-night-repair",
      "kerastase-elixir-ultime-oil",
      "mulberry-silk-scrunchie-pearl-set",
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    name: "Aashna Shrestha",
    city: "Jhamsikhel, Lalitpur",
    rating: 5,
    purchasedProduct: "Charlotte Tilbury Airbrush Setting Spray",
    quote:
      "100% authentic international products delivered to my doorstep in Lalitpur the very next afternoon. The pink-and-gold gift wrapping made my unboxing feel like a luxury Parisian boutique.",
    verifiedLabel: "Verified Buyer",
  },
  {
    id: "rev-2",
    name: "Prakriti Gurung",
    city: "Lazimpat, Kathmandu",
    rating: 5,
    purchasedProduct: "COSRX Snail Mucin Essence & BOJ Sunscreen",
    quote:
      "Finally a cosmetics hub in Kathmandu where I don't have to worry about counterfeits! My Beauty of Joseon sunscreen and COSRX essence arrived sealed with batch codes intact.",
    verifiedLabel: "Verified Buyer",
  },
  {
    id: "rev-3",
    name: "Suhana Rana",
    city: "Lakeside, Pokhara",
    rating: 5,
    purchasedProduct: "Huda Beauty Rose Quartz Palette & MAC Lipstick",
    quote:
      "Ordered my bridal trousseau makeup from KTM COSMETICS HUB. Their WhatsApp beauty concierge helped me pick the exact MAC lipstick shade for my skin tone.",
    verifiedLabel: "Verified Buyer",
  },
  {
    id: "rev-4",
    name: "Riya Tuladhar",
    city: "Durbar Marg, Kathmandu",
    rating: 5,
    purchasedProduct: "Estée Lauder Advanced Night Repair",
    quote:
      "The website is a dream to browse and prices in NPR are super transparent. My Estée Lauder serum was packed impeccably and arrived within hours.",
    verifiedLabel: "Verified Buyer",
  },
];
