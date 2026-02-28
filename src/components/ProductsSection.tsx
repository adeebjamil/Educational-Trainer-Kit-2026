"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Package, Loader2, Eye } from "lucide-react";

/* ──────────────── Types ──────────────── */
interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  subcategory_label: string;
}

/* ──────────────── Helpers ──────────────── */
function getCategoryColor(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("automobile")) return "from-amber-500 to-orange-600";
  if (n.includes("electrical")) return "from-blue-500 to-cyan-500";
  if (n.includes("electronic")) return "from-violet-500 to-purple-600";
  if (n.includes("mechanical")) return "from-emerald-500 to-green-600";
  if (n.includes("refriger") || n.includes("ac")) return "from-sky-400 to-blue-500";
  return "from-red-500 to-red-600";
}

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

export default function ProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  /* ── Fetch 6 products from API ── */
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch("/api/products", { signal: controller.signal });
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        const all: Product[] = data.products ?? [];
        const featured = all.filter(
          (p) => (p as Product & { featured?: boolean }).featured
        );
        setProducts(featured.length >= 6 ? featured.slice(0, 6) : all.slice(0, 6));
      } catch (err: unknown) {
        if ((err as Error).name !== "AbortError") {
          /* silently fail – section will just stay hidden */
        }
      } finally {
        setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);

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
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-[30%] left-[-8%] w-[500px] h-[500px] bg-[#DC2626]/[0.05] rounded-full blur-[140px]" />
        <div className="absolute bottom-[20%] right-[-5%] w-[400px] h-[400px] bg-[#8B5CF6]/[0.04] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section header ── */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sm:gap-6 mb-10 sm:mb-16 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full bg-white/[0.05] border border-white/[0.08]">
              <Package className="w-3.5 h-3.5 text-[#DC2626]" />
              <span className="text-[13px] font-semibold text-white/60 tracking-wide uppercase">
                Our Products
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              Premium
              <span className="bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#f97316] bg-clip-text text-transparent">
                {" "}Trainer Kits
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/40 max-w-xl leading-relaxed">
              Explore our handpicked selection of professional-grade educational
              kits trusted by 500+ institutions.
            </p>
          </div>

          <a
            href="/products"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.06] border border-white/[0.1] text-white/70 hover:text-white text-sm font-semibold hover:bg-white/[0.1] transition-all duration-300 self-start lg:self-auto flex-shrink-0"
          >
            View All Products
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* ── Loading state ── */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-red-500 animate-spin" />
          </div>
        )}

        {/* ── Product Grid ── */}
        {!loading && products.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((product, i) => {
              const colorClass = getCategoryColor(product.subcategory_label || "");
              return (
                <div
                  key={product.id}
                  className={`group relative rounded-2xl transition-all duration-700 ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                  }`}
                  style={{
                    transitionDelay: inView ? `${200 + i * 100}ms` : "0ms",
                  }}
                >
                  {/* Hover glow */}
                  <div className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/[0.08] via-transparent to-white/[0.04] blur-sm" />

                  <div className="relative h-full rounded-2xl bg-white/[0.03] border border-white/[0.07] overflow-hidden backdrop-blur-sm transition-all duration-500 group-hover:bg-white/[0.06] group-hover:border-white/[0.12] group-hover:-translate-y-1.5 group-hover:shadow-2xl group-hover:shadow-black/30">
                    {/* Product image */}
                    <div className="relative aspect-[4/3] bg-black/30 overflow-hidden">
                      {product.image_url ? (
                        <Image
                          src={product.image_url}
                          alt={product.name}
                          fill
                          className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="w-12 h-12 text-gray-700" />
                        </div>
                      )}

                      {/* Category badge */}
                      {product.subcategory_label && (
                        <div className="absolute top-3 left-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold text-white bg-gradient-to-r ${colorClass} shadow-lg`}
                          >
                            {product.subcategory_label}
                          </span>
                        </div>
                      )}

                      {/* Quick view link */}
                      <a
                        href="/products"
                        className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white md:opacity-0 md:group-hover:opacity-100 hover:bg-red-600 transition-all duration-300 backdrop-blur-sm"
                      >
                        <Eye className="w-4 h-4" />
                      </a>

                      {/* Bottom gradient */}
                      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0f0f0f] to-transparent" />
                    </div>

                    {/* Product info */}
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-white font-semibold text-[15px] leading-snug mb-2 line-clamp-2 group-hover:text-red-400 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-[13px] text-white/40 leading-relaxed mb-5 line-clamp-2 flex-1">
                        {product.description}
                      </p>

                      {/* CTA */}
                      <div className="flex items-center gap-2 pt-4 border-t border-white/[0.06]">
                        <a
                          href="https://lovosis.in/Contact"
                          target="_blank"
                          rel="noopener"
                          className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#EF4444] text-white text-[13px] font-semibold shadow-[0_4px_20px_rgba(220,38,38,0.3)] hover:shadow-[0_4px_30px_rgba(220,38,38,0.5)] transition-all duration-300 hover:scale-[1.02]"
                        >
                          Enquire Now
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href="/products"
                          className="flex items-center justify-center gap-1 px-3 py-2.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-medium rounded-lg transition-all border border-white/5 hover:border-white/10"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Stats bar ── */}
        <div
          className={`mt-12 sm:mt-20 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm p-6 sm:p-8 md:p-10 transition-all duration-700 delay-500 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
            {[
              { value: "100+", label: "Products Available" },
              { value: "500+", label: "Partner Institutions" },
              { value: "50K+", label: "Students Trained" },
              { value: "99%", label: "Satisfaction Rate" },
            ].map((stat, i, arr) => (
              <div
                key={stat.label}
                className={`text-center ${
                  i < arr.length - 1 ? "md:border-r md:border-white/[0.06]" : ""
                }`}
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#DC2626] to-[#EF4444] bg-clip-text text-transparent mb-1.5">
                  {stat.value}
                </div>
                <div className="text-sm text-white/35 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom fade ── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
    </section>
  );
}
