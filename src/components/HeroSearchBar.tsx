import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Briefcase, FileText, Landmark, MapPin, Search, X } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';

interface SearchResultItem {
  id: string;
  title: string;
  meta: string;
  href: string;
  group: 'Schemes' | 'Services' | 'States' | 'Policies' | 'Guides';
}

export function HeroSearchBar() {
  const { data } = useCms();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2 || !data) return [];

    const matches: SearchResultItem[] = [];
    const today = new Date().toISOString().slice(0, 10);

    // Real published schemes
    for (const sch of data.schemes ?? []) {
      if (sch.status && sch.status !== 'published') continue;
      if (
        sch.title.toLowerCase().includes(q) ||
        sch.sector.toLowerCase().includes(q) ||
        sch.summary.toLowerCase().includes(q) ||
        sch.level.toLowerCase().includes(q) ||
        (sch.states || []).some((s) => s.toLowerCase().includes(q))
      ) {
        matches.push({
          id: `sch-${sch.id}`,
          title: sch.title,
          meta: `${sch.level} · ${sch.sector}`,
          href: `/schemes/${sch.slug}`,
          group: 'Schemes',
        });
      }
    }

    // Real services
    for (const srv of data.services ?? []) {
      if (!srv.isActive) continue;
      if (
        srv.title.toLowerCase().includes(q) ||
        srv.category.toLowerCase().includes(q) ||
        srv.shortDescription.toLowerCase().includes(q)
      ) {
        matches.push({
          id: `srv-${srv.id}`,
          title: srv.title,
          meta: srv.category,
          href: `/services/${srv.slug}`,
          group: 'Services',
        });
      }
    }

    // Real states & state policies
    for (const st of data.states ?? []) {
      if (!st.isPublished) continue;
      const stateHit =
        st.name.toLowerCase().includes(q) ||
        st.shortDescription.toLowerCase().includes(q);

      if (stateHit) {
        matches.push({
          id: `st-${st.id}`,
          title: `${st.name} Schemes & Incentives`,
          meta: `${st.publishedSchemeCount ?? 0} published schemes`,
          href: `/state-schemes/${st.slug}`,
          group: 'States',
        });
      }

      const policyHits = (st.policyItems ?? []).filter(
        (p) =>
          p.isVisible !== false &&
          (p.name.toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q)),
      );
      for (const pol of policyHits) {
        matches.push({
          id: `pol-${st.id}-${pol.id}`,
          title: pol.name,
          meta: `${st.name} · Policy`,
          href: `/state-schemes/${st.slug}`,
          group: 'Policies',
        });
      }

      if (!policyHits.length && !stateHit) {
        const keyPolicyMatch = (st.keyPolicies ?? []).find((kp) => kp.toLowerCase().includes(q));
        if (keyPolicyMatch) {
          matches.push({
            id: `kp-${st.id}-${keyPolicyMatch}`,
            title: keyPolicyMatch,
            meta: `${st.name} · Policy`,
            href: `/state-schemes/${st.slug}`,
            group: 'Policies',
          });
        }
      }
    }

    // Real published, non-scheduled guides/articles
    for (const blog of data.blogs ?? []) {
      if (blog.status && blog.status !== 'published') continue;
      if (blog.publishedAt && blog.publishedAt.slice(0, 10) > today) continue;
      if (
        blog.title.toLowerCase().includes(q) ||
        blog.category.toLowerCase().includes(q) ||
        blog.excerpt.toLowerCase().includes(q)
      ) {
        matches.push({
          id: `blog-${blog.id}`,
          title: blog.title,
          meta: `${blog.category} · ${blog.publishedAt}`,
          href: `/blogs/${blog.slug}`,
          group: 'Guides',
        });
      }
    }

    return matches.slice(0, 8);
  }, [query, data]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setOpen(false);
    if (!trimmed) {
      navigate('/schemes');
      return;
    }
    navigate(`/schemes?q=${encodeURIComponent(trimmed)}`);
  };

  const renderGroupIcon = (group: SearchResultItem['group']) => {
    switch (group) {
      case 'Schemes':
        return <Landmark className="h-4 w-4 shrink-0 text-[#0F98DD]" aria-hidden="true" />;
      case 'Services':
        return <Briefcase className="h-4 w-4 shrink-0 text-[#0F98DD]" aria-hidden="true" />;
      case 'States':
        return <MapPin className="h-4 w-4 shrink-0 text-[#FDA608]" aria-hidden="true" />;
      case 'Policies':
        return <FileText className="h-4 w-4 shrink-0 text-[#FDA608]" aria-hidden="true" />;
      case 'Guides':
        return <BookOpen className="h-4 w-4 shrink-0 text-[#0F98DD]" aria-hidden="true" />;
    }
  };

  const showDropdown = open && query.trim().length >= 2;

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search schemes, services, states and policies"
        className="flex w-full items-center rounded-full border border-white/25 bg-white p-1.5 shadow-[0_18px_45px_-12px_rgba(4,16,42,0.55)] transition-all duration-200 hover:border-[#FFC906]/70 focus-within:border-[#FFC906] focus-within:ring-4 focus-within:ring-[#FFC906]/25"
      >
        <Search
          className="ml-3 h-4 w-4 shrink-0 text-[#0B214D]/60 sm:ml-3.5"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder="Search schemes, services, states and policies..."
          aria-label="Search schemes, services, states and policies"
          className="h-10 min-w-0 flex-1 bg-transparent px-2.5 text-sm text-[#0B214D] placeholder:text-slate-400 focus:outline-none sm:px-3"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
            aria-label="Clear search"
            className="mr-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#0B214D] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
        <button
          type="submit"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#FDA608] px-5 text-xs font-bold text-[#0B214D] shadow-sm transition-colors hover:bg-[#FFC906] sm:text-sm whitespace-nowrap cursor-pointer"
        >
          <span>Search</span>
        </button>
      </form>

      {/* Live Dropdown Results from Existing CMS Data */}
      {showDropdown && (
        <div className="absolute inset-x-0 top-full z-40 mt-2.5 overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#0B214D] shadow-2xl">
          {results.length > 0 ? (
            <>
              <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                {results.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-start justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#F4F7FB] sm:px-5"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="mt-0.5">{renderGroupIcon(item.group)}</span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#0B214D] group-hover:text-[#0F98DD]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-slate-500">
                            {item.group} · {item.meta}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0F98DD]" />
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                type="submit"
                onClick={handleSubmit}
                className="flex w-full items-center justify-center gap-1.5 border-t border-slate-100 bg-[#F4F7FB] px-4 py-3 text-xs font-semibold text-[#0B214D] transition-colors hover:text-[#0F98DD] cursor-pointer"
              >
                <span>View all matching schemes for &ldquo;{query.trim()}&rdquo;</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <div className="px-5 py-6 text-center text-sm text-slate-600">
              No direct match found for &ldquo;{query.trim()}&rdquo;. Press Search to browse all schemes.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
