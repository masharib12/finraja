import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import { RevealLTR, StaggerItemLTR, StaggerLTR } from '../components/MotionPrimitives.tsx';

export function SchemesPage() {
  const { data } = useCms();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialQ = searchParams.get('q') || '';
  const initialCat = searchParams.get('category') || 'all';
  const initialLevel = searchParams.get('level') || 'all';
  const initialState = searchParams.get('state') || 'all';

  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState(initialCat);
  const [level, setLevel] = useState(initialLevel);
  const [stateFilter, setStateFilter] = useState(initialState);

  const schemes = data?.schemes ?? [];
  const categories = data?.schemeCategories ?? [];
  const states = data?.states ?? [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return schemes.filter((s) => {
      if (q) {
        const hit =
          s.title.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q) ||
          s.sector.toLowerCase().includes(q) ||
          s.benefitHeadline.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (level !== 'all' && s.level !== level) return false;
      if (category !== 'all') {
        const matchCat = categories.find((c) => c.slug === category || c.id === category);
        if (matchCat) {
          const aliasMap: Record<string, string[]> = {
            'cat-agri': ['cat-agri', 'cat-food'],
            'cat-pli': ['cat-pli', 'cat-state'],
            'cat-housing': ['cat-housing', 'cat-state'],
          };
          const allowed = aliasMap[matchCat.id] || [matchCat.id];
          if (!allowed.includes(s.categoryId)) return false;
        }
      }
      if (stateFilter !== 'all') {
        const matchState = states.find((st) => st.slug === stateFilter || st.name.toLowerCase() === stateFilter.toLowerCase());
        const target = (matchState?.name || stateFilter).toLowerCase();
        if (!s.states.some((st) => st.toLowerCase() === 'all india' || st.toLowerCase() === target)) {
          return false;
        }
      }
      return true;
    });
  }, [schemes, categories, states, query, category, level, stateFilter]);

  const updateFilter = (key: string, val: string) => {
    const next = new URLSearchParams(searchParams);
    if (!val || val === 'all') next.delete(key);
    else next.set(key, val);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="bg-[#F4F7FB] pb-20">
      <section className="bg-gradient-to-br from-[#08183A] via-[#0B214D] to-[#0F4B82] text-white">
        <div className="finraja-container py-14">
          <RevealLTR immediate>
            <p className="text-xs font-semibold text-[#FFC906]">Central & State Directory</p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Government Schemes & Subsidies
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              Explore active central and state subsidy programmes tracked by Finraja. Every scheme record is managed dynamically through the Admin CMS.
            </p>
          </RevealLTR>
        </div>
      </section>

      <div className="finraja-container pt-8">
        {/* Filter bar */}
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                updateFilter('q', e.target.value);
              }}
              placeholder="Search scheme name, sector or benefit..."
              className="h-10 w-full rounded-lg border border-slate-300 pl-9 pr-3 text-sm focus:border-[#0B214D] focus:outline-none"
            />
          </div>
          <div className="md:col-span-3">
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                updateFilter('category', e.target.value);
              }}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <select
              value={level}
              onChange={(e) => {
                setLevel(e.target.value);
                updateFilter('level', e.target.value);
              }}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm"
            >
              <option value="all">Central & State</option>
              <option value="Central">Central only</option>
              <option value="State">State only</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <select
              value={stateFilter}
              onChange={(e) => {
                setStateFilter(e.target.value);
                updateFilter('state', e.target.value);
              }}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm"
            >
              <option value="all">All States</option>
              {states.map((st) => (
                <option key={st.id} value={st.slug}>
                  {st.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-5 text-xs text-slate-500">
          Showing <span className="font-mono font-semibold text-slate-900">{filtered.length}</span> schemes
        </p>

        {filtered.length === 0 ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-sm font-medium text-slate-800">No schemes match your selected filters.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
                setLevel('all');
                setStateFilter('all');
                setSearchParams({}, { replace: true });
              }}
              className="mt-3 text-xs font-semibold text-[#0F98DD] hover:underline cursor-pointer"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <StaggerLTR className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((sch) => (
              <StaggerItemLTR key={sch.id}>
                <Link
                  to={`/schemes/${sch.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-[#0B214D]/40 hover:shadow-md"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#0B214D]">{sch.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sch.sector}</span>
                  </div>
                  <h2 className="mt-2.5 font-display text-lg font-semibold leading-snug text-slate-900 group-hover:text-[#0B214D]">
                    {sch.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {sch.summary}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                    <span className="font-mono font-semibold text-[#0F98DD]">{sch.benefitHeadline}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0B214D] group-hover:text-[#0F98DD]">
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItemLTR>
            ))}
          </StaggerLTR>
        )}
      </div>
    </div>
  );
}
