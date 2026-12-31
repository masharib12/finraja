import { useMemo } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import { DynamicIcon } from '../components/DynamicIcon.tsx';
import { RevealLTR } from '../components/MotionPrimitives.tsx';
import { buildServiceGroups, getServiceHref } from '../components/ServicesMegaMenu.tsx';
import { ServiceInnerPage } from '../components/service/index.ts';
import type { ServiceRecord } from '../types/cms.ts';

/** Graceful redirects for legacy broad service slugs so zero links 404 */
const LEGACY_SLUG_REDIRECTS: Record<string, string> = {
  'government-subsidies-and-grants': '/services?category=subsidy-government-incentives',
  'project-financing-and-debt': '/services?category=project-financing',
  'ipo-and-private-equity': '/services?category=ipo-advisory',
  'sez-and-mihan-consultancy': '/services/mihan-aerospace',
  'corporate-secretarial-compliance': '/services?category=corporate-secretarial-services',
  'taxation-advisory': '/services?category=taxation',
};

function ServiceIcon({ srv, className = 'h-5 w-5' }: { srv: ServiceRecord; className?: string }) {
  if (srv.iconImage?.trim()) {
    return (
      <img
        src={srv.iconImage}
        alt=""
        referrerPolicy="no-referrer"
        className={`${className} object-contain`}
      />
    );
  }
  return <DynamicIcon name={srv.icon} className={className} />;
}

