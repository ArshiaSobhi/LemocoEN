"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Product } from "@/data/products";
import { TasteProfile } from "./taste-profile";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <article className="group rounded-3xl border border-white/5 bg-surface/80 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)] transition hover:-translate-y-1 hover:border-accent-gold/40 sm:p-6 md:p-8">
      <div className="flex flex-col gap-1 text-xs font-semibold text-text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="uppercase tracking-[0.2em] text-accent-gold/80">{product.tag}</p>
        <p>Price tier: {product.priceTier}</p>
      </div>
      <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-stretch md:gap-8">
        <div className="md:w-1/3 md:flex">
          <div className="relative h-64 flex-1 overflow-hidden rounded-2xl border border-white/5 bg-surface-muted/70 shadow-inner md:h-full md:min-h-[320px]">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover object-center transition duration-500 group-hover:scale-[1.02]"
              priority={false}
            />
          </div>
        </div>
        <div className="md:w-2/3">
          <h3 className="font-serif text-2xl text-text">{product.name}</h3>
          <p className="mt-2 text-text-muted">{product.shortDescription}</p>
          <div className="mt-6">
            <TasteProfile metrics={product.tasteProfile} />
          </div>
          <p className="mt-6 text-sm text-text-muted">
            Serving suggestion: {product.servingSuggestion}
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-text-muted">
            {product.useCases.map((use) => (
              <span key={use} className="rounded-full border border-white/10 px-4 py-1">
                {use}
              </span>
            ))}
          </div>
          <button
            className="mt-6 flex items-center gap-2 text-sm font-semibold text-accent-gold transition hover:text-text focus-visible:outline-none"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls={`${product.id}-details`}
          >
            View details
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform",
                open ? "rotate-180" : "rotate-0",
              )}
            />
          </button>
        </div>
      </div>

      <div
        id={`${product.id}-details`}
        className={cn(
          "mt-6 space-y-4 border-t border-white/5 pt-6 text-sm text-text-muted transition-[max-height,opacity] duration-500 ease-out",
          open ? "max-h-[999px] opacity-100" : "max-h-0 opacity-0 overflow-hidden",
        )}
      >
        {product.description.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold text-text">Species</dt>
            <dd>{product.species}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-text">Origin</dt>
            <dd>{product.origin}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-text">Sizes</dt>
            <dd>{product.sizeOptions.join(" · ")}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-text">Storage</dt>
            <dd>{product.storageInfo}</dd>
          </div>
        </dl>
        <p className="text-xs font-semibold text-text">Availability</p>
        <p>{product.availabilityNote}</p>
        <div className="rounded-2xl border border-accent-gold/50 bg-accent-gold/5 p-6 text-text">
          <p className="text-sm font-semibold">How to order</p>
          <p className="mt-3 text-text-muted">
            To request pricing and availability for {product.name}, let us know your
            preferred tin size and approximate quantity.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={`https://wa.me/3312345678?text=I%20would%20like%20to%20order%20${encodeURIComponent(product.name)}`}
              className="rounded-full border border-accent-gold/60 px-4 py-2 text-xs font-semibold text-accent-gold transition hover:bg-accent-gold hover:text-background"
            >
              Contact via WhatsApp
            </Link>
            <Link
              href={`/contact?product=${product.id}`}
              className="rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-text transition hover:border-accent-gold/60"
            >
              Contact form
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
