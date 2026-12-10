import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { BARBERS, BUSINESS, SERVICES, SITE_URL } from "@/lib/site-config";

// Self-hosted (via @fontsource) so builds never depend on reaching Google Fonts.
const anton = localFont({
  src: "../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2",
  variable: "--font-anton",
  display: "swap",
  weight: "400",
});
const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});
const playfair = localFont({
  src: [
    { path: "../node_modules/@fontsource/playfair-display/files/playfair-display-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../node_modules/@fontsource/playfair-display/files/playfair-display-latin-500-italic.woff2", weight: "500", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
});

const title = `${BUSINESS.name} | Luxury Barbershop in ${BUSINESS.address.city}, ${BUSINESS.address.region}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${BUSINESS.name}` },
  description: BUSINESS.description,
  keywords: ["luxury barbershop", "skin fade", "hot towel shave", "beard trim", "barber club", `${BUSINESS.address.city} barber`, BUSINESS.name],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: `${BUSINESS.shortName} — Welcome In.`,
    description: BUSINESS.description,
    images: [{ url: "/branding/og-image.jpg", width: 1200, height: 630, alt: "A barber finishing a skin fade inside North & Blade Barber Club" }],
  },
  twitter: { card: "summary_large_image", title: `${BUSINESS.shortName} — Welcome In.`, description: BUSINESS.description, images: ["/branding/og-image.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#080808", width: "device-width", initialScale: 1 };

const dayCode: Record<string, string> = {
  Monday: "Mo",
  Tuesday: "Tu",
  Wednesday: "We",
  Thursday: "Th",
  Friday: "Fr",
  Saturday: "Sa",
  Sunday: "Su",
};
const to24 = (t: string) => {
  const [hm, ap] = t.split(" ");
  let [h, m] = hm.split(":").map(Number);
  if (ap === "PM" && h !== 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  "@id": `${SITE_URL}/#barbershop`,
  name: BUSINESS.name,
  description: BUSINESS.description,
  url: SITE_URL,
  image: `${SITE_URL}/branding/og-image.jpg`,
  priceRange: "$$",
  foundingDate: BUSINESS.established,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.region,
    postalCode: BUSINESS.address.postalCode,
    addressCountry: BUSINESS.address.country,
  },
  ...(BUSINESS.phone ? { telephone: BUSINESS.phone } : {}),
  ...(BUSINESS.email ? { email: BUSINESS.email } : {}),
  sameAs: Object.values(BUSINESS.social).filter(Boolean),
  openingHoursSpecification: BUSINESS.hours
    .filter((h) => h.open && h.close)
    .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${h.day}`, opens: to24(h.open!), closes: to24(h.close!) })),
  openingHours: BUSINESS.hours.filter((h) => h.open && h.close).map((h) => `${dayCode[h.day]} ${to24(h.open!)}-${to24(h.close!)}`),
  employee: BARBERS.map((b) => ({ "@type": "Person", name: b.name, jobTitle: b.role })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Barber services",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      ...(s.price !== null ? { price: s.price, priceCurrency: "USD" } : {}),
      itemOffered: { "@type": "Service", name: s.name, description: s.description },
    })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preload" as="image" href="/frames/desktop/f_001.webp" media="(min-width: 768px)" />
        <link rel="preload" as="image" href="/frames/mobile/f_001.webp" media="(max-width: 767px)" />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body id="top" className="bg-ink text-bone">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-brass focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <div aria-hidden className="film-grain" />
      </body>
    </html>
  );
}
