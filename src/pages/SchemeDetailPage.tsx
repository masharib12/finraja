import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Info,
  Landmark,
  MessageSquare,
  Phone,
  Share2,
  User,
} from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import {
  RegistrationForm,
  ServiceCTA,
  ServiceDataTable,
  ServiceFAQ,
  ServiceFeatureGrid,
  ServicePageBanner,
  ServiceSection,
  ServiceTabs,
  type BreadcrumbItem,
  type ServiceTabItem,
} from '../components/service/index.ts';
import { safeHref } from '../lib/format.ts';
import type { SchemeRecord, ServiceSchemeTable } from '../types/cms.ts';

function isExternalGovernmentPortal(url?: string): boolean {
  if (!url) return false;
  if (url.toLowerCase().includes('finraja.com')) return false;
  return url.startsWith('https://') || url.startsWith('http://');
}

export function SchemeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const isPreview = searchParams.get('preview') === '1';
  const { data } = useCms();
  const { token } = useAuth();
  const [fetchedScheme, setFetchedScheme] = useState<SchemeRecord | null>(null);
  const [loadedSlug, setLoadedSlug] = useState<string>('');
  const [notFound, setNotFound] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setNotFound(false);

    const load = async () => {
      try {
        const url = `/api/schemes/${encodeURIComponent(slug)}${isPreview ? '?preview=1' : ''}`;
        const headers: HeadersInit = isPreview && token ? { Authorization: `Bearer ${token}` } : {};
        const res = await fetch(url, { cache: 'no-store', headers });
        if (!active) return;
        if (res.ok) {
          const json = (await res.json()) as { data: SchemeRecord };
          setFetchedScheme(json.data);
          setLoadedSlug(slug);
          return;
        }
        const local = data?.schemes.find((s) => s.slug === slug) || null;
        if (local) {
          setFetchedScheme(local);
          setLoadedSlug(slug);
        } else {
          setFetchedScheme(null);
          setLoadedSlug(slug);
          setNotFound(true);
        }
      } catch {
        if (!active) return;
        const local = data?.schemes.find((s) => s.slug === slug) || null;
        setFetchedScheme(local);
        setLoadedSlug(slug);
        setNotFound(!local);
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, [slug, isPreview, token, data?.schemes, data?.version]);

  const scheme =
    (loadedSlug === slug ? fetchedScheme : null) ||
    data?.schemes.find((s) => s.slug === slug) ||
    null;

  useEffect(() => {
    if (!scheme) return;
    document.title = scheme.seoTitle || `${scheme.title} | Finraja`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && (scheme.seoDescription || scheme.summary)) {
      metaDesc.setAttribute('content', scheme.seoDescription || scheme.summary);
    }
  }, [scheme]);

  const related = useMemo(
    () =>
      (data?.schemes ?? [])
        .filter(
          (s) =>
            s.slug !== slug &&
            (s.states.some((st) => scheme?.states.includes(st)) ||
              s.categoryId === scheme?.categoryId),
        )
        .slice(0, 5),
    [data?.schemes, slug, scheme?.states, scheme?.categoryId],
  );

  const primaryStateSlug =
    scheme && scheme.states.length === 1 && scheme.states[0].toLowerCase() !== 'all india'
      ? data?.states.find((st) => st.name.toLowerCase() === scheme.states[0].toLowerCase())?.slug
      : undefined;

  const schemeTabs: ServiceTabItem[] = useMemo(() => {
    if (!scheme) return [];
    const tabs: ServiceTabItem[] = [];

    if (scheme.benefitTiers.length > 0) {
      const benefitTable: ServiceSchemeTable = {
        columns: [
          { label: 'Category / Unit Size', align: 'left' },
          { label: 'Benefit', align: 'left' },
          { label: 'Maximum', align: 'left' },
          { label: 'Basis / Period', align: 'left' },
        ],
        rows: scheme.benefitTiers.map((tier) => ({
          cells: [tier.unitSize, tier.benefit, tier.maximum, tier.period],
        })),
      };
      tabs.push({
        id: 'benefits',
        label: 'Benefits & Incentives',
        content: <ServiceDataTable table={benefitTable} />,
      });
    }

    if (scheme.eligibility.length > 0) {
      tabs.push({
        id: 'eligibility',
        label: 'Eligibility Criteria',
        content: <ServiceFeatureGrid items={scheme.eligibility} columns={2} />,
      });
    }

    if (scheme.requiredDocuments.length > 0) {
      tabs.push({
        id: 'documents',
        label: 'Required Documents',
        content: <ServiceFeatureGrid items={scheme.requiredDocuments} style="decimal" columns={2} />,
      });
    }

    if (scheme.applicationSteps.length > 0) {
      tabs.push({
        id: 'process',
        label: 'Application Process',
        content: (
          <ServiceFeatureGrid
            items={scheme.applicationSteps}
            style="decimal"
            columns={2}
            accent="orange"
          />
        ),
      });
    }

    return tabs;
  }, [scheme]);

  if (!scheme && (notFound || loadedSlug === slug)) {
    return (
      <div className="bg-[var(--svc-page-bg)] py-20">
        <div className="finraja-container text-center">
          <div
            style={{ boxShadow: 'var(--svc-shadow-card)' }}
            className="mx-auto max-w-xl rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-[var(--svc-surface)] p-10"
          >
            <h1 className="font-display text-2xl font-bold text-[var(--svc-text-heading)]">
              Scheme not found
            </h1>
            <p className="mt-2 text-sm text-[var(--svc-text-muted)]">
              This scheme may have been renamed or set to draft in the Admin CMS.
            </p>
            <Link
              to="/schemes"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-[var(--svc-radius-control)] bg-[var(--brand-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-navy)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all schemes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!scheme) {
    return (
      <div className="bg-[var(--svc-page-bg)] py-16">
        <div className="finraja-container space-y-6">
          <div className="h-64 animate-pulse rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-white" />
          <div className="h-80 animate-pulse rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-white" />
        </div>
      </div>
    );
  }

  const breadcrumbs: BreadcrumbItem[] = primaryStateSlug
    ? [
        { label: 'Home', to: '/' },
        { label: 'State Schemes', to: '/state-schemes' },
        { label: scheme.states[0], to: `/state-schemes/${primaryStateSlug}` },
        { label: scheme.sector },
      ]
    : [
        { label: 'Home', to: '/' },
        { label: 'Schemes', to: '/schemes' },
        { label: scheme.sector },
      ];

  const hasOfficialPortal = isExternalGovernmentPortal(scheme.officialNotificationUrl);
  const hasArticleSections = Boolean(scheme.articleSections && scheme.articleSections.length > 0);
  const currentUrl =
    typeof window !== 'undefined' ? window.location.href : `https://finraja.com/schemes/${scheme.slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div className="bg-[var(--svc-page-bg)] pb-20">
      {scheme.status !== 'published' && (
        <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs font-medium text-amber-900">
          Draft preview — visible only to signed-in admins until published.{' '}
          <Link to="/admin" className="underline hover:text-amber-950">
            Return to Admin
          </Link>
        </div>
      )}

      {/* Unified Banner & Breadcrumb matching Food Processing reference */}
      <ServicePageBanner
        breadcrumbs={breadcrumbs}
        icon={<Landmark className="h-7 w-7" />}
        eyebrow={`${scheme.level} Government Scheme · ${scheme.sector} · ${scheme.validityDate}`}
        title={scheme.title}
        description={
          scheme.summary ||
          `Structured eligibility, financial assistance limits, documentation, and application advisory for ${scheme.title}.`
        }
        bannerImage={scheme.featuredImage}
        primaryCtaLabel="Check Eligibility"
        primaryCtaUrl="#service-enquiry"
        secondaryCtaLabel={hasOfficialPortal ? 'Official Portal' : 'All Schemes'}
        secondaryCtaUrl={
          hasOfficialPortal ? safeHref(scheme.officialNotificationUrl) : '/schemes'
        }
        anchorCtaLabel={schemeTabs.length > 0 ? 'View Scheme Details' : 'Speak to an Advisor'}
        anchorCtaUrl={schemeTabs.length > 0 ? '#scheme-details' : '#service-enquiry'}
      />

      {/* Unified Full-Width Content Container */}
      <div className="finraja-container space-y-8 pt-10 sm:pt-12">
        {primaryStateSlug && (
          <div>
            <Link
              to={`/state-schemes/${primaryStateSlug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--svc-text-heading)] transition-colors hover:text-[var(--brand-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to {scheme.states[0]} Policies &amp; Incentives
            </Link>
          </div>
        )}

        {/* Article Author & Publication Metadata (shown when supplied) */}
        {(scheme.authorName || scheme.publishedDate || scheme.publishedTime) && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-[var(--svc-surface)] px-5 py-3.5 text-xs font-medium text-[var(--svc-text-muted)]">
            {scheme.authorName && (
              <span className="inline-flex items-center gap-1.5 text-[var(--svc-text-heading)]">
                <User className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
                <span>
                  Author: <strong>{scheme.authorName}</strong>
                </span>
              </span>
            )}
            {scheme.publishedDate && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
                <span>
                  Published: <strong className="text-[var(--svc-text-heading)]">{scheme.publishedDate}</strong>
                </span>
              </span>
            )}
            {scheme.publishedTime && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
                <span>
                  Time: <strong className="text-[var(--svc-text-heading)]">{scheme.publishedTime}</strong>
                </span>
              </span>
            )}
          </div>
        )}

        {/* At-a-Glance Financial Highlights */}
        <ServiceSection eyebrow="At a Glance" title="Key Scheme Highlights" icon="Award">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-primary)]">
                Benefit
              </p>
              <p className="mt-1.5 font-mono text-base font-bold text-[var(--svc-text-heading)]">
                {scheme.benefitHeadline}
              </p>
            </div>
            <div className="rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-primary)]">
                Maximum Assistance
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[var(--svc-text-heading)]">
                {scheme.maxAssistance}
              </p>
            </div>
            <div className="rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-primary)]">
                Who Can Apply
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[var(--svc-text-heading)]">
                {scheme.whoCanApplyShort}
              </p>
            </div>
            <div className="rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-primary)]">
                Coverage
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[var(--svc-text-heading)]">
                {scheme.states.join(', ')}
              </p>
            </div>
          </div>
        </ServiceSection>

        {/* Introduction & Applicable Enterprise Sizes */}
        <ServiceSection
          eyebrow="Overview"
          title={hasArticleSections ? `Introduction: ${scheme.title.split(':')[0]}` : 'Introduction'}
          icon="BookOpen"
        >
          {scheme.featuredImage && (
            <div className="mb-6 overflow-hidden rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-[var(--svc-surface-muted)]">
              <img
                src={scheme.featuredImage}
                alt={scheme.title}
                className="max-h-80 w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}
          <p className="text-[15px] leading-relaxed text-[var(--svc-text-primary)] whitespace-pre-line">
            {scheme.introduction}
          </p>
          {!hasArticleSections && scheme.unitSizes && scheme.unitSizes.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--svc-border)] pt-4 text-xs text-[var(--svc-text-muted)]">
              <span className="font-semibold text-[var(--svc-text-heading)]">
                Applicable Enterprise Sizes:
              </span>
              {scheme.unitSizes.map((sz) => (
                <span
                  key={sz}
                  className="rounded-[var(--svc-radius-control)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] px-2.5 py-1 font-medium text-[var(--svc-text-primary)]"
                >
                  {sz}
                </span>
              ))}
            </div>
          )}
        </ServiceSection>

        {/* Rich Policy Article Sections & Responsive Incentive Tables */}
        {hasArticleSections &&
          scheme.articleSections!.map((section) => (
            <ServiceSection
              key={section.id}
              id={section.id}
              title={section.heading}
              icon="Layers"
            >
              <div className="space-y-4">
                {section.intro && (
                  <p className="text-[15px] leading-relaxed text-[var(--svc-text-primary)] whitespace-pre-line">
                    {section.intro}
                  </p>
                )}
                {section.tableTitle && (
                  <h3 className="font-display text-base font-bold text-[var(--svc-text-heading)] pt-1">
                    {section.tableTitle}
                  </h3>
                )}
                {section.table && <ServiceDataTable table={section.table} />}
                {section.supportingParagraph && (
                  <p className="text-[15px] leading-relaxed text-[var(--svc-text-muted)] whitespace-pre-line pt-1">
                    {section.supportingParagraph}
                  </p>
                )}
              </div>
            </ServiceSection>
          ))}

        {/* Interactive Horizontal Scheme Tabs matching Food Processing reference */}
        {!hasArticleSections && schemeTabs.length > 0 && (
          <ServiceSection
            id="scheme-details"
            eyebrow="Scheme Structure"
            title="Incentives, Eligibility & Filing Details"
            subtitle="Switch tabs to review financial benefit tiers, eligibility norms, required documents, and application steps."
            icon="Layers"
            noBodyPadding
          >
            <ServiceTabs
              idPrefix={`scheme-${scheme.slug}`}
              ariaLabel={`${scheme.title} details`}
              tabs={schemeTabs}
              layout="horizontal"
            />
          </ServiceSection>
        )}

        {/* Conclusion & Contact Call to Action */}
        {scheme.conclusion && (
          <ServiceSection id="conclusion" title={scheme.conclusion.heading} icon="CheckCircle2">
            <div className="space-y-4">
              {scheme.conclusion.paragraphs.map((para, idx) => (
                <p
                  key={`conc-${idx}`}
                  className="text-[15px] leading-relaxed text-[var(--svc-text-primary)]"
                >
                  {para}
                </p>
              ))}
              {scheme.conclusion.contactCta && (
                <div className="mt-4 rounded-[var(--svc-radius-inner)] border border-[var(--brand-primary)]/25 bg-[var(--svc-surface-tint)] p-5">
                  <h3 className="font-display text-base font-bold text-[var(--svc-text-heading)]">
                    {scheme.conclusion.contactCta.heading}
                  </h3>
                  <p className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[15px] leading-relaxed text-[var(--svc-text-primary)]">
                    {scheme.conclusion.contactCta.prefixText && (
                      <span>{scheme.conclusion.contactCta.prefixText}</span>
                    )}
                    <a
                      href={safeHref(scheme.conclusion.contactCta.phoneHref)}
                      className="inline-flex items-center gap-1 font-bold text-[var(--brand-navy)] underline decoration-[var(--brand-primary)]/40 underline-offset-2 transition-colors hover:text-[var(--brand-primary)]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
                      {scheme.conclusion.contactCta.phoneLabel}
                    </a>
                    {scheme.conclusion.contactCta.middleText && (
                      <span>{scheme.conclusion.contactCta.middleText}</span>
                    )}
                    <a
                      href={safeHref(scheme.conclusion.contactCta.linkUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[var(--brand-primary)] underline decoration-[var(--brand-primary)]/40 underline-offset-2 transition-colors hover:text-[var(--brand-orange)]"
                    >
                      {scheme.conclusion.contactCta.linkLabel}
                    </a>
                    {scheme.conclusion.contactCta.suffixText && (
                      <span>{scheme.conclusion.contactCta.suffixText}</span>
                    )}
                  </p>
                </div>
              )}
            </div>
          </ServiceSection>
        )}

        {/* Share Post & Comments */}
        {scheme.showShareAndComments && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section
              style={{ boxShadow: 'var(--svc-shadow-card)' }}
              className="rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-[var(--svc-surface)] p-6"
            >
              <div className="flex items-center gap-2 font-display text-base font-bold text-[var(--svc-text-heading)]">
                <Share2 className="h-4 w-4 text-[var(--brand-primary)]" />
                <h2>Share post</h2>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyLink()}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[var(--svc-radius-control)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] px-3.5 text-xs font-semibold text-[var(--svc-text-heading)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-[var(--svc-radius-control)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] px-3.5 text-xs font-semibold text-[var(--svc-text-heading)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${scheme.title} - ${currentUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-[var(--svc-radius-control)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] px-3.5 text-xs font-semibold text-[var(--svc-text-heading)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(scheme.title)}&url=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-[var(--svc-radius-control)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] px-3.5 text-xs font-semibold text-[var(--svc-text-heading)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                >
                  X
                </a>
              </div>
            </section>

            <section
              style={{ boxShadow: 'var(--svc-shadow-card)' }}
              className="rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-[var(--svc-surface)] p-6"
            >
              <div className="flex items-center gap-2 font-display text-base font-bold text-[var(--svc-text-heading)]">
                <MessageSquare className="h-4 w-4 text-[var(--brand-primary)]" />
                <h2>Comments</h2>
              </div>
              <p className="mt-4 text-sm text-[var(--svc-text-muted)]">
                You must be logged in to post a comment.
              </p>
            </section>
          </div>
        )}

        {/* Worked Example / Advisory Note */}
        {scheme.workedExample && (
          <ServiceSection
            eyebrow="Advisory Note"
            title="Calculation & Advisory Note"
            icon="Calculator"
          >
            <div className="rounded-[var(--svc-radius-inner)] border border-[var(--brand-primary)]/20 bg-[var(--svc-surface-tint)] p-5 text-sm leading-relaxed text-[var(--svc-text-primary)]">
              {scheme.workedExample}
            </div>
          </ServiceSection>
        )}

        {/* Frequently Asked Questions */}
        {scheme.faqs && scheme.faqs.length > 0 && (
          <ServiceSection
            eyebrow="Support"
            title="Frequently Asked Questions"
            icon="HelpCircle"
          >
            <ServiceFAQ faqs={scheme.faqs} />
          </ServiceSection>
        )}

        {/* Unified Consultation CTA Banner */}
        {!hasArticleSections && (
          <ServiceCTA
            eyebrow="Finraja Subsidy Desk"
            heading={`Need Assistance with ${scheme.title}?`}
            description={`Connect with Finraja's CA and CS advisory desk for structured guidance, eligibility checks, documentation, and end-to-end execution for ${scheme.title}.`}
            buttonLabel="Get Expert Consultation"
            buttonUrl="#service-enquiry"
          />
        )}

        {/* Unified Bottom Registration Form + Sidebar Rail */}
        <div className="grid grid-cols-1 gap-8 pt-2 lg:grid-cols-12">
          <div id="service-enquiry" className="scroll-mt-24 lg:col-span-7">
            <RegistrationForm
              sourcePage={`scheme:${scheme.slug}`}
              defaultService={scheme.title}
              title="Registration Form"
              submitLabel="Submit"
            />
          </div>

          <div className="space-y-6 lg:col-span-5">
            {(scheme.downloadChecklistUrl || hasOfficialPortal) && (
              <div
                style={{ boxShadow: 'var(--svc-shadow-card)' }}
                className="space-y-3 rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-[var(--svc-surface)] p-6"
              >
                <h3 className="font-display text-base font-bold text-[var(--svc-text-heading)]">
                  Official Resources
                </h3>
                {scheme.downloadChecklistUrl && (
                  <a
                    href={safeHref(scheme.downloadChecklistUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] px-4 py-3 text-sm font-semibold text-[var(--svc-text-heading)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                  >
                    <span>Download checklist</span>
                    <Download className="h-4 w-4 text-[var(--brand-primary)]" />
                  </a>
                )}
                {hasOfficialPortal && (
                  <a
                    href={safeHref(scheme.officialNotificationUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] px-4 py-3 text-sm font-semibold text-[var(--svc-text-heading)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                  >
                    <span>Official government portal</span>
                    <ExternalLink className="h-4 w-4 text-[var(--brand-primary)]" />
                  </a>
                )}
              </div>
            )}

            {scheme.relatedPosts && scheme.relatedPosts.length > 0 ? (
              <div
                style={{ boxShadow: 'var(--svc-shadow-card)' }}
                className="rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-[var(--svc-surface)] p-6"
              >
                <h3 className="font-display text-base font-bold text-[var(--svc-text-heading)]">
                  Related Posts
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {scheme.relatedPosts.map((post, idx) => {
                    const matched = post.slug
                      ? data?.schemes.find((s) => s.slug === post.slug)
                      : undefined;
                    const inner = (
                      <>
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold text-[var(--svc-text-heading)] group-hover:text-[var(--brand-primary)]">
                            {post.title}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-slate-500">
                            {post.date}
                          </span>
                        </span>
                        {matched && (
                          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
                        )}
                      </>
                    );
                    return (
                      <li key={`${post.title}-${idx}`}>
                        {matched ? (
                          <Link
                            to={`/schemes/${matched.slug}`}
                            className="group flex items-start justify-between gap-3 rounded-[var(--svc-radius-inner)] p-2 transition-colors hover:bg-[var(--svc-surface-soft)]"
                          >
                            {inner}
                          </Link>
                        ) : (
                          <div className="flex items-start justify-between gap-3 rounded-[var(--svc-radius-inner)] border border-slate-100 bg-[var(--svc-surface-soft)]/50 p-2">
                            {inner}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <Link
                  to="/state-schemes"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-primary)] hover:underline"
                >
                  <span>View all state schemes</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : related.length > 0 ? (
              <div
                style={{ boxShadow: 'var(--svc-shadow-card)' }}
                className="rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-[var(--svc-surface)] p-6"
              >
                <h3 className="font-display text-base font-bold text-[var(--svc-text-heading)]">
                  Related Schemes
                </h3>
                <ul className="mt-4 space-y-2">
                  {related.map((r) => (
                    <li key={r.id}>
                      <Link
                        to={`/schemes/${r.slug}`}
                        className="group flex items-start justify-between gap-3 rounded-[var(--svc-radius-inner)] p-2 transition-colors hover:bg-[var(--svc-surface-soft)]"
                      >
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold text-[var(--svc-text-heading)] group-hover:text-[var(--brand-primary)] line-clamp-2">
                            {r.title}
                          </span>
                          <span className="block text-[11px] text-slate-500">
                            {r.level} · {r.sector}
                          </span>
                        </span>
                        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/schemes"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-primary)] hover:underline"
                >
                  <span>View all schemes</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : null}

            <div className="flex items-start gap-3 rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-white/90 p-4 text-xs leading-relaxed text-slate-600">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
              <p>
                Reviewed by {scheme.reviewedBy}. Scheme eligibility, financial assistance caps, and
                final approvals are governed by applicable government notifications and competent
                authority verification.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
