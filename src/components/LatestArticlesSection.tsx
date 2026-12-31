import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import type { BlogRecord } from '../types/cms.ts';

interface LatestArticlesSectionProps {
  heading?: string;
  subheading?: string;
  fallbackBlogs: BlogRecord[];
  version?: number;
}

function formatPublishedDate(iso: string): string {
  const trimmed = String(iso || '').trim();
  if (!trimmed) return '';
  const parsed = new Date(`${trimmed}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return trimmed;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function ArticleFeaturedMedia({ src, alt, category }: { src?: string; alt: string; category: string }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F4B82] via-[#0B214D] to-[#08183A] p-5 text-center text-white">
        <FileText className="h-8 w-8 text-[#FFC906]" />
        <span className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-200">
          {category}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
    />
  );
}

export function LatestArticlesSection({
  heading,
  subheading,
  fallbackBlogs,
  version,
}: LatestArticlesSectionProps) {
  const [liveBlogs, setLiveBlogs] = useState<BlogRecord[] | null>(null);

  useEffect(() => {
    let active = true;
    const loadLatest = async () => {
      try {
        const res = await fetch('/api/blogs?limit=3', { cache: 'no-store' });
        if (!res.ok || !active) return;
        const json = (await res.json()) as { data?: BlogRecord[] };
        if (active && Array.isArray(json.data)) {
          setLiveBlogs(json.data);
        }
      } catch {
        // Keep bootstrap fallback data on transient fetch error
      }
    };
    void loadLatest();
    return () => {
      active = false;
    };
  }, [version]);

  // Always enforce published-only, non-scheduled (<= today), descending date, exact cap of 3
  const latestThree = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const source = liveBlogs ?? fallbackBlogs;
    return [...source]
      .filter((b) => b.status === 'published' && b.publishedAt <= today)
      .sort(
        (a, b) =>
          b.publishedAt.localeCompare(a.publishedAt) ||
          (b.updatedAt || '').localeCompare(a.updatedAt || ''),
      )
      .slice(0, 3);
  }, [liveBlogs, fallbackBlogs]);

  const resolvedHeading = heading?.trim() || 'Latest Policy Guides & Subsidy Updates';
  const resolvedSubheading =
    subheading?.trim() ||
    'Timely analysis of central and state notifications prepared by the Finraja desk.';

  return (
    <section
      id="latest-policy-guides"
      className="border-t border-slate-200 bg-[#F4F7FB] py-16 lg:py-20"
    >
      <div className="finraja-container">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-6 rounded-full bg-[#FFC906]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F98DD]">
                Insights &amp; Notifications
              </p>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#0B214D] sm:text-3xl text-balance">
              {resolvedHeading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {resolvedSubheading}
            </p>
          </div>

          <Link
            to="/blogs"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#0B214D] transition-colors hover:text-[#0F98DD] whitespace-nowrap"
          >
            <span>All Articles</span>
            <ArrowRight className="h-4 w-4 text-[#0F98DD] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
        </div>

        {/* Exactly 3 Image-Based Article Cards */}
        {latestThree.length > 0 ? (
          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestThree.map((blog) => (
              <Link
                key={blog.id}
                to={`/blogs/${blog.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#D8E5F1] bg-white shadow-sm transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-[#0F98DD]/75 hover:shadow-[0_18px_38px_-20px_rgba(11,33,77,0.28)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0F98DD]/30 motion-reduce:transition-none"
              >
                {/* Top Yellow Accent Bar Revealed on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-[#FFC906] opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
                />

                {/* Top Featured Image (~46-48% of card visual height) */}
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#0B214D]">
                  <ArticleFeaturedMedia
                    src={blog.featuredImage}
                    alt={blog.title}
                    category={blog.category}
                  />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  {/* Category & Published Date (clean unboxed metadata) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[#0F98DD]">{blog.category}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <time
                      dateTime={blog.publishedAt}
                      className="font-mono text-slate-500 tabular-nums"
                    >
                      {formatPublishedDate(blog.publishedAt)}
                    </time>
                  </div>

                  {/* Title */}
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#0B214D] transition-colors duration-200 group-hover:text-[#0F98DD] line-clamp-2">
                    {blog.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
                    {blog.excerpt}
                  </p>

                  {/* Read Guide Link */}
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B214D] transition-colors duration-200 group-hover:text-[#0F98DD]">
                      <span>Read Guide</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#FDA608] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#D8E5F1] transition-colors duration-300 group-hover:bg-[#FFC906]"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-9 rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            No published policy guides are available yet. Publish an article from the Admin Panel to display it here.
          </div>
        )}
      </div>
    </section>
  );
}
