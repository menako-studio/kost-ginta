import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// ─── SEO Metadata ────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL("https://kostginta.com"),
  title: {
    default: "Kost Ginta | Kost Eksklusif di Seberang Ulu I, Palembang",
    template: "%s | Kost Ginta Palembang",
  },
  description:
    "Sewa kamar kost eksklusif di Jl. Mayjen HM Ryacudu, Seberang Ulu I, Palembang. Kamar ber-AC, kamar mandi dalam, WiFi, lingkungan aman & nyaman. Hubungi Leni sekarang!",
  keywords: [
    "Kost Eksklusif Palembang",
    "Kost Seberang Ulu I",
    "Sewa Kamar Kost Ginta",
    "Kost Palembang Murah",
    "Kost dekat 9 Ulu Palembang",
    "Kost AC Palembang",
    "Kost Kamar Mandi Dalam Palembang",
    "Kost Bulanan Palembang",
    "Kost Wanita Palembang",
    "Kost Jl Ryacudu Palembang",
  ],
  authors: [{ name: "Kost Ginta" }],
  creator: "Kost Ginta",
  publisher: "Kost Ginta",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://kostginta.com",
    siteName: "Kost Ginta",
    title: "Kost Ginta | Kost Eksklusif Seberang Ulu I, Palembang",
    description:
      "Kamar kost nyaman & modern di jantung Seberang Ulu I Palembang. AC, kamar mandi dalam, WiFi cepat. Hubungi Leni sekarang!",
    images: [
      {
        url: "/hero-room.jpg",
        width: 1200,
        height: 630,
        alt: "Kamar Kost Ginta Palembang – Modern dan Nyaman",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kost Ginta | Kost Eksklusif Palembang",
    description:
      "Sewa kamar kost eksklusif di Seberang Ulu I, Palembang. AC, kamar mandi dalam, WiFi. Hubungi sekarang!",
    images: ["/hero-room.jpg"],
  },
  alternates: {
    canonical: "https://kostginta.com",
  },
};

// ─── JSON-LD Schema ───────────────────────────────────────────────────────────
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Kost Ginta",
  url: "https://kostginta.com",
  telephone: "+6285377897696",
  description:
    "Kost eksklusif di Seberang Ulu I Palembang dengan fasilitas AC, kamar mandi dalam, dan WiFi berkecepatan tinggi.",
  image: "https://kostginta.com/hero-room.jpg",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Mayjen HM Ryacudu Lrg. Sadar No.1352, RT.30/RW.005",
    addressLocality: "9/10 Ulu, Kecamatan Seberang Ulu I",
    addressRegion: "Kota Palembang, Sumatera Selatan",
    postalCode: "30252",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -2.9968,
    longitude: 104.7754,
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+6285377897696",
    contactType: "customer service",
    availableLanguage: ["Indonesian"],
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
    { "@type": "LocationFeatureSpecification", name: "Private Bathroom", value: true },
    { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Water Heater", value: true },
    { "@type": "LocationFeatureSpecification", name: "Study Desk", value: true },
    { "@type": "LocationFeatureSpecification", name: "Wardrobe", value: true },
    { "@type": "LocationFeatureSpecification", name: "CCTV Security", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-white text-slate-900 font-sans">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
