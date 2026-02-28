import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  Lock,
  Eye,
  Database,
  UserCheck,
  Bell,
  Globe,
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  Fingerprint,
  Server,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Educational TrainerKits by Lovosis Technology collects, uses, and protects your personal information. We are committed to safeguarding your data in compliance with Indian IT laws.",
  alternates: {
    canonical: "https://educationaltrainerkits.com/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy — Educational TrainerKits",
    description:
      "How Educational TrainerKits by Lovosis Technology handles and protects your personal information.",
    url: "https://educationaltrainerkits.com/privacy-policy",
    type: "website",
  },
};

const sections = [
  {
    icon: Database,
    title: "Information We Collect",
    color: "#DC2626",
    gradient: "from-[#DC2626] to-[#EF4444]",
    content: [
      {
        subtitle: "Personal Information",
        text: "When you interact with our website, request quotes, or make inquiries, we may collect personal information such as your full name, email address, phone number, institution name, designation, department, and shipping address. For institutional purchases, we may also collect GST numbers, purchase order references, and billing details.",
      },
      {
        subtitle: "Automatically Collected Data",
        text: "We automatically collect certain technical information when you visit our website, including your IP address, browser type and version, operating system, device type, screen resolution, referring URLs, pages viewed, time spent on pages, and the date and time of your visit. This data helps us improve our website performance, identify popular products, and enhance user experience.",
      },
      {
        subtitle: "Cookies & Tracking Technologies",
        text: "Our website uses cookies (small text files stored on your device) and similar tracking technologies to enhance your browsing experience, remember your preferences, analyze site traffic, and understand user behavior. We use both session cookies (deleted when you close your browser) and persistent cookies (remain until expiry or manual deletion). You can manage cookie settings through your browser preferences at any time.",
      },
    ],
  },
  {
    icon: Eye,
    title: "How We Use Your Information",
    color: "#F59E0B",
    gradient: "from-[#F59E0B] to-[#FBBF24]",
    content: [
      {
        subtitle: "Service Delivery & Order Processing",
        text: "We use your information to process product inquiries, generate quotations, fulfill orders, arrange shipping and delivery of educational trainer kits, provide installation support, and deliver ongoing customer service. Your contact details enable us to send order confirmations, shipping updates, and delivery notifications.",
      },
      {
        subtitle: "Communication & Marketing",
        text: "With your explicit consent, we may send you newsletters, product launch announcements, educational resources, promotional offers, industry event invitations, and information about new trainer kits and lab equipment that may be relevant to your institution. You can unsubscribe from marketing communications at any time.",
      },
      {
        subtitle: "Website Improvement & Analytics",
        text: "We analyze aggregated usage data to improve our website design, product catalog, search functionality, and overall service quality. This includes understanding which product categories are most popular, optimizing page load times, improving navigation, and ensuring our content meets the needs of educational institutions across India.",
      },
      {
        subtitle: "Legal & Compliance",
        text: "We may process your information to comply with legal obligations, including tax regulations, GST filing requirements, consumer protection laws, and information technology regulations applicable in India.",
      },
    ],
  },
  {
    icon: Lock,
    title: "Data Protection & Security",
    color: "#10B981",
    gradient: "from-[#10B981] to-[#34D399]",
    content: [
      {
        subtitle: "Technical Security Measures",
        text: "We implement robust security measures including 256-bit SSL/TLS encryption for all data in transit, AES encryption for data at rest, enterprise-grade firewalls, intrusion detection systems, DDoS protection, and regular security audits. Our website uses HTTPS protocol to ensure all communications between your browser and our servers are encrypted.",
      },
      {
        subtitle: "Data Storage & Retention",
        text: "Your data is stored on secure servers located within India, compliant with the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011. We retain personal information only for as long as necessary to fulfill the purposes outlined in this policy, typically no longer than 5 years after your last interaction with us, unless longer retention is required by law.",
      },
      {
        subtitle: "Access Control & Training",
        text: "Access to personal information is restricted to authorized personnel on a need-to-know basis using role-based access controls. All employees and contractors are trained on data protection and privacy best practices, and are bound by confidentiality agreements. We conduct periodic access reviews to ensure compliance.",
      },
    ],
  },
  {
    icon: UserCheck,
    title: "Your Rights & Choices",
    color: "#8B5CF6",
    gradient: "from-[#8B5CF6] to-[#A78BFA]",
    content: [
      {
        subtitle: "Access & Portability",
        text: "You have the right to request a copy of the personal data we hold about you, provided in a structured, commonly used, machine-readable format. Contact us at info@lovosis.in to submit a data access request. We will respond within 30 days of receiving your verified request.",
      },
      {
        subtitle: "Correction & Update",
        text: "If any of your personal information is inaccurate, incomplete, or outdated, you have the right to request correction or update. You can update your preferences by contacting our team directly — we will make the necessary changes promptly.",
      },
      {
        subtitle: "Opt-Out & Unsubscribe",
        text: "You may opt out of receiving promotional and marketing communications at any time by clicking the unsubscribe link in our emails, replying with \"STOP\", or contacting us directly. Please note that opting out of marketing emails does not affect transactional communications related to your orders, warranty claims, or service notifications.",
      },
      {
        subtitle: "Data Deletion & Erasure",
        text: "You can request the deletion of your personal data by emailing info@lovosis.in. We will process your request within 30 days, subject to any legal obligations requiring us to retain certain records (such as tax and financial records). Upon deletion, we will confirm the completion of your request in writing.",
      },
    ],
  },
  {
    icon: Globe,
    title: "Third-Party Sharing & Disclosure",
    color: "#3B82F6",
    gradient: "from-[#3B82F6] to-[#60A5FA]",
    content: [
      {
        subtitle: "Trusted Service Providers",
        text: "We may share your information with carefully vetted third-party service providers who assist us in website hosting, payment processing, shipping and logistics, email delivery, and analytics. These partners are contractually bound by data processing agreements and may only use your information for the specific services they provide to us.",
      },
      {
        subtitle: "Legal & Regulatory Disclosure",
        text: "We may disclose your information when required by law, subpoena, court order, or governmental regulation, or when we believe in good faith that disclosure is necessary to protect our legal rights, your safety, the safety of others, investigate fraud, or respond to a government request.",
      },
      {
        subtitle: "Business Transfers",
        text: "In the event of a merger, acquisition, reorganization, or sale of assets, your personal information may be transferred as part of the transaction. We will notify you via email or a prominent notice on our website before your information is transferred and becomes subject to a different privacy policy.",
      },
      {
        subtitle: "No Sale of Personal Data",
        text: "We do not sell, trade, rent, or otherwise commercially share your personal identification information with third parties for their marketing purposes. Your trust is the foundation of our business, and we are firmly committed to protecting your privacy.",
      },
    ],
  },
  {
    icon: Fingerprint,
    title: "Children's Privacy",
    color: "#EC4899",
    gradient: "from-[#EC4899] to-[#F472B6]",
    content: [
      {
        subtitle: "Age Restrictions",
        text: "Our website and services are designed for educational institutions, faculty, lab administrators, and procurement professionals. We do not knowingly collect personal information from individuals under 18 years of age. If you are under 18, please do not submit any personal information through our website.",
      },
      {
        subtitle: "Parental Notice",
        text: "If we become aware that we have inadvertently collected personal data from a minor, we will take immediate steps to delete such information from our records. Parents or guardians who believe their child has provided us with personal information should contact us at info@lovosis.in so we can take appropriate action.",
      },
    ],
  },
  {
    icon: Server,
    title: "International Data Transfers",
    color: "#F59E0B",
    gradient: "from-[#F59E0B] to-[#FBBF24]",
    content: [
      {
        subtitle: "Data Locality",
        text: "Lovosis Technology primarily stores and processes data within India. In cases where data may need to be transferred to servers outside India (for example, through cloud service providers), we ensure adequate safeguards are in place, including contractual clauses that meet Indian data protection standards.",
      },
      {
        subtitle: "Cross-Border Safeguards",
        text: "Any international transfer of data is conducted in compliance with applicable data protection regulations. We ensure that receiving parties maintain equivalent levels of data protection and security as required under Indian law.",
      },
    ],
  },
  {
    icon: Bell,
    title: "Policy Updates & Notifications",
    color: "#10B981",
    gradient: "from-[#10B981] to-[#34D399]",
    content: [
      {
        subtitle: "Changes to This Policy",
        text: "We may update this Privacy Policy periodically to reflect changes in our data practices, technology, legal requirements, or business operations. Material changes will be communicated through a prominent notice on our website, and where appropriate, via email to users who have provided their contact information.",
      },
      {
        subtitle: "Effective Date & Acceptance",
        text: "The revised policy takes effect on the date posted. Your continued use of our website after modifications constitutes your acceptance of the updated terms. We encourage you to review this page regularly — the \"Last updated\" date at the top of this page indicates when the policy was most recently revised.",
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-[#DC2626]/[0.04] rounded-full blur-[160px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[300px] bg-[#8B5CF6]/[0.03] rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#3B82F6]/[0.02] rounded-full blur-[100px]" />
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
            <Shield className="w-3.5 h-3.5 text-[#DC2626]" />
            <span className="text-[13px] font-semibold text-white/60 tracking-wide uppercase">
              Your Data, Protected
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-5 tracking-tight leading-[1.1]">
            Privacy{" "}
            <span className="bg-gradient-to-r from-[#DC2626] to-[#EF4444] bg-clip-text text-transparent">
              Policy
            </span>
          </h1>
          <p className="text-white/40 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Your privacy matters to us. This policy explains how{" "}
            <span className="text-white/60 font-medium">Educational TrainerKits</span> by{" "}
            <a
              href="https://lovosis.in"
              target="_blank"
              rel="noopener"
              className="text-[#DC2626]/80 hover:text-[#DC2626] transition-colors"
            >
              Lovosis Technology
            </a>{" "}
            collects, uses, and safeguards your personal information.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm text-white/40">
              Last updated: February 28, 2026
            </span>
          </div>
        </div>

        {/* Quick Summary Banner */}
        <div className="mb-8 sm:mb-12 rounded-2xl bg-gradient-to-r from-[#DC2626]/[0.08] via-transparent to-[#8B5CF6]/[0.05] border border-white/[0.06] p-5 sm:p-6 md:p-8">
          <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#DC2626]" />
            Quick Summary
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Data Sold?", value: "Never", icon: "🔒" },
              { label: "Encryption", value: "256-bit SSL", icon: "🛡️" },
              { label: "Your Rights", value: "Full Control", icon: "✅" },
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
                <div className="flex items-start sm:items-center gap-3 sm:gap-4 px-4 sm:px-6 md:px-8 pt-5 sm:pt-6 md:pt-8 pb-3 sm:pb-4">
                  <div
                    className={`inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br ${section.gradient} shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-2`}
                    style={{ boxShadow: `0 8px 24px ${section.color}30` }}
                  >
                    <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <span className="text-[11px] text-white/20 font-mono uppercase tracking-widest">
                      Section {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white/90">
                      {section.title}
                    </h2>
                  </div>
                </div>

                {/* Section content */}
                <div className="px-4 sm:px-6 md:px-8 pb-5 sm:pb-6 md:pb-8 space-y-4 sm:space-y-5">
                  {section.content.map((item, i) => (
                    <div key={i} className="pl-0 sm:pl-[60px]">
                      <h3
                        className="text-xs sm:text-sm font-semibold uppercase tracking-wider mb-1 sm:mb-1.5"
                        style={{ color: `${section.color}99` }}
                      >
                        {item.subtitle}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-white/40 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Company Info Box */}
        <div className="mt-8 sm:mt-12 rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5 sm:p-6 md:p-8">
          <h3 className="text-lg font-bold text-white mb-4">
            Data Controller Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <p className="text-[11px] text-white/25 uppercase tracking-wider font-semibold mb-1">
                  Company
                </p>
                <p className="text-sm text-white/60 font-medium">
                  Lovosis Technology Private Limited
                </p>
              </div>
              <div>
                <p className="text-[11px] text-white/25 uppercase tracking-wider font-semibold mb-1">
                  Website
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
                  Registered Address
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
                  Privacy Contact Email
                </p>
                <a
                  href="mailto:info@lovosis.in"
                  className="text-sm text-[#DC2626]/70 hover:text-[#DC2626] transition-colors"
                >
                  info@lovosis.in
                </a>
              </div>
              <div>
                <p className="text-[11px] text-white/25 uppercase tracking-wider font-semibold mb-1">
                  Alternate Email
                </p>
                <a
                  href="mailto:lovosist@gmail.com"
                  className="text-sm text-[#DC2626]/70 hover:text-[#DC2626] transition-colors"
                >
                  lovosist@gmail.com
                </a>
              </div>
              <div>
                <p className="text-[11px] text-white/25 uppercase tracking-wider font-semibold mb-1">
                  Phone Numbers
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
                  Monday – Saturday, 9:30 AM – 6:30 PM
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
              Questions About Your Privacy?
            </h2>
            <p className="text-white/40 mb-6 sm:mb-8 max-w-lg mx-auto leading-relaxed text-sm sm:text-base">
              If you have any questions, concerns, or requests regarding this
              Privacy Policy or our data practices, our team at Lovosis
              Technology is here to help.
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
            href="/terms-and-conditions"
            className="inline-flex items-center gap-2 text-sm text-white/30 hover:text-white/60 transition-colors"
          >
            Also read our Terms & Conditions
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
