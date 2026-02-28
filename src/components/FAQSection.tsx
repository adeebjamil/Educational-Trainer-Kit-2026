"use client";

import { useRef, useState, useEffect } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What types of trainer kits do you offer?",
    answer:
      "We offer a comprehensive range including Microcontroller Trainers (8051, AVR, PIC, ARM), FPGA/VLSI boards, IoT & Wireless kits, Power Electronics trainers, Robotics & AI kits, Communication trainers, and more — covering over 100+ products for engineering labs.",
  },
  {
    question: "Do the kits come with experiment manuals?",
    answer:
      "Yes, every trainer kit ships with a detailed experiment manual that includes theory, circuit diagrams, step-by-step procedures, and sample programs. The manuals are aligned with university syllabi and exam patterns for easy integration into your curriculum.",
  },
  {
    question: "What warranty and support do you provide?",
    answer:
      "All our products come with a minimum 2-year warranty covering manufacturing defects. We also offer lifetime technical support via phone, email, and remote assistance. On-site support is available for bulk institutional orders.",
  },
  {
    question: "Can we customize kits for our specific syllabus?",
    answer:
      "Absolutely! We work closely with institutions to customize trainer kits according to specific university requirements, adding or removing modules as needed. Just share your syllabus and we'll design a tailored solution.",
  },
  {
    question: "What is the typical delivery timeline?",
    answer:
      "Standard products are dispatched within 3-5 business days. Customized orders typically take 10-15 business days. We ship across India with tracking, and international shipping is available on request.",
  },
  {
    question: "Do you offer bulk discounts for colleges?",
    answer:
      "Yes, we offer competitive institutional pricing with volume-based discounts. We also support government e-marketplace (GeM) procurement. Contact our sales team for a customized quotation based on your requirements.",
  },
  {
    question: "How do we place an order?",
    answer:
      "You can place an order through our website, email us at sales@lovosis.in, or call our sales team directly. For institutional purchases, we also accept purchase orders and support various payment modes including NEFT, RTGS, and cheque.",
  },
];

function useInView(ref: React.RefObject<HTMLElement | null>, threshold = 0.1) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return inView;
}

function FAQItem({
  faq,
  index,
  isOpen,
  toggle,
}: {
  faq: (typeof faqs)[0];
  index: number;
  isOpen: boolean;
  toggle: () => void;
}) {
  return (
    <div
      className={`border border-white/[0.06] rounded-2xl overflow-hidden transition-all duration-500 ${
        isOpen
          ? "bg-white/[0.04] border-white/[0.1] shadow-lg shadow-black/10"
          : "bg-white/[0.02] hover:bg-white/[0.03]"
      }`}
    >
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-4 sm:py-5 text-left group"
      >
        <div className="flex items-center gap-4">
          <span className="flex-shrink-0 text-[13px] font-bold text-[#DC2626]/60 tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={`text-[15px] sm:text-base font-semibold transition-colors duration-300 ${
              isOpen ? "text-white" : "text-white/70 group-hover:text-white/90"
            }`}
          >
            {faq.question}
          </span>
        </div>
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            isOpen
              ? "bg-[#DC2626] rotate-0"
              : "bg-white/[0.06] group-hover:bg-white/[0.1]"
          }`}
        >
          {isOpen ? (
            <Minus className="w-4 h-4 text-white" />
          ) : (
            <Plus className="w-4 h-4 text-white/60" />
          )}
        </div>
      </button>
      <div
        className={`grid transition-all duration-500 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-4 sm:px-6 pb-5 sm:pb-6 pl-10 sm:pl-16 text-[13px] sm:text-[15px] text-white/40 leading-relaxed">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 md:py-36 bg-[#0a0a0a] overflow-hidden"
    >
      {/* ── Background ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0a0a0a] to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-[#DC2626]/[0.04] rounded-full blur-[150px]" />
        <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-[#8B5CF6]/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-white/[0.05] border border-white/[0.08]">
            <HelpCircle className="w-3.5 h-3.5 text-[#DC2626]" />
            <span className="text-[13px] font-semibold text-white/60 tracking-wide uppercase">
              FAQ
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Frequently Asked
            <span className="bg-gradient-to-r from-[#DC2626] to-[#EF4444] bg-clip-text text-transparent">
              {" "}Questions
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-white/40 max-w-xl mx-auto leading-relaxed">
            Everything you need to know about our trainer kits and services.
          </p>
        </div>

        {/* ── FAQ Accordion ── */}
        <div
          className={`flex flex-col gap-3 transition-all duration-700 delay-200 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        {/* ── Still have questions CTA ── */}
        <div
          className={`mt-16 text-center transition-all duration-700 delay-500 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex flex-col items-center gap-4 sm:gap-5 px-6 sm:px-10 py-6 sm:py-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] w-full sm:w-auto">
            <div>
              <h3 className="text-lg font-bold text-white mb-1">
                Still have questions?
              </h3>
              <p className="text-sm text-white/40">
                Our team is happy to help you find the right solution.
              </p>
            </div>
            <a
              href="https://lovosis.in/Contact"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#DC2626] to-[#EF4444] text-white font-semibold text-[14px] shadow-[0_0_25px_rgba(220,38,38,0.3)] hover:shadow-[0_0_40px_rgba(220,38,38,0.5)] transition-all duration-500 hover:scale-105"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
