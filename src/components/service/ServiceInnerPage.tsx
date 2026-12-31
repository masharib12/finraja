import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { useCms } from '../../context/CmsContext.tsx';
import { DynamicIcon } from '../DynamicIcon.tsx';
import { ServiceSchemesShowcase } from '../ServiceSchemesShowcase.tsx';
import { getCategoryHref, getServiceHref } from '../ServicesMegaMenu.tsx';
import type { ServiceRecord } from '../../types/cms.ts';
import { RegistrationForm } from './RegistrationForm.tsx';
import { ServiceCTA } from './ServiceCTA.tsx';
import { ServiceFAQ } from './ServiceFAQ.tsx';
import { ServiceFeatureGrid } from './ServiceFeatureGrid.tsx';
import { ServiceInfoCard } from './ServiceInfoCard.tsx';
import { ServicePageBanner } from './ServicePageBanner.tsx';
import { ServiceProcessSteps } from './ServiceProcessSteps.tsx';
import { ServiceSection } from './ServiceSection.tsx';
import { ServiceTags } from './ServiceTags.tsx';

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

function getAdvisoryDisclaimer(srv: ServiceRecord): string {
  if (srv.id === 'srv-food-processing') {
    return 'Scheme eligibility, financial assistance caps, and final approvals are governed by Ministry of Food Processing Industries (MOFPI) notifications and competent authority verification.';
  }
  if (srv.id === 'srv-pharmaceuticals') {
    return 'Scheme eligibility, financial assistance limits, and final approvals are governed by official Department of Pharmaceuticals guidelines, SSC recommendations, and competent authority verification.';
  }
  if (srv.id === 'srv-textile-sector') {
    return 'Scheme eligibility, incentive caps, and final approvals are governed by official Ministry of Textiles, National Jute Board (NJB), and MSDE guidelines and competent authority verification.';
  }
  if (srv.id === 'srv-nabard') {
    return 'Scheme eligibility, operational status (including DEDS: Closed/Temporarily Closed), subsidy rates, and final approvals are governed by NABARD circulars and competent authority verification. For enquiries, write to office@finraja.com.';
  }
  if (srv.id === 'srv-renewable-energy') {
    return 'Scheme eligibility, Central Financial Assistance (CFA) limits, implementing agency rules, and final approvals are governed by official Ministry of New and Renewable Energy (MNRE) notifications and competent authority verification.';
  }
  if (srv.id === 'srv-research-development') {
    return 'Scheme eligibility, investment thresholds, incremental sales targets, incentive rates, and final approvals are governed by official DeitY / MeitY notifications and competent authority verification.';
  }
  if (srv.id === 'srv-tourism') {
    return 'Scheme eligibility, zone classification, Fixed Capital Investment (FCI) thresholds, VAT reimbursement conditions, tax/duty exemptions, and final approvals are governed by official Maharashtra Tourism Policy notifications and competent authority verification.';
  }
  if (srv.id === 'srv-horticulture-nhb') {
    return 'Scheme eligibility, admissible cost norms, storage capacity calculations, technical scrutiny requirements, subsidy ceilings, and final approvals are governed by official National Horticulture Board (NHB) notifications and competent authority verification.';
  }
  if (srv.id === 'srv-dairy') {
    return 'Scheme eligibility, funding patterns, subsidy percentages, project component limits, and final approvals are governed by official DAHB / NABARD notifications and competent authority verification.';
  }
  if (srv.id === 'srv-sme-ipo') {
    return 'Listing eligibility norms, SEBI (ICDR) Chapter XB provisions, exchange requirements, and historical references presented on this page reflect the supplied reference content. Always verify current regulatory circulars with appointed SEBI-registered intermediaries.';
  }
  if (srv.id === 'srv-main-board-ipo') {
    return 'Consultancy overview for Main Board IPO Services managed by Finraja. Exact listing eligibility, statutory disclosures, and regulatory compliance remain subject to applicable laws and SEBI requirements.';
  }
  if (srv.id === 'srv-private-equity') {
    return 'Consultancy overview for Private Equity Services managed by Finraja. Investment structures, funding commitments, and transactions are subject to applicable laws and investor due diligence.';
  }
  if (srv.id === 'srv-term-loan-wc') {
    return 'Consultancy overview for Term Loans and Working Capital Loans managed by Finraja. Final loan terms, interest rates, and approvals are determined by participating lenders.';
  }
  if (srv.id === 'srv-strategic-investment') {
    return 'Consultancy overview for Strategic Investment Services managed by Finraja. Transactions, partnerships, and investment decisions are subject to due diligence and applicable laws.';
  }
  if (srv.id === 'srv-mihan-aerospace') {
    return 'Information, figures, incentives, and historical references on this page reflect the supplied source content. Always confirm prevailing SEZ rules, subsidy norms, and eligibility with competent authorities.';
  }
  if (srv.id === 'srv-incorporation') {
    return 'Consultancy overview for Incorporation Services and Agreements & Petitions managed by Finraja. Filing requirements and statutory procedures are governed by applicable laws and authorities.';
  }
  if (srv.id === 'srv-trademark-registration') {
    return 'Consultancy overview for Trademark Registration managed by Finraja. Official government fees, examination procedures, and registration decisions are governed solely by the Trade Marks Registry.';
  }
  if (srv.id === 'srv-fdi-filing-incorporation') {
    return 'Consultancy overview for FDI Filing & Incorporation Service managed by Finraja. Applicable FDI policies, entry routes, sectoral caps, and filing requirements are governed by prevailing laws and regulatory authorities.';
  }
  if (srv.id === 'srv-fema-fdi-compliance') {
    return 'Consultancy overview for FEMI / FDI Advisory Compliance managed by Finraja. Regulatory approvals, reporting norms, and statutory compliance requirements are governed by applicable laws and authorities.';
  }
  if (srv.id === 'srv-tds') {
    return 'Consultancy overview for TDS services managed by Finraja. Deduction rates, thresholds, return schedules, and statutory requirements are governed by prevailing tax laws and notifications.';
  }
  if (srv.id === 'srv-gst') {
    return 'Consultancy overview for GST services managed by Finraja. Tax rates, input tax credit eligibility, return schedules, and statutory requirements are governed by prevailing GST laws and notifications.';
  }
  if (srv.id === 'srv-income-tax') {
    return 'Consultancy overview for Income Tax services managed by Finraja. Tax rates, deductions, assessment procedures, and statutory requirements are governed by prevailing direct tax laws and notifications.';
  }
  return 'Indicative consultancy overview managed by Finraja. Exact eligibility, regulatory procedures, documentation, tax rates, and timelines are governed by applicable statutes and official government notifications.';
}

