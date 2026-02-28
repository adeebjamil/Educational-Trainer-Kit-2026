import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Educational Trainer Kits — Browse by Category",
  description:
    "Browse our complete range of educational trainer kits — Automobile, Electrical, Electronic, Mechanical & Refrigeration training equipment for engineering colleges, polytechnics & ITIs. Manufactured by Lovosis Technology Pvt Ltd.",
  keywords: [
    "buy educational trainer kits",
    "engineering lab equipment online",
    "automobile trainer kit",
    "electrical trainer kit",
    "electronic trainer kit",
    "mechanical trainer kit",
    "refrigeration trainer kit",
    "PLC trainer",
    "microcontroller trainer",
    "Lovosis products",
  ],
  alternates: {
    canonical: "https://educationaltrainerkits.com/products",
  },
  openGraph: {
    title: "All Educational Trainer Kits — Browse by Category",
    description:
      "Browse the complete range of premium educational trainer kits by Lovosis Technology. Filter by Automobile, Electrical, Electronic, Mechanical, and Refrigeration & AC categories.",
    url: "https://educationaltrainerkits.com/products",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "All Educational Trainer Kits — Browse by Category",
    description:
      "Premium educational trainer kits for engineering labs. Automobile, Electrical, Electronic, Mechanical & Refrigeration trainers.",
  },
};

const productsJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Educational Trainer Kits — All Products",
  description:
    "Browse the complete catalogue of educational trainer kits by Lovosis Technology for engineering colleges, polytechnics and ITIs.",
  url: "https://educationaltrainerkits.com/products",
  isPartOf: {
    "@type": "WebSite",
    name: "Educational TrainerKits",
    url: "https://educationaltrainerkits.com",
  },
  provider: {
    "@type": "Organization",
    name: "Lovosis Technology Private Limited",
    url: "https://lovosis.in",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://educationaltrainerkits.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Products",
      item: "https://educationaltrainerkits.com/products",
    },
  ],
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productsJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />
      {children}
    </>
  );
}
