'use client';

import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import Image from 'next/image';
import {
  Search,
  ChevronDown,
  Loader2,
  Package,
  X,
  SlidersHorizontal,
  ArrowRight,
  Cpu,
  Car,
  Zap,
  Cog,
  Snowflake,
  LayoutGrid,
  Eye,
} from 'lucide-react';

/* ──────────────────────────── Types ──────────────────────────── */
interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  image_url_2: string | null;
  image_url_3: string | null;
  key_features: string;
  catalogue_pdf_url: string;
  featured: boolean;
  status: string;
  created_at: string;
  subcategory_label: string; // set by server
}

interface SubcategoryInfo {
  id: string;
  name: string;
  slug: string;
  image_url: string;
}

/* ────────────── Normalise display names ──────────────────────── */
function normaliseName(name: string): string {
  const map: Record<string, string> = {
    'REFRIGERATION & AIR CONDITIONING LAB Catalogue': 'Refrigeration & AC',
    'Electrical Smart Bench': 'Smart Bench',
  };
  return map[name] || name;
}

/* ────────────── Category icons ────────────────────────────────── */
function getCategoryIcon(name: string) {
  const n = name.toLowerCase();
  if (n.includes('automobile')) return Car;
  if (n.includes('electrical') || n.includes('smart')) return Zap;
  if (n.includes('electronic')) return Cpu;
  if (n.includes('mechanical')) return Cog;
  if (n.includes('refriger') || n.includes('ac')) return Snowflake;
  return Package;
}

/* ────────────── Category accent colours ──────────────────────── */
function getCategoryColor(name: string): string {
  const n = name.toLowerCase();
  if (n.includes('automobile')) return 'from-amber-500 to-orange-600';
  if (n.includes('electrical') || n.includes('smart')) return 'from-blue-500 to-cyan-500';
  if (n.includes('electronic')) return 'from-violet-500 to-purple-600';
  if (n.includes('mechanical')) return 'from-emerald-500 to-green-600';
  if (n.includes('refriger') || n.includes('ac')) return 'from-sky-400 to-blue-500';
  return 'from-red-500 to-red-600';
}

