"use client";

import { useState } from "react";
import { MessageCircle, Sparkles, X } from "lucide-react";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open ? (
        <div className="w-72 overflow-hidden rounded-3xl border border-gold-400 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-gradient-to-r from-rose-600 to-rose-500 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-gold-200" />
              <div>
                <p className="text-xs font-bold tracking-wider">KTM BEAUTY CONCIERGE</p>
                <p className="text-[10px] text-blush-100">Shade advice & order help</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp concierge"
              className="rounded-full p-1 hover:bg-white/20"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="p-4 text-xs text-rose-800">
            <p className="rounded-2xl border border-blush-200 bg-blush-50 p-3 leading-relaxed">
              Namaste! Need help choosing a foundation shade, skincare routine, or tracking your Kathmandu delivery?
            </p>
            <a
              href="https://wa.me/9779744463330?text=Namaste%20KTM%20Cosmetics%20Hub!%20I%20would%20like%20beauty%20assistance."
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full gold-shimmer-btn px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-md"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="WhatsApp Beauty Concierge"
        className="group flex items-center gap-2.5 rounded-full border-2 border-gold-300 bg-gradient-to-r from-rose-600 via-rose-500 to-gold-500 px-4 py-3 text-white shadow-xl transition-transform duration-200 hover:scale-105"
      >
        <MessageCircle className="h-5 w-5 text-white" />
        <span className="hidden text-xs font-semibold uppercase tracking-[0.14em] sm:inline">
          WhatsApp Beauty Help
        </span>
      </button>
    </div>
  );
}
