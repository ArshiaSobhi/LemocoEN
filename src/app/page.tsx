import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import heroImage from "@/../public/images/hero.png";
import contactImage from "@/../public/images/contact.png";
import { products } from "@/data/products";
import {
  heroStats,
  signatureCards,
  atelierHighlights,
  caviarGuidePreview,
  ritualSteps,
  partnerPlaceholders,
} from "@/data/home";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";

export const metadata: Metadata = {
  title: "Lemoco – Fine Caviar | Home",
  description:
    "A modern caviar house with a concise catalogue, obsessive sourcing and a contact-only concierge for dining rooms and private hosts.",
};

const featuredProducts = products.slice(0, 3);
const tabletExtraProduct = products[3];
const smallExtraProduct = products[4];

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-16 px-4 pb-16 pt-10 sm:space-y-20 sm:px-6 sm:pt-14 lg:space-y-28 lg:px-8">
      <FadeIn immediate>
        <section className="relative overflow-hidden rounded-[32px] border border-white/15 shadow-[0_70px_160px_rgba(0,0,0,0.55)] sm:rounded-[44px] lg:rounded-[56px]">
          <Image
            src={heroImage}
            alt="Curated caviar still life"
            fill
            priority
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/70 to-[#050608]/95" />
          <div className="relative mx-auto max-w-4xl px-5 py-14 text-left sm:px-8 sm:py-16 sm:text-center md:px-12 md:py-20 lg:px-16 lg:py-24">
            <p className="text-sm font-semibold text-accent-gold">
              Lemoco · Caviar directed with intention
            </p>
            <h1 className="mt-5 font-serif text-3xl leading-snug text-text sm:text-4xl md:text-5xl">
              Elevate the caviar moment—curation, temperature, service and storytelling handled for you.
            </h1>
            <p className="mt-4 text-base text-text-muted sm:mt-5 sm:text-lg">
              Instead of endless SKUs, we host a tight capsule of profiles. Each one is tasted by palate,
              logged with sensory metrics and delivered with serving choreography for chefs, butlers and discreet hosts.
            </p>
            <div className="mt-8 flex flex-wrap justify-start gap-3 sm:justify-center">
              <Link
                href="/products"
                className="rounded-full border border-accent-gold/70 bg-accent-gold/20 px-8 py-3 text-sm font-semibold text-text transition hover:bg-accent-gold hover:text-background"
              >
                View our selection
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-text transition hover:border-accent-gold/60"
              >
                Request the atelier
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-5 rounded-[28px] border border-white/15 bg-black/30 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-semibold text-text sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-sm text-text-muted">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      <section className="rounded-[32px] border border-white/5 bg-gradient-to-br from-surface/90 via-black/70 to-surface-muted/80 p-5 sm:rounded-[40px] sm:p-8 lg:p-12">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
          <FadeIn className="flex h-full flex-col gap-4 sm:gap-6">
            <SectionHeading
              title="A salon-grade experience, start to finish."
              label="We choreograph each step—from the first tasting brief to the final spoon—so you can host with ease."
            />
            <p className="text-base text-text-muted">
              Every order includes presentation guidance, tasting notes, calm logistics and a single point of
              contact. Think of us as the quiet backstage team keeping the ritual immaculate.
            </p>
            <div className="mt-6 rounded-[24px] border border-white/10 bg-black/30 p-5 text-left text-sm text-text-muted sm:mt-8 sm:p-6 lg:mt-auto">
              “Lemoco feels like a dedicated maître d’. They anticipate questions before we ask while keeping
              everything discreet.” <span className="text-accent-gold">— Private dining director</span>
            </div>
          </FadeIn>
          <div className="flex flex-col gap-4 sm:gap-5">
            {signatureCards.map((card, index) => (
              <FadeIn key={card.title} delay={index * 0.08}>
                <article className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-surface/80 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.35)] sm:flex-row sm:items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black/40 font-sans text-lg font-semibold text-accent-gold sm:flex-none">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-text">{card.title}</h3>
                    <p className="mt-1 text-sm text-text-muted">{card.description}</p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          title="Our signature caviars"
          label="Three sensory directions, one curated catalogue. Each product card includes tasting metrics, service cues and ordering shortcuts."
        />
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {featuredProducts.map((product, index) => (
            <FadeIn key={product.id} delay={index * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/5 bg-surface/70">
                <div className="relative overflow-hidden border-b border-white/5">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    width={520}
                    height={360}
                    className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-semibold text-text">
                    {product.tag}
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div>
                    <h3 className="font-serif text-2xl text-text">{product.name}</h3>
                    <p className="mt-2 text-sm text-text-muted">
                      {product.shortDescription}
                    </p>
                  </div>
                  <div className="mt-auto">
                    <Link
                      href={`/products#${product.id}`}
                      className="inline-flex items-center text-sm font-semibold text-accent-gold transition hover:text-text"
                    >
                      View sensory profile →
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
          {smallExtraProduct && (
            <FadeIn
              key={`small-${smallExtraProduct.id}`}
              delay={(featuredProducts.length + 0.25) * 0.05}
              className="hidden sm:block md:hidden"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/5 bg-surface/70">
                <div className="relative overflow-hidden border-b border-white/5">
                  <Image
                    src={smallExtraProduct.image}
                    alt={smallExtraProduct.imageAlt}
                    width={520}
                    height={360}
                    className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-semibold text-text">
                    {smallExtraProduct.tag}
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div>
                    <h3 className="font-serif text-2xl text-text">{smallExtraProduct.name}</h3>
                    <p className="mt-2 text-sm text-text-muted">
                      {smallExtraProduct.shortDescription}
                    </p>
                  </div>
                  <div className="mt-auto">
                    <Link
                      href={`/products#${smallExtraProduct.id}`}
                      className="inline-flex items-center text-sm font-semibold text-accent-gold transition hover:text-text"
                    >
                      View sensory profile →
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          )}
          {tabletExtraProduct && (
            <FadeIn
              key={`tablet-${tabletExtraProduct.id}`}
              delay={(featuredProducts.length + (smallExtraProduct ? 1 : 0)) * 0.05}
              className="hidden md:block lg:hidden"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/5 bg-surface/70">
                <div className="relative overflow-hidden border-b border-white/5">
                  <Image
                    src={tabletExtraProduct.image}
                    alt={tabletExtraProduct.imageAlt}
                    width={520}
                    height={360}
                    className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-semibold text-text">
                    {tabletExtraProduct.tag}
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div>
                    <h3 className="font-serif text-2xl text-text">{tabletExtraProduct.name}</h3>
                    <p className="mt-2 text-sm text-text-muted">
                      {tabletExtraProduct.shortDescription}
                    </p>
                  </div>
                  <div className="mt-auto">
                    <Link
                      href={`/products#${tabletExtraProduct.id}`}
                      className="inline-flex items-center text-sm font-semibold text-accent-gold transition hover:text-text"
                    >
                      View sensory profile →
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          )}
        </div>
        <Link
          href="/products"
          className="inline-flex items-center text-sm font-semibold text-accent-gold transition hover:text-text"
        >
          Browse every caviar →
        </Link>
      </section>

      <section className="space-y-10">
        <SectionHeading
          title="Inside the Lemoco atelier"
          label="Precision across sourcing, tasting and delivery keeps the experience calm for you."
        />
        <div className="grid items-stretch gap-6 sm:grid-cols-2">
          {atelierHighlights.map((highlight, index) => (
            <FadeIn key={highlight.title} delay={index * 0.05}>
              <article className="h-full rounded-3xl border border-white/5 bg-surface/70 p-6">
                <h3 className="font-serif text-xl text-text">{highlight.title}</h3>
                <p className="mt-3 text-text-muted">{highlight.description}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="space-y-10">
        <SectionHeading
          title="Caviar 101"
          label="Bookmarkable guides for teams and curious guests."
        />
        <div className="grid items-stretch gap-6 sm:grid-cols-2">
          {caviarGuidePreview.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.05}>
              <Link
                href="/about#guide"
                className="block h-full rounded-3xl border border-white/5 bg-surface/60 p-6 transition hover:border-accent-gold/40 hover:text-text"
              >
                <p className="text-sm font-semibold text-accent-gold/80">
                  Guide
                </p>
                <h3 className="mt-3 font-serif text-2xl text-text">{item.title}</h3>
                <p className="mt-2 text-text-muted">{item.description}</p>
              </Link>
            </FadeIn>
          ))}
        </div>
        <Link
          href="/about#guide"
          className="text-sm font-semibold text-accent-gold transition hover:text-text"
        >
          Open the full guide →
        </Link>
      </section>

      <section className="grid gap-8 rounded-[32px] border border-white/5 bg-surface/70 p-5 sm:rounded-[36px] sm:p-6 md:gap-10 md:p-8 lg:grid-cols-2 lg:items-center">
        <FadeIn className="space-y-4 self-center">
          <SectionHeading
            title="The Lemoco ritual"
            label="How we escort each order from idea to final spoon."
          />
          <ul className="space-y-6">
            {ritualSteps.map((step, index) => (
              <li key={step.title} className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-accent-gold/60 bg-black/30 font-sans text-base font-semibold text-accent-gold leading-none">
                  {index + 1}
                </div>
                <div>
                  <p className="font-serif text-xl text-text">{step.title}</p>
                  <p className="text-sm text-text-muted">{step.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </FadeIn>
        <FadeIn className="rounded-[32px] border border-white/5 bg-surface/60 p-4">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px]">
            <Image
              src="/images/about.png"
              alt="Inside the Lemoco atelier"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </FadeIn>
      </section>

      <section className="space-y-8">
        <SectionHeading
          title="Selected collaborators"
          label="Chefs, ateliers and hospitality groups that trust Lemoco."
          align="center"
        />
        <div className="grid gap-4 rounded-3xl border border-white/5 bg-surface/40 p-5 sm:p-6 sm:grid-cols-2 lg:grid-cols-3">
          {partnerPlaceholders.map((partner) => (
            <FadeIn key={partner}>
              <div className="flex items-center justify-center rounded-2xl border border-white/5 bg-surface-muted/60 p-4 text-sm font-semibold text-text-muted">
                {partner}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <FadeIn>
        <section className="grid gap-6 rounded-[32px] border border-white/5 bg-surface/70 p-5 sm:rounded-[36px] sm:p-6 md:grid-cols-2 md:items-center md:gap-8 md:p-8">
          <div className="space-y-4 self-center">
            <p className="text-sm font-semibold text-accent-gold">
              Private ordering
            </p>
            <h3 className="font-serif text-3xl text-text">
              Ready when you are. Send us the brief and we’ll orchestrate everything
              behind the scenes.
            </h3>
            <p className="text-text-muted">
              We respond within 24 hours, include recommended quantities, pricing tiers
              and serving notes tailored to your occasion.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full border border-accent-gold/70 bg-accent-gold/20 px-6 py-3 text-sm font-semibold text-text transition hover:bg-accent-gold hover:text-background"
              >
                Contact our atelier
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-text transition hover:border-accent-gold/60"
              >
                Learn our story
              </Link>
            </div>
          </div>
          <div className="rounded-[32px] border border-white/5 bg-surface/60 p-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px]">
              <Image
                src={contactImage}
                alt="Concierge contact moment"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </FadeIn>
    </main>
  );
}
