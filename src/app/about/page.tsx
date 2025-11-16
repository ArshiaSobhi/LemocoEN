import type { Metadata } from "next";
import Image from "next/image";
import aboutHero from "@/../public/images/about.png";
import { values, caviarGuide } from "@/data/about";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lemoco – About Us",
  description:
    "Learn about Lemoco’s sourcing philosophy, values, founder story and the caviar guide curated for clients and partners.",
};

const qualityStack = [
  {
    title: "Sourcing brief",
    description:
      "Farms submit harvest data, water analysis and feed transparency before a lot is commissioned.",
  },
  {
    title: "Sensory grading",
    description:
      "Pearl size, snap, aroma and finish are logged blind by our tasting circle. Outliers are declined.",
  },
  {
    title: "Cold-chain choreography",
    description:
      "Lots rest in a 0–2°C room, then move with data-logged couriers. Every dispatch travels with thermometers.",
  },
  {
    title: "Service rehearsal",
    description:
      "We document plating, utensils and pacing so chefs and hosts can recreate the exact experience globally.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-16 px-4 pb-16 pt-10 sm:space-y-20 sm:px-6 sm:pt-14 lg:space-y-24 lg:px-8">
      <FadeIn immediate>
        <section className="relative overflow-hidden rounded-[40px] border border-white/10 bg-black/50 p-6 sm:p-8 lg:p-12">
          <Image
            src={aboutHero}
            alt="Inside the Lemoco atelier"
            fill
            priority
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/70 to-surface/80" />
          <div className="relative space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-accent-gold">
              About Lemoco
            </p>
            <h1 className="font-serif text-3xl leading-snug text-text sm:text-4xl">
              A quiet, modern caviar house built on traceability and timeless service.
            </h1>
            <p className="max-w-3xl text-base text-text-muted sm:text-lg">
              We keep the collection intentionally small so every label has a purpose at the table. Each lot is
              tasted by palate, escorted through a controlled cold chain and paired with service notes for chefs,
              sommeliers and discreet hosts.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-text-muted">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-gold">
                  Founded
                </p>
                <p className="text-2xl text-text">2018 · Paris</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-text-muted">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-gold">
                  Lots tasted
                </p>
                <p className="text-2xl text-text">140+ / yr</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-text-muted">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-gold">
                  Coverage
                </p>
                <p className="text-2xl text-text">Global</p>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="space-y-6 rounded-3xl border border-white/5 bg-surface/60 p-5 text-text-muted sm:p-6 md:p-8">
          <h2 className="font-serif text-3xl text-text">The Lemoco story</h2>
          <p>
            Lemoco began as a travelling tasting table hosted in private apartments across
            Paris. Chefs and butlers were frustrated with noisy catalogues and wanted a
            house that could guarantee consistent character. We responded with a concise
            trio of profiles and an obsession with temperature integrity.
          </p>
          <p>
            Today we work directly with partner farms, taste every lot before it earns
            the Lemoco label and deliver caviar with the same calm choreography—whether
            it’s a six-seat supper or a Michelin-starred menu.
          </p>
        </section>
      </FadeIn>

      <section className="space-y-6">
        <SectionHeading title="What we stand for" />
        <div className="grid items-stretch gap-5 sm:grid-cols-2">
          {values.map((value, index) => (
            <FadeIn key={value.title} delay={index * 0.05}>
              <article className="h-full rounded-3xl border border-white/5 bg-surface/60 p-5 sm:p-6">
                <h3 className="font-serif text-xl text-text">{value.title}</h3>
                <p className="mt-3 text-text-muted">{value.description}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <FadeIn>
        <section className="rounded-3xl border border-white/5 bg-surface/60 p-5 sm:p-6 md:p-8">
          <h2 className="font-serif text-3xl text-text">
            From farm to table, without shortcuts.
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {qualityStack.map((item, index) => (
              <div key={item.title} className="rounded-2xl border border-white/5 bg-surface/70 p-5">
                <p className="text-sm font-semibold text-accent-gold">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 font-serif text-xl text-text">{item.title}</h3>
                <p className="text-sm text-text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="rounded-3xl border border-white/5 bg-surface/60 p-5 sm:p-6 md:p-8">
          <h2 className="font-serif text-3xl text-text">Behind Lemoco</h2>
          <p className="mt-4 text-base text-text-muted sm:text-lg">
            “I wanted to build something quiet and considered. A small collection of
            caviars that you can choose from with confidence, knowing that each one has a
            clear place at the table. Lemoco is the result of that idea – nothing
            excessive, everything intentional.”
          </p>
          <p className="mt-4 text-sm text-text-muted">
            — Arman S., Founder & Head Taster
          </p>
        </section>
      </FadeIn>

      <section id="guide" className="space-y-6">
        <SectionHeading
          title="Caviar, simply explained."
          label="Bookmark this guide or share it with guests — it covers the essentials."
        />
        <div className="space-y-4">
          {caviarGuide.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.05}>
              <article className="rounded-3xl border border-white/5 bg-surface/50 p-5 sm:p-6">
                <h3 className="font-serif text-2xl text-text">{item.title}</h3>
                <p className="mt-3 text-text-muted">{item.body}</p>
              </article>
            </FadeIn>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 sm:gap-4">
          <Link
            href="/products"
            className="rounded-full border border-accent-gold/70 bg-accent-gold/10 px-6 py-3 text-sm font-semibold text-text transition hover:bg-accent-gold hover:text-background"
          >
            Explore our selection
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-text transition hover:border-accent-gold/60"
          >
            Personalized recommendations
          </Link>
        </div>
      </section>
    </main>
  );
}
