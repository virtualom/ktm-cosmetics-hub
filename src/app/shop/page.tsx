import { Suspense } from "react";
import { ShopClient } from "@/components/ShopClient";

export const metadata = {
  title: "Shop All Cosmetics & Skincare | KTM COSMETICS HUB",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center font-serif text-xl text-rose-800">
          Loading curated beauty catalog...
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
