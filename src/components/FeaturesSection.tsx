"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import {
  Cpu,
  Zap,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Layers,
  Rocket,
  X,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "Industry-Grade Hardware",
    description:
      "Built with premium components that mirror real-world industrial equipment for authentic hands-on learning.",
    color: "#DC2626",
    gradient: "from-[#DC2626] to-[#EF4444]",
    details: {
      summary:
        "Our trainer kits use the same industrial-grade microcontrollers, sensors, relays, and actuators found in real-world manufacturing and automation systems. Every component is sourced from certified suppliers and undergoes rigorous quality testing before assembly.",
      highlights: [
        "Premium components from Texas Instruments, STMicroelectronics, Atmel & more",
        "Industrial-grade PCBs with gold-plated connectors for reliable connections",
        "Heavy-duty banana sockets, patch cords, and ruggedized enclosures",
        "Components rated for 10,000+ connect/disconnect cycles",
        "Real-world sensors: temperature, pressure, proximity, flow, and level",
        "Onboard protection circuits against short-circuit, over-voltage & reverse polarity",
      ],
    },
  },
  {
    icon: Zap,
    title: "Plug & Learn Design",
    description:
      "Zero setup hassle — power up and start experimenting in seconds with our intuitive trainer kits.",
    color: "#F59E0B",
    gradient: "from-[#F59E0B] to-[#FBBF24]",
    details: {
      summary:
        "Every kit is designed with a plug-and-play philosophy. Students can start experimenting within minutes of unpacking — no soldering, no complex wiring, no prior setup required. Each component is clearly labeled and color-coded for intuitive use.",
      highlights: [
        "Pre-wired modules with clearly labeled input/output terminals",
        "Color-coded patch cords and connection diagrams printed on the board",
        "Built-in power supply — just connect to a standard wall outlet",
        "Integrated fault insertion switches for troubleshooting practice",
        "Quick-connect banana plugs for safe, tool-free circuit building",
        "Printed experiment guides with step-by-step instructions included",
      ],
    },
  },
  {
    icon: GraduationCap,
    title: "Curriculum Aligned",
    description:
      "Every kit maps to university syllabus and exam patterns, ensuring students learn exactly what matters.",
    color: "#8B5CF6",
    gradient: "from-[#8B5CF6] to-[#A78BFA]",
    details: {
      summary:
        "Our kits are designed in collaboration with experienced faculty members to align with AICTE, UGC, and university-specific syllabi. Students practice the exact experiments listed in their coursework, making lab sessions directly relevant to their exams.",
      highlights: [
        "Aligned with AICTE model curriculum and NBA accreditation requirements",
        "Covers experiments prescribed by VTU, JNTU, Anna University, Mumbai University & more",
        "Includes detailed lab manuals with theory, procedures, and viva questions",
        "Observation tables and expected output graphs provided for each experiment",
        "Regularly updated to match the latest syllabus revisions",
        "Supplementary experiments for advanced learners and project work",
      ],
    },
  },
  {
    icon: ShieldCheck,
    title: "Built to Last",
    description:
      "Rugged, lab-tested construction with comprehensive warranty and lifetime technical support.",
    color: "#10B981",
    gradient: "from-[#10B981] to-[#34D399]",
    details: {
      summary:
        "Designed to withstand the rigors of daily use in busy engineering labs. Our kits are built with powder-coated metal enclosures, reinforced PCBs, and industrial-grade terminals that hold up semester after semester, year after year.",
      highlights: [
        "Powder-coated MS/aluminum enclosures resistant to scratches and corrosion",
        "Multi-layer PCBs with conformal coating for moisture and dust protection",
        "1–3 year comprehensive manufacturer warranty on all kits",
        "Lifetime technical support via phone and email for all customers",
        "Readily available spare parts and component replacement service",
        "Tested under extreme lab conditions: vibration, temperature & humidity cycling",
      ],
    },
  },
  {
    icon: Layers,
    title: "Modular Ecosystem",
    description:
      "Expandable kit architecture — start with basics and add advanced modules as your lab grows.",
    color: "#3B82F6",
    gradient: "from-[#3B82F6] to-[#60A5FA]",
    details: {
      summary:
        "Our modular design lets institutions start with essential modules and progressively add advanced capabilities. Interconnectable boards mean one investment platform can grow with your curriculum, lab requirements, and budget over multiple academic years.",
      highlights: [
        "Base modules + expansion add-ons — scale at your own pace",
        "Universal interface connectors across all product ranges",
        "Mix-and-match modules for interdisciplinary experiments",
        "IoT, AI/ML, and Industry 4.0 add-on modules available",
        "Upgrade path from basic to advanced without replacing entire kits",
        "Custom module configuration available for specialized lab requirements",
      ],
    },
  },
  {
    icon: Rocket,
    title: "Future-Ready Skills",
    description:
      "Equip students with practical skills in IoT, embedded systems, and automation that employers demand.",
    color: "#EC4899",
    gradient: "from-[#EC4899] to-[#F472B6]",
    details: {
      summary:
        "Go beyond textbook theory. Our kits include experiments in IoT connectivity, cloud data logging, PLC programming, SCADA systems, embedded C/Python coding, and smart automation — the exact skills that top recruiters look for in engineering graduates.",
      highlights: [
        "Hands-on IoT projects with Wi-Fi, Bluetooth, and LoRa connectivity",
        "Real PLC & SCADA training with industry-standard protocols",
        "Embedded programming in C, Python, and Arduino IDE",
        "Sensor fusion and data acquisition for real-time monitoring",
        "Industry 4.0 concepts: digital twin, predictive maintenance, smart factory",
        "Project-based learning modules aligned with placement/interview preparation",
      ],
    },
  },
];

