import { ArrowLeft, ArrowUpRight, CheckCircle2, Package, ShieldCheck, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { catalogService } from '../services/catalogService';
import type { Product } from '../types/catalog';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    if (!slug) {
      setProduct(undefined);
      setLoading(false);
      return;
    }

    Promise.all([catalogService.getProductBySlug(slug), catalogService.getProducts()])
      .then(([found, all]) => {
        setProduct(found);
        if (found) {
          setRelated(all.filter((p) => p.slug !== found.slug).slice(0, 3));
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="aspect-square rounded-3xl bg-zinc-100 animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 w-1/3 bg-zinc-100 rounded-full animate-pulse" />
            <div className="h-12 w-3/4 bg-zinc-100 rounded-2xl animate-pulse" />
            <div className="h-32 bg-zinc-100 rounded-2xl animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
        <span className="inline-flex px-4 py-1.5 rounded-full bg-orange-50 text-orange-600 text-xs font-semibold">
          404 • Product Not Found
        </span>
        <h1 className="text-3xl font-bold text-zinc-900">ไม่พบสินค้านี้</h1>
        <p className="text-sm text-zinc-500">
          สินค้าที่คุณกำลังมองหาอาจถูกย้ายหรือไม่มีอยู่ในระบบแล้ว
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>กลับไปหน้าสินค้าทั้งหมด</span>
        </Link>
      </div>
    );
  }

  const hasDiscount =
    typeof product.originalPrice === 'number' && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <div className="bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Breadcrumb */}
        <nav className="text-xs text-zinc-400 flex items-center gap-2 mb-8">
          <Link to="/" className="hover:text-orange-600 transition-colors">
            หน้าแรก
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-orange-600 transition-colors">
            สินค้าของเรา
          </Link>
          <span>/</span>
          <span className="text-zinc-700 font-medium truncate">{product.title}</span>
        </nav>

        {/* Main 2-Column Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Studio Image */}
          <div className="lg:col-span-6">
            <div className="relative bg-[#F7F7F6] border border-zinc-200/70 rounded-[2.5rem] aspect-square overflow-hidden">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              {hasDiscount && (
                <span className="absolute top-5 right-5 px-3.5 py-1.5 rounded-full bg-orange-600 text-white text-xs font-semibold">
                  ประหยัด {discountPercent}%
                </span>
              )}
            </div>
          </div>

          {/* Right Product Info */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3.5 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-semibold">
                {product.categoryName}
              </span>
              {product.weight && (
                <span className="px-3.5 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-medium">
                  ขนาด {product.weight}
                </span>
              )}
              {product.format && (
                <span className="px-3.5 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-medium">
                  {product.format}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 leading-tight">
              {product.title}
            </h1>

            <p className="text-base text-zinc-500 leading-relaxed">{product.shortDescription}</p>

            {/* Price Block */}
            <div className="flex items-baseline gap-3 py-4 border-y border-zinc-100">
              <span className="text-3xl font-bold text-zinc-900">฿{product.price}</span>
              {hasDiscount && (
                <span className="text-lg text-zinc-400 line-through">฿{product.originalPrice}</span>
              )}
              <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                พร้อมจัดส่ง
              </span>
            </div>

            {/* Rich Description */}
            <div
              className="prose prose-sm max-w-none text-zinc-600 space-y-3 leading-relaxed [&_strong]:text-zinc-900"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />

            {/* Primary Outbound CTA */}
            <div className="pt-2 space-y-3">
              {product.tiktokUrl ? (
                <a
                  href={product.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-base font-semibold shadow-lg shadow-orange-600/20 transition-all"
                >
                  <span>สั่งซื้อผ่าน TikTok Shop</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-zinc-200 text-zinc-500 text-base font-semibold cursor-not-allowed"
                >
                  สินค้าหมดชั่วคราว
                </button>
              )}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
              <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-zinc-50 border border-zinc-100">
                <Truck className="w-4 h-4 text-orange-600 shrink-0" />
                <span className="text-xs font-medium text-zinc-700">ส่งฟรีทั่วประเทศ</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-zinc-50 border border-zinc-100">
                <ShieldCheck className="w-4 h-4 text-orange-600 shrink-0" />
                <span className="text-xs font-medium text-zinc-700">ธรรมชาติ 100%</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-zinc-50 border border-zinc-100">
                <Package className="w-4 h-4 text-orange-600 shrink-0" />
                <span className="text-xs font-medium text-zinc-700">แพ็กซีลสุญญากาศ</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-20 pt-12 border-t border-zinc-100">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-zinc-900">สินค้าอื่นที่คุณอาจชอบ</h2>
              <Link
                to="/products"
                className="text-sm font-medium text-orange-600 hover:text-orange-700"
              >
                ดูทั้งหมด →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
