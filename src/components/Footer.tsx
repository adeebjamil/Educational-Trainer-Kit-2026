"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Instagram,
  Linkedin,
  Facebook,
} from "lucide-react";

const footerLinks = {
  Products: [
    { name: "Automobile", href: "/products" },
    { name: "Electrical", href: "/products" },
    { name: "Electronic", href: "/products" },
    { name: "Mechanical", href: "/products" },
    { name: "Refrigeration & AC", href: "/products" },
  ],
  Company: [
    { name: "About Us", href: "https://lovosis.in/about", external: true },
    { name: "Services", href: "https://lovosis.in/Services", external: true },
    { name: "Contact", href: "https://lovosis.in/Contact", external: true },
    { name: "Certificates", href: "https://lovosis.in/Certificates", external: true },
  ],
};

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/company/lovosis-technology-private-limited/posts/?feedView=all", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/lovosis_technology?igsh=cmt3b2JnYTRhd3gx", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/p/LovosisTechnology-61572576592724/", label: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#060606] overflow-hidden">
      {/* ── Background  ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#DC2626]/[0.03] rounded-full blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Top divider ── */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        {/* ── Main footer content ── */}
        <div className="py-12 sm:py-16 md:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/logo.png"
                alt="Educational TrainerKits"
                width={160}
                height={45}
                className="h-10 w-auto object-contain brightness-110"
              />
            </Link>
            <p className="text-[14px] text-white/35 leading-relaxed mb-6 max-w-sm">
              Premium educational trainer kits engineered for modern labs.
              Empowering 500+ institutions and 50,000+ students across India
              with hands-on learning experiences.
            </p>

            {/* Contact info */}
            <div className="flex flex-col gap-3">
              <a
                href="mailto:info@lovosis.in"
                className="group inline-flex items-center gap-2.5 text-sm text-white/40 hover:text-white/70 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#DC2626]/60 group-hover:text-[#DC2626] transition-colors" />
                info@lovosis.in
              </a>
              <a
                href="mailto:lovosist@gmail.com"
                className="group inline-flex items-center gap-2.5 text-sm text-white/40 hover:text-white/70 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#DC2626]/60 group-hover:text-[#DC2626] transition-colors" />
                lovosist@gmail.com
              </a>
              <a
                href="tel:+919747745544"
                className="group inline-flex items-center gap-2.5 text-sm text-white/40 hover:text-white/70 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#DC2626]/60 group-hover:text-[#DC2626] transition-colors" />
                +91 9747745544
              </a>
              <a
                href="tel:+917012970281"
                className="group inline-flex items-center gap-2.5 text-sm text-white/40 hover:text-white/70 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#DC2626]/60 group-hover:text-[#DC2626] transition-colors" />
                +91 7012970281
              </a>
              <div className="inline-flex items-start gap-2.5 text-sm text-white/40">
                <MapPin className="w-4 h-4 text-[#DC2626]/60 flex-shrink-0 mt-0.5" />
                <span>4-72/2, Swathi Building, 3rd Floor, Opp. Singapura Garden, 1st Main Lakshmipura Road, Abbigere, Bengaluru, Karnataka 560013</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="lg:col-span-2">
              <h4 className="text-sm font-bold text-white/70 uppercase tracking-wider mb-4 sm:mb-5">
                {title}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      {...("external" in link && link.external
                        ? { target: "_blank", rel: "noopener" }
                        : {})}
                      className="group inline-flex items-center gap-1 text-[14px] text-white/35 hover:text-white/70 transition-colors duration-300"
                    >
                      {link.name}
                      {"external" in link && link.external && (
                        <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter column */}
          <div className="sm:col-span-2 lg:col-span-2">
            <h4 className="text-sm font-bold text-white/70 uppercase tracking-wider mb-4 sm:mb-5">
              Stay Updated
            </h4>
            <p className="text-[13px] text-white/35 mb-4 leading-relaxed">
              Get notified about new products and educational resources.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-2.5"
            >
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-white/70 placeholder:text-white/25 outline-none focus:border-[#DC2626]/40 focus:bg-white/[0.06] transition-all duration-300"
              />
              <button
                type="submit"
                className="w-full px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#EF4444] text-white text-[13px] font-semibold hover:shadow-[0_0_20px_rgba(220,38,38,0.3)] transition-all duration-300 hover:scale-[1.02]"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <div className="py-5 sm:py-6 flex flex-col items-center gap-4 sm:gap-4 sm:flex-row sm:justify-between">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <p className="text-[12px] sm:text-[13px] text-white/25 text-center sm:text-left">
              © {new Date().getFullYear()} Educational TrainerKits by{" "}
              <a
                href="https://lovosis.in"
                target="_blank"
                rel="noopener"
                className="text-white/40 hover:text-white/60 transition-colors"
              >
                Lovosis Technology
              </a>
              . All rights reserved.
            </p>
            <span className="hidden sm:inline text-white/10">|</span>
            <div className="flex items-center gap-3">
              <Link href="/privacy-policy" className="text-[13px] text-white/25 hover:text-white/50 transition-colors">
                Privacy Policy
              </Link>
              <span className="text-white/10">·</span>
              <Link href="/terms-and-conditions" className="text-[13px] text-white/25 hover:text-white/50 transition-colors">
                Terms & Conditions
              </Link>
            </div>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-2">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.06] text-white/30 hover:text-white/70 hover:bg-white/[0.08] hover:border-white/[0.1] transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
