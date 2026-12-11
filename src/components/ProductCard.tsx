import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../types/catalog';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const hasDiscount =
    typeof product.originalPrice === 'number' && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <article className="group bg-white border border-zinc-200/80 rounded-3xl p-4 transition-all duration-200 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/5 flex flex-col">
      {/* Studio Image Container (Image 1 aesthetic) */}
      <Link
        to={`/product/${product.slug}`}
        className="relative block bg-[#F7F7F6] rounded-2xl aspect-[4/3] overflow-hidden mb-4"
      >
        <img
          src={product.imageUrl}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-medium text-zinc-700 border border-zinc-200/60">
          {product.categoryName}
        </span>
        {hasDiscount && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-orange-600 text-white text-[11px] font-semibold">
            -{discountPercent}%
          </span>
        )}
      </Link>

      {/* Product Info */}
      <div className="flex-1 flex flex-col">
        <Link to={`/product/${product.slug}`} className="block">
          <h3 className="text-base font-semibold text-zinc-900 group-hover:text-orange-600 transition-colors line-clamp-1">
            {product.title}
          </h3>
        </Link>
        <p className="text-xs text-zinc-500 mt-1 line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        {/* Price & Actions Row */}
        <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-zinc-900">฿{product.price}</span>
            {hasDiscount && (
              <span className="text-xs text-zinc-400 line-through">฿{product.originalPrice}</span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              to={`/product/${product.slug}`}
              className="px-3 py-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-medium transition-colors"
            >
              ดูรายละเอียด
            </Link>
            {product.tiktokUrl ? (
              <a
                href={product.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="สั่งซื้อผ่าน TikTok Shop"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-xs font-medium transition-colors"
              >
                <span>สั่งซื้อ</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="px-3 py-1.5 rounded-full bg-zinc-200 text-zinc-500 text-xs font-medium cursor-not-allowed">
                หมดชั่วคราว
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
