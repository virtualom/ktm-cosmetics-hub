"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";
import { StoreContactSection } from "@/components/HomeSections";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div>
      <StoreContactSection />

      <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-gold-300 bg-white p-6 shadow-xl sm:p-10">
          <h2 className="font-serif text-3xl font-semibold text-rose-900">
            Send a Beauty Concierge Inquiry
          </h2>
          <p className="mt-1 text-xs text-rose-700">
            Ask about shade matching, bridal gifting, wholesale collaborations, or order assistance.
          </p>

          {sent ? (
            <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-gold-400 bg-blush-50 p-4 text-xs font-semibold text-gold-700">
              <Check className="h-4 w-4 text-gold-600" />
              Thank you! Our Kathmandu beauty concierge will respond within 2 business hours.
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-rose-800">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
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
            </div>
            <div>
              <label className="text-xs font-semibold text-rose-800">Message</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can help..."
                className="mt-1 w-full rounded-xl border border-blush-200 bg-blush-50/40 px-4 py-2.5 text-xs text-rose-900 focus:border-gold-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full gold-shimmer-btn px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md"
            >
              <Send className="h-3.5 w-3.5" />
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
