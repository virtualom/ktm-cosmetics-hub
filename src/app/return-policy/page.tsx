export const metadata = {
  title: "Return & Refund Policy | KTM COSMETICS HUB",
};

export default function ReturnPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-gold-300 bg-white p-8 luxury-card-shadow sm:p-10">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-700">
          KTM COSMETICS HUB
        </span>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-rose-900">
          Return & Refund Policy
        </h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-rose-800">
          <p>
            For hygiene and cosmetic safety, unopened and sealed beauty products may be returned or exchanged within 7 days of delivery in Kathmandu, Lalitpur, Bhaktapur, or nationwide across Nepal.
          </p>
          <p>
            If an item arrives damaged in transit or differs from your order, please message our WhatsApp Beauty Concierge within 48 hours of delivery with your order number for a complimentary replacement or full NPR refund.
          </p>
          <p>
            Opened or used lipsticks, mascaras, serums, and fragrances cannot be returned unless defective.
          </p>
        </div>
      </div>
    </div>
  );
}
