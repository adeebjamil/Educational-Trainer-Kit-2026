import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import ProductsSection from "@/components/ProductsSection";
import FAQSection from "@/components/FAQSection";

export const metadata: Metadata = {
  title:
    "Educational Trainer Kits | Premium Engineering Lab Equipment — Lovosis Technology",
  description:
    "India's leading manufacturer & supplier of educational trainer kits for engineering labs — Automobile, Electrical, Electronic, Mechanical & Refrigeration trainers. Trusted by 500+ institutions. A product line by Lovosis Technology Pvt Ltd, Bengaluru.",
  alternates: { canonical: "https://educationaltrainerkits.com" },
  openGraph: {
    url: "https://educationaltrainerkits.com",
    title:
      "Educational Trainer Kits | Premium Engineering Lab Equipment — Lovosis Technology",
    description:
      "Premium educational trainer kits for engineering labs. Automobile, Electrical, Electronic, Mechanical & Refrigeration trainers. Trusted by 500+ institutions across India.",
  },
};

/* ── JSON-LD Structured Data ── */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Lovosis Technology Private Limited",
  alternateName: ["Lovosis", "Educational TrainerKits"],
  url: "https://lovosis.in",
  logo: "https://educationaltrainerkits.com/logo.png",
  sameAs: [
    "https://www.linkedin.com/company/lovosis-technology-private-limited/",
    "https://www.instagram.com/lovosis_technology/",
    "https://www.facebook.com/p/LovosisTechnology-61572576592724/",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-9747745544",
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+91-7012970281",
      contactType: "customer service",
      areaServed: "IN",
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "No 942, 1st floor, 21st Main Rd, HSR Layout Sector 1",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560102",
    addressCountry: "IN",
  },
  email: "info@lovosis.in",
  description:
    "Lovosis Technology is a leading manufacturer and supplier of educational trainer kits and engineering lab equipment in India.",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Educational TrainerKits",
  url: "https://educationaltrainerkits.com",
  description:
    "Premium educational trainer kits for engineering labs by Lovosis Technology.",
  publisher: {
    "@type": "Organization",
    name: "Lovosis Technology Private Limited",
    url: "https://lovosis.in",
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate:
        "https://educationaltrainerkits.com/products?search={search_term_string}",
    },
    "query-input": "required name=search_term_string",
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
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What types of educational trainer kits do you offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We offer a comprehensive range of educational trainer kits across five categories: Automobile Engineering, Electrical Engineering, Electronic Engineering, Mechanical Engineering, and Refrigeration & Air Conditioning. Each kit is designed for hands-on practical learning in engineering labs.",
      },
    },
    {
      "@type": "Question",
      name: "Who manufactures these educational trainer kits?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "All educational trainer kits are manufactured by Lovosis Technology Private Limited, a Bengaluru-based company specializing in premium engineering lab equipment. Visit lovosis.in for more information.",
      },
    },
    {
      "@type": "Question",
      name: "Do you supply trainer kits to engineering colleges and polytechnics?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we supply educational trainer kits to engineering colleges, polytechnics, ITIs, and vocational training institutes across India. Over 500 institutions trust our equipment for their labs.",
      },
    },
    {
      "@type": "Question",
      name: "How can I get a quote for lab equipment?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can request a quote by visiting our contact page at lovosis.in/Contact, calling us at +91 9747745544, or emailing info@lovosis.in. Our team will respond within 24 hours.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer installation and after-sales support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Lovosis Technology provides complete installation support and after-sales service for all educational trainer kits. We also offer training for faculty members on using the equipment effectively.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd),
        }}
      />

      <HeroSection />
      <FeaturesSection />
      <ProductsSection />
      <FAQSection />
    </>
  );
}