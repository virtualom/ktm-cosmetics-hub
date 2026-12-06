"use client";

import { Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function ToastNotification() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-gold-400 bg-white/95 px-5 py-2.5 text-xs font-semibold text-rose-900 shadow-2xl backdrop-blur-md"
    >
      <Sparkles className="h-4 w-4 text-gold-600" />
      <span>{toastMessage}</span>
    </div>
  );
}
