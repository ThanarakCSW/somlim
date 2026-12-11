import { ArrowUpRight, RotateCcw, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { catalogService } from '../services/catalogService';
import type { Category, Product } from '../types/catalog';
import { assetUrl } from '../utils/assetUrl';

type PriceRange = 'all' | 'under150' | '150to250' | 'over250';
type SortOption = 'featured' | 'price-asc' | 'price-desc';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const initialQuery = searchParams.get('q') ?? '';
  const initialCategory = searchParams.get('category') ?? 'all';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedFormat, setSelectedFormat] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    setSearchQuery(searchParams.get('q') ?? '');
  }, [searchParams]);

  useEffect(() => {
    Promise.all([catalogService.getProducts(), catalogService.getCategories()])
      .then(([prodData, catData]) => {
        setProducts(prodData);
        setCategories(catData);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedFormat('all');
    setPriceRange('all');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const formats = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach((p) => {
      if (p.format) {
        map.set(p.format, (map.get(p.format) ?? 0) + 1);
      }
    });
    return Array.from(map.entries());
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false;
      if (selectedFormat !== 'all' && p.format !== selectedFormat) return false;
      if (priceRange === 'under150' && p.price >= 150) return false;
      if (priceRange === '150to250' && (p.price < 150 || p.price > 250)) return false;
      if (priceRange === 'over250' && p.price <= 250) return false;
      if (q) {
        const hay = `${p.title} ${p.shortDescription} ${p.categoryName} ${p.format ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
  }, [products, searchQuery, selectedCategory, selectedFormat, priceRange, sortBy]);

  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedFormat !== 'all' ||
    priceRange !== 'all';

  return (
    <div className="bg-transparent">
      {/* Top Category Banner (Image 1 Layout) */}
      <section className="border-b border-orange-100/80 bg-[#FFF6EE]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="text-xs text-zinc-400 flex items-center gap-1.5">
                <Link to="/" className="hover:text-orange-600 transition-colors">
                  หน้าแรก
                </Link>
                <span>/</span>
                <span className="text-zinc-700 font-medium">สินค้าของเรา</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900">
                สินค้าทั้งหมด
              </h1>
              <p className="text-sm sm:text-base text-zinc-500 max-w-lg leading-relaxed">
                มะม่วงกวนส้มลิ้มหลากหลายรูปแบบ ทั้งสูตรดั้งเดิม ทรงดอกไม้พอดีคำ และชุดของฝากพรีเมียม
              </p>
            </div>

            {/* Right Banner Visual + Floating Highlight Pill (Image 1 style) */}
            <div className="lg:col-span-6 flex items-center justify-end gap-4 relative">
              <div className="w-full sm:w-80 h-44 rounded-3xl overflow-hidden bg-white border border-zinc-200/70">
                <img
                  src={assetUrl('images/hero-somlim.png')}
                  alt="คอลเลกชันสินค้าส้มลิ้ม"
                  className="w-full h-full object-cover"
                />
              </div>
              <Link
                to="/product/somlim-minimal-gift-box"
                className="hidden sm:flex items-center gap-3 bg-white border border-zinc-200/80 rounded-2xl p-3 shadow-lg shadow-zinc-900/5 hover:border-orange-300 transition-colors shrink-0"
              >
                <img
                  src={assetUrl('images/product-gift-set.png')}
                  alt="ชุดของฝากส้มลิ้ม"
                  className="w-12 h-12 rounded-xl object-cover bg-[#F7F7F6]"
                />
                <div className="pr-1">
                  <p className="text-xs font-semibold text-zinc-900">ชุดของฝากพรีเมียม</p>
                  <p className="text-[11px] text-zinc-500">เซต 2 กระปุก • ฿289</p>
                </div>
                <span className="w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Catalog Area (Image 1 Sidebar Filters + Grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sidebar Filters (Image 1 style) */}
          <aside className="lg:col-span-3 bg-white border border-zinc-200/80 rounded-3xl p-6 space-y-6 lg:sticky lg:top-28">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-zinc-900">ตัวกรองสินค้า</h2>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-medium text-orange-600 hover:text-orange-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  ล้างทั้งหมด
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-zinc-400">หมวดหมู่</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-orange-600 text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-orange-50 hover:text-orange-600'
                  }`}
                >
                  ทั้งหมด ({products.length})
                </button>
                {categories.map((cat) => {
                  const count = products.filter((p) => p.categorySlug === cat.slug).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer text-left ${
                        selectedCategory === cat.slug
                          ? 'bg-orange-600 text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-orange-50 hover:text-orange-600'
                      }`}
                    >
                      {cat.name} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Format Pills */}
            <div className="space-y-2.5 pt-4 border-t border-zinc-100">
              <p className="text-xs font-medium text-zinc-400">รูปแบบ</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedFormat('all')}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    selectedFormat === 'all'
                      ? 'bg-zinc-900 text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  ทุกรูปแบบ
                </button>
                {formats.map(([fmt, count]) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setSelectedFormat(fmt)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      selectedFormat === fmt
                        ? 'bg-zinc-900 text-white'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                    }`}
                  >
                    {fmt} <span className="opacity-60">{count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range Bars (Image 1 style) */}
            <div className="space-y-2.5 pt-4 border-t border-zinc-100">
              <p className="text-xs font-medium text-zinc-400">ช่วงราคา</p>
              <div className="space-y-1.5">
                {[
                  { id: 'all' as const, label: 'ทุกช่วงราคา' },
                  { id: 'under150' as const, label: 'ต่ำกว่า ฿150' },
                  { id: '150to250' as const, label: '฿150 – ฿250' },
                  { id: 'over250' as const, label: 'มากกว่า ฿250' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPriceRange(opt.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      priceRange === opt.id
                        ? 'bg-orange-50 text-orange-700 border border-orange-200'
                        : 'text-zinc-600 hover:bg-zinc-50'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {priceRange === opt.id && (
                      <span className="w-2 h-2 rounded-full bg-orange-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Product Grid Area */}
          <div className="lg:col-span-9 space-y-6">
            {/* Search & Sort Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="ค้นหาสินค้าส้มลิ้ม..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-zinc-100/90 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:bg-white border border-transparent focus:border-orange-300"
                />
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="text-xs font-medium text-zinc-500">
                  {filteredProducts.length} รายการ
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="เรียงลำดับสินค้า"
                  className="px-4 py-2 rounded-full bg-white border border-zinc-200 text-xs font-medium text-zinc-700 focus:outline-none focus:border-orange-400 cursor-pointer"
                >
                  <option value="featured">เรียงตาม: แนะนำ</option>
                  <option value="price-asc">ราคา: ต่ำไปสูง</option>
                  <option value="price-desc">ราคา: สูงไปต่ำ</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="h-80 rounded-3xl bg-zinc-100 animate-pulse" />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bg-zinc-50 border border-zinc-200/70 rounded-3xl p-12 text-center space-y-4">
                <p className="text-base font-semibold text-zinc-800">
                  ไม่พบสินค้าที่ตรงกับเงื่อนไขการค้นหา
                </p>
                <p className="text-sm text-zinc-500">
                  ลองเปลี่ยนคำค้นหา หรือล้างตัวกรองเพื่อดูสินค้าทั้งหมดของเรา
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>ล้างตัวกรอง</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
