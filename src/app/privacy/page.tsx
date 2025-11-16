import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lemoco – Privacy",
  description:
    "Understand how Lemoco handles inquiries, contact information and browsing data.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-sm text-text-muted">
      <h1 className="font-serif text-3xl text-text">Privacy</h1>
      <p className="mt-6">
        Lemoco collects only the information you share through the contact form or
        direct communication. Details are used solely to respond to your enquiry and
        are never sold or shared. You may request deletion of your information at any
        time by emailing contact@lemoco.com.
      </p>
    </main>
  );
}