const DEITY_TAG_LINKS: Record<string, string> = {
  'For setting up of Semiconductor Fabs in India': '#deity-scheme-1',
  'PLI 2.0 for IT Hardware': '#deity-scheme-2',
  'PLI for IT Hardware': '#deity-scheme-3',
  'EMC Scheme': '#deity-scheme-4',
};

const TOURISM_TAG_LINKS: Record<string, string> = {
  'Maharashtra Tourism Policy 2016': '#tourism-policy-overview',
  'Classification of Tourism Units': '#tourism-classification',
  'Mega / Ultra Mega Fiscal Incentives': '#tourism-mega-incentives',
  'MSME Tourism Incentives': '#tourism-msme-incentives',
  'Eligible Tourism Categories': '#tourism-eligible-categories',
};

const NHB_TAG_LINKS: Record<string, string> = {
  'Commercial Horticulture Development in open field conditions on project mode': '#nhb-scheme-1',
  'Commercial Horticulture Development in protected cover on project mode': '#nhb-scheme-2',
  'Integrated Post Harvest Management projects': '#nhb-scheme-3',
  'Capital Investment subsidy scheme for construction / expansion / modernization of cold storage and storage for Horticulture Produce':
    '#nhb-scheme-4',
  'Technology Development and Transfer Scheme': '#nhb-scheme-5',
  'Market Information Service for Horticulture Crops': '#nhb-scheme-6',
};

const DAIRY_TAG_LINKS: Record<string, string> = {
  'Rashtriya Gokul Mission': '#dairy-scheme-1',
  'DEDS Scheme': '#dairy-scheme-2',
};

const MIHAN_TAG_LINKS: Record<string, string> = {
  'Mihan Aerospace Manufacturing In India': '#mihan-section-1',
};

interface ServiceInnerPageProps {
  srv: ServiceRecord;
}

