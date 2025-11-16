"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl transition-shadow supports-[backdrop-filter]:bg-background/60",
        scrolled ? "shadow-lg shadow-black/40" : "shadow-none",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center px-4 sm:h-20 sm:px-6 lg:px-8">
        <div className="flex flex-1 justify-start">
          <Link
            href="/"
            className="font-serif text-2xl text-text hover:text-accent-gold transition-colors"
          >
            Lemoco
          </Link>
        </div>
        <nav className="hidden flex-1 items-center justify-center gap-6 text-sm font-medium text-text-muted lg:gap-8 md:flex">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors",
                pathname === item.href
                  ? "text-text"
                  : "text-text-muted hover:text-text",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden flex-1 justify-end md:flex">
          <Link
            href="/contact"
            className="rounded-full border border-accent-gold/70 bg-accent-gold/10 px-5 py-2 text-sm text-text transition hover:bg-accent-gold hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60"
          >
            Contact for Orders
          </Link>
        </div>
        <Link
          href="/contact"
          className="md:hidden rounded-full border border-accent-gold/70 bg-accent-gold/10 px-4 py-2 text-sm text-text transition hover:bg-accent-gold hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60"
        >
          Contact
        </Link>
      </div>
      <nav className="flex justify-center gap-4 border-t border-white/5 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-text-muted sm:text-sm md:hidden">
        {siteConfig.navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "transition-colors",
              pathname === item.href ? "text-text" : "hover:text-text",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
