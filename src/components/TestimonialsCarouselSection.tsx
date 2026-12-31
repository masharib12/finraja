import { useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquareQuote, Quote } from 'lucide-react';
import type { TestimonialRecord, TestimonialsSectionConfig } from '../types/cms.ts';
import { safeHref } from '../lib/format.ts';

const DEFAULT_SECTION_CONFIG: TestimonialsSectionConfig = {
  heading: 'What Our Clients Say',
  description:
    'Hear directly from businesses and entrepreneurs who have worked with Finraja for government subsidies, project financing, industrial incentives and business advisory services.',
  ctaLabel: 'Check Your Eligibility',
  ctaUrl: '/#eligibility-checker',
  showCta: true,
};

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'FC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function TestimonialsCarouselSection({
  testimonials,
  config,
}: {
  testimonials: TestimonialRecord[];
  config?: TestimonialsSectionConfig;
}) {
  const sectionHeading = config?.heading?.trim() || DEFAULT_SECTION_CONFIG.heading;
  const sectionDescription = config?.description?.trim() ?? DEFAULT_SECTION_CONFIG.description;
  const ctaLabel = config?.ctaLabel?.trim() || DEFAULT_SECTION_CONFIG.ctaLabel;
  const rawCtaUrl = config?.ctaUrl?.trim() || DEFAULT_SECTION_CONFIG.ctaUrl;
  const showCta = config?.showCta !== false;
  const safeCtaUrl = rawCtaUrl.startsWith('#') ? rawCtaUrl : safeHref(rawCtaUrl, '/#eligibility-checker');
  const isHashOnHome = safeCtaUrl.startsWith('#') || safeCtaUrl.startsWith('/#');
  const isExternalCta = /^https?:\/\//i.test(safeCtaUrl);
  const hashTarget = safeCtaUrl.includes('#') ? `#${safeCtaUrl.split('#')[1]}` : '';
  const items = useMemo(
    () =>
      testimonials.filter((t) => t.isActive && t.isVerified),
    [testimonials],
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (activeIndex >= items.length && items.length > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, items.length]);

  useEffect(() => {
    if (paused || reducedMotion || items.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, items.length]);

  const handleStep = (delta: number) => {
    if (items.length < 2) return;
    setActiveIndex((prev) => (prev + delta + items.length) % items.length);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
    setPaused(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const startY = touchStartYRef.current;
    const endY = e.changedTouches[0]?.clientY ?? null;
    touchStartYRef.current = null;
    setPaused(false);
    if (startY === null || endY === null) return;
    const deltaY = startY - endY;
    if (Math.abs(deltaY) < 36) return;
    // Swiping up advances to the next testimonial (bottom-to-top)
    handleStep(deltaY > 0 ? 1 : -1);
  };

  // Compute cyclic relative slot distance from activeIndex for smooth vertical motion
  const getRelativeSlot = (idx: number, total: number, current: number): number => {
    let diff = idx - current;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  // For 3+ items: display slots -1 (top), 0 (active middle), +1 (bottom), plus entering/exiting cards
  const cardHeight = 148;
  const cardGap = 18;
  const stepY = cardHeight + cardGap;

  // Build looped deck when there are 2–4 items so all 3 visible slots remain populated seamlessly
  const deck = useMemo(() => {
    if (items.length === 0) return [];
    if (items.length === 1) return [{ record: items[0], key: items[0].id, baseIdx: 0 }];
    if (items.length === 2) {
      return [
        { record: items[0], key: `${items[0].id}-a`, baseIdx: 0 },
        { record: items[1], key: `${items[1].id}-b`, baseIdx: 1 },
        { record: items[0], key: `${items[0].id}-c`, baseIdx: 2 },
        { record: items[1], key: `${items[1].id}-d`, baseIdx: 3 },
      ];
    }
    if (items.length === 3) {
      return [
        ...items.map((r, i) => ({ record: r, key: `${r.id}-a`, baseIdx: i })),
        ...items.map((r, i) => ({ record: r, key: `${r.id}-b`, baseIdx: i + 3 })),
      ];
    }
    return items.map((r, i) => ({ record: r, key: r.id, baseIdx: i }));
  }, [items]);

  const deckActive = deck.length > 0 ? activeIndex % deck.length : 0;

  return (
    <section
      id="client-testimonials"
      className="overflow-x-clip border-t border-slate-200 bg-white py-16 lg:py-24"
    >
      <div className="finraja-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN: Testimonial Introduction */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 rounded-full bg-[#FDA608]"
              />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F98DD]">
                Client Testimonials
              </span>
            </div>

            <h2 className="mt-4 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-bold leading-[1.12] tracking-tight text-[#0B214D] text-balance">
              {sectionHeading}
            </h2>

            {sectionDescription && (
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-slate-600">
                {sectionDescription}
              </p>
            )}

            {showCta && ctaLabel && (
              <div className="mt-7 flex flex-wrap items-center gap-4">
                {isHashOnHome ? (
                  <a
                    href={hashTarget || '#eligibility-checker'}
                    onClick={(e) => {
                      const id = (hashTarget || '#eligibility-checker').slice(1);
                      const target = document.getElementById(id);
                      if (target) {
                        e.preventDefault();
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FDA608] px-6 text-sm font-semibold text-[#0B214D] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFC906] whitespace-nowrap"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : isExternalCta ? (
                  <a
                    href={safeCtaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FDA608] px-6 text-sm font-semibold text-[#0B214D] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFC906] whitespace-nowrap"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    to={safeCtaUrl}
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FDA608] px-6 text-sm font-semibold text-[#0B214D] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFC906] whitespace-nowrap"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Layered Animated Vertical Testimonial Cards */}
          <div className="min-w-0 lg:col-span-7">
            {items.length === 0 ? (
              /* Honest Empty State (Zero Fabricated Testimonials) */
              <div className="relative space-y-4">
                <div
                  aria-hidden="true"
                  className="hidden h-16 rounded-xl border border-slate-200/80 bg-[#F4F7FB]/50 sm:ml-10 sm:block"
                >
                  <div className="h-full w-1.5 rounded-l-xl bg-slate-200" />
                </div>

                <div className="relative flex items-start gap-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(11,33,77,0.22)] sm:mr-8 sm:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1.5 bg-[#FDA608]"
                  />
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#0F98DD]/20 bg-[#EBF6FC] text-[#0F98DD]">
                    <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1 pr-6">
                    <h3 className="font-display text-base font-bold text-[#0B214D]">
                      Approved Client Reviews
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      Only verified and published testimonials approved by Finraja clients appear here. Add client reviews, photos, and designations from the Admin Panel to activate the live vertical carousel.
                    </p>
                  </div>
                  <Quote
                    aria-hidden="true"
                    className="h-7 w-7 shrink-0 text-[#0F98DD]/35"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="hidden h-16 rounded-xl border border-slate-200/80 bg-[#F4F7FB]/50 sm:ml-10 sm:block"
                >
                  <div className="h-full w-1.5 rounded-l-xl bg-slate-200" />
                </div>
              </div>
            ) : items.length === 1 ? (
              /* Single Approved Testimonial */
              <div className="py-4">
                <TestimonialCard record={items[0]} active />
              </div>
            ) : (
              /* Animated 3-Card Vertically Layered Carousel (Desktop/Tablet) + Touch Carousel (Mobile) */
              <div
                className="relative select-none"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                aria-roledescription="carousel"
                aria-label="Approved client testimonials"
              >
                {/* Desktop & Tablet: 3 Layered Vertical Cards Moving Bottom-to-Top */}
                <div
                  className="relative hidden overflow-hidden sm:block"
                  style={{ height: `${cardHeight * 3 + cardGap * 2 + 24}px` }}
                >
                  {/* Soft top & bottom fade masks */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-6 bg-gradient-to-b from-white to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-6 bg-gradient-to-t from-white to-transparent"
                  />

                  {deck.map((entry) => {
                    const rel = getRelativeSlot(entry.baseIdx, deck.length, deckActive);
                    const isVisible = rel >= -1 && rel <= 1;
                    const isActive = rel === 0;
                    const centerOffsetY = cardHeight + cardGap + 12;
                    const translateY = centerOffsetY + rel * stepY;
                    const translateX = isActive ? 0 : 40;
                    const opacity = isActive ? 1 : isVisible ? 0.78 : 0;
                    const scale = isActive ? 1 : 0.965;

                    return (
                      <div
                        key={entry.key}
                        aria-hidden={!isVisible}
                        style={{
                          height: `${cardHeight}px`,
                          transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
                          opacity,
                          zIndex: isActive ? 10 : isVisible ? 5 : 1,
                          pointerEvents: isVisible ? 'auto' : 'none',
                          transition: reducedMotion
                            ? 'none'
                            : 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease',
                        }}
                        className="absolute inset-x-0 top-0 pr-0 lg:right-10"
                        onClick={() => {
                          if (!isActive && isVisible) {
                            setActiveIndex(entry.baseIdx);
                          }
                        }}
                      >
                        <TestimonialCard
                          record={entry.record}
                          active={isActive}
                          clickable={!isActive && isVisible}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Mobile: Clean Stacked Card with Smooth Touch Swipe & Active Accent */}
                <div className="sm:hidden">
                  <TestimonialCard record={items[activeIndex % items.length]} active />
                  {items.length > 1 && (
                    <div className="mt-4 flex items-center justify-center gap-2">
                      {items.map((t, idx) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Show testimonial from ${t.authorName}`}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            idx === activeIndex % items.length
                              ? 'w-6 bg-[#FDA608]'
                              : 'w-2 bg-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  record,
  active,
  clickable = false,
}: {
  record: TestimonialRecord;
  active: boolean;
  clickable?: boolean;
}) {
  const imageSrc = record.profileImage ? safeHref(record.profileImage, '') : '';
  const meta = [record.designation, record.company].filter(Boolean).join(', ');

  return (
    <article
      className={`relative flex h-full items-center gap-4 overflow-hidden rounded-xl border bg-white p-5 transition-shadow duration-500 sm:gap-5 sm:p-6 ${
        active
          ? 'border-[#0B214D]/15 shadow-[0_20px_48px_-20px_rgba(11,33,77,0.26)]'
          : 'border-slate-200/90 shadow-[0_8px_24px_-16px_rgba(11,33,77,0.12)]'
      } ${clickable ? 'cursor-pointer hover:border-[#0F98DD]/40' : ''}`}
    >
      {/* Left Vertical Accent Bar */}
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1.5 transition-colors duration-500 ${
          active ? 'bg-[#FDA608]' : 'bg-slate-200'
        }`}
      />

      {/* Circular Client Photo or Clean Initials Avatar */}
      <div className="shrink-0 pl-1">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={record.authorName}
            loading="lazy"
            className={`h-14 w-14 rounded-full object-cover transition-all duration-500 sm:h-16 sm:w-16 ${
              active
                ? 'ring-2 ring-[#FFC906] ring-offset-2'
                : 'ring-1 ring-slate-200 grayscale-[20%]'
            }`}
          />
        ) : (
          <div
            aria-hidden="true"
            className={`flex h-14 w-14 items-center justify-center rounded-full font-display text-sm font-bold transition-all duration-500 sm:h-16 sm:w-16 ${
              active
                ? 'bg-[#0B214D] text-[#FFC906] ring-2 ring-[#FFC906] ring-offset-2'
                : 'bg-[#EBF6FC] text-[#0B214D] ring-1 ring-slate-200'
            }`}
          >
            {getInitials(record.authorName)}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3
              className={`truncate font-display text-sm font-bold sm:text-base ${
                active ? 'text-[#0B214D]' : 'text-slate-700'
              }`}
            >
              {record.authorName}
            </h3>
            {meta && (
              <p className="mt-0.5 truncate text-xs font-medium text-[#0F98DD]">
                {meta}
              </p>
            )}
          </div>

          <Quote
            aria-hidden="true"
            className={`h-6 w-6 shrink-0 transition-colors duration-500 sm:h-7 sm:w-7 ${
              active ? 'fill-[#0F98DD]/15 text-[#0F98DD]' : 'text-slate-200'
            }`}
          />
        </div>

        <p
          className={`mt-2 line-clamp-3 text-xs leading-relaxed sm:text-[13px] ${
            active ? 'text-slate-700' : 'text-slate-500'
          }`}
        >
          {record.quote}
        </p>
      </div>
    </article>
  );
}
