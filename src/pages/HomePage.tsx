import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ExternalLink,
  Star,
} from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import { EligibilityChecker } from '../components/EligibilityChecker.tsx';
import { HeroSearchBar } from '../components/HeroSearchBar.tsx';
import { EnquiryForm } from '../components/EnquiryForm.tsx';
import { BenefitStackChart } from '../components/BenefitStackChart.tsx';
import { ResultsInNumbers } from '../components/ResultsInNumbers.tsx';
import { ServicesCarousel } from '../components/ServicesCarousel.tsx';
import { StrategicApproach } from '../components/StrategicApproach.tsx';
import { StateSchemesSection } from '../components/StateSchemesSection.tsx';
import { LatestArticlesSection } from '../components/LatestArticlesSection.tsx';
import { TestimonialsCarouselSection } from '../components/TestimonialsCarouselSection.tsx';
import { FadeInRight, RevealLTR, StaggerItemLTR, StaggerLTR } from '../components/MotionPrimitives.tsx';
import { safeHref } from '../lib/format.ts';

export function HomePage() {
  const { data } = useCms();
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const homepage = data?.homepage;
  const settings = data?.settings;
  const services = data?.services ?? [];
  const schemes = data?.schemes ?? [];
  const states = data?.states ?? [];
  const blogs = data?.blogs ?? [];
  const caseStudies = data?.caseStudies ?? [];
  const testimonials = data?.testimonials ?? [];
  const faqs = data?.faqs ?? [];
  const homepageStats = data?.homepageStatistics ?? [];

  const orderedSections = useMemo(
    () =>
      [...(homepage?.sections ?? [])]
        .filter((s) => s.isEnabled)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [homepage?.sections],
  );

  if (!homepage || !settings) return null;

  const renderSection = (sectionKey: string) => {
    const sec = homepage.sections.find((s) => s.key === sectionKey);
    switch (sectionKey) {
      case 'hero': {
        const heroTitleText = homepage.heroTitle || 'From idea to launch, claim every eligible incentive.';
        const accentPhrase = 'every eligible incentive';
        const accentIdx = heroTitleText.toLowerCase().indexOf(accentPhrase);
        const hasRealGoogleUrl = Boolean(
          settings.googleProfileUrl && /google\.|g\.page|goo\.gl/i.test(settings.googleProfileUrl),
        );
        const googleReviewHref = hasRealGoogleUrl ? safeHref(settings.googleProfileUrl, '') : '';

        const ratingBadgeContent = (
          <>
            <span className="inline-flex items-center gap-0.5" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star
                  key={idx}
                  className="h-3 w-3 fill-[#FFC906] text-[#FFC906]"
                />
              ))}
            </span>
            <span className="text-[11px] font-bold text-white tabular-nums">5.0</span>
            <span className="h-2.5 w-px bg-white/25" aria-hidden="true" />
            <span className="text-[11px] font-medium text-slate-200 whitespace-nowrap">
              201 Google reviews
            </span>
            {googleReviewHref && (
              <ExternalLink className="h-3 w-3 shrink-0 text-[#FFC906]" aria-hidden="true" />
            )}
          </>
        );

        return (
          <section
            key="hero"
            className="relative overflow-hidden bg-gradient-to-br from-[#08183A] via-[#0B214D] to-[#0F4B82] text-white"
          >
            <div className="bg-finraja-grid absolute inset-0 opacity-60" aria-hidden="true" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#0F98DD]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-[#FFC906]/8 blur-3xl"
            />

            <div className="finraja-container relative py-10 md:py-14 lg:py-16">
              {/* Single Horizontal Row: 45% Left Introduction / 55% Right Eligibility Checker */}
              <div className="grid grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:gap-10 xl:gap-12">
                {/* LEFT COLUMN (45%): Business Introduction */}
                <RevealLTR immediate className="flex flex-col justify-center">
                  {/* Eyebrow */}
                  <div className="flex items-center gap-2.5">
                    <span className="h-[2px] w-6 shrink-0 rounded-full bg-[#FFC906]" aria-hidden="true" />
                    <p className="text-xs font-semibold tracking-wide text-[#FFC906]">
                      Government Subsidies · Project Finance · Corporate Advisory · Nagpur
                    </p>
                  </div>

                  {/* Main Heading (H1) */}
                  <h1 className="mt-3.5 font-display text-[clamp(2rem,3.4vw,3.1rem)] font-bold leading-[1.09] tracking-tight text-white text-balance">
                    {accentIdx !== -1 ? (
                      <>
                        {heroTitleText.slice(0, accentIdx)}
                        <span className="text-[#FFC906]">
                          {heroTitleText.slice(accentIdx, accentIdx + accentPhrase.length)}
                        </span>
                        {heroTitleText.slice(accentIdx + accentPhrase.length)}
                      </>
                    ) : (
                      heroTitleText
                    )}
                  </h1>

                  {/* Subtitle (H3) & Compact Google Rating Pill */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-2.5">
                    <h3 className="font-display text-[17px] font-semibold leading-snug tracking-tight text-white sm:text-lg">
                      Your Business Needs{' '}
                      <span className="text-[#FFC906]">Our Great Results</span>
                    </h3>

                    {googleReviewHref ? (
                      <a
                        href={googleReviewHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Rated 5.0 out of 5 from 201 Google reviews"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm transition-colors hover:border-[#FFC906]/60 hover:bg-white/15"
                      >
                        {ratingBadgeContent}
                      </a>
                    ) : (
                      <div
                        aria-label="Rated 5.0 out of 5 from 201 Google reviews"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm"
                      >
                        {ratingBadgeContent}
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <p className="mt-3.5 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                    Finraja Consultancy Private Limited advises MSMEs, manufacturing units, agri-enterprises, and exporters on central and state government schemes, DPR preparation, project financing, industrial incentives, and end-to-end compliance.
                  </p>

                  {/* Full-width Search Bar */}
                  <div className="mt-5 w-full">
                    <HeroSearchBar />
                  </div>

                  {/* CTA Buttons */}
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href="#eligibility-checker"
                      className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FDA608] px-5 text-sm font-semibold text-[#0B214D] shadow-sm transition-colors hover:bg-[#FFC906] whitespace-nowrap"
                    >
                      <span>Check Your Eligibility</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </a>
                    <Link
                      to="/schemes"
                      className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:border-[#FFC906]/70 hover:bg-white/10 whitespace-nowrap"
                    >
                      <span>Explore Schemes</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#FFC906]" />
                    </Link>
                  </div>

                  {/* Compact Trust Indicators */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/12 pt-4 text-xs text-slate-200">
                    {[
                      'Led by CA Anand Daga & CS Rachana Daga',
                      'Central & state subsidy advisory',
                      'Registered office in Dhantoli, Nagpur',
                    ].map((item) => (
                      <span key={item} className="inline-flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#FFC906]" aria-hidden="true" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </RevealLTR>

                {/* RIGHT COLUMN (55%): Eligibility Checker */}
                <FadeInRight immediate className="w-full">
                  <EligibilityChecker />
                </FadeInRight>
              </div>
            </div>
          </section>
        );
      }

      case 'stats':
        return <ResultsInNumbers key="stats" stats={homepageStats} />;

      case 'updates':
        return null;

      case 'services':
        return (
          <section key="services" className="bg-white py-16 lg:py-20">
            <div className="finraja-container">
              <RevealLTR className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold text-[#0F98DD]">Core Capabilities</p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                    {sec?.heading || 'Full-spectrum business & subsidy advisory'}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                    {sec?.subheading}
                  </p>
                </div>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B214D] hover:text-[#0F98DD] whitespace-nowrap"
                >
                  View all services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </RevealLTR>

              <ServicesCarousel services={services} />
            </div>
          </section>
        );

      case 'categories':
        return null;

      case 'states':
        return (
          <StateSchemesSection
            key="states"
            heading={sec?.heading}
            subheading={sec?.subheading}
            states={states}
            schemes={schemes}
          />
        );

      case 'roadmap':
        return (
          <StrategicApproach
            key="roadmap"
            heading={sec?.heading}
            subheading={sec?.subheading}
            stages={homepage.processStages}
            tracker={homepage.applicationTracker}
          />
        );

      case 'benefit':
        return (
          <section key="benefit" className="border-b border-slate-200 bg-[#F4F7FB] py-16 lg:py-20">
            <div className="finraja-container">
              <RevealLTR>
                <BenefitStackChart example={homepage.benefitExample} />
              </RevealLTR>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6">
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    Model your own loan & interest subsidy scenario
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Explore our EMI Calculator, Before & After Interest Subsidy comparison, and Maharashtra estimator.
                  </p>
                </div>
                <Link
                  to="/calculators"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0B214D] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#0C7FB8] whitespace-nowrap"
                >
                  Open Calculators
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        );

      case 'results':
        return (
          <div key="results">
            <section className="bg-white py-16 lg:py-20">
              <div className="finraja-container">
              <RevealLTR className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold text-[#0F98DD]">Why Choose Finraja & Results</p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                    {sec?.heading || 'Client outcomes & approved case studies'}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-slate-600">{sec?.subheading}</p>
                </div>
                <Link
                  to="/success-stories"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B214D] hover:text-[#0F98DD] whitespace-nowrap"
                >
                  View Success Stories
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </RevealLTR>

              {/* Why Choose Finraja grid */}
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {homepage.whyChooseItems.map((item, i) => (
                  <div key={item.title} className="rounded-xl border border-slate-200 bg-[#F4F7FB]/60 p-5">
                    <span className="font-mono text-xs text-[#0F98DD]">0{i + 1}</span>
                    <h3 className="mt-2 font-display text-base font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
                  </div>
                ))}
              </div>

              {/* Verified Case Studies / Testimonials (Zero fake entries!) */}
              <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8">
                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      Published Client Results Table
                    </h3>
                    <span className="text-xs text-slate-500">Consent-verified only</span>
                  </div>
                  {caseStudies.length === 0 ? (
                    <div className="py-8 text-center">
                      <p className="text-sm font-medium text-slate-800">
                        No client-approved case studies published yet.
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Finraja only publishes verifiable engagements after explicit client consent. Manage entries in the Admin Panel.
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="mt-2 w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 text-xs text-slate-500">
                            <th className="py-2 pr-4 font-medium">Project</th>
                            <th className="py-2 pr-4 font-medium">Sector</th>
                            <th className="py-2 pr-4 font-medium">Scheme</th>
                            <th className="py-2 font-medium text-right">Sanctioned</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {caseStudies.map((cs) => (
                            <tr key={cs.id}>
                              <td className="py-3 pr-4 font-medium text-slate-900">{cs.title}</td>
                              <td className="py-3 pr-4 text-slate-600">{cs.industry}</td>
                              <td className="py-3 pr-4 text-slate-600">{cs.schemeName}</td>
                              <td className="py-3 text-right font-mono tabular-nums text-slate-900">{cs.sanctionedAmount}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-6 lg:col-span-4">
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    Verified Reviews
                  </h3>
                  {testimonials.length === 0 ? (
                    <div className="mt-4">
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Verified Google reviews and client-approved testimonials will appear here once published via the Admin Panel.
                      </p>
                      <a
                        href={safeHref(settings.googleProfileUrl, 'https://finraja.com/')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B214D] hover:text-[#0F98DD]"
                      >
                        {settings.googleRatingLabel || 'Verify on Google'}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-4">
                      {testimonials.slice(0, 2).map((t) => (
                        <blockquote key={t.id} className="text-sm text-slate-700">
                          <p>“{t.quote}”</p>
                          <footer className="mt-1.5 text-xs font-medium text-slate-500">
                            {t.authorName} · {t.company}
                          </footer>
                        </blockquote>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            </section>
            <TestimonialsCarouselSection
              testimonials={testimonials}
              config={homepage.testimonialsSection}
            />
          </div>
        );

      case 'blogs':
        return (
          <LatestArticlesSection
            key="blogs"
            heading={sec?.heading}
            subheading={sec?.subheading}
            fallbackBlogs={blogs}
            version={data?.version}
          />
        );

      case 'faq':
        return (
          <section key="faq" className="overflow-x-clip border-t border-slate-200 bg-white py-16 lg:py-20">
            <div className="finraja-container">
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-6">
                  <RevealLTR>
                    <p className="text-xs font-semibold text-[#0F98DD]">Frequently Asked Questions</p>
                    <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                      {sec?.heading || 'Questions & direct consultation request'}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">{sec?.subheading}</p>
                  </RevealLTR>
                  <div className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#F4F7FB]/40">
                    {faqs.map((faq) => {
                      const isOpen = openFaqId === faq.id;
                      return (
                        <div key={faq.id}>
                          <button
                            type="button"
                            onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 hover:bg-[#F4F7FB] cursor-pointer"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <FadeInRight className="min-w-0 lg:col-span-6">
                  <EnquiryForm
                    sourcePage="homepage"
                    title="Request a Finraja Consultation"
                    submitLabel="Request Eligibility Review"
                  />
                </FadeInRight>
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return <>{orderedSections.map((sec) => renderSection(sec.key))}</>;
}
