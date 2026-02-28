import type { Metadata } from "next";
import Link from "next/link";
import {
  ScrollText,
  ShoppingCart,
  Truck,
  RefreshCw,
  Scale,
  AlertTriangle,
  FileText,
  Handshake,
  Ban,
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  CreditCard,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the terms and conditions for using Educational TrainerKits by Lovosis Technology, including ordering, shipping, warranty, and intellectual property policies.",
  alternates: {
    canonical: "https://educationaltrainerkits.com/terms-and-conditions",
  },
  openGraph: {
    title: "Terms & Conditions — Educational TrainerKits",
    description:
      "Terms and conditions governing use of Educational TrainerKits by Lovosis Technology, including ordering, shipping, and warranty policies.",
    url: "https://educationaltrainerkits.com/terms-and-conditions",
    type: "website",
  },
};

const sections = [
  {
    icon: Handshake,
    title: "Acceptance of Terms",
    color: "#DC2626",
    gradient: "from-[#DC2626] to-[#EF4444]",
    items: [
      "By accessing and using this website (educationaltrainerkits.lovosis.in) operated by Lovosis Technology Private Limited, you agree to be bound by these Terms & Conditions, our Privacy Policy, and all applicable laws and regulations of India.",
      "If you do not agree with any part of these terms, you must immediately discontinue use of our website and services. These terms apply to all visitors, users, institutional buyers, and customers of Educational TrainerKits.",
      "We reserve the right to modify, update, or replace these terms at any time without prior notice. Continued use of the website after changes constitutes acceptance of the revised terms. The date at the top of this page indicates the most recent revision.",
      "These terms constitute the entire agreement between you and Lovosis Technology regarding your use of this website, superseding any prior agreements or communications.",
    ],
  },
  {
    icon: ShoppingCart,
    title: "Orders & Pricing",
    color: "#F59E0B",
    gradient: "from-[#F59E0B] to-[#FBBF24]",
    items: [
      "All product prices listed on our website are in Indian Rupees (INR) and are subject to change without prior notice. Prices displayed are exclusive of applicable taxes (GST at prevailing rates) unless explicitly stated otherwise.",
      "An order is confirmed only after we send you an official order confirmation via email or written communication. We reserve the right to refuse or cancel any order for reasons including product availability, pricing errors, suspected fraudulent activity, or credit verification failures.",
      "For institutional and bulk orders, customized pricing, volume discounts, and flexible payment terms may be arranged. Please contact our sales team at info@lovosis.in or call +91 9747745544 for detailed quotations and purchase order processing.",
      "Payment terms for educational institutions may include advance payment, letter of credit, demand draft, NEFT/RTGS transfer, or net payment terms (Net-30/Net-60) as mutually agreed upon in writing. All payments must be made in accordance with the agreed schedule.",
      "Quotes provided are valid for 30 days from the date of issue unless otherwise specified. Prices for custom-configured trainer kits may vary based on specifications and quantities.",
    ],
  },
  {
    icon: Truck,
    title: "Shipping & Delivery",
    color: "#3B82F6",
    gradient: "from-[#3B82F6] to-[#60A5FA]",
    items: [
      "We ship educational trainer kits across India through trusted logistics partners. Standard delivery typically takes 7–15 business days, though timelines may vary based on your location, product availability, and carrier schedules. Remote areas may require additional delivery time.",
      "Shipping charges are calculated based on the delivery location, package weight, dimensions, and shipping method selected. Free shipping may be available for orders above certain thresholds — specific details are provided during quotation or checkout.",
      "Risk of loss and title for all products pass to you upon delivery to the carrier at our facility. Lovosis Technology is not liable for delays caused by force majeure events, natural disasters, customs clearance, transportation disruptions, or circumstances beyond our reasonable control.",
      "For heavy, oversized, or fragile laboratory equipment, specialized freight shipping with white-glove delivery may be arranged. Our logistics team will coordinate with your institution regarding delivery scheduling, unloading assistance, installation planning, and any site preparation requirements.",
      "Upon delivery, please inspect all packages carefully before signing the delivery receipt. Any visible damage or discrepancy must be noted on the receipt and reported to us within 48 hours at info@lovosis.in along with photographs.",
    ],
  },
  {
    icon: CreditCard,
    title: "Payment & Invoicing",
    color: "#10B981",
    gradient: "from-[#10B981] to-[#34D399]",
    items: [
      "We accept payments via bank transfer (NEFT/RTGS/IMPS), demand draft, cheque, UPI, and other methods as agreed. All institutional payments should reference the invoice number for efficient processing.",
      "GST-compliant tax invoices are issued for all orders. If your institution requires specific billing details, GST number inclusion, or department-wise invoicing, please provide these details at the time of order placement.",
      "Late payment beyond the agreed terms may incur interest charges at 1.5% per month on the outstanding amount. Lovosis Technology reserves the right to suspend services or withhold future deliveries for overdue accounts.",
      "Refunds, when applicable, will be processed within 15–30 business days via the original payment method or bank transfer. Refund processing times may vary depending on your bank or financial institution.",
    ],
  },
  {
    icon: RefreshCw,
    title: "Warranty & Returns",
    color: "#8B5CF6",
    gradient: "from-[#8B5CF6] to-[#A78BFA]",
    items: [
      "All educational trainer kits come with a manufacturer warranty as specified in the accompanying product documentation. Standard warranty periods range from 1–3 years depending on the product category, with details provided in your quotation and invoice documents.",
      "Warranty covers defects in materials and workmanship under normal laboratory use in accordance with the provided operating manual. It does not cover damage caused by misuse, negligence, unauthorized modifications, improper voltage supply, power surges, water damage, or failure to follow operating instructions.",
      "To initiate a warranty claim, contact our support team at info@lovosis.in or call +91 9747745544 with your order number, product serial number, photographs of the issue, and a detailed description. We will guide you through the process and arrange diagnosis, repair, or replacement as applicable.",
      "Returns for non-defective products are accepted within 7 calendar days of delivery, provided the product is unused, in its original packaging with all accessories, manuals, and protective materials intact. Custom-built, specially configured, or software-licensed trainer kits may not be eligible for return.",
      "Return shipping costs for non-defective returns are the responsibility of the buyer. For warranty-covered defects, Lovosis Technology will arrange and bear the cost of shipping for repair or replacement.",
    ],
  },
  {
    icon: Wrench,
    title: "Installation & Support",
    color: "#F59E0B",
    gradient: "from-[#F59E0B] to-[#FBBF24]",
    items: [
      "Select trainer kits may include complimentary installation and commissioning support at your institution. Installation availability varies by product and location — please inquire at the time of purchase.",
      "Online and telephone technical support is available Monday through Saturday, 9:30 AM to 6:30 PM IST. Our technical team can assist with setup queries, troubleshooting, calibration guidance, and operational questions.",
      "Training sessions for faculty and lab technicians may be arranged upon request for bulk orders. These sessions cover equipment operation, maintenance best practices, experiment setup, and safety procedures.",
      "Extended warranty plans and annual maintenance contracts (AMC) are available for institutional customers. Contact our team for customized support packages tailored to your laboratory needs.",
    ],
  },
  {
    icon: FileText,
    title: "Intellectual Property",
    color: "#EC4899",
    gradient: "from-[#EC4899] to-[#F472B6]",
    items: [
      "All content on this website — including but not limited to text, images, photographs, logos, product designs, circuit diagrams, technical documentation, graphics, videos, UI design, and software — is the intellectual property of Lovosis Technology Private Limited and is protected by applicable copyright, trademark, and patent laws of India.",
      "You may not reproduce, distribute, modify, create derivative works from, publicly display, republish, download, or exploit any content from this website without prior written consent from Lovosis Technology.",
      "Product names, brand names, and the Lovosis logo are registered trademarks of Lovosis Technology Private Limited. Any unauthorized use of these trademarks is strictly prohibited and may result in legal action.",
      "Educational institutions purchasing our products are granted a limited, non-exclusive license to use product images and technical specifications from our catalog for internal academic purposes only, with proper attribution to Lovosis Technology. This license does not extend to commercial use or redistribution.",
    ],
  },
  {
    icon: Ban,
    title: "Prohibited Use",
    color: "#DC2626",
    gradient: "from-[#DC2626] to-[#EF4444]",
    items: [
      "You agree not to use our website for any unlawful purpose or in any way that could damage, disable, overburden, or impair the site's functionality, or interfere with any other party's use and enjoyment of the website.",
      "Automated scraping, data mining, crawling, or extraction of content from our website — including product data, pricing, images, and technical specifications — is strictly prohibited without express written permission from Lovosis Technology.",
      "You must not attempt to gain unauthorized access to any part of the website, our servers, databases, or any systems or networks connected to our infrastructure. Security breach attempts will be logged, investigated, and reported to the appropriate cyber-crime authorities.",
      "Misrepresentation of identity, institutional affiliation, or authority when placing orders, requesting quotations, or engaging with our team is strictly prohibited and may result in order cancellation, account suspension, and potential legal action under applicable Indian laws.",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Limitation of Liability",
    color: "#F59E0B",
    gradient: "from-[#F59E0B] to-[#FBBF24]",
    items: [
      "To the maximum extent permitted by Indian law, Lovosis Technology Private Limited, its directors, officers, employees, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages (including loss of profits, data, or goodwill) arising from your use of the website, purchase of products, or reliance on any content.",
      "Our total aggregate liability for any claim relating to products purchased through this website shall not exceed the purchase price actually paid by you for the specific product giving rise to the claim.",
      "We do not guarantee that the website will be uninterrupted, error-free, secure, or free of viruses or other harmful components. The website and its content are provided on an \"as-is\" and \"as-available\" basis without warranties of any kind, whether express or implied.",
      "Product images on the website are for illustration purposes only. Actual products may vary slightly in appearance, color, or finish. Technical specifications are subject to change as part of our continuous product improvement process without prior notification.",
    ],
  },
  {
    icon: Scale,
    title: "Governing Law & Dispute Resolution",
    color: "#10B981",
    gradient: "from-[#10B981] to-[#34D399]",
    items: [
      "These Terms & Conditions are governed by and construed in accordance with the laws of India, including the Indian Contract Act 1872, Information Technology Act 2000, Consumer Protection Act 2019, and other applicable legislation. Any disputes shall be subject to the exclusive jurisdiction of the courts in Bengaluru, Karnataka, India.",
      "In the event of any dispute, controversy, or claim arising from these terms, both parties agree to first attempt resolution through good-faith negotiation for a period of 30 days. If negotiation fails, the dispute shall be referred to mediation before pursuing litigation.",
      "If any provision of these terms is found to be invalid, illegal, or unenforceable by a court of competent jurisdiction, the invalidity shall not affect the remaining provisions, which shall continue in full force and effect.",
      "You agree that regardless of any statute or law to the contrary, any claim or cause of action arising from or related to these terms or your use of this website must be filed within one (1) year after such claim arose, or be permanently barred.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-[#DC2626]/[0.04] rounded-full blur-[160px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[300px] bg-[#3B82F6]/[0.03] rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-[#10B981]/[0.02] rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-16 sm:pb-20">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-white/[0.05] border border-white/[0.08]">
            <ScrollText className="w-3.5 h-3.5 text-[#DC2626]" />
            <span className="text-[13px] font-semibold text-white/60 tracking-wide uppercase">
              Legal Agreement
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-5 tracking-tight leading-[1.1]">
            Terms &{" "}
            <span className="bg-gradient-to-r from-[#DC2626] to-[#EF4444] bg-clip-text text-transparent">
              Conditions
            </span>
          </h1>
          <p className="text-white/40 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Please read these terms carefully before using our website or purchasing
            educational trainer kits from{" "}
            <a
              href="https://lovosis.in"
              target="_blank"
              rel="noopener"
              className="text-[#DC2626]/80 hover:text-[#DC2626] transition-colors"
            >
              Lovosis Technology
            </a>
            .
          </p>
          <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm text-white/40">
              Effective: February 28, 2026
            </span>
          </div>
        </div>

        {/* Key Points Banner */}
        <div className="mb-8 sm:mb-12 rounded-2xl bg-gradient-to-r from-[#DC2626]/[0.08] via-transparent to-[#3B82F6]/[0.05] border border-white/[0.06] p-5 sm:p-6 md:p-8">
          <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#DC2626]" />
            Key Points at a Glance
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Jurisdiction", value: "Bengaluru, India", icon: "⚖️" },
              { label: "Returns", value: "7-Day Window", icon: "📦" },
              { label: "Warranty", value: "1–3 Years", icon: "🛡️" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05]"
              >
                <span className="text-xl">{item.icon}</span>
                <div>
                  <p className="text-[11px] text-white/30 uppercase tracking-wider font-semibold">
                    {item.label}
                  </p>
                  <p className="text-sm text-white/70 font-bold">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          {sections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <div
                key={idx}
                className="group rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500 overflow-hidden hover:shadow-xl hover:shadow-black/10"
              >
                {/* Section header */}
                <div className="flex items-start sm:items-center gap-3 sm:gap-4 px-4 sm:px-6 md:px-8 pt-5 sm:pt-6 md:pt-8 pb-2">
                  <div
                    className={`inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br ${section.gradient} shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-2`}
                    style={{ boxShadow: `0 8px 24px ${section.color}30` }}
                  >
                    <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <span className="text-[11px] text-white/20 font-mono uppercase tracking-widest">
                      Article {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white/90">
                      {section.title}
                    </h2>
                  </div>
                </div>

                {/* Section items */}
                <div className="px-4 sm:px-6 md:px-8 pb-5 sm:pb-6 md:pb-8 pt-3">
                  <ul className="space-y-3 pl-0 sm:pl-[60px]">
                    {section.items.map((item, i) => (
                      <li key={i} className="relative pl-5">
                        <span
                          className="absolute left-0 top-[10px] w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: `${section.color}66` }}
                        />
                        <p className="text-sm sm:text-[15px] text-white/40 leading-relaxed">
                          {item}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Company Info Box */}
        <div className="mt-8 sm:mt-12 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5 sm:p-6 md:p-8">
          <h3 className="text-lg font-bold text-white mb-4">
            Company Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <p className="text-[11px] text-white/25 uppercase tracking-wider font-semibold mb-1">
                  Legal Entity
                </p>
                <p className="text-sm text-white/60 font-medium">
                  Lovosis Technology Private Limited
                </p>
              </div>
              <div>
                <p className="text-[11px] text-white/25 uppercase tracking-wider font-semibold mb-1">
                  Official Website
                </p>
                <a
                  href="https://lovosis.in"
                  target="_blank"
                  rel="noopener"
                  className="text-sm text-[#DC2626]/70 hover:text-[#DC2626] transition-colors"
                >
                  www.lovosis.in
                </a>
              </div>
              <div>
                <p className="text-[11px] text-white/25 uppercase tracking-wider font-semibold mb-1">
                  Registered Office
                </p>
                <p className="text-sm text-white/50 leading-relaxed">
                  4-72/2, Swathi Building, 3rd Floor,
                  <br /> Opp. Singapura Garden, 1st Main Lakshmipura Road,
                  <br /> Abbigere, Bengaluru, Karnataka 560013
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-[11px] text-white/25 uppercase tracking-wider font-semibold mb-1">
                  Email
                </p>
                <div className="flex flex-col gap-0.5">
                  <a
                    href="mailto:info@lovosis.in"
                    className="text-sm text-[#DC2626]/70 hover:text-[#DC2626] transition-colors"
                  >
                    info@lovosis.in
                  </a>
                  <a
                    href="mailto:lovosist@gmail.com"
                    className="text-sm text-[#DC2626]/70 hover:text-[#DC2626] transition-colors"
                  >
                    lovosist@gmail.com
                  </a>
                </div>
              </div>
              <div>
                <p className="text-[11px] text-white/25 uppercase tracking-wider font-semibold mb-1">
                  Phone
                </p>
                <p className="text-sm text-white/50">
                  <a href="tel:+919747745544" className="hover:text-white/70 transition-colors">
                    +91 9747745544
                  </a>
                  {" / "}
                  <a href="tel:+917012970281" className="hover:text-white/70 transition-colors">
                    +91 7012970281
                  </a>
                </p>
              </div>
              <div>
                <p className="text-[11px] text-white/25 uppercase tracking-wider font-semibold mb-1">
                  Business Hours
                </p>
                <p className="text-sm text-white/50">
                  Monday – Saturday, 9:30 AM – 6:30 PM IST
                </p>
              </div>
              <div>
                <p className="text-[11px] text-white/25 uppercase tracking-wider font-semibold mb-1">
                  Jurisdiction
                </p>
                <p className="text-sm text-white/50">
                  Courts of Bengaluru, Karnataka, India
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-8 sm:mt-10 rounded-2xl bg-gradient-to-br from-[#DC2626]/10 via-[#DC2626]/[0.03] to-transparent border border-[#DC2626]/20 p-6 sm:p-8 md:p-10">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#EF4444] shadow-lg shadow-[#DC2626]/20 mb-5">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3">
              Have Questions About Our Terms?
            </h2>
            <p className="text-white/40 mb-6 sm:mb-8 max-w-lg mx-auto leading-relaxed text-sm sm:text-base">
              If you need clarification on any of these terms, have specific
              requirements for institutional purchases, or need custom
              agreements, our team at Lovosis Technology is here to help.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
              <a
                href="mailto:info@lovosis.in"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#EF4444] text-white text-sm font-semibold hover:shadow-[0_0_30px_rgba(220,38,38,0.3)] transition-all duration-300 hover:scale-[1.02]"
              >
                <Mail className="w-4 h-4" />
                Email Us — info@lovosis.in
              </a>
              <a
                href="https://lovosis.in/Contact"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white/60 text-sm font-semibold hover:bg-white/[0.08] hover:text-white/80 transition-all duration-300"
              >
                Contact Lovosis
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-white/30">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                +91 9747745544
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                Bengaluru, Karnataka
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                Mon–Sat, 9:30 AM – 6:30 PM
              </span>
            </div>
          </div>
        </div>

        {/* Related Page Link */}
        <div className="mt-8 text-center">
          <Link
            href="/privacy-policy"
            className="inline-flex items-center gap-2 text-sm text-white/30 hover:text-white/60 transition-colors"
          >
            Also read our Privacy Policy
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
