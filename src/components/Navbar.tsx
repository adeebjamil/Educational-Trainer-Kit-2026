"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About", href: "https://lovosis.in/about" },
  { name: "Services", href: "https://lovosis.in/Services" },
  { name: "Certificates", href: "https://lovosis.in/Certificates" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`
          relative w-full max-w-6xl rounded-full
          flex items-center justify-between
          px-4 sm:px-6 lg:px-8 py-3
          transition-all duration-500 ease-out
          ${
            scrolled
              ? "bg-[#1a1a1a]/95 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl border border-white/[0.06]"
              : "bg-[#1a1a1a]/90 shadow-[0_4px_24px_rgba(0,0,0,0.3)] backdrop-blur-lg border border-white/[0.04]"
          }
        `}
      >
        {/* ── Logo ── */}
        <Link href="/" className="relative flex-shrink-0 group">
          <Image
            src="/logo.png"
            alt="Educational TrainerKits"
            width={150}
            height={42}
            priority
            className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* ── Desktop Nav Links ── */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                className="
                  relative px-4 py-2 text-[15px] font-medium
                  text-[#f5f5f5]/80 hover:text-white
                  rounded-full transition-all duration-300
                  hover:bg-white/[0.07]
                  group
                "
              >
                {link.name}
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-[#DC2626] to-[#EF4444] rounded-full transition-all duration-300 group-hover:w-5" />
              </Link>
            </li>
          ))}
        </ul>

        {/* ── CTA Button (Desktop) ── */}
        <div className="hidden lg:flex items-center">
          <Link
            href="https://lovosis.in/Contact"
            target="_blank"
            rel="noopener"
            className="
              relative overflow-hidden px-6 py-2.5 rounded-full
              text-[14px] font-semibold tracking-wide
              text-white
              bg-gradient-to-r from-[#DC2626] to-[#B91C1C]
              shadow-[0_4px_16px_rgba(220,38,38,0.35)]
              hover:shadow-[0_6px_24px_rgba(220,38,38,0.5)]
              transition-all duration-300 hover:scale-[1.03]
              active:scale-[0.98]
              group
            "
          >
            <span className="relative z-10">Get in Touch</span>
            <span className="absolute inset-0 bg-gradient-to-r from-[#EF4444] to-[#DC2626] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
        </div>

        {/* ── Mobile Menu Button ── */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden relative p-2 rounded-full text-[#f5f5f5]/80 hover:text-white hover:bg-white/[0.07] transition-all duration-300"
          aria-label="Toggle menu"
        >
          <div className="relative w-5 h-5">
            <Menu
              size={20}
              className={`absolute inset-0 transition-all duration-300 ${
                isOpen ? "opacity-0 rotate-90 scale-75" : "opacity-100 rotate-0 scale-100"
              }`}
            />
            <X
              size={20}
              className={`absolute inset-0 transition-all duration-300 ${
                isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75"
              }`}
            />
          </div>
        </button>

        {/* ── Mobile Dropdown ── */}
        <div
          className={`
            lg:hidden absolute top-full left-4 right-4 mt-3
            rounded-2xl overflow-hidden
            bg-[#1a1a1a]/95 backdrop-blur-xl
            border border-white/[0.06]
            shadow-[0_16px_48px_rgba(0,0,0,0.5)]
            transition-all duration-400 ease-out origin-top
            ${
              isOpen
                ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto"
                : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"
            }
          `}
        >
          <ul className="flex flex-col py-3 px-2">
            {navLinks.map((link, i) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                  onClick={() => setIsOpen(false)}
                  className="
                    flex items-center px-4 py-3 rounded-xl
                    text-[15px] font-medium text-[#f5f5f5]/80
                    hover:text-white hover:bg-white/[0.06]
                    transition-all duration-300
                  "
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li className="px-2 pt-2 pb-1">
              <Link
                href="https://lovosis.in/Contact"
                target="_blank"
                rel="noopener"
                onClick={() => setIsOpen(false)}
                className="
                  flex items-center justify-center w-full py-3 rounded-xl
                  text-[14px] font-semibold tracking-wide text-white
                  bg-gradient-to-r from-[#DC2626] to-[#B91C1C]
                  shadow-[0_4px_16px_rgba(220,38,38,0.3)]
                  hover:shadow-[0_6px_24px_rgba(220,38,38,0.45)]
                  transition-all duration-300
                "
              >
                Get in Touch
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