function useInView(ref: React.RefObject<HTMLElement | null>, threshold = 0.15) {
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

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);
  const [activeFeature, setActiveFeature] = useState<number | null>(null);

  const openModal = useCallback((idx: number) => {
    setActiveFeature(idx);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = useCallback(() => {
    setActiveFeature(null);
    document.body.style.overflow = "";
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    if (activeFeature !== null) {
      window.addEventListener("keydown", handleKey);
      return () => window.removeEventListener("keydown", handleKey);
    }
  }, [activeFeature, closeModal]);

  const activeData = activeFeature !== null ? features[activeFeature] : null;

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 md:py-36 bg-[#0a0a0a] overflow-hidden"
    >
      {/* ── Background decoration ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0a0a0a] to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#DC2626]/[0.06] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-[#8B5CF6]/[0.04] rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section header ── */}
        <div
          className={`text-center mb-12 sm:mb-16 md:mb-20 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-white/[0.05] border border-white/[0.08]">
            <Sparkles className="w-3.5 h-3.5 text-[#DC2626]" />
            <span className="text-[13px] font-semibold text-white/60 tracking-wide uppercase">
              Why Choose Us
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Engineered for
            <span className="bg-gradient-to-r from-[#DC2626] to-[#EF4444] bg-clip-text text-transparent">
              {" "}Excellence
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-white/40 max-w-2xl mx-auto leading-relaxed">
            Every trainer kit is meticulously designed to bridge the gap between
            theory and practice, giving students the edge they need.
          </p>
        </div>

        {/* ── Feature cards grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group relative rounded-2xl transition-all duration-700 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: inView ? `${150 + i * 100}ms` : "0ms" }}
              >
                <div
                  className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"
                  style={{
                    background: `linear-gradient(135deg, ${feature.color}20, transparent, ${feature.color}10)`,
                  }}
                />

                <div className="relative h-full rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6 sm:p-7 md:p-8 backdrop-blur-sm transition-all duration-500 group-hover:bg-white/[0.06] group-hover:border-white/[0.12] group-hover:shadow-xl group-hover:shadow-black/20 group-hover:-translate-y-1">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} mb-5 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}
                    style={{ boxShadow: `0 8px 24px ${feature.color}30` }}
                  >
                    <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-white transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-[15px] text-white/40 leading-relaxed mb-5">
                    {feature.description}
                  </p>

                  <button
                    onClick={() => openModal(i)}
                    className="flex items-center gap-1.5 text-sm font-semibold md:opacity-0 md:translate-x-[-4px] md:group-hover:opacity-100 md:group-hover:translate-x-0 transition-all duration-400 cursor-pointer"
                    style={{ color: feature.color }}
                  >
                    Learn more
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Bottom CTA ── */}
        <div
          className={`mt-20 text-center transition-all duration-700 delay-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 p-6 sm:p-8 md:p-10 rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-[#111] border border-white/[0.05] shadow-2xl shadow-black/10 w-full sm:w-auto">
            <div className="text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                Ready to upgrade your lab?
              </h3>
              <p className="text-sm text-white/50">
                Explore our full catalog or talk to our education consultants.
              </p>
            </div>
            <a
              href="/products"
              className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#DC2626] to-[#EF4444] text-white font-semibold text-[15px] shadow-[0_0_30px_rgba(220,38,38,0.35)] hover:shadow-[0_0_50px_rgba(220,38,38,0.55)] transition-all duration-500 hover:scale-105"
            >
              View Products
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* ── Feature Detail Modal ── */}
      {activeData && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={closeModal}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-[fadeIn_200ms_ease-out]" />

          {/* Modal */}
          <div
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111] border border-white/[0.08] shadow-2xl shadow-black/40 animate-[scaleIn_250ms_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top accent bar */}
            <div
              className="h-1 rounded-t-2xl"
              style={{
                background: `linear-gradient(90deg, ${activeData.color}, ${activeData.color}80, transparent)`,
              }}
            />

            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-white/40 hover:text-white/80 hover:bg-white/[0.1] transition-all z-10"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-5 sm:p-6 md:p-8">
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div
                  className={`flex-shrink-0 inline-flex items-center justify-center w-13 h-13 rounded-xl bg-gradient-to-br ${activeData.gradient} shadow-lg`}
                  style={{ boxShadow: `0 8px 28px ${activeData.color}35` }}
                >
                  {(() => {
                    const Icon = activeData.icon;
                    return <Icon className="w-6 h-6 text-white" strokeWidth={2} />;
                  })()}
                </div>
                <div className="pr-6 sm:pr-8">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1">
                    {activeData.title}
                  </h3>
                  <p className="text-sm text-white/40">{activeData.description}</p>
                </div>
              </div>

              {/* Divider */}
              <div
                className="h-px mb-6"
                style={{
                  background: `linear-gradient(90deg, ${activeData.color}30, transparent)`,
                }}
              />

              {/* Summary */}
              <p className="text-[15px] text-white/50 leading-relaxed mb-6">
                {activeData.details.summary}
              </p>

              {/* Highlights */}
              <div className="space-y-3">
                <h4
                  className="text-xs font-bold uppercase tracking-widest mb-3"
                  style={{ color: `${activeData.color}99` }}
                >
                  Key Highlights
                </h4>
                {activeData.details.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 flex-shrink-0 mt-0.5"
                      style={{ color: activeData.color }}
                    />
                    <p className="text-sm text-white/45 leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              {/* Footer CTA */}
              <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href="/products"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    background: `linear-gradient(135deg, ${activeData.color}, ${activeData.color}CC)`,
                    boxShadow: `0 0 20px ${activeData.color}30`,
                  }}
                >
                  Explore Products
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="https://lovosis.in/Contact"
                  target="_blank"
                  rel="noopener"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white/60 text-sm font-semibold hover:bg-white/[0.08] hover:text-white/80 transition-all duration-300"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal keyframes */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </section>
  );
}
