import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Search } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import { RevealLTR } from '../components/MotionPrimitives.tsx';

export function BlogsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { data } = useCms();
  const [query, setQuery] = useState('');
  const blogs = data?.blogs ?? [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter(
      (b) =>
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q),
    );
  }, [blogs, query]);

  if (slug) {
    const article = blogs.find((b) => b.slug === slug);
    if (!article) {
      return (
        <div className="finraja-container  text-center">
          <h1 className="font-display text-2xl font-bold text-slate-900">Article not found</h1>
          <Link to="/blogs" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F98DD] hover:underline">
            <ArrowLeft className="h-4 w-4" />
            All articles
          </Link>
        </div>
      );
    }

    return (
      <div className="bg-[#F4F7FB] pb-20">
        <section className="bg-gradient-to-br from-[#08183A] via-[#0B214D] to-[#0F4B82] text-white">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
            <Link to="/blogs" className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" />
              Blogs & Updates
            </Link>
            <p className="mt-4 text-xs text-[#FFC906]">
              {article.category} · {article.publishedAt} · {article.author}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              {article.title}
            </h1>
          </div>
        </section>

        <article className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {article.featuredImage && (
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#0B214D]">
                <img
                  src={article.featuredImage}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            )}
            <div className="p-7 sm:p-10">
              <p className="text-base font-medium leading-relaxed text-slate-800">{article.excerpt}</p>
              <div className="mt-6 space-y-4 border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-700">
              {article.content.split(/\n\n+/).map((para, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>
              {article.tags.length > 0 && (
                <div className="mt-8 border-t border-slate-100 pt-5 text-xs text-slate-500">
                  Topics: {article.tags.join(' · ')}
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F7FB] pb-20">
      <section className="bg-gradient-to-br from-[#08183A] via-[#0B214D] to-[#0F4B82] text-white">
        <div className="finraja-container py-14">
          <RevealLTR immediate>
            <p className="text-xs font-semibold text-[#FFC906]">Policy Desk</p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Blogs & Subsidy Updates
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              Scheme guides, central notifications, and state policy highlights curated by the Finraja team.
            </p>
          </RevealLTR>
        </div>
      </section>

      <div className="finraja-container pt-8">
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search updates..."
            className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm focus:border-[#0B214D] focus:outline-none"
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((blog) => (
            <Link
              key={blog.id}
              to={`/blogs/${blog.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#D8E5F1] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0F98DD]/70 hover:shadow-md"
            >
              {blog.featuredImage && (
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B214D]">
                  <img
                    src={blog.featuredImage}
                    alt={blog.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#0F98DD]">{blog.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{blog.publishedAt}</span>
                </div>
                <h2 className="mt-3 font-display text-lg font-bold leading-snug text-[#0B214D] group-hover:text-[#0F98DD]">
                  {blog.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">{blog.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B214D] group-hover:text-[#0F98DD]">
                  Read Guide
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FDA608]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
