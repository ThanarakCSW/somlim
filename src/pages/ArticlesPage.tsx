import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { catalogService } from '../services/catalogService';
import type { Article } from '../types/catalog';

export function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    catalogService
      .getArticles()
      .then(setArticles)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-transparent">
      <section className="border-b border-orange-100/80 bg-[#FFF6EE]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="text-xs text-zinc-400 flex items-center gap-1.5 mb-3">
            <Link to="/" className="hover:text-orange-600 transition-colors">
              หน้าแรก
            </Link>
            <span>/</span>
            <span className="text-zinc-700 font-medium">บทความ</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900">
            บทความและเกร็ดความรู้
          </h1>
          <p className="text-base text-zinc-500 max-w-2xl mt-3 leading-relaxed">
            เรื่องราวการคัดเลือกมะม่วง เคล็ดลับการกวนแบบดั้งเดิม และวิธีเก็บรักษาส้มลิ้มให้อร่อยได้นาน
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-96 rounded-3xl bg-zinc-100 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group bg-white border border-zinc-200/80 rounded-3xl p-4 transition-all hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/5 flex flex-col"
              >
                <Link
                  to={`/articles/${article.slug}`}
                  className="block rounded-2xl overflow-hidden bg-[#F7F7F6] aspect-[16/10] mb-4"
                >
                  <img
                    src={article.coverImageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                <div className="flex items-center gap-3 text-xs text-zinc-400 mb-2">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-orange-600" />
                    {article.publishedAt}
                  </span>
                  {article.readTime && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  )}
                </div>

                <Link to={`/articles/${article.slug}`} className="block">
                  <h2 className="text-lg font-semibold text-zinc-900 group-hover:text-orange-600 transition-colors leading-snug line-clamp-2">
                    {article.title}
                  </h2>
                </Link>

                <p className="text-sm text-zinc-500 mt-2 line-clamp-3 leading-relaxed flex-1">
                  {article.excerpt}
                </p>

                <div className="pt-4 mt-4 border-t border-zinc-100">
                  <Link
                    to={`/articles/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:text-orange-700"
                  >
                    <span>อ่านบทความ</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
