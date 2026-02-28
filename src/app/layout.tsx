import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://educationaltrainerkits.com";
const SITE_NAME = "Educational TrainerKits by Lovosis Technology";

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Educational Trainer Kits | Premium Engineering Lab Equipment — Lovosis Technology",
    template: "%s | Educational TrainerKits — Lovosis Technology",
  },
  description:
    "India's leading manufacturer & supplier of educational trainer kits for engineering labs — Automobile, Electrical, Electronic, Mechanical & Refrigeration trainers. Trusted by 500+ institutions. A product line by Lovosis Technology Pvt Ltd.",
  keywords: [
    "educational trainer kits",
    "engineering lab equipment",
    "electronics trainer kit",
    "microcontroller trainer kit",
    "automobile trainer kit",
    "electrical lab equipment",
    "mechanical trainer kit",
    "refrigeration trainer kit",
    "AC trainer kit",
    "PLC trainer kit",
    "embedded systems trainer",
    "digital electronics trainer",
    "analog electronics trainer",
    "power electronics trainer",
    "electrical smart bench",
    "engineering college lab supplies",
    "polytechnic lab equipment",
    "ITI lab equipment",
    "vocational training equipment",
    "technical education equipment",
    "lab equipment manufacturer India",
    "lab equipment supplier India",
    "educational training equipment",
    "Lovosis Technology",
    "Lovosis",
    "lovosis.in",
    "Bengaluru lab equipment",
    "Karnataka lab equipment",
    "AICTE approved lab equipment",
    "NAAC lab equipment",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title:
      "Educational Trainer Kits | Premium Engineering Lab Equipment — Lovosis Technology",
    description:
      "India's leading manufacturer of premium educational trainer kits for engineering labs. Automobile, Electrical, Electronic, Mechanical & Refrigeration trainers. Trusted by 500+ institutions.",
    siteName: SITE_NAME,
    locale: "en_IN",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Educational TrainerKits by Lovosis Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Educational Trainer Kits | Premium Engineering Lab Equipment",
    description:
      "India's leading manufacturer of educational trainer kits for engineering labs. A product line by Lovosis Technology.",
    images: ["/logo.png"],
  },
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
  other: {
    "google-site-verification": "REPLACE_WITH_YOUR_VERIFICATION_CODE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-[#0a0a0a]`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
