import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import contactImage from "@/../public/images/contact.png";
import { Phone, Mail, Instagram } from "lucide-react";
import { contactChannels } from "@/data/contact";
import { ContactForm } from "@/components/contact/contact-form";
import { FadeIn } from "@/components/fade-in";

export const metadata: Metadata = {
  title: "Lemoco – Contact",
  description:
    "Contact Lemoco for pricing, availability and tailored recommendations via WhatsApp, email or our enquiry form.",
};

const iconMap = {
  whatsapp: Phone,
  email: Mail,
  instagram: Instagram,
};

export default function ContactPage({
  searchParams,
}: {
  searchParams: { product?: string };
}) {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-14 px-4 pb-16 pt-10 sm:space-y-16 sm:px-6 sm:pt-14 lg:space-y-20 lg:px-8">
      <FadeIn immediate>
        <section className="relative overflow-hidden rounded-[40px] border border-white/10 bg-black/50 p-6 sm:p-8 lg:p-12">
          <Image
            src={contactImage}
            alt="Concierge team orchestrating Lemoco orders"
            fill
            priority
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/70 to-surface/80" />
          <div className="relative space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-accent-gold">
              Private concierge
            </p>
            <h1 className="font-serif text-3xl leading-snug text-text sm:text-4xl">
              Contact Lemoco
            </h1>
            <p className="max-w-3xl text-base text-text-muted sm:text-lg">
              Tell us the occasion, quantities, preferred species and timeline. We’ll respond privately with availability,
              pricing tiers and all service logistics within 24 hours.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="tel:+33612345678"
                className="rounded-full border border-accent-gold/70 bg-accent-gold/20 px-6 py-3 text-sm font-semibold text-text transition hover:bg-accent-gold hover:text-background"
              >
                Call concierge
              </Link>
              <Link
                href="#form"
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-text transition hover:border-accent-gold/60"
              >
                Jump to form
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-text-muted">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-gold">
                  Response
                </p>
                <p className="text-2xl text-text">Under 24h</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-text-muted">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-gold">
                  Channels
                </p>
                <p className="text-2xl text-text">WhatsApp · Email</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-text-muted">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-gold">
                  Coverage
                </p>
                <p className="text-2xl text-text">EU · ME</p>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="grid items-stretch gap-5 rounded-3xl border border-white/5 bg-surface/60 p-5 sm:grid-cols-2 sm:p-6 md:grid-cols-3">
          {contactChannels.map((channel) => {
            const Icon = iconMap[channel.accent as keyof typeof iconMap] ?? Phone;
            return (
              <div
                key={channel.title}
                className="flex h-full flex-col gap-2 rounded-2xl border border-white/5 bg-surface/70 p-4"
              >
                <div>
                  <Icon className="h-6 w-6 text-accent-gold" />
                  <p className="text-sm font-semibold text-accent-gold">
                    {channel.title}
                  </p>
                </div>
                <p className="text-sm text-text-muted">{channel.description}</p>
                <Link
                  href={channel.href}
                  className="mt-auto text-lg text-text transition hover:text-accent-gold"
                >
                  {channel.value}
                </Link>
              </div>
            );
          })}
        </section>
      </FadeIn>

      <FadeIn>
        <div className="flex justify-center" id="form">
          <div className="w-full max-w-2xl">
            <ContactForm defaultProduct={searchParams?.product} />
          </div>
        </div>
      </FadeIn>
    </main>
  );
}
