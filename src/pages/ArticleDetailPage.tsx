import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { catalogService } from '../services/catalogService';
import type { Article } from '../types/catalog';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    if (!slug) {
      setArticle(undefined);
      setLoading(false);
      return;
    }
    catalogService
      .getArticleBySlug(slug)
      .then(setArticle)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
        <div className="h-10 w-2/3 bg-zinc-100 rounded-2xl animate-pulse" />
        <div className="aspect-[16/9] bg-zinc-100 rounded-3xl animate-pulse" />
        <div className="h-40 bg-zinc-100 rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-4">
        <h1 className="text-3xl font-bold text-zinc-900">ไม่พบบทความนี้</h1>
        <Link
          to="/articles"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-600 text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>กลับไปหน้ารวมบทความ</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="bg-transparent">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        <Link
          to="/articles"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-orange-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>กลับไปบทความทั้งหมด</span>
        </Link>

        <header className="space-y-4">
          <div className="flex items-center gap-4 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-orange-600" />
              {article.publishedAt}
            </span>
            {article.readTime && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                อ่าน {article.readTime}
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 leading-tight">
            {article.title}
          </h1>
          <p className="text-base text-zinc-500 leading-relaxed">{article.excerpt}</p>
        </header>

        <div className="rounded-3xl overflow-hidden bg-[#F7F7F6] border border-zinc-200/70 aspect-[16/10]">
          <img
            src={article.coverImageUrl}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div
          className="prose prose-zinc max-w-none text-zinc-700 leading-relaxed space-y-4 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-1.5 [&_strong]:text-zinc-900"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <div className="pt-8 border-t border-zinc-100 flex items-center justify-between">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors"
          >
            เลือกชมสินค้าส้มลิ้ม
          </Link>
        </div>
      </div>
    </article>
  );
}
