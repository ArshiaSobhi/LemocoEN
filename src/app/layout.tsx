import type { Metadata } from "next";
import { Playfair_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/data/site";
import { ServiceWorkerRegister } from "@/components/layout/service-worker-register";
import { ScrollManager } from "@/components/layout/scroll-manager";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lemoco.com"),
  title: {
    default: "Lemoco – Fine Caviar",
    template: "%s | Lemoco",
  },
  description:
    "Lemoco curates a concise collection of fine caviars with traceable sourcing, careful grading and tailored service.",
  openGraph: {
    title: "Lemoco – Fine Caviar",
    description:
      "Presentation-led caviar catalogue with curated selections, tasting notes and direct contact to order.",
    url: "https://lemoco.com",
    siteName: "Lemoco",
    images: [
      {
        url: "/images/hero.png",
        width: 1200,
        height: 630,
        alt: "Lemoco – Fine Caviar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lemoco – Fine Caviar",
    description:
      "Curated caviar selection with tailored, contact-only ordering.",
    images: ["/images/hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background text-text">
      <body className={`${playfair.variable} ${spaceGrotesk.variable} min-h-screen`}>
        <ServiceWorkerRegister />
        <ScrollManager />
        <Navbar />
        <div className="bg-[url('/images/hero-texture.svg')] bg-cover bg-fixed bg-top">
          <div className="bg-gradient-to-b from-black/60 via-black/40 to-background">
            {children}
          </div>
        </div>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: siteConfig.name,
              url: "https://lemoco.com",
              sameAs: siteConfig.socials.map((s) => s.href),
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Sales",
                email: siteConfig.contact.email,
                telephone: siteConfig.contact.phone,
                areaServed: "Europe",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
