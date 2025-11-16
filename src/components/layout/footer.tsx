import Link from "next/link";
import { Instagram, MessageCircle, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";

const currentYear = new Date().getFullYear();

const iconMap = {
  instagram: Instagram,
  whatsapp: MessageCircle,
  email: Mail,
};

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface py-12 text-sm text-text-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 md:flex-row md:justify-between">
        <div>
          <div className="font-serif text-xl text-text">Lemoco</div>
          <p className="mt-3 max-w-sm text-text-muted">
            Fine caviar, curated for unforgettable moments.
          </p>
        </div>
        <div>
          <p className="text-text">Explore</p>
          <div className="mt-3 flex flex-col gap-1">
            {siteConfig.navigation.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-text-muted transition hover:text-text"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/about#guide"
              className="text-text-muted transition hover:text-text"
            >
              Caviar Guide
            </Link>
          </div>
        </div>
        <div>
          <p className="text-text">Contact</p>
          <p className="mt-3 text-text-muted">{siteConfig.contact.email}</p>
          <p className="text-text-muted">{siteConfig.contact.phone}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-text-muted">
            {siteConfig.socials.map((social) => {
              const Icon = iconMap[social.label.toLowerCase() as keyof typeof iconMap];
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  className="flex items-center gap-2 rounded-full border border-white/5 px-3 py-1 text-xs font-semibold transition hover:border-accent-gold/60 hover:text-text"
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  {social.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t border-white/5 px-4 pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {currentYear} Lemoco. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-text transition">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-text transition">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
