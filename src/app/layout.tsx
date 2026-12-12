import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import { siteConfig } from "@/data/site-config";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

const { name, seo, workshop, logoPath, whatsappNumber } = siteConfig;
const logoUrl = siteUrl && new URL(logoPath, siteUrl).href;

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  icons: { icon: { url: logoPath, type: "image/png", sizes: "1254x1254" } },
  ...(siteUrl && { metadataBase: siteUrl, alternates: { canonical: siteUrl } }),
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: "website",
    siteName: name,
    locale: "id_ID",
    url: siteUrl,
    images: logoUrl ? [{ url: logoUrl, alt: `Logo ${name}`, width: 1254, height: 1254 }] : undefined,
  },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name,
  description: seo.description,
  slogan: siteConfig.tagline,
  url: siteUrl?.href,
  logo: logoUrl,
  telephone: `+${whatsappNumber}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: workshop.streetAddress,
    addressLocality: workshop.city,
    addressRegion: workshop.region,
    postalCode: workshop.postalCode,
    addressCountry: workshop.country,
  },
  hasMap: workshop.mapsUrl,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }}
        />
        {children}
        <Toaster theme="light" duration={2500} position="top-center"
          containerAriaLabel="Notifikasi" toastOptions={{ className: "print-toast" }} />
      </body>
    </html>
  );
}
