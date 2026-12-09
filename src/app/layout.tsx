import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", weight: ["500", "600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jet = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jet", weight: ["500", "700"] });

const title = "GTA Clear Junk Removal | Same-Day Junk Removal in Mississauga and the GTA";
const description = "Same-day residential, commercial and estate junk hauling across Mississauga and the Greater Toronto Area. Open 7 days, 6:30 AM to 10:30 PM. Call or text (437) 778-0105.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  openGraph: { type: "website", siteName: "GTA Clear Junk Removal", title, description, url: SITE.url, locale: "en_CA" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#090E11" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  telephone: "+1-437-778-0105",
  url: SITE.url,
  address: { "@type": "PostalAddress", streetAddress: "92 Lakeshore Rd E", addressLocality: "Mississauga", addressRegion: "ON", postalCode: "L5G 4S2", addressCountry: "CA" },
  openingHours: "Mo-Su 06:30-22:30",
  areaServed: SITE.areas,
  aggregateRating: { "@type": "AggregateRating", ratingValue: SITE.rating, reviewCount: SITE.reviews },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${jakarta.variable} ${inter.variable} ${jet.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