export function ServicesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data } = useCms();
  const services = data?.services ?? [];
  const categories = data?.serviceCategories ?? [];

  const groups = useMemo(
    () => buildServiceGroups(categories, services),
    [categories, services],
  );

  // Legacy broad slug redirect (no 404s, no duplicate records)
  if (slug && LEGACY_SLUG_REDIRECTS[slug]) {
    return <Navigate to={LEGACY_SLUG_REDIRECTS[slug]} replace />;
  }

  if (slug) {
    const srv = services.find((s) => s.slug === slug);
    if (!srv) {
      return (
        <div className="finraja-container py-24 text-center">
          <h1 className="font-display text-2xl font-bold text-[#0B214D]">Service not found</h1>
          <p className="mt-2 text-sm text-slate-600">
            The requested consultancy service could not be found or may have been moved.
          </p>
          <Link
            to="/services"
            className="mt-5 inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F98DD] px-5 text-sm font-semibold text-white hover:bg-[#0C7FB8]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>
        </div>
      );
    }
    return <ServiceInnerPage srv={srv} />;
  }

  const activeCategorySlug = searchParams.get('category')?.trim() || '';
  const activeGroup = activeCategorySlug
    ? groups.find((g) => g.category.slug === activeCategorySlug || g.category.id === activeCategorySlug) || null
    : null;

  const selectCategory = (catSlug: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (catSlug) {
      next.set('category', catSlug);
    } else {
      next.delete('category');
    }
    setSearchParams(next);
  };

  return (
    <div className="bg-[#F4F7FB] pb-20">
      <section className="relative overflow-hidden bg-[#0B214D] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(110deg, rgba(8, 24, 58, 0.96) 0%, rgba(11, 33, 77, 0.94) 55%, rgba(15, 75, 130, 0.9) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-finraja-grid opacity-50"
        />
        <div className="finraja-container relative z-10 py-14 sm:py-16">
          <RevealLTR immediate>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FFC906]">
              Integrated Consultancy · {groups.length} Practice Areas · {services.length} Services
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {activeGroup ? activeGroup.category.name : 'Finraja Consultancy Services'}
            </h1>
            {activeGroup?.category.subLabel && (
              <p className="mt-1.5 text-sm font-semibold text-[#FFC906]">
                {activeGroup.category.subLabel}
              </p>
            )}
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-[15px]">
              {activeGroup?.category.description ||
                'Explore all 7 Finraja service categories and 22 specialized consultancy services spanning central subsidies, IPO readiness, project financing, SEZ consultancy, corporate secretarial law, RBI & FEMA compliance, and taxation.'}
            </p>
          </RevealLTR>
        </div>
      </section>

      <div className="finraja-container pt-10 space-y-12">
        {/* All 7 Service Category Cards */}
        <section aria-label="Service categories">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0B214D] sm:text-2xl">
                Service Categories
              </h2>
              <p className="mt-1 text-sm text-[#6E7171]">
                Select any practice area to explore its dedicated advisory services.
              </p>
            </div>
            {activeGroup && (
              <button
                type="button"
                onClick={() => selectCategory(null)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-[#0B214D] transition-colors hover:border-[#0F98DD] hover:text-[#0F98DD] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                All {groups.length} Categories
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {groups.map(({ category, items }) => {
              const isSelected = activeGroup?.category.id === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => selectCategory(isSelected ? null : category.slug)}
                  className={`group flex h-full flex-col rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#0F98DD] bg-[#0B214D] text-white shadow-md'
                      : 'border-slate-200 bg-white text-[#0B214D] hover:-translate-y-0.5 hover:border-[#0F98DD]/60 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-white/15 text-[#FFC906]'
                          : 'bg-[#EBF6FC] text-[#0B214D] group-hover:bg-[#0F98DD] group-hover:text-white'
                      }`}
                    >
                      <DynamicIcon name={category.icon} className="h-5 w-5" />
                    </span>
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#FFC906]' : 'text-[#0F98DD]'
                      }`}
                    >
                      {items.length} {items.length === 1 ? 'service' : 'services'}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 font-display text-base font-bold leading-snug ${
                      isSelected ? 'text-white' : 'text-[#0B214D] group-hover:text-[#0F98DD]'
                    }`}
                  >
                    {category.name}
                  </h3>
                  {category.subLabel && (
                    <p
                      className={`mt-1 text-[11px] font-semibold uppercase tracking-wide ${
                        isSelected ? 'text-[#FFC906]' : 'text-[#0F98DD]'
                      }`}
                    >
                      {category.subLabel}
                    </p>
                  )}
                  <p
                    className={`mt-2 flex-1 text-xs leading-relaxed ${
                      isSelected ? 'text-slate-200' : 'text-[#6E7171]'
                    }`}
                  >
                    {category.description}
                  </p>
                  <span
                    className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold ${
                      isSelected ? 'text-[#FFC906]' : 'text-[#0B214D] group-hover:text-[#0F98DD]'
                    }`}
                  >
                    {isSelected ? 'Showing services' : 'Explore Services'}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Filtered Category View OR Complete Directory of All 22 Individual Services */}
        <section aria-label="Services directory" className="space-y-10">
          {(activeGroup ? [activeGroup] : groups).map(({ category, items }) => (
            <div key={category.id} className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B214D] text-[#FFC906]">
                      <DynamicIcon name={category.icon} className="h-4 w-4" />
                    </span>
                    <h2 className="font-display text-lg font-bold text-[#0B214D] sm:text-xl">
                      {category.name}
                    </h2>
                  </div>
                  {category.subLabel && (
                    <p className="mt-1 pl-10 text-xs font-semibold text-[#0F98DD]">
                      {category.subLabel}
                    </p>
                  )}
                </div>
                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  {items.length} {items.length === 1 ? 'Service' : 'Services'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {items.map((srv) => (
                  <Link
                    key={srv.id}
                    to={getServiceHref(srv)}
                    className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-[#0F98DD]/60 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B214D] text-[#FFC906] transition-colors group-hover:bg-[#0F98DD] group-hover:text-white">
                        <ServiceIcon srv={srv} className="h-5 w-5" />
                      </span>
                      {srv.isFeatured && (
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-[#FDA608]">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#0B214D] transition-colors group-hover:text-[#0F98DD]">
                      {srv.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6E7171]">
                      {srv.shortDescription}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#0B214D] group-hover:text-[#0F98DD]">
                      View service details
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
