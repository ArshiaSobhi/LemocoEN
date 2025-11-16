"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  products as allProducts,
  intensityFilters,
  occasionFilters,
  speciesFilters,
  sortOptions,
  type Product,
} from "@/data/products";
import { ProductCard } from "./product-card";

const intensityRank: Record<string, number> = {
  Mild: 1,
  Medium: 2,
  Intense: 3,
};

const priceRank = (tier: string) => tier.replace(/[^€]/g, "").length;

type ProductShowcaseProps = {
  products?: Product[];
};

export function ProductShowcase({
  products = allProducts,
}: ProductShowcaseProps) {
  const [intensity, setIntensity] = useState<string | null>(null);
  const [occasion, setOccasion] = useState<string | null>(null);
  const [species, setSpecies] = useState<string | null>(null);
  const [sort, setSort] = useState<string>(sortOptions[0]);
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products
      .filter((product) => {
        if (intensity && product.intensityCategory !== intensity) return false;
        if (occasion && !product.occasionTags.includes(occasion)) return false;
        if (species && !product.species.includes(species)) return false;
        if (normalizedQuery) {
          const haystack = [
            product.name,
            product.shortDescription,
            ...product.description,
          ]
            .join(" ")
            .toLowerCase();
          if (!haystack.includes(normalizedQuery)) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sort === "Price tier: Low to high") {
          return priceRank(a.priceTier) - priceRank(b.priceTier);
        }
        if (sort === "Intensity: Low to high") {
          return (
            intensityRank[a.intensityCategory] - intensityRank[b.intensityCategory]
          );
        }
        return 0; // Recommended keeps original order
      });
  }, [products, intensity, occasion, species, sort, query]);

  return (
    <div className="space-y-10">
      <div className="space-y-5 rounded-3xl border border-white/5 bg-surface/70 p-5 sm:space-y-6 sm:p-6 md:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="flex-1">
            <label className="text-sm font-semibold text-text">Search catalogue</label>
            <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/10 bg-surface-muted/60 px-4 py-2">
              <Search className="h-4 w-4 text-text-muted" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name, tasting note or profile"
                className="flex-1 bg-transparent text-sm text-text placeholder:text-text-muted focus:outline-none"
              />
            </div>
          </div>
          <div className="w-full lg:w-64">
            <label className="text-sm font-semibold text-text">Sort</label>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="input mt-2 bg-surface-muted/60"
            >
              {sortOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="text-sm font-semibold text-text">
            Intensity
            <select
              value={intensity ?? ""}
              onChange={(event) =>
                setIntensity(event.target.value ? event.target.value : null)
              }
              className="input mt-2 bg-surface-muted/60"
            >
              <option value="">All intensities</option>
              {intensityFilters.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold text-text">
            Occasion
            <select
              value={occasion ?? ""}
              onChange={(event) =>
                setOccasion(event.target.value ? event.target.value : null)
              }
              className="input mt-2 bg-surface-muted/60"
            >
              <option value="">All occasions</option>
              {occasionFilters.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold text-text">
            Species
            <select
              value={species ?? ""}
              onChange={(event) =>
                setSpecies(event.target.value ? event.target.value : null)
              }
              className="input mt-2 bg-surface-muted/60"
            >
              <option value="">All species</option>
              {speciesFilters.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid gap-8">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {filtered.length === 0 && (
          <p className="rounded-3xl border border-white/5 bg-surface/60 p-8 text-center text-text-muted">
            No products match this filter set. Clear one of the controls to explore the
            catalogue.
          </p>
        )}
      </div>
    </div>
  );
}