/* ═══════════════════════════ COMPONENT ═══════════════════════ */
export default function ProductsPage() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [subcategoryList, setSubcategoryList] = useState<SubcategoryInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(12);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  /* ── Fetch products ─────────────────────────────────────────── */
  useEffect(() => {
    const controller = new AbortController();
    async function fetchProducts() {
      try {
        setLoading(true);
        const res = await fetch('/api/products', {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('Failed to fetch products');
        const data = await res.json();
        setAllProducts(data.products ?? []);
        setSubcategoryList(data.subcategories ?? []);
      } catch (err: unknown) {
        if ((err as Error).name !== 'AbortError') {
          setError('Unable to load products. Please try again later.');
        }
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
    return () => controller.abort();
  }, []);

  /* ── Debounce search query (300ms) ─────────────────────────── */
  useEffect(() => {
    const id = setTimeout(() => setDebouncedQuery(searchQuery), 300);
    return () => clearTimeout(id);
  }, [searchQuery]);

  /* ── Derive categories from server-provided subcategory list ── */
  const categories = useMemo(() => {
    const names = subcategoryList.map((sc) => sc.name);
    // Also add any labels that appear in products but not in the list
    allProducts.forEach((p) => {
      if (p.subcategory_label && !names.includes(p.subcategory_label)) {
        names.push(p.subcategory_label);
      }
    });
    return ['All', ...names.sort()];
  }, [subcategoryList, allProducts]);

  /* ── Filter + search ────────────────────────────────────────── */
  const filteredProducts = useMemo(() => {
    let list = allProducts;
    if (activeCategory !== 'All') {
      list = list.filter((p) => p.subcategory_label === activeCategory);
    }
    if (debouncedQuery.trim()) {
      const q = debouncedQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.key_features?.toLowerCase().includes(q)
      );
    }
    return list;
  }, [allProducts, activeCategory, debouncedQuery]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  /* ── Reset visible count on filter change ────────────────────── */
  useEffect(() => {
    setVisibleCount(12);
  }, [activeCategory, debouncedQuery]);

  /* ── Intersection observer for cards ─────────────────────────── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('show-card');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    gridRef.current
      ?.querySelectorAll('.product-card')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visibleProducts]);

  /* ── Category counts ─────────────────────────────────────────── */
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: allProducts.length };
    allProducts.forEach((p) => {
      const g = p.subcategory_label;
      if (g) counts[g] = (counts[g] || 0) + 1;
    });
    return counts;
  }, [allProducts]);

  /* ── Stable callbacks ────────────────────────────────────────── */
  const handleLoadMore = useCallback(() => setVisibleCount((c) => c + 12), []);
  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setActiveCategory('All');
  }, []);
  const openModal = useCallback((p: Product) => setSelectedProduct(p), []);
  const closeModal = useCallback(() => setSelectedProduct(null), []);

  /* ════════════════════════ RENDER ═════════════════════════════ */
  return (
    <>
      {/* ── HERO BANNER ──────────────────────────────────────── */}
      <section className="relative pt-24 sm:pt-32 pb-14 sm:pb-20 overflow-hidden bg-[#0a0a0a]">
        {/* Ambient glow */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-red-500/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Grid SVG */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="pgrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#pgrid)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-6">
            <Package className="w-4 h-4 text-red-400" />
            <span className="text-red-400 text-sm font-medium">
              Educational Trainer Kits Catalogue
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            Our{' '}
            <span className="bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent">
              Products
            </span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-6 sm:mb-8 px-2">
            Explore our comprehensive range of educational trainer kits designed for
            hands-on learning in engineering, electronics, and automotive fields.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 mt-8 sm:mt-10">
            {[
              { val: allProducts.length + '+', label: 'Products' },
              { val: (categories.length - 1).toString(), label: 'Categories' },
              { val: '100%', label: 'Lab Ready' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">{loading ? '—' : s.val}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FILTER BAR ───────────────────────────────────────── */}
      <section className="sticky top-[68px] sm:top-[72px] z-40 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category tabs */}
            <div className="flex-1 overflow-x-auto scrollbar-hide">
              <div className="flex items-center gap-2 min-w-max">
                <SlidersHorizontal className="w-4 h-4 text-gray-500 mr-1 hidden lg:block" />
                {categories.map((cat) => {
                  const isActive = activeCategory === cat;
                  const Icon = cat === 'All' ? LayoutGrid : getCategoryIcon(cat);
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                        isActive
                          ? 'bg-red-600 text-white shadow-lg shadow-red-600/25'
                          : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {normaliseName(cat)}
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full ${
                          isActive ? 'bg-white/20' : 'bg-white/5'
                        }`}
                      >
                        {categoryCounts[cat] ?? 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS GRID ────────────────────────────────────── */}
      <section className="bg-[#0a0a0a] pb-24 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
              <Loader2 className="w-10 h-10 text-red-500 animate-spin" />
              <p className="text-gray-500 text-sm">Loading products...</p>
            </div>
          )}

          {/* Error */}
          {error && !loading && (
            <div className="text-center py-32">
              <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-red-500/10 border border-red-500/20">
                <X className="w-5 h-5 text-red-400" />
                <span className="text-red-400">{error}</span>
              </div>
            </div>
          )}

          {/* Empty */}
          {!loading && !error && filteredProducts.length === 0 && (
            <div className="text-center py-32">
              <Package className="w-16 h-16 text-gray-700 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No products found</h3>
              <p className="text-gray-500 mb-6">
                Try adjusting your search or filter criteria
              </p>
              <button
                onClick={handleClearFilters}
                className="px-5 py-2.5 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Grid */}
          {!loading && !error && filteredProducts.length > 0 && (
            <>
              <div className="flex items-center justify-between mb-8">
                <p className="text-gray-500 text-sm">
                  Showing{' '}
                  <span className="text-white font-medium">{visibleProducts.length}</span>{' '}
                  of{' '}
                  <span className="text-white font-medium">{filteredProducts.length}</span>{' '}
                  products
                </p>
              </div>

              <div
                ref={gridRef}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {visibleProducts.map((product, idx) => {
                  const group = product.subcategory_label || 'General';
                  const colorClass = getCategoryColor(group);
                  return (
                    <div
                      key={product.id}
                      className="product-card opacity-0 translate-y-8 transition-all duration-500"
                      style={{ transitionDelay: `${(idx % 4) * 80}ms` }}
                    >
                      <div className="group relative h-full bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/[0.06] rounded-2xl overflow-hidden hover:border-white/15 hover:shadow-2xl hover:shadow-red-500/5 transition-all duration-500">
                        {/* Image */}
                        <div className="relative aspect-[4/3] overflow-hidden bg-black/30">
                          {product.image_url ? (
                            <Image
                              src={product.image_url}
                              alt={product.name}
                              fill
                              className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Package className="w-12 h-12 text-gray-700" />
                            </div>
                          )}

                          {/* Category badge */}
                          <div className="absolute top-3 left-3">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold text-white bg-gradient-to-r ${colorClass} shadow-lg`}
                            >
                              {normaliseName(group)}
                            </span>
                          </div>

                          {/* Quick view */}
                          <button
                            onClick={() => openModal(product)}
                            className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white md:opacity-0 md:group-hover:opacity-100 hover:bg-red-600 transition-all duration-300 backdrop-blur-sm"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Bottom gradient */}
                          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0f0f0f] to-transparent" />
                        </div>

                        {/* Info */}
                        <div className="p-5 flex flex-col flex-1">
                          <h3 className="text-white font-semibold text-sm leading-snug mb-2 line-clamp-2 group-hover:text-red-400 transition-colors">
                            {product.name}
                          </h3>
                          <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-4 flex-1">
                            {product.description}
                          </p>

                          {/* Actions */}
                          <div className="flex items-center gap-2 mt-auto">
                            <button
                              onClick={() => openModal(product)}
                              className="flex-1 flex items-center justify-center gap-1 px-3 py-2.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-medium rounded-lg transition-all border border-white/5 hover:border-white/10"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              View
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Load more */}
              {hasMore && (
                <div className="text-center mt-12">
                  <button
                    onClick={handleLoadMore}
                    className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white rounded-xl font-medium transition-all duration-300"
                  >
                    Load More Products
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────── */}
      <section className="bg-[#0a0a0a] pb-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-red-600/20 via-red-500/10 to-red-600/20 border border-red-500/20 p-6 sm:p-10 md:p-14 text-center">
            <div className="absolute top-0 right-1/4 w-40 h-40 bg-red-500/10 rounded-full blur-[80px]" />
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">
              Can&apos;t find what you need?
            </h2>
            <p className="text-gray-400 mb-6 sm:mb-8 max-w-lg mx-auto text-sm sm:text-base">
              We manufacture custom educational trainer kits. Contact us to discuss your
              requirements.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <a
                href="https://lovosis.in/Contact"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-all duration-300 shadow-lg shadow-red-600/25"
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://lovosis.in/Services"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl font-medium transition-all"
              >
                View Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCT DETAIL MODAL ─────────────────────────────── */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Modal */}
          <div
            className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#111111] border border-white/10 rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image */}
            <div className="relative aspect-[4/3] sm:aspect-video bg-black/50">
              {selectedProduct.image_url && (
                <Image
                  src={selectedProduct.image_url}
                  alt={selectedProduct.name}
                  fill
                  className="object-contain p-8"
                  sizes="(max-width: 768px) 100vw, 700px"
                />
              )}
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 md:p-8">
              {/* Badge */}
              <div className="mb-4">
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${getCategoryColor(
                    selectedProduct.subcategory_label || 'General'
                  )}`}
                >
                  {normaliseName(selectedProduct.subcategory_label || 'General')}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 sm:mb-3 pr-8">
                {selectedProduct.name}
              </h2>
              <p className="text-gray-400 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                {selectedProduct.description}
              </p>

              {/* Key Features */}
              {selectedProduct.key_features && (
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
                    Key Features
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProduct.key_features
                      .split('\n')
                      .filter((f) => f.trim())
                      .map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-gray-400"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                          {feature.trim()}
                        </li>
                      ))}
                  </ul>
                </div>
              )}

              {/* Additional images */}
              {(selectedProduct.image_url_2 || selectedProduct.image_url_3) && (
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
                    More Images
                  </h3>
                  <div className="flex gap-3">
                    {[selectedProduct.image_url_2, selectedProduct.image_url_3]
                      .filter(Boolean)
                      .map((url, i) => (
                        <div
                          key={i}
                          className="relative w-32 h-24 rounded-lg overflow-hidden border border-white/10 bg-black/30"
                        >
                          <Image
                            src={url!}
                            alt={`${selectedProduct.name} ${i + 2}`}
                            fill
                            className="object-contain p-2"
                            sizes="128px"
                          />
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://lovosis.in/Contact"
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-all shadow-lg shadow-red-600/25"
                >
                  Enquire Now
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Inline styles for card reveal animation ───────────── */}
      <style jsx global>{`
        .product-card.show-card {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}
