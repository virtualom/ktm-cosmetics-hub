export const metadata = {
  title: "Terms & Conditions | KTM COSMETICS HUB",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-gold-300 bg-white p-8 luxury-card-shadow sm:p-10">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-700">
          KTM COSMETICS HUB
        </span>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-rose-900">
          Terms & Conditions
        </h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-rose-800">
          <p>
            Product availability and applicable local handling are confirmed at checkout.
          </p>
          <p>
            Every product offered on our platform is guaranteed 100% authentic.
          </p>
          <p>
            Delivery timelines are typically same-day or next-day within Kathmandu Valley (Kathmandu, Lalitpur, Bhaktapur) and 2–4 business days across major cities in Nepal.
          </p>
        </div>
      </div>
    </div>
  );
}
