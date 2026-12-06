import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  compact?: boolean;
  align?: "left" | "center";
}

export function BrandLogo({ compact = false, align = "left" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex shrink-0 items-center gap-2 sm:gap-3 focus:outline-none ${
        align === "center" ? "justify-center" : ""
      }`}
      aria-label="KTM COSMETICS HUB Home"
    >
      <div
        className={`relative shrink-0 overflow-hidden rounded-full border border-gold-400/80 bg-white shadow-sm transition-transform duration-300 group-hover:scale-105 ${
          compact ? "h-9 w-9 sm:h-12 sm:w-12" : "h-14 w-14"
        }`}
      >
        <Image
          src="/images/ktm-logo.jpg"
          alt="KTM COSMETICS HUB Logo"
          fill
          sizes={compact ? "48px" : "56px"}
          priority
          className="scale-[1.04] object-cover"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-serif font-semibold text-rose-900 transition-colors group-hover:text-rose-700 ${
            compact
              ? "text-[12px] tracking-[0.04em] sm:text-base sm:tracking-[0.12em] xl:text-lg"
              : "text-lg tracking-[0.14em] sm:text-xl"
          }`}
        >
          KTM COSMETICS HUB
        </span>
        <span
          className={`mt-1 whitespace-nowrap font-semibold text-gold-600 ${
            compact
              ? "text-[7px] tracking-[0.18em] sm:text-[9px] sm:tracking-[0.3em]"
              : "text-[9px] tracking-[0.32em] sm:text-[10px]"
          }`}
        >
          BEAUTY . STYLE . YOU
        </span>
      </div>
    </Link>
  );
}
