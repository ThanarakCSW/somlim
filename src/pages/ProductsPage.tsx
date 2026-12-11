import { ArrowUpRight, Check, RotateCcw, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { catalogService } from '../services/catalogService';
import type { Category, Product } from '../types/catalog';
import { assetUrl } from '../utils/assetUrl';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const DEFAULT_MIN_PRICE = 0;
const DEFAULT_MAX_PRICE = 350;

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const initialQuery = searchParams.get('q') ?? '';
  const initialCategory = searchParams.get('category');

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory && initialCategory !== 'all' ? [initialCategory] : [],
  );
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);

  const [minPrice, setMinPrice] = useState<number>(DEFAULT_MIN_PRICE);
  const [maxPrice, setMaxPrice] = useState<number>(DEFAULT_MAX_PRICE);
  const [minPriceText, setMinPriceText] = useState<string>(String(DEFAULT_MIN_PRICE));
  const [maxPriceText, setMaxPriceText] = useState<string>(String(DEFAULT_MAX_PRICE));

  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    setSearchQuery(searchParams.get('q') ?? '');
  }, [searchParams]);

  useEffect(() => {
    Promise.all([catalogService.getProducts(), catalogService.getCategories()])
      .then(([prodData, catData]) => {
        setProducts(prodData);
        setCategories(catData);
        if (prodData.length > 0) {
          const highest = Math.max(...prodData.map((p) => p.price));
          const roundedCeiling = Math.max(DEFAULT_MAX_PRICE, Math.ceil(highest / 50) * 50);
          setMaxPrice(roundedCeiling);
          setMaxPriceText(String(roundedCeiling));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const catalogMaxPrice = useMemo(() => {
    if (products.length === 0) return DEFAULT_MAX_PRICE;
    const highest = Math.max(...products.map((p) => p.price));
    return Math.max(DEFAULT_MAX_PRICE, Math.ceil(highest / 50) * 50);
  }, [products]);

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

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
  };

  const toggleFormat = (fmt: string) => {
    setSelectedFormats((prev) =>
      prev.includes(fmt) ? prev.filter((item) => item !== fmt) : [...prev, fmt],
    );
  };

  const handleMinSliderChange = (raw: number) => {
    const clamped = Math.min(Math.max(DEFAULT_MIN_PRICE, raw), maxPrice);
    setMinPrice(clamped);
    setMinPriceText(String(clamped));
  };

  const handleMaxSliderChange = (raw: number) => {
    const clamped = Math.max(Math.min(catalogMaxPrice, raw), minPrice);
    setMaxPrice(clamped);
    setMaxPriceText(String(clamped));
  };

  const handleMinInputChange = (val: string) => {
    setMinPriceText(val);
    if (val.trim() === '') return;
    const parsed = Number(val);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.min(Math.max(DEFAULT_MIN_PRICE, parsed), catalogMaxPrice);
      setMinPrice(clamped);
      if (clamped > maxPrice) {
        setMaxPrice(clamped);
        setMaxPriceText(String(clamped));
      }
    }
  };

  const handleMaxInputChange = (val: string) => {
    setMaxPriceText(val);
    if (val.trim() === '') return;
    const parsed = Number(val);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.min(Math.max(DEFAULT_MIN_PRICE, parsed), catalogMaxPrice);
      setMaxPrice(clamped);
      if (clamped < minPrice) {
        setMinPrice(clamped);
        setMinPriceText(String(clamped));
      }
    }
  };

  const handleMinInputBlur = () => {
    const parsed = Number(minPriceText);
    const clamped =
      minPriceText.trim() === '' || Number.isNaN(parsed)
        ? DEFAULT_MIN_PRICE
        : Math.min(Math.max(DEFAULT_MIN_PRICE, parsed), maxPrice);
    setMinPrice(clamped);
    setMinPriceText(String(clamped));
  };

  const handleMaxInputBlur = () => {
    const parsed = Number(maxPriceText);
    const clamped =
      maxPriceText.trim() === '' || Number.isNaN(parsed)
        ? catalogMaxPrice
        : Math.max(Math.min(catalogMaxPrice, parsed), minPrice);
    setMaxPrice(clamped);
    setMaxPriceText(String(clamped));
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedFormats([]);
    setMinPrice(DEFAULT_MIN_PRICE);
    setMaxPrice(catalogMaxPrice);
    setMinPriceText(String(DEFAULT_MIN_PRICE));
    setMaxPriceText(String(catalogMaxPrice));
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
      if (selectedCategories.length > 0 && !selectedCategories.includes(p.categorySlug)) {
        return false;
      }
      if (selectedFormats.length > 0 && (!p.format || !selectedFormats.includes(p.format))) {
        return false;
      }
      if (p.price < minPrice || p.price > maxPrice) {
        return false;
      }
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
  }, [products, searchQuery, selectedCategories, selectedFormats, minPrice, maxPrice, sortBy]);

  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    selectedCategories.length > 0 ||
    selectedFormats.length > 0 ||
    minPrice > DEFAULT_MIN_PRICE ||
    maxPrice < catalogMaxPrice;

  const minPercent = (minPrice / catalogMaxPrice) * 100;
  const maxPercent = (maxPrice / catalogMaxPrice) * 100;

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

            {/* Right Banner Visual + Floating Highlight Pill */}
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
                className="hidden sm:flex items-center gap-3 bg-white/90 backdrop-blur-md border border-zinc-200/80 rounded-2xl p-3 shadow-lg shadow-zinc-900/5 hover:border-orange-300 transition-colors shrink-0"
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

      {/* Main 2-Column Catalog Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sidebar Filters (Multi-select + Price Input & Slider) */}
          <aside className="lg:col-span-3 bg-white/80 backdrop-blur-xl border border-white/95 rounded-3xl p-6 space-y-6 shadow-[0_12px_36px_rgba(234,88,12,0.05)] lg:sticky lg:top-28">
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

            {/* Multi-select Categories */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-zinc-500">หมวดหมู่</p>
                <span className="text-[10px] text-zinc-400">เลือกได้หลายตัวเลือก</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategories([])}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    selectedCategories.length === 0
                      ? 'bg-orange-600 text-white shadow-sm'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-orange-50 hover:text-orange-600'
                  }`}
                >
                  ทั้งหมด ({products.length})
                </button>
                {categories.map((cat) => {
                  const count = products.filter((p) => p.categorySlug === cat.slug).length;
                  const isSelected = selectedCategories.includes(cat.slug);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleCategory(cat.slug)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer text-left ${
                        isSelected
                          ? 'bg-orange-600 text-white shadow-sm'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-orange-50 hover:text-orange-600'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 shrink-0" />}
                      <span>
                        {cat.name} ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Multi-select Formats */}
            <div className="space-y-2.5 pt-4 border-t border-zinc-100">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-zinc-500">รูปแบบ</p>
                <span className="text-[10px] text-zinc-400">เลือกได้หลายตัวเลือก</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedFormats([])}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    selectedFormats.length === 0
                      ? 'bg-zinc-900 text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  ทุกรูปแบบ
                </button>
                {formats.map(([fmt, count]) => {
                  const isSelected = selectedFormats.includes(fmt);
                  return (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => toggleFormat(fmt)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-zinc-900 text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 shrink-0" />}
                      <span>
                        {fmt} <span className="opacity-60">{count}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Range: Numeric Inputs + Dual-Handle Slide Bar */}
            <div className="space-y-4 pt-4 border-t border-zinc-100">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-zinc-500">ช่วงราคา (บาท)</p>
                <span className="text-[11px] font-semibold text-orange-600">
                  ฿{minPrice} – ฿{maxPrice}
                </span>
              </div>

              {/* Numeric Min/Max Inputs */}
              <div className="grid grid-cols-2 gap-2.5 items-center">
                <div>
                  <label htmlFor="min-price-input" className="block text-[10px] text-zinc-400 mb-1">
                    ต่ำสุด
                  </label>
                  <div className="relative">
                    <span className="text-xs text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2">
                      ฿
                    </span>
                    <input
                      id="min-price-input"
                      type="number"
                      min={DEFAULT_MIN_PRICE}
                      max={catalogMaxPrice}
                      value={minPriceText}
                      onChange={(e) => handleMinInputChange(e.target.value)}
                      onBlur={handleMinInputBlur}
                      className="w-full pl-6 pr-2.5 py-2 rounded-xl bg-zinc-50 border border-zinc-200/80 text-xs font-medium text-zinc-900 focus:outline-none focus:bg-white focus:border-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="max-price-input" className="block text-[10px] text-zinc-400 mb-1">
                    สูงสุด
                  </label>
                  <div className="relative">
                    <span className="text-xs text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2">
                      ฿
                    </span>
                    <input
                      id="max-price-input"
                      type="number"
                      min={DEFAULT_MIN_PRICE}
                      max={catalogMaxPrice}
                      value={maxPriceText}
                      onChange={(e) => handleMaxInputChange(e.target.value)}
                      onBlur={handleMaxInputBlur}
                      className="w-full pl-6 pr-2.5 py-2 rounded-xl bg-zinc-50 border border-zinc-200/80 text-xs font-medium text-zinc-900 focus:outline-none focus:bg-white focus:border-orange-500"
                    />
                  </div>
                </div>
              </div>

              {/* Dual-Handle Range Slide Bar */}
              <div className="pt-1 pb-2">
                <div className="relative h-5 flex items-center">
                  {/* Track */}
                  <div className="w-full h-1.5 rounded-full bg-zinc-200 relative overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 bg-orange-600 rounded-full"
                      style={{
                        left: `${minPercent}%`,
                        right: `${100 - maxPercent}%`,
                      }}
                    />
                  </div>

                  {/* Min Range Handle */}
                  <input
                    type="range"
                    min={DEFAULT_MIN_PRICE}
                    max={catalogMaxPrice}
                    step={5}
                    value={minPrice}
                    onChange={(e) => handleMinSliderChange(Number(e.target.value))}
                    aria-label="เลื่อนราคาต่ำสุด"
                    className="range-slider-thumb absolute inset-0 w-full h-full m-0"
                  />

                  {/* Max Range Handle */}
                  <input
                    type="range"
                    min={DEFAULT_MIN_PRICE}
                    max={catalogMaxPrice}
                    step={5}
                    value={maxPrice}
                    onChange={(e) => handleMaxSliderChange(Number(e.target.value))}
                    aria-label="เลื่อนราคาสูงสุด"
                    className="range-slider-thumb absolute inset-0 w-full h-full m-0"
                  />
                </div>

                <div className="flex items-center justify-between text-[10px] text-zinc-400 mt-1">
                  <span>฿{DEFAULT_MIN_PRICE}</span>
                  <span>฿{catalogMaxPrice}</span>
                </div>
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
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/80 backdrop-blur-md text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:bg-white border border-zinc-200/80 focus:border-orange-300"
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
                  className="px-4 py-2 rounded-full bg-white/85 backdrop-blur-md border border-zinc-200 text-xs font-medium text-zinc-700 focus:outline-none focus:border-orange-400 cursor-pointer"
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
              <div className="bg-white/75 backdrop-blur-md border border-zinc-200/70 rounded-3xl p-12 text-center space-y-4">
                <p className="text-base font-semibold text-zinc-800">
                  ไม่พบสินค้าที่ตรงกับเงื่อนไขการค้นหา
                </p>
                <p className="text-sm text-zinc-500">
                  ลองเปลี่ยนคำค้นหา ช่วงราคา หรือล้างตัวกรองเพื่อดูสินค้าทั้งหมดของเรา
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
