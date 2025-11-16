import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import productsHero from "@/../public/images/products-hero.png";
import contactImage from "@/../public/images/contact.png";
import { ProductShowcase } from "@/components/product-showcase";
import { FadeIn } from "@/components/fade-in";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Lemoco – Our Caviar Selection",
  description:
    "Explore Lemoco’s curated caviar collection with tasting notes, serving guidance and direct contact to order.",
};

const curationNotes = [
  {
    title: "Three houses, six moods",
    description:
      "A focused capsule of Ossetra, Classic Reserve and Noir profiles—each mapped to intensity, texture and finish.",
  },
  {
    title: "Tiered pricing guidance",
    description:
      "We provide indicative tiers (€, €€, €€€) so you can plan menus without publishing exact numbers.",
  },
  {
    title: "Service kits & staging",
    description:
      "Optional add-ons include tasting spoons, blinis, custom tins and turn-key presentation boards.",
  },
];

export default function ProductsPage() {
  const productStructuredData = products.map((product) => ({
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: `https://lemoco.com${product.image}`,
    brand: "Lemoco",
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/LimitedAvailability",
      priceCurrency: "EUR",
      price: priceRank(product.priceTier) * 50,
      url: `https://lemoco.com/products#${product.id}`,
    },
  }));

  return (
    <main className="mx-auto w-full max-w-6xl space-y-16 px-4 pb-16 pt-10 sm:space-y-20 sm:px-6 sm:pt-14 lg:space-y-24 lg:px-8" id="catalogue">
      <FadeIn immediate>
        <section className="relative overflow-hidden rounded-[40px] border border-white/10 bg-black/50 p-6 sm:p-8 lg:p-12">
          <Image
            src={productsHero}
            alt="Caviar tasting table for the Lemoco collection"
            fill
            priority
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/70 to-surface/80" />
          <div className="relative space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-accent-gold">
              Catalogue 2024/25
            </p>
            <h1 className="font-serif text-3xl leading-snug text-text sm:text-4xl">
              Our caviar selection
            </h1>
            <p className="max-w-3xl text-base text-text-muted sm:text-lg">
              Each Lemoco caviar is graded by mouthfeel, salinity and finish. Select the profile that fits
              your service—then contact us to confirm sizes, availability and logistics. No checkout. No
              guesswork.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full border border-accent-gold/70 bg-accent-gold/20 px-6 py-3 text-sm font-semibold text-text transition hover:bg-accent-gold hover:text-background"
              >
                Speak to a curator
              </Link>
              <Link
                href="#filters"
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-text transition hover:border-accent-gold/60"
              >
                Skip to filters
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-text-muted">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-gold">
                  Profiles
                </p>
                <p className="text-2xl text-text">9 curated</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-text-muted">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-gold">
                  Lead time
                </p>
                <p className="text-2xl text-text">48h</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-text-muted">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-gold">
                  Concierge
                </p>
                <p className="text-2xl text-text">Under 24h</p>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      <div id="filters">
        <ProductShowcase />
      </div>

      <FadeIn>
        <section className="grid gap-6 rounded-[32px] border border-white/5 bg-surface/70 p-5 sm:gap-8 sm:rounded-[36px] sm:p-6 md:grid-cols-2 md:items-center md:p-8">
          <div className="self-center">
            <h3 className="font-serif text-3xl text-text">Ordering concierge</h3>
            <p className="mt-3 text-text-muted">
              Pricing, availability and delivery timings are confirmed privately. Share
              your desired profile, tin sizes and target date—we’ll handle the rest.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-text-muted">
              <li>• Temperature-controlled couriers across Europe & select global cities.</li>
              <li>• WhatsApp, email or secure form updates at each milestone.</li>
              <li>• Optional serving kits and on-site guidance for launches or tastings.</li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-full border border-accent-gold/70 bg-accent-gold/20 px-6 py-3 text-sm font-semibold text-text transition hover:bg-accent-gold hover:text-background"
            >
              Discuss your selection
            </Link>
          </div>
          <div className="rounded-[28px] border border-white/5 bg-surface/60 p-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px]">
              <Image
                src={contactImage}
                alt="Concierge visual"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </FadeIn>

      <section className="grid gap-5 rounded-[28px] border border-white/5 bg-surface/60 p-5 sm:rounded-[32px] sm:p-6 md:p-8 lg:grid-cols-3">
        {curationNotes.map((note) => (
          <FadeIn key={note.title}>
            <article className="h-full rounded-2xl border border-white/5 bg-surface/80 p-5">
              <h3 className="font-serif text-xl text-text">{note.title}</h3>
              <p className="mt-2 text-sm text-text-muted">{note.description}</p>
            </article>
          </FadeIn>
        ))}
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productStructuredData) }}
      />
    </main>
  );
}

function priceRank(tier: string) {
  return tier.replace(/[^€]/g, "").length || 1;
}
