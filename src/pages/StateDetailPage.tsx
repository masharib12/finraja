import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Info,
  Landmark,
  MapPin,
} from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import {
  RegistrationForm,
  ServiceCTA,
  ServicePageBanner,
  ServiceSection,
} from '../components/service/index.ts';
import type { SchemeRecord, StatePolicyItem, StateRecord } from '../types/cms.ts';

export function StateDetailPage() {
  const { slug = '' } = useParams();
  const { data } = useCms();
  const [stateItem, setStateItem] = useState<StateRecord | null>(null);
  const [stateSchemes, setStateSchemes] = useState<SchemeRecord[]>([]);
  const [centralSchemes, setCentralSchemes] = useState<SchemeRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setNotFound(false);

    const load = async () => {
      try {
        const res = await fetch(`/api/states/${encodeURIComponent(slug)}`, { cache: 'no-store' });
        if (!active) return;
        if (!res.ok) {
          setNotFound(true);
          setStateItem(null);
          setStateSchemes([]);
          setCentralSchemes([]);
          return;
        }
        const json = (await res.json()) as {
          data: StateRecord;
          schemes: SchemeRecord[];
          centralSchemes?: SchemeRecord[];
        };
        setStateItem(json.data);
        setStateSchemes(json.schemes || []);
        setCentralSchemes(json.centralSchemes || []);
      } catch {
        if (!active) return;
        const localState = (data?.states ?? []).find((s) => s.slug === slug);
        if (localState) {
          const target = localState.name.trim().toLowerCase();
          const allPublished = (data?.schemes ?? []).filter((s) => s.status === 'published');
          setStateItem(localState);
          setStateSchemes(
            allPublished.filter(
              (s) =>
                s.showInStateDetail !== false &&
                s.states.some((st) => st.trim().toLowerCase() === target),
            ),
          );
          setCentralSchemes(
            allPublished.filter(
              (s) =>
                !s.states.some((st) => st.trim().toLowerCase() === target) &&
                s.states.some((st) => st.trim().toLowerCase() === 'all india'),
            ),
          );
        } else {
          setNotFound(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, [slug, data?.states, data?.schemes, data?.version]);

  useEffect(() => {
    if (!stateItem) return;
    document.title = `${stateItem.name} Policies & Incentives | Finraja`;
  }, [stateItem]);

  if (loading) {
    return (
      <div className="bg-[var(--svc-page-bg)] py-16">
        <div className="finraja-container space-y-6">
          <div className="h-64 animate-pulse rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-white" />
          <div className="h-80 animate-pulse rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-white" />
        </div>
      </div>
    );
  }

  if (notFound || !stateItem) {
    return (
      <div className="bg-[var(--svc-page-bg)] py-20">
        <div className="finraja-container text-center">
          <div
            style={{ boxShadow: 'var(--svc-shadow-card)' }}
            className="mx-auto max-w-xl rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-[var(--svc-surface)] p-10"
          >
            <MapPin className="mx-auto h-10 w-10 text-slate-300" />
            <h1 className="mt-4 font-display text-2xl font-bold text-[var(--svc-text-heading)]">
              State Not Found
            </h1>
            <p className="mt-2 text-sm text-[var(--svc-text-muted)]">
              This state scheme view is unavailable or has been unpublished.
            </p>
            <Link
              to="/state-schemes"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-[var(--svc-radius-control)] bg-[var(--brand-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-navy)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to State Schemes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const visiblePolicies: StatePolicyItem[] =
    Array.isArray(stateItem.policyItems) && stateItem.policyItems.length > 0
      ? [...stateItem.policyItems]
          .filter((p) => p.isVisible !== false && p.name.trim().length > 0)
          .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99))
      : (stateItem.keyPolicies || [])
          .filter((name) => name.trim().length > 0)
          .map((name, idx) => ({
            id: `legacy-${idx}`,
            name,
            description: '',
            isVisible: true,
            sortOrder: idx + 1,
          }));

  const statePhoto = stateItem.backgroundImage || `/assets/states/${stateItem.slug}.jpg`;
  const schemeCount = stateItem.publishedSchemeCount ?? stateSchemes.length;
  const showingFallbackCentral = stateSchemes.length === 0 && centralSchemes.length > 0;
  const displaySchemes = stateSchemes.length > 0 ? stateSchemes : centralSchemes;

  return (
    <div className="bg-[var(--svc-page-bg)] pb-20">
      {/* Unified Banner & Breadcrumb matching Food Processing reference */}
      <ServicePageBanner
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'State Schemes', to: '/state-schemes' },
          { label: stateItem.name },
        ]}
        icon={
          stateItem.iconUrl ? (
            <img
              src={stateItem.iconUrl}
              alt={`${stateItem.name} icon`}
              className="h-7 w-7 rounded object-contain"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <MapPin className="h-7 w-7" />
          )
        }
        eyebrow={`${schemeCount} Published ${schemeCount === 1 ? 'Scheme' : 'Schemes'} · State Policies`}
        title={`${stateItem.name} Policies & Incentives`}
        description={stateItem.policySummary || stateItem.shortDescription}
        bannerImage={statePhoto}
        primaryCtaLabel="Check Eligibility"
        primaryCtaUrl="#service-enquiry"
        secondaryCtaLabel="Subsidy Calculators"
        secondaryCtaUrl="/calculators"
        anchorCtaLabel="All States"
        anchorCtaUrl="/state-schemes"
      />

      {/* Unified Full-Width Content Container */}
      <div className="finraja-container space-y-8 pt-10 sm:pt-12">
        {/* Priority Sectors & Key Policy Frameworks */}
        <ServiceSection
          eyebrow="Policy Overview"
          title="Key Policy Frameworks"
          subtitle={`Industrial policy frameworks and sector incentives available for enterprises operating in ${stateItem.name}.`}
          icon="Briefcase"
        >
          {Array.isArray(stateItem.sectors) && stateItem.sectors.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-[var(--svc-border)] pb-5 text-xs">
              <span className="font-semibold text-[var(--svc-text-heading)]">
                Priority Sectors:
              </span>
              {stateItem.sectors.map((sector) => (
                <span
                  key={sector}
                  className="rounded-[var(--svc-radius-control)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] px-2.5 py-1 font-medium text-[var(--svc-text-primary)]"
                >
                  {sector}
                </span>
              ))}
            </div>
          )}

          {visiblePolicies.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {visiblePolicies.map((pol, idx) => (
                <div
                  key={pol.id || `${pol.name}-${idx}`}
                  className="flex items-start gap-3.5 rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] p-5 transition-colors hover:border-[var(--svc-border-accent)] hover:bg-white"
                >
                  <span
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                      idx % 2 === 0 ? 'bg-[var(--brand-orange)]' : 'bg-[var(--brand-primary)]'
                    }`}
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-[var(--svc-text-heading)] sm:text-[15px]">
                      {pol.name}
                    </h3>
                    {pol.description && (
                      <p className="mt-1 text-xs leading-relaxed text-[var(--svc-text-muted)] sm:text-sm">
                        {pol.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[var(--svc-text-muted)]">
              No key policy frameworks are currently listed for {stateItem.name}. Manage entries
              from the Admin Panel.
            </p>
          )}
        </ServiceSection>

        {/* Applicable Published Schemes */}
        <ServiceSection
          eyebrow={showingFallbackCentral ? 'Central Schemes' : `${stateItem.name} Schemes`}
          title={`Applicable Published Schemes (${displaySchemes.length})`}
          subtitle={
            showingFallbackCentral
              ? `All-India central schemes applicable to eligible units in ${stateItem.name}.`
              : `Published state-level schemes mapped to ${stateItem.name}.`
          }
          icon="Layers"
        >
          {displaySchemes.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {displaySchemes.map((sch) => (
                <SchemeGridCard key={sch.id} scheme={sch} />
              ))}
            </div>
          ) : (
            <div className="rounded-[var(--svc-radius-inner)] border border-dashed border-[var(--svc-border)] bg-[var(--svc-surface-soft)] p-8 text-center text-sm text-[var(--svc-text-muted)]">
              No published schemes are currently assigned to {stateItem.name}.
            </div>
          )}
        </ServiceSection>

        {/* Unified Consultation CTA Banner */}
        <ServiceCTA
          eyebrow="Finraja Subsidy Desk"
          heading={`Check which ${stateItem.name} incentives apply to your unit`}
          description="Speak with our subsidy advisory desk or model your capital and interest benefits before applying."
          buttonLabel="Get Expert Consultation"
          buttonUrl="#service-enquiry"
        />

        {/* Unified Bottom Registration Form + Exploration Rail */}
        <div className="grid grid-cols-1 gap-8 pt-2 lg:grid-cols-12">
          <div id="service-enquiry" className="scroll-mt-24 lg:col-span-7">
            <RegistrationForm
              sourcePage={`state:${stateItem.slug}`}
              defaultService={`${stateItem.name} Policies & Incentives`}
              defaultState={stateItem.name}
              title="Registration Form"
              submitLabel="Submit"
            />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div
              style={{ boxShadow: 'var(--svc-shadow-card)' }}
              className="rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-[var(--svc-surface)] p-6"
            >
              <h3 className="font-display text-base font-bold text-[var(--svc-text-heading)]">
                Explore More Resources
              </h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link
                    to="/calculators"
                    className="group flex items-center justify-between gap-3 rounded-[var(--svc-radius-inner)] p-2.5 transition-colors hover:bg-[var(--svc-surface-soft)]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--svc-radius-control)] bg-[var(--svc-surface-tint)] text-[var(--svc-text-heading)] transition-colors group-hover:bg-[var(--brand-primary)] group-hover:text-white">
                        <Calculator className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-semibold text-[var(--svc-text-heading)] group-hover:text-[var(--brand-primary)]">
                        Subsidy Calculators
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/schemes"
                    className="group flex items-center justify-between gap-3 rounded-[var(--svc-radius-inner)] p-2.5 transition-colors hover:bg-[var(--svc-surface-soft)]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--svc-radius-control)] bg-[var(--svc-surface-tint)] text-[var(--svc-text-heading)] transition-colors group-hover:bg-[var(--brand-primary)] group-hover:text-white">
                        <Landmark className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-semibold text-[var(--svc-text-heading)] group-hover:text-[var(--brand-primary)]">
                        All Central &amp; State Schemes
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/state-schemes"
                    className="group flex items-center justify-between gap-3 rounded-[var(--svc-radius-inner)] p-2.5 transition-colors hover:bg-[var(--svc-surface-soft)]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--svc-radius-control)] bg-[var(--svc-surface-tint)] text-[var(--svc-text-heading)] transition-colors group-hover:bg-[var(--brand-primary)] group-hover:text-white">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-semibold text-[var(--svc-text-heading)] group-hover:text-[var(--brand-primary)]">
                        Browse All States
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex items-start gap-3 rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-white/90 p-4 text-xs leading-relaxed text-slate-600">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
              <p>
                Indicative policy summary for {stateItem.name}. Final eligibility, capital subsidy
                rates, stamp duty exemptions, and disbursement timelines are governed by official
                state industrial policy resolutions and competent authority approvals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SchemeGridCard({ scheme }: { scheme: SchemeRecord }) {
  return (
    <Link
      to={`/schemes/${scheme.slug}`}
      className="group flex h-full flex-col justify-between rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-primary)] hover:bg-white hover:shadow-md"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--brand-primary)]">
            {scheme.level} · {scheme.sector}
          </p>
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--svc-radius-control)] border border-[var(--svc-border)] bg-white text-[var(--svc-text-heading)] transition-colors group-hover:border-[var(--brand-yellow)] group-hover:bg-[var(--brand-yellow)] group-hover:text-[var(--brand-navy)]">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="mt-2.5 flex items-start gap-2.5">
          {scheme.iconUrl && (
            <img
              src={scheme.iconUrl}
              alt=""
              className="mt-0.5 h-6 w-6 shrink-0 rounded object-cover"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          )}
          <h3 className="text-sm font-bold leading-snug text-[var(--svc-text-heading)] transition-colors group-hover:text-[var(--brand-primary)] line-clamp-2">
            {scheme.title}
          </h3>
        </div>

        {scheme.summary && (
          <p className="mt-2 text-xs leading-relaxed text-[var(--svc-text-muted)] line-clamp-2">
            {scheme.summary}
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--svc-border)] pt-3">
        <span className="truncate font-mono text-[11px] font-semibold text-[var(--svc-text-heading)]">
          {scheme.benefitHeadline || 'View scheme details'}
        </span>
        <span className="shrink-0 text-[11px] font-semibold text-[var(--brand-primary)] group-hover:text-[var(--svc-text-heading)] whitespace-nowrap">
          View Details
        </span>
      </div>
    </Link>
  );
}
