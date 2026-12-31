import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronRight, Home, MapPin, Search, X } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import type { StateRecord, StateSchemesBanner } from '../types/cms.ts';

const FALLBACK_BANNER: StateSchemesBanner = {
  id: 'banner-state-schemes',
  heading: 'State Government Schemes',
  subtitle:
    'Explore state-level subsidy and incentive schemes designed to support businesses, MSMEs and industrial growth.',
  backgroundImage: '/assets/banners/state-schemes-hero.jpg',
  imagePosition: 'center',
  isEnabled: true,
  updatedAt: '',
};

const OBJECT_POSITION_CLASS: Record<'top' | 'center' | 'bottom', string> = {
  top: 'object-top',
  center: 'object-center',
  bottom: 'object-bottom',
};

export function StateSchemesPage() {
  const { data } = useCms();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [liveStates, setLiveStates] = useState<StateRecord[] | null>(null);
  const [liveSectors, setLiveSectors] = useState<string[] | null>(null);
  const [liveBanner, setLiveBanner] = useState<StateSchemesBanner | null>(null);

  // Support legacy links like /state-schemes?state=maharashtra
  useEffect(() => {
    const legacySlug = searchParams.get('state');
    if (legacySlug) {
      navigate(`/state-schemes/${encodeURIComponent(legacySlug)}`, { replace: true });
    }
  }, [searchParams, navigate]);

  // Always fetch latest published states, counts & hero banner from the backend API
  useEffect(() => {
    let active = true;
    const loadLatest = async () => {
      try {
        const res = await fetch('/api/states', { cache: 'no-store' });
        if (!res.ok || !active) return;
        const json = (await res.json()) as {
          data?: StateRecord[];
          sectors?: string[];
          banner?: StateSchemesBanner;
        };
        if (!active) return;
        if (Array.isArray(json.data)) setLiveStates(json.data);
        if (Array.isArray(json.sectors)) setLiveSectors(json.sectors);
        if (json.banner) setLiveBanner(json.banner);
      } catch {
        // Keep hydrated bootstrap data on transient fetch error
      }
    };
    void loadLatest();
    return () => {
      active = false;
    };
  }, [data?.version]);

  const banner: StateSchemesBanner = liveBanner || data?.stateSchemesBanner || FALLBACK_BANNER;

  const states = useMemo(() => {
    const source = liveStates ?? data?.states ?? [];
    return [...source]
      .filter((st) => st.isPublished !== false)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [liveStates, data?.states]);

  const schemes = data?.schemes ?? [];

  const getSchemeCount = (st: StateRecord): number => {
    if (typeof st.publishedSchemeCount === 'number') return st.publishedSchemeCount;
    const target = st.name.trim().toLowerCase();
    return schemes.filter(
      (s) =>
        s.status === 'published' &&
        s.states.some((name) => {
          const v = name.trim().toLowerCase();
          return v === target || v === 'all india';
        }),
    ).length;
  };

  const availableSectors = useMemo(() => {
    if (liveSectors && liveSectors.length > 0) return liveSectors;
    const set = new Set<string>();
    states.forEach((st) => (st.sectors || []).forEach((s) => s.trim() && set.add(s.trim())));
    schemes.forEach((sch) => sch.sector.trim() && set.add(sch.sector.trim()));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [liveSectors, states, schemes]);

  const filteredStates = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sec = selectedSector.trim().toLowerCase();
    const stFilter = selectedState.trim().toLowerCase();

    return states.filter((st) => {
      const matchesQuery = !q || st.name.toLowerCase().includes(q);
      const matchesSector =
        !sec ||
        (st.sectors || []).some((s) => s.toLowerCase() === sec) ||
        schemes.some(
          (sch) =>
            sch.status === 'published' &&
            sch.sector.toLowerCase() === sec &&
            sch.states.some((ss) => ss.toLowerCase() === st.name.toLowerCase()),
        );
      const matchesState = !stFilter || st.slug.toLowerCase() === stFilter;
      return matchesQuery && matchesSector && matchesState;
    });
  }, [states, schemes, query, selectedSector, selectedState]);

  const isFiltered = Boolean(query.trim() || selectedSector || selectedState);

  const resetToolbar = () => {
    setQuery('');
    setSelectedSector('');
    setSelectedState('');
  };

  return (
    <div className="bg-[#F4F7FB] pb-20">
      {/* Full-Width Real Photograph Hero Banner */}
      {banner.isEnabled ? (
        <section className="relative overflow-hidden bg-[#08183A] text-white">
          <img
            src={banner.backgroundImage || FALLBACK_BANNER.backgroundImage}
            alt="Indian manufacturing, infrastructure, and industrial growth corridor"
            referrerPolicy="no-referrer"
            className={`absolute inset-0 h-full w-full object-cover ${OBJECT_POSITION_CLASS[banner.imagePosition || 'center']}`}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          {/* Dark navy/blue/teal overlay matching Finraja branding */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#08183A]/88 via-[#0B214D]/78 to-[#0C4F82]/70"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative finraja-container  text-center sm:"
          >
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium text-slate-200 sm:text-sm"
            >
              <Link to="/" className="inline-flex items-center gap-1 transition-colors hover:text-[#FFC906]">
                <Home className="h-3.5 w-3.5" />
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
              <Link to="/schemes" className="transition-colors hover:text-[#FFC906]">
                Subsidy
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
              <span className="font-semibold text-white">State Schemes</span>
            </nav>

            <h1 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-white text-balance sm:text-5xl">
              {banner.heading || 'State Government Schemes'}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-100/95 sm:text-base">
              {banner.subtitle}
            </p>
          </motion.div>
        </section>
      ) : (
        <section className="border-b border-slate-200 bg-white">
          <div className="finraja-container  text-center sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm"
            >
              <Link to="/" className="inline-flex items-center gap-1 hover:text-[#0F98DD]">
                <Home className="h-3.5 w-3.5" />
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <Link to="/schemes" className="hover:text-[#0F98DD]">
                Subsidy
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <span className="font-semibold text-[#0B214D]">State Schemes</span>
            </nav>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B214D] sm:text-4xl">
              {banner.heading || 'State Government Schemes'}
            </h1>
          </div>
        </section>
      )}

      {/* Single-Row 4-Column Toolbar */}
      <section className="finraja-container pt-10 sm:pt-12">
        <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {/* 1. Search Bar */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search your state..."
                aria-label="Search your state"
                className="h-11 w-full rounded-lg border border-slate-200 bg-[#F8FAFC] pl-10 pr-9 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-[#0F98DD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F98DD]/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* 2. Dynamic State Count */}
            <div className="flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-[#F4F7FB] px-3 text-center text-sm font-semibold text-[#0B214D] tabular-nums whitespace-nowrap">
              {isFiltered
                ? `${filteredStates.length} of ${states.length} ${states.length === 1 ? 'State' : 'States'} Available`
                : `${states.length} ${states.length === 1 ? 'State' : 'States'} Available`}
            </div>

            {/* 3. Sector Dropdown */}
            <div className="relative">
              <select
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
                aria-label="Filter by sector"
                className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-[#F8FAFC] pl-3.5 pr-9 text-sm text-slate-800 transition-colors focus:border-[#0F98DD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F98DD]/20 cursor-pointer"
              >
                <option value="">All Sectors</option>
                {availableSectors.map((sec) => (
                  <option key={sec} value={sec}>
                    {sec}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>

            {/* 4. State Dropdown */}
            <div className="relative">
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                aria-label="Filter by state"
                className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-[#F8FAFC] pl-3.5 pr-9 text-sm text-slate-800 transition-colors focus:border-[#0F98DD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F98DD]/20 cursor-pointer"
              >
                <option value="">All States</option>
                {states.map((st) => (
                  <option key={st.id} value={st.slug}>
                    {st.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        </div>

        {/* Responsive State Cards Grid (3 desktop / 2 tablet / 1 mobile) */}
        {filteredStates.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredStates.map((st, idx) => {
              const schemeCount = getSchemeCount(st);
              const bgSrc = st.backgroundImage || `/assets/states/${st.slug}.jpg`;
              return (
                <motion.div
                  key={st.id}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(idx % 3, 2) * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    to={`/state-schemes/${st.slug}`}
                    className="group relative flex h-80 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-[#0B214D] p-6 text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0F98DD]/60 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0F98DD]/35"
                  >
                    {/* State background photograph with smooth hover zoom */}
                    <img
                      src={bgSrc}
                      alt={`${st.name} infrastructure and landscape`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />

                    {/* Measured dark navy overlay for crisp white text contrast */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#08183A]/95 via-[#0B214D]/62 to-[#08183A]/32 transition-opacity duration-300 group-hover:from-[#08183A]/98 group-hover:via-[#0B214D]/70 group-hover:to-[#08183A]/44"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-[#FFC906] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    {/* Top row: location/state icon + dynamic published scheme count */}
                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-[#08183A]/50 text-[#FFC906] backdrop-blur-sm transition-colors duration-200 group-hover:border-[#FFC906] group-hover:bg-[#FFC906] group-hover:text-[#0B214D]">
                        {st.iconUrl ? (
                          <img
                            src={st.iconUrl}
                            alt={`${st.name} icon`}
                            className="h-5 w-5 rounded object-contain"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <MapPin className="h-4 w-4" />
                        )}
                      </span>
                      <span className="rounded-lg border border-white/20 bg-[#08183A]/68 px-2.5 py-1 text-xs font-semibold text-white tabular-nums backdrop-blur-sm transition-colors duration-200 group-hover:border-[#FFC906]/50">
                        {schemeCount} {schemeCount === 1 ? 'Scheme' : 'Schemes'}
                      </span>
                    </div>

                    {/* Bottom row: state name, short description, CTA link */}
                    <div className="relative z-10 mt-auto">
                      <h2 className="font-display text-2xl font-bold leading-snug tracking-tight text-white">
                        {st.name}
                      </h2>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-200/95">
                        {st.shortDescription}
                      </p>
                      <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#FFC906]">
                        <span>Explore State Policies</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <MapPin className="mx-auto h-10 w-10 text-slate-300" />
            <h2 className="mt-4 font-display text-xl font-bold text-[#0B214D]">No states found</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              No state matched your current search or dropdown selection.
            </p>
            <button
              type="button"
              onClick={resetToolbar}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0F98DD] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B214D] cursor-pointer"
            >
              Reset selection
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
