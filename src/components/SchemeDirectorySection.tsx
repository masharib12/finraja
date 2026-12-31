import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { DynamicIcon } from './DynamicIcon.tsx';
import type { SchemeCategory } from '../types/cms.ts';

interface SchemeDirectorySectionProps {
  heading?: string;
  subheading?: string;
  categories: SchemeCategory[];
  totalSchemes?: number;
  previewMode?: boolean;
  onCardClick?: (category: SchemeCategory) => void;
}

const DESKTOP_PAGE_SIZE = 4;

export function SchemeDirectorySection({
  heading,
  subheading,
  categories,
  previewMode = false,
}: SchemeDirectorySectionProps) {
  const activeCategories = useMemo(
    () =>
      [...categories]
        .filter((c) => previewMode || (c.isActive && c.status !== 'inactive'))
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [categories, previewMode],
  );

  const [page, setPage] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(
    () => activeCategories[0]?.id ?? null,
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalPages = Math.max(1, Math.ceil(activeCategories.length / DESKTOP_PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);

  const visibleDesktopCards = useMemo(() => {
    const start = safePage * DESKTOP_PAGE_SIZE;
    return activeCategories.slice(start, start + DESKTOP_PAGE_SIZE);
  }, [activeCategories, safePage]);

  // Show the first card of the initial view expanded so visitors immediately see the reveal affordance;
  // on mouse leave, smoothly restore all cards to balanced normal widths.
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (!hasInteracted && visibleDesktopCards.length > 0 && hoveredId === null) {
      setHoveredId(visibleDesktopCards[1]?.id ?? visibleDesktopCards[0]?.id ?? null);
    }
  }, [safePage, hasInteracted, visibleDesktopCards, hoveredId]);

  useEffect(() => {
    if (!mobileExpandedId && activeCategories.length > 0) {
      setMobileExpandedId(activeCategories[0].id);
    }
  }, [activeCategories, mobileExpandedId]);

  const handlePageChange = (nextPage: number) => {
    const wrapped = (nextPage + totalPages) % totalPages;
    setPage(wrapped);
    setHasInteracted(false);
    setHoveredId(null);
  };

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  // Split heading gracefully so the final phrase takes Royal Plum editorial emphasis
  const renderedHeading = useMemo(() => {
    const text = (heading || 'Explore subsidies by sector & category').trim();
    const byMatch = text.match(/^(.*?\bby)\s+(.+)$/i);
    if (byMatch) {
      return (
        <>
          <span className="text-[#1A1126]">{byMatch[1]} </span>
          <span className="italic text-[#3C245C]">{byMatch[2]}</span>
        </>
      );
    }
    return <span className="text-[#1A1126]">{text}</span>;
  }, [heading]);

  if (activeCategories.length === 0) {
    return null;
  }

  return (
    <section
      id="scheme-directory"
      aria-labelledby="scheme-directory-heading"
      className={`border-y border-[#D4B896]/45 bg-[#FAF8F4] text-[#1A1126] ${
        previewMode ? 'rounded-2xl px-5 py-10 sm:px-8' : 'py-16 sm:py-20 lg:py-24'
      }`}
      style={{ fontFamily: 'var(--font-montserrat)' }}
    >
      <div className={previewMode ? '' : 'finraja-container'}>
        {/* Top Editorial Heading Area */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#866D4B]" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#866D4B]">
                Scheme Directory
              </p>
            </div>
            <h2
              id="scheme-directory-heading"
              className="mt-3 text-[clamp(2.2rem,4vw,3.35rem)] font-semibold leading-[1.06] tracking-tight text-balance"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              {renderedHeading}
            </h2>
            {subheading && (
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#62596A]">
                {subheading}
              </p>
            )}
          </div>

          <div className="flex w-full items-center justify-between gap-5 md:w-auto md:justify-end">
            {/* Desktop Pagination Controls */}
            {totalPages > 1 && (
              <div className="hidden items-center gap-2 lg:flex">
                <button
                  type="button"
                  onClick={() => handlePageChange(safePage - 1)}
                  aria-label="Previous categories"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4B896] bg-white text-[#3C245C] transition-colors duration-300 hover:border-[#3C245C] hover:bg-[#3C245C] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="px-1 text-xs font-medium tabular-nums text-[#62596A]">
                  {safePage + 1} / {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => handlePageChange(safePage + 1)}
                  aria-label="Next categories"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4B896] bg-white text-[#3C245C] transition-colors duration-300 hover:border-[#3C245C] hover:bg-[#3C245C] hover:text-white cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            <Link
              to="/schemes"
              className="group inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em] text-[#3C245C] transition-colors hover:text-[#2A1840] whitespace-nowrap shrink-0"
            >
              <span>Read More</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4B896] bg-[#F1EBE3] text-[#866D4B] transition-all duration-300 group-hover:border-[#3C245C] group-hover:bg-[#3C245C] group-hover:text-white">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
              </span>
            </Link>
          </div>
        </div>

        {/* Desktop Interactive Expandable Horizontal Row (Hover to Expand, 1 active at a time) */}
        <div
          className="mt-10 hidden items-stretch gap-5 lg:flex"
          onMouseLeave={() => {
            setHasInteracted(true);
            setHoveredId(null);
          }}
        >
          {visibleDesktopCards.map((cat, idx) => {
            const globalIndex = safePage * DESKTOP_PAGE_SIZE + idx + 1;
            const isExpanded = hoveredId === cat.id;
            const hasImage = Boolean(cat.image) && !failedImages[cat.id];
            const cardHref = `/schemes?category=${encodeURIComponent(cat.slug)}`;

            return (
              <Link
                key={cat.id}
                to={previewMode ? '#' : cardHref}
                onClick={(e) => {
                  if (previewMode) e.preventDefault();
                }}
                onMouseEnter={() => {
                  setHasInteracted(true);
                  setHoveredId(cat.id);
                }}
                onFocus={() => {
                  setHasInteracted(true);
                  setHoveredId(cat.id);
                }}
                style={{
                  flex: isExpanded ? '2.25 1 0%' : '1 1 0%',
                  transition:
                    'flex-grow 500ms cubic-bezier(0.22, 1, 0.36, 1), background-color 420ms ease, border-color 420ms ease',
                }}
                className={`group relative flex h-[340px] min-w-0 cursor-pointer overflow-hidden rounded-[22px] border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C245C]/40 motion-reduce:transition-none ${
                  isExpanded
                    ? 'border-[#D4B896] bg-[#F1EBE3]'
                    : 'border-[#D4B896]/55 bg-[#F6F1EA] hover:border-[#D4B896]'
                }`}
              >
                {/* Soft subtle decorative parchment arc */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full transition-opacity duration-500 motion-reduce:transition-none ${
                    isExpanded ? 'bg-[#D4B896]/18 opacity-100' : 'bg-[#D4B896]/12 opacity-70'
                  }`}
                />

                {/* Left Text Column */}
                <div className="relative z-10 flex h-full min-w-0 flex-1 flex-col justify-between p-6 xl:p-7">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-medium tabular-nums tracking-[0.14em] text-[#866D4B]">
                        {String(globalIndex).padStart(2, '0')}
                      </span>
                      <span className="h-px w-5 bg-[#D4B896]" aria-hidden="true" />
                    </div>

                    <h3
                      className={`mt-3 text-[1.65rem] font-semibold leading-[1.12] tracking-tight transition-colors duration-300 motion-reduce:transition-none xl:text-[1.8rem] ${
                        isExpanded ? 'text-[#2A1840]' : 'text-[#1A1126]'
                      }`}
                      style={{ fontFamily: 'var(--font-editorial)' }}
                    >
                      {cat.name}
                    </h3>

                    <p
                      className={`mt-3 text-[13px] leading-[1.65] text-[#62596A] transition-opacity duration-300 motion-reduce:transition-none ${
                        isExpanded ? 'line-clamp-4 opacity-100' : 'line-clamp-3 opacity-85'
                      }`}
                    >
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 pt-2">
                    <span
                      className={`text-xs font-medium tracking-[0.06em] transition-colors duration-300 whitespace-nowrap ${
                        isExpanded ? 'text-[#3C245C]' : 'text-[#1A1126]/80'
                      }`}
                    >
                      Read More
                    </span>
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-400 motion-reduce:transition-none ${
                        isExpanded
                          ? 'border-[#866D4B] bg-[#866D4B] text-white'
                          : 'border-[#D4B896]/80 bg-white text-[#866D4B]'
                      }`}
                    >
                      {isExpanded ? (
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 motion-reduce:transition-none" />
                      )}
                    </span>
                  </div>
                </div>

                {/* Right Sliding Photograph Panel (Reveals inside card on hover) */}
                <div
                  style={{
                    width: isExpanded ? '46%' : '0%',
                    paddingTop: isExpanded ? '14px' : '14px',
                    paddingBottom: isExpanded ? '14px' : '14px',
                    paddingRight: isExpanded ? '14px' : '0px',
                    opacity: isExpanded ? 1 : 0,
                    transition:
                      'width 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease, padding-right 500ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="relative z-10 h-full shrink-0 overflow-hidden motion-reduce:transition-none"
                  aria-hidden={!isExpanded}
                >
                  <div
                    className={`relative h-full w-full overflow-hidden rounded-[18px] border border-[#D4B896]/60 bg-[#E9E0D4] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isExpanded ? 'translate-x-0' : 'translate-x-8'
                    }`}
                  >
                    {hasImage ? (
                      <img
                        src={cat.image}
                        alt={cat.name}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(cat.id)}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F1EBE3] via-[#E8DDD0] to-[#3C245C]/15 p-6 text-center">
                        <DynamicIcon name={cat.icon} className="h-10 w-10 text-[#3C245C]/70" />
                        <span className="mt-3 text-xs font-medium text-[#62596A]">{cat.name}</span>
                      </div>
                    )}
                    {/* Soft warm parchment edge vignette for cohesive editorial photo treatment */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1840]/20 via-transparent to-transparent"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Desktop Page Selector Dots + Label */}
        {totalPages > 1 && (
          <div className="mt-6 hidden items-center justify-between lg:flex">
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handlePageChange(i)}
                  aria-label={`Show category group ${i + 1}`}
                  aria-current={i === safePage ? 'true' : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === safePage ? 'w-8 bg-[#3C245C]' : 'w-2.5 bg-[#D4B896] hover:bg-[#866D4B]'
                  }`}
                />
              ))}
            </div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#866D4B]">
              Hover any sector to preview · {activeCategories.length} categories
            </p>
          </div>
        )}

        {/* Mobile & Tablet Tap-to-Expand View (only one card expanded at a time) */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:hidden">
          {activeCategories.map((cat, idx) => {
            const isOpen = mobileExpandedId === cat.id;
            const hasImage = Boolean(cat.image) && !failedImages[cat.id];
            const cardHref = `/schemes?category=${encodeURIComponent(cat.slug)}`;

            return (
              <div
                key={cat.id}
                className={`overflow-hidden rounded-[20px] border transition-colors duration-300 motion-reduce:transition-none ${
                  isOpen
                    ? 'border-[#D4B896] bg-[#F1EBE3]'
                    : 'border-[#D4B896]/55 bg-[#F6F1EA]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setMobileExpandedId(isOpen ? null : cat.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer min-h-[44px]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-medium tabular-nums tracking-[0.14em] text-[#866D4B]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="h-px w-4 bg-[#D4B896]" aria-hidden="true" />
                    </div>
                    <h3
                      className={`mt-1.5 text-[1.55rem] font-semibold leading-[1.14] ${
                        isOpen ? 'text-[#2A1840]' : 'text-[#1A1126]'
                      }`}
                      style={{ fontFamily: 'var(--font-editorial)' }}
                    >
                      {cat.name}
                    </h3>
                  </div>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                      isOpen
                        ? 'border-[#866D4B] bg-[#866D4B] text-white'
                        : 'border-[#D4B896]/80 bg-white text-[#866D4B]'
                    }`}
                  >
                    {isOpen ? (
                      <ArrowRight className="h-4 w-4" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch">
                      <div className="flex flex-1 flex-col justify-between">
                        <p className="text-[13px] leading-[1.65] text-[#62596A]">
                          {cat.description}
                        </p>
                        <Link
                          to={previewMode ? '#' : cardHref}
                          onClick={(e) => {
                            if (previewMode) e.preventDefault();
                          }}
                          className="mt-4 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full bg-[#3C245C] px-5 text-xs font-medium text-white transition-colors hover:bg-[#2A1840]"
                        >
                          <span>Read More</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                      <div className="h-48 w-full overflow-hidden rounded-[16px] border border-[#D4B896]/60 bg-[#E9E0D4] sm:h-40 sm:w-44 sm:shrink-0">
                        {hasImage ? (
                          <img
                            src={cat.image}
                            alt={cat.name}
                            referrerPolicy="no-referrer"
                            onError={() => markImageFailed(cat.id)}
                            className="h-full w-full object-cover object-center"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F1EBE3] to-[#3C245C]/15">
                            <DynamicIcon name={cat.icon} className="h-9 w-9 text-[#3C245C]/70" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
