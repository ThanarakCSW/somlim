import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Clock,
  Leaf,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { catalogService } from '../services/catalogService';
import type { Product } from '../types/catalog';
import { assetUrl } from '../utils/assetUrl';

const heroFeatures = [
  { icon: Award, label: 'มะม่วงคุณภาพ' },
  { icon: Sparkles, label: 'รูปทรงเอกลักษณ์' },
  { icon: Leaf, label: 'ธรรมชาติ 100%' },
  { icon: Truck, label: 'ส่งฟรีทั่วไทย' },
];

const storyMetrics = [
  { icon: Leaf, value: '100%', label: 'เนื้อมะม่วงแท้ ไม่ผสมแป้ง' },
  { icon: Clock, value: '6 ชม.', label: 'กวนไฟอ่อนอย่างพิถีพิถัน' },
  { icon: Star, value: '4.9', label: 'คะแนนความพึงพอใจลูกค้า' },
];

const testimonials = [
  {
    name: 'คุณแพรววา น.',
    role: 'ลูกค้าประจำ TikTok Shop',
    quote:
      '“เนื้อหนึบกำลังดี ไม่ติดฟันเลยค่ะ หอมกลิ่นมะม่วงสุกธรรมชาติมาก ซื้อเป็นของฝากผู้ใหญ่ที่บ้านชอบทุกคน”',
    initials: 'พว',
  },
  {
    name: 'คุณธนกร ก.',
    role: 'สั่งชุดของฝากส้มลิ้ม',
    quote:
      '“แพ็กเกจจิ้งมินิมอลสวยมากครับ ดูดีมีราคา รสชาติเปรี้ยวอมหวานลงตัว ไม่หวานแสบคอเหมือนที่เคยกินทั่วไป”',
    initials: 'ธก',
  },
  {
    name: 'คุณมินตรา ส.',
    role: 'ลูกค้าทรงดอกไม้พอดีคำ',
    quote:
      '“ชอบแบบทรงดอกไม้มาก ทานง่ายไม่เลอะมือ เอาไว้ทานคู่กับชาร้อนช่วงบ่ายที่ออฟฟิศคือดีมากค่ะ”',
    initials: 'มต',
  },
];

