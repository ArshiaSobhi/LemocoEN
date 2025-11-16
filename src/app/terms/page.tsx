import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lemoco – Terms",
  description: "Simple terms covering enquiries, pricing and service scope.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-sm text-text-muted">
      <h1 className="font-serif text-3xl text-text">Terms</h1>
      <p className="mt-6">
        All Lemoco orders are handled directly to ensure availability and service
        quality. Pricing and logistics are confirmed in writing after your enquiry.
        By contacting us you agree that details shared are accurate and that
        refrigerated storage instructions will be followed upon delivery.
      </p>
    </main>
  );
}