export function ServiceInnerPage({ srv }: ServiceInnerPageProps) {
  const { data } = useCms();
  const stages = data?.homepage.processStages ?? [];
  const allServices = data?.services ?? [];
  const allCategories = data?.serviceCategories ?? [];

  const parentCategory = useMemo(
    () =>
      allCategories.find(
        (c) =>
          (srv.categoryId && c.id === srv.categoryId) ||
          c.name.trim().toLowerCase() === srv.category.trim().toLowerCase(),
      ) || null,
    [allCategories, srv.categoryId, srv.category],
  );

  const displayHeading = srv.pageHeading?.trim() || srv.title;
  const activeSchemeSections = useMemo(
    () => (srv.schemeSections ?? []).filter((s) => s.isEnabled !== false),
    [srv.schemeSections],
  );
  const hasSchemeShowcase = activeSchemeSections.length > 0;

  useEffect(() => {
    const prevTitle = document.title;
    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';

    document.title = srv.seoTitle || `${displayHeading} | Finraja Consultancy`;
    if (metaDesc && (srv.seoDescription || srv.shortDescription)) {
      metaDesc.setAttribute('content', srv.seoDescription || srv.shortDescription);
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, [srv.seoTitle, srv.seoDescription, displayHeading, srv.shortDescription]);

  const overviewText = srv.overview?.trim() || srv.detailedContent;
  const providesList =
    srv.whatWeProvide && srv.whatWeProvide.length > 0 ? srv.whatWeProvide : srv.deliverables;
  const whoCanBenefit = srv.whoCanBenefit ?? [];
  const keyBenefits = srv.keyBenefits ?? [];
  const processSteps =
    srv.processSteps && srv.processSteps.length > 0
      ? srv.processSteps
      : stages.map((st) => ({ title: st.title, description: st.description }));
  const requiredDocs = srv.requiredDocuments ?? [];
  const faqs = srv.faqs ?? [];
  const pageTags = srv.pageTags ?? [];

  const relatedServices = useMemo(
    () =>
      allServices
        .filter((item) => item.isActive !== false && item.id !== srv.id)
        .sort((a, b) => {
          const sameCatA = a.categoryId && a.categoryId === srv.categoryId ? -1 : 0;
          const sameCatB = b.categoryId && b.categoryId === srv.categoryId ? -1 : 0;
          return sameCatA - sameCatB || a.sortOrder - b.sortOrder;
        })
        .slice(0, 5),
    [allServices, srv.id, srv.categoryId],
  );

  const primaryCtaLabel = srv.ctaLabel?.trim() || 'Get Expert Consultation';
  const primaryCtaUrl = srv.ctaUrl?.trim() || '#service-enquiry';
  const categoryLabel = parentCategory?.name || srv.category;
  const subGroupLabel = srv.subGroup?.trim() || parentCategory?.subLabel?.trim() || '';

  const ctaHeading =
    srv.enquirySection?.heading?.trim() || `Need Assistance with ${displayHeading}?`;
  const ctaDescription =
    srv.enquirySection?.description?.trim() ||
    `Connect with Finraja's CA and CS advisory desk for structured guidance, eligibility checks, documentation, and end-to-end execution for ${displayHeading}.`;
  const ctaButtonLabel = srv.enquirySection?.buttonLabel?.trim() || 'Get Expert Consultation';
  const ctaButtonUrl = srv.enquirySection?.buttonUrl?.trim() || '#service-enquiry';

  return (
    <div className="bg-[var(--svc-page-bg)] pb-20">
      {/* 1 & 2. Unified Banner & Breadcrumb (Home / Services / {Title}) */}
      <ServicePageBanner
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          {
            label:
              srv.id === 'srv-main-board-ipo' ||
              srv.id === 'srv-private-equity' ||
              srv.id === 'srv-term-loan-wc' ||
              srv.id === 'srv-strategic-investment' ||
              srv.id === 'srv-mihan-aerospace' ||
              srv.id === 'srv-incorporation' ||
              srv.id === 'srv-trademark-registration' ||
              srv.id === 'srv-fdi-filing-incorporation' ||
              srv.id === 'srv-fema-fdi-compliance' ||
              srv.id === 'srv-tds' ||
              srv.id === 'srv-gst' ||
              srv.id === 'srv-income-tax'
                ? srv.title
                : displayHeading,
          },
        ]}
        icon={<ServiceIcon srv={srv} className="h-7 w-7" />}
        eyebrow={
          srv.id === 'srv-main-board-ipo'
            ? subGroupLabel || 'Taxation Service'
            : `${categoryLabel}${subGroupLabel ? ` · ${subGroupLabel}` : ''}`
        }
        title={displayHeading}
        subtitleHeading={
          srv.id === 'srv-main-board-ipo' || srv.id === 'srv-mihan-aerospace'
            ? srv.detailedContent?.trim() || undefined
            : undefined
        }
        description={srv.shortDescription}
        bannerImage={srv.bannerImage}
        primaryCtaLabel={primaryCtaLabel}
        primaryCtaUrl={primaryCtaUrl}
      />

      {/* Unified Full-Width Content Container */}
      <div className="finraja-container space-y-8 pt-10 sm:pt-12">
        {/* 3. Service Introduction / Overview */}
        {overviewText && srv.id !== 'srv-main-board-ipo' && (
          <ServiceSection>
            <p className="text-[15px] leading-relaxed text-[var(--svc-text-primary)] whitespace-pre-line">
              {overviewText}
            </p>
            {!hasSchemeShowcase &&
              srv.detailedContent &&
              srv.overview &&
              srv.detailedContent.trim() !== srv.overview.trim() && (
                <p className="mt-3 text-sm leading-relaxed text-[var(--svc-text-muted)] whitespace-pre-line">
                  {srv.detailedContent}
                </p>
              )}
          </ServiceSection>
        )}

        {/* 4–10. Adaptive Service Body (Scheme Tabs/Tables OR Advisory Sections) */}
        {hasSchemeShowcase ? (
          <ServiceSchemesShowcase
            schemes={activeSchemeSections}
            showTagsAndCta={false}
            showQuickJump={
              srv.id !== 'srv-main-board-ipo' &&
              srv.id !== 'srv-private-equity' &&
              srv.id !== 'srv-term-loan-wc' &&
              srv.id !== 'srv-strategic-investment' &&
              srv.id !== 'srv-incorporation' &&
              srv.id !== 'srv-trademark-registration' &&
              srv.id !== 'srv-fdi-filing-incorporation' &&
              srv.id !== 'srv-fema-fdi-compliance' &&
              srv.id !== 'srv-tds' &&
              srv.id !== 'srv-gst' &&
              srv.id !== 'srv-income-tax'
            }
          />
        ) : (
          <>
            {/* What Finraja Provides */}
            {providesList.length > 0 && (
              <ServiceSection
                eyebrow="Scope of Advisory"
                title="What Finraja Provides"
                icon="Briefcase"
              >
                <ServiceFeatureGrid items={providesList} columns={2} />
              </ServiceSection>
            )}

            {/* Who Can Benefit & Key Benefits */}
            {(whoCanBenefit.length > 0 || keyBenefits.length > 0) && (
              <ServiceSection
                eyebrow="Eligibility & Advantages"
                title="Who Can Benefit & Key Benefits"
                icon="Users"
              >
                <div
                  className={`grid grid-cols-1 gap-5 ${
                    whoCanBenefit.length > 0 && keyBenefits.length > 0 ? 'md:grid-cols-2' : ''
                  }`}
                >
                  {whoCanBenefit.length > 0 && (
                    <ServiceInfoCard
                      title="Who Can Benefit"
                      icon="Users"
                      bullets={whoCanBenefit}
                      bulletStyle="dot"
                    />
                  )}
                  {keyBenefits.length > 0 && (
                    <ServiceInfoCard
                      title="Key Benefits & Features"
                      icon="Sparkles"
                      bullets={keyBenefits}
                      bulletStyle="check"
                    />
                  )}
                </div>
              </ServiceSection>
            )}

            {/* Process Steps */}
            {processSteps.length > 0 && (
              <ServiceSection
                eyebrow="Execution Workflow"
                title="Consultancy Process"
                subtitle="Structured step-by-step execution managed by our CA & CS advisory desk."
                icon="Layers"
              >
                <ServiceProcessSteps
                  steps={processSteps.map((step, idx) => ({
                    stepLabel: `Step ${String(idx + 1).padStart(2, '0')}`,
                    title: step.title,
                    description: step.description,
                  }))}
                />
              </ServiceSection>
            )}

            {/* Documents Required */}
            {requiredDocs.length > 0 && (
              <ServiceSection
                eyebrow="Checklist"
                title="Documents Required"
                subtitle="Final document checklists vary based on your entity type, sector, and applicable authority requirements."
                icon="FileText"
              >
                <ServiceFeatureGrid items={requiredDocs} style="decimal" columns={2} />
              </ServiceSection>
            )}

            {/* Frequently Asked Questions */}
            {faqs.length > 0 && (
              <ServiceSection
                eyebrow="Support"
                title="Frequently Asked Questions"
                icon="HelpCircle"
              >
                <ServiceFAQ faqs={faqs} />
              </ServiceSection>
            )}
          </>
        )}

        {/* 11. Page Tags (only when defined for this service) */}
        <ServiceTags
          tags={pageTags}
          label={
            srv.id === 'srv-sme-ipo' ||
            srv.id === 'srv-main-board-ipo' ||
            srv.id === 'srv-private-equity' ||
            srv.id === 'srv-strategic-investment' ||
            srv.id === 'srv-mihan-aerospace' ||
            srv.id === 'srv-incorporation' ||
            srv.id === 'srv-trademark-registration' ||
            srv.id === 'srv-fema-fdi-compliance'
              ? 'Tags'
              : hasSchemeShowcase
                ? 'Scheme Tags'
                : 'Service Tags'
          }
          tagLinks={
            srv.id === 'srv-research-development'
              ? DEITY_TAG_LINKS
              : srv.id === 'srv-tourism'
                ? TOURISM_TAG_LINKS
                : srv.id === 'srv-horticulture-nhb'
                  ? NHB_TAG_LINKS
                  : srv.id === 'srv-dairy'
                    ? DAIRY_TAG_LINKS
                    : srv.id === 'srv-mihan-aerospace'
                      ? MIHAN_TAG_LINKS
                      : undefined
          }
        />

        {/* 12. Unified Consultation CTA Banner */}
        <ServiceCTA
          eyebrow={hasSchemeShowcase ? 'Finraja Subsidy Desk' : 'Finraja Advisory Desk'}
          heading={ctaHeading}
          description={ctaDescription}
          buttonLabel={ctaButtonLabel}
          buttonUrl={ctaButtonUrl}
        />

        {/* Unified Bottom Registration Form + Related Consultancy Services */}
        <div className="grid grid-cols-1 gap-8 pt-2 lg:grid-cols-12">
          <div id="service-enquiry" className="scroll-mt-24 lg:col-span-7">
            <RegistrationForm
              sourcePage={`service:${srv.slug}`}
              defaultService={displayHeading}
              title="Registration Form"
              submitLabel="Submit"
            />
          </div>

          <div className="space-y-6 lg:col-span-5">
            {relatedServices.length > 0 && (
              <div
                style={{ boxShadow: 'var(--svc-shadow-card)' }}
                className="rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-[var(--svc-surface)] p-6"
              >
                <h3 className="font-display text-base font-bold text-[var(--svc-text-heading)]">
                  Related Consultancy Services
                </h3>
                <ul className="mt-4 space-y-2">
                  {relatedServices.map((rel) => (
                    <li key={rel.id}>
                      <Link
                        to={getServiceHref(rel)}
                        className="group flex items-start gap-3 rounded-[var(--svc-radius-inner)] p-2 transition-colors hover:bg-[var(--svc-surface-soft)]"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--svc-radius-control)] bg-[var(--svc-surface-tint)] text-[var(--svc-text-heading)] transition-colors group-hover:bg-[var(--brand-primary)] group-hover:text-white">
                          <ServiceIcon srv={rel} className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold text-[var(--svc-text-heading)] group-hover:text-[var(--brand-primary)]">
                            {rel.title}
                          </span>
                          <span className="block text-[11px] text-slate-500">{rel.category}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                {parentCategory ? (
                  <Link
                    to={getCategoryHref(parentCategory.slug)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-primary)] hover:underline"
                  >
                    <span>More in {parentCategory.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <Link
                    to="/services"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-primary)] hover:underline"
                  >
                    <span>View all services</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            )}

            <div className="flex items-start gap-3 rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-white/90 p-4 text-xs leading-relaxed text-slate-600">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
              <div className="space-y-1">
                <p>{getAdvisoryDisclaimer(srv)}</p>
                {srv.needsContentReview && (
                  <p className="font-medium text-[var(--svc-text-heading)]">
                    Note: Detailed guidelines and criteria for this page are marked for internal content review prior to final sign-off in the Admin CMS.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