export function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    catalogService
      .getFeaturedProducts()
      .then(setFeaturedProducts)
      .finally(() => setLoading(false));
  }, []);

  const scrollToDishes = () => {
    document.getElementById('popular-dishes')?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentReview = testimonials[reviewIndex];

  return (
    <div className="bg-transparent overflow-x-hidden">
      {/* 1. HERO SECTION (Bistro Layout + Translucent Glass Overlapping Bar) */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 lg:pt-8 lg:pb-24">
        {/* Ambient Orange Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 left-10 w-72 h-72 rounded-full bg-orange-200/35 blur-3xl"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-5 relative z-10">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-orange-600">
                สดใหม่ • ธรรมชาติ • แท้ 100%
              </span>
              <span className="h-px w-10 bg-orange-300" />
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-zinc-900 leading-[1.08]">
              มะม่วงกวน
              <br />
              <span className="text-orange-600">ส้มลิ้ม.</span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-md">
              ความหอมหวานจากมะม่วงธรรมชาติแท้ พิถีพิถันทุกขั้นตอน กวนไฟอ่อนจนได้เนื้อนุ่มหนึบละมุนลิ้นในทุกคำ
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToDishes}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold shadow-lg shadow-orange-600/25 transition-all cursor-pointer"
              >
                <span>ช้อปเลย</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/products"
                className="inline-flex items-center px-5 py-3.5 rounded-full bg-white/75 hover:bg-white backdrop-blur-md border border-white/90 text-zinc-800 hover:text-orange-600 text-sm font-medium shadow-sm transition-colors"
              >
                ดูสินค้าทั้งหมด
              </Link>
            </div>
          </div>

          {/* Right Transparent Cutout Hero Visual (No Box/Frame) */}
          <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end">
            {/* Soft Ambient Orange Halo behind cutout */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-orange-300/35 via-amber-200/35 to-orange-100/20 blur-3xl"
            />
            <img
              src={assetUrl('images/hero-somlim-cutout.png')}
              alt="มะม่วงกวนส้มลิ้ม"
              className="relative z-10 w-full max-w-xl h-auto object-contain drop-shadow-[0_28px_40px_rgba(124,45,18,0.16)] select-none"
            />
          </div>
        </div>

        {/* Overlapping Frosted Glass 4-Highlight Bar (Bistro Feature Strip) */}
        <div className="relative z-20 mt-10 lg:mt-12 mx-auto max-w-5xl">
          <div className="bg-white/75 backdrop-blur-2xl border border-white/95 rounded-3xl shadow-[0_20px_50px_rgba(234,88,12,0.08)] grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-orange-100/80">
            {heroFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="py-5 px-4 flex flex-col items-center justify-center text-center gap-2"
                >
                  <div className="w-10 h-10 rounded-2xl bg-orange-50/90 text-orange-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-zinc-800">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. POPULAR DISHES / สินค้าแนะนำ (Asymmetric 1 Left Intro + 3 Right Glass Cards) */}
      <section id="popular-dishes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Intro Column */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-orange-600">
                เมนูของเรา
              </span>
              <span className="h-px w-8 bg-orange-300" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 leading-[1.15]">
              สินค้า
              <br />
              แนะนำ
            </h2>

            <p className="text-sm text-zinc-600 leading-relaxed">
              คัดสรร 3 รสชาติและรูปแบบยอดนิยม ที่ลูกค้าติดใจและสั่งซ้ำมากที่สุด
            </p>

            <div className="pt-1">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-xs sm:text-sm font-semibold shadow-md shadow-orange-600/20 transition-colors"
              >
                <span>ดูสินค้าทั้งหมด</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right 3 Product Cards */}
          <div className="lg:col-span-9">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-72 rounded-3xl bg-white/60 backdrop-blur-md animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {featuredProducts.slice(0, 3).map((product) => {
                  const hasDiscount =
                    typeof product.originalPrice === 'number' &&
                    product.originalPrice > product.price;

                  return (
                    <article
                      key={product.id}
                      className="group bg-white/75 hover:bg-white/95 backdrop-blur-xl border border-white/95 hover:border-orange-200 rounded-3xl p-3.5 shadow-[0_10px_30px_rgba(234,88,12,0.05)] hover:shadow-xl transition-all flex flex-col"
                    >
                      <Link
                        to={`/product/${product.slug}`}
                        className="relative block rounded-2xl overflow-hidden bg-[#FDF4EA] aspect-[4/3] mb-3.5"
                      >
                        <img
                          src={product.imageUrl}
                          alt={product.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {hasDiscount && (
                          <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-orange-600 text-white text-[10px] font-semibold">
                            ราคาพิเศษ
                          </span>
                        )}
                      </Link>

                      <div className="px-1 flex-1 flex flex-col justify-between">
                        <div>
                          <Link to={`/product/${product.slug}`}>
                            <h3 className="text-sm sm:text-base font-semibold text-zinc-900 group-hover:text-orange-600 transition-colors line-clamp-1">
                              {product.title}
                            </h3>
                          </Link>
                          <p className="text-[11px] text-zinc-500 mt-0.5 line-clamp-1">
                            {product.categoryName}
                          </p>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-orange-100/70 flex items-center justify-between gap-2">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-base font-bold text-zinc-900">
                              ฿{product.price}
                            </span>
                            {hasDiscount && (
                              <span className="text-xs text-zinc-400 line-through">
                                ฿{product.originalPrice}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <Link
                              to={`/product/${product.slug}`}
                              className="text-[11px] font-medium text-zinc-500 hover:text-orange-600 px-2 py-1"
                            >
                              ดูรายละเอียด
                            </Link>
                            <a
                              href={product.tiktokUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="สั่งซื้อผ่าน TikTok Shop"
                              className="w-8 h-8 rounded-full bg-orange-600 hover:bg-zinc-900 text-white flex items-center justify-center transition-colors shadow-sm"
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. ABOUT STORY SECTION (Left Photo + Center Story + Right 3 Metrics) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Photo */}
          <div className="lg:col-span-5">
            <div className="bg-white/65 backdrop-blur-xl border border-white/95 rounded-[2rem] p-2.5 shadow-lg shadow-orange-950/5">
              <div className="rounded-[1.5rem] overflow-hidden aspect-[4/3]">
                <img
                  src={assetUrl('images/story-orchard.png')}
                  alt="จากสวนสู่การกวนแบบพิถีพิถัน ส้มลิ้ม"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Center Story */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-orange-600">
                เกี่ยวกับส้มลิ้ม
              </span>
              <span className="h-px w-8 bg-orange-300" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug">
              จากสวนสู่การกวน
              <br />
              แบบพิถีพิถันทุกขั้นตอน
            </h2>

            <p className="text-sm text-zinc-600 leading-relaxed">
              เราคัดสรรมะม่วงสุกธรรมชาติจากสวน นำมากวนด้วยไฟอ่อนต่อเนื่อง 6 ชั่วโมงแล้วอบในโรงอบระบบปิดที่สะอาด เพื่อรสชาติกลมกล่อมแท้จากธรรมชาติ
            </p>

            <div className="pt-1">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-xs sm:text-sm font-semibold shadow-md shadow-orange-600/20 transition-colors"
              >
                <span>เรื่องราวของเรา</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right 3 Vertical Metrics */}
          <div className="lg:col-span-3 space-y-4 lg:pl-4 lg:border-l border-orange-200/60">
            {storyMetrics.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.value}
                  className="bg-white/65 backdrop-blur-md border border-white/90 rounded-2xl p-4 flex items-center gap-3.5 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-zinc-900 leading-none">{m.value}</p>
                    <p className="text-xs text-zinc-500 mt-1">{m.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SPECIAL OFFER PROMO BANNER (Bistro Dark Accent Banner -> Deep Orange Glass Banner) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-r from-[#2D1408] via-[#4A200B] to-[#9A3412] shadow-xl shadow-orange-950/15">
          {/* Glowing Orb */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 right-1/3 w-72 h-72 rounded-full bg-orange-500/30 blur-3xl"
          />

          <div className="relative grid grid-cols-1 md:grid-cols-12 items-center gap-6 p-8 sm:p-10 lg:px-14">
            <div className="md:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-orange-300">
                  โปรโมชันพิเศษ
                </span>
                <span className="h-px w-8 bg-orange-400/60" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                ชุดของฝากส้มลิ้ม ลดสูงสุด 15%
              </h2>
              <p className="text-sm text-orange-100/80">
                พร้อมจัดส่งฟรีทั่วประเทศเมื่อสั่งซื้อผ่าน TikTok Shop
              </p>

              <div className="pt-2">
                <a
                  href="https://www.tiktok.com/@somlim.official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/90 hover:bg-white backdrop-blur-md text-zinc-900 hover:text-orange-600 text-xs sm:text-sm font-semibold transition-colors shadow-lg"
                >
                  <span>สั่งซื้อผ่าน TikTok Shop</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="md:col-span-5 flex justify-center md:justify-end">
              <img
                src={assetUrl('images/product-gift-set-cutout.png')}
                alt="ชุดของฝากส้มลิ้ม พรีเมียม"
                className="w-56 sm:w-64 h-auto object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.35)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS (Bistro Bottom Section) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Title */}
          <div className="lg:col-span-4 space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-orange-600">
                เสียงจากลูกค้า
              </span>
              <span className="h-px w-8 bg-orange-300" />
            </div>
            <h2 className="text-3xl font-bold text-zinc-900 leading-snug">
              ความประทับใจ
              <br />
              จากลูกค้าส้มลิ้ม
            </h2>
          </div>

          {/* Right Glass Testimonial Slider */}
          <div className="lg:col-span-8 bg-white/75 backdrop-blur-xl border border-white/95 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4 flex-1">
              <div className="w-14 h-14 rounded-full bg-orange-100 border-2 border-white shadow-sm text-orange-700 font-bold flex items-center justify-center shrink-0 text-sm">
                {currentReview.initials}
              </div>

              <div className="space-y-2">
                <p className="text-sm text-zinc-700 leading-relaxed">{currentReview.quote}</p>
                <div>
                  <p className="text-sm font-bold text-zinc-900">{currentReview.name}</p>
                  <p className="text-[11px] text-zinc-500">{currentReview.role}</p>
                </div>
                <div className="flex items-center gap-1 text-orange-500">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-orange-500" />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
              <button
                type="button"
                onClick={() =>
                  setReviewIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
                }
                aria-label="รีวิวก่อนหน้า"
                className="w-9 h-9 rounded-full bg-white border border-orange-200 hover:bg-orange-600 hover:text-white hover:border-orange-600 text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setReviewIndex((prev) => (prev + 1) % testimonials.length)}
                aria-label="รีวิวถัดไป"
                className="w-9 h-9 rounded-full bg-white border border-orange-200 hover:bg-orange-600 hover:text-white hover:border-orange-600 text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
