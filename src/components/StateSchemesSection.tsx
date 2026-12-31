import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import type { SchemeRecord, StateRecord } from '../types/cms.ts';

interface StateSchemesSectionProps {
  heading?: string;
  subheading?: string;
  states: StateRecord[];
  schemes?: SchemeRecord[];
  previewMode?: boolean;
}

const DESKTOP_PAGE_SIZE = 4;

function resolveSchemeCount(st: StateRecord, schemes?: SchemeRecord[]): number {
  if (typeof st.publishedSchemeCount === 'number' && !Number.isNaN(st.publishedSchemeCount)) {
    return st.publishedSchemeCount;
  }
  if (!schemes || schemes.length === 0) return 0;
  const target = st.name.trim().toLowerCase();
  return schemes.filter(
    (s) =>
      s.status === 'published' &&
      s.showInStateDetail !== false &&
      (s.states || []).some((name) => name.trim().toLowerCase() === target),
  ).length;
}

function StateIconMark({ iconUrl, name }: { iconUrl?: string; name: string }) {
  const [failed, setFailed] = useState(false);

  if (iconUrl && !failed) {
    return (
      <img
        src={iconUrl}
        alt={`${name} icon`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-4 w-4 rounded object-contain"
      />
    );
  }

  return <MapPin className="h-3.5 w-3.5" />;
}

function StatePhotoPanel({
  src,
  alt,
  expanded,
}: {
  src: string;
  alt: string;
  expanded: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-[18px] border border-[#D4E2F0] bg-[#0B214D] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        expanded ? 'translate-x-0 opacity-100' : 'translate-x-5 opacity-0'
      }`}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none ${
            expanded ? 'scale-[1.03]' : 'scale-100'
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F4B82] via-[#0B214D] to-[#08183A] p-4 text-center text-white">
          <MapPin className="h-7 w-7 text-[#FFC906]" />
          <span className="mt-2 font-display text-base font-bold">{alt}</span>
        </div>
      )}
      {/* Subtle navy edge scrim to preserve photo clarity while integrating with Finraja branding */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08183A]/35 via-transparent to-[#08183A]/10"
      />
    </div>
  );
}

export function StateSchemesSection({
  heading,
  subheading,
  states,
  schemes,
  previewMode = false,
}: StateSchemesSectionProps) {
  const orderedStates = useMemo(
    () =>
      [...states]
        .filter((st) => (previewMode ? true : st.isPublished !== false))
        .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99)),
    [states, previewMode],
  );

  // Dynamically chunk states into non-overlapping groups with zero duplicate cards
  const desktopGroups = useMemo(() => {
    const groups: Array<Array<{ state: StateRecord; globalIndex: number }>> = [];
    for (let i = 0; i < orderedStates.length; i += DESKTOP_PAGE_SIZE) {
      groups.push(
        orderedStates.slice(i, i + DESKTOP_PAGE_SIZE).map((state, offset) => ({
          state,
          globalIndex: i + offset,
        })),
      );
    }
    return groups;
  }, [orderedStates]);

  const pageCount = Math.max(1, desktopGroups.length);
  const [activePage, setActivePage] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(
    orderedStates[0]?.id ?? null,
  );
  const mobileRailRef = useRef<HTMLDivElement | null>(null);

  const safePage = Math.min(activePage, pageCount - 1);
  const currentGroup = desktopGroups[safePage] ?? [];
  const isPartialGroup = currentGroup.length < DESKTOP_PAGE_SIZE;

  const handlePrev = () => {
    setHoveredId(null);
    setActivePage((prev) => (prev > 0 ? prev - 1 : pageCount - 1));
    if (mobileRailRef.current) {
      mobileRailRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    setHoveredId(null);
    setActivePage((prev) => (prev < pageCount - 1 ? prev + 1 : 0));
    if (mobileRailRef.current) {
      mobileRailRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  const handleDotSelect = (idx: number) => {
    setHoveredId(null);
    setActivePage(idx);
    if (mobileRailRef.current && pageCount > 1) {
      const ratio = idx / (pageCount - 1);
      const maxScroll = mobileRailRef.current.scrollWidth - mobileRailRef.current.clientWidth;
      mobileRailRef.current.scrollTo({ left: maxScroll * ratio, behavior: 'smooth' });
    }
  };

  if (orderedStates.length === 0) return null;

  const resolvedHeading =
    heading?.trim() || 'Explore State Subsidies & Incentives Across India';
  const resolvedSubheading =
    subheading?.trim() ||
    'Discover state-wise government policies, industrial incentives, MSME subsidies, startup support and financial assistance available across India.';

  const renderHeading = (text: string) => {
    const highlight = 'Subsidies & Incentives';
    const idx = text.indexOf(highlight);
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <span className="text-[#0F98DD]">{highlight}</span>
        {text.slice(idx + highlight.length)}
      </>
    );
  };

  return (
    <section
      id="state-government-schemes"
      className={
        previewMode
          ? 'rounded-2xl border border-[#D4E2F0] bg-[#F4F7FB] p-5 sm:p-7'
          : 'border-y border-[#E2EAF2] bg-[#F4F7FB] py-16 lg:py-24'
      }
    >
      <div className={previewMode ? 'w-full' : 'finraja-container'}>
        {/* Section Heading Area */}
        <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-6 rounded-full bg-[#FFC906]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F98DD]">
                State Government Schemes
              </p>
            </div>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-[#0B214D] text-balance">
              {renderHeading(resolvedHeading)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {resolvedSubheading}
            </p>
          </div>

          {!previewMode ? (
            <Link
              to="/state-schemes"
              className="group inline-flex shrink-0 items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B214D] transition-colors hover:text-[#0F98DD] whitespace-nowrap"
            >
              <span>View All States</span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#CBDCEB] bg-white text-[#0B214D] transition-all duration-200 group-hover:border-[#FFC906] group-hover:bg-[#FFC906] group-hover:text-[#0B214D]">
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ) : (
            <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F98DD] whitespace-nowrap">
              Live Homepage Preview
            </span>
          )}
        </div>

        {/* Desktop: Horizontal Expandable Cards Carousel (4 cards at a time) */}
        <div
          className="mt-10 hidden lg:flex lg:items-stretch lg:justify-start lg:gap-4"
          onMouseLeave={() => setHoveredId(null)}
        >
          {currentGroup.map(({ state, globalIndex }) => {
            const isExpanded = hoveredId === state.id;
            const hasExpanded = hoveredId !== null;
            const schemeCount = resolveSchemeCount(state, schemes);
            const displayNumber = String(globalIndex + 1).padStart(2, '0');
            const bgSrc = state.backgroundImage || `/assets/states/${state.slug}.jpg`;

            // Keep partial final group cards at natural proportions instead of stretching across full width
            const flexStyle = isPartialGroup
              ? {
                  width: isExpanded ? '600px' : '305px',
                  maxWidth: '100%',
                  flex: '0 0 auto',
                }
              : {
                  flex: isExpanded ? '2.35 1 0%' : '1 1 0%',
                };

            const cardInner = (
              <>
                {/* Subtle Finraja light-blue ambient accent disc */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full transition-opacity duration-500 motion-reduce:transition-none ${
                    isExpanded ? 'bg-[#0F98DD]/[0.07] opacity-100' : 'bg-[#E6F1FA]/85 opacity-100'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0F98DD] via-[#0B214D] to-[#FFC906] opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
                />

                {/* Left Text Column (stays visible & uncovered on expand) */}
                <div
                  className={`relative z-10 flex h-full min-w-0 flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isExpanded ? 'w-[52%] pr-3' : 'w-full'
                  }`}
                >
                  <div>
                    {/* Top Meta Row: State Number + Location/State Icon + Scheme Count */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ${
                            isExpanded
                              ? 'border-[#FFC906] bg-[#FFC906]/18 text-[#0B214D]'
                              : 'border-[#D4E2F0] bg-[#F2F7FC] text-[#0F98DD]'
                          }`}
                        >
                          <StateIconMark iconUrl={state.iconUrl} name={state.name} />
                        </span>
                        <span className="font-mono text-xs font-semibold tracking-wider text-[#0F98DD] tabular-nums">
                          {displayNumber}
                        </span>
                      </div>
                      <span className="shrink-0 text-[11px] font-semibold text-[#0B214D]/75 tabular-nums whitespace-nowrap">
                        {schemeCount} {schemeCount === 1 ? 'Scheme' : 'Schemes'}
                      </span>
                    </div>

                    {/* State Name */}
                    <h3
                      className={`mt-5 font-display text-[clamp(1.35rem,1.65vw,1.6rem)] font-bold leading-[1.18] tracking-tight text-[#0B214D] transition-colors duration-200 ${
                        hasExpanded && !isExpanded ? 'line-clamp-2' : ''
                      }`}
                    >
                      {state.name}
                    </h3>

                    {/* Short Description */}
                    <p
                      className={`mt-3 text-[13px] leading-[1.58] text-slate-600 transition-opacity duration-300 ${
                        hasExpanded && !isExpanded
                          ? 'line-clamp-2 opacity-80'
                          : isExpanded
                            ? 'line-clamp-4 opacity-100'
                            : 'line-clamp-3 opacity-95'
                      }`}
                    >
                      {state.shortDescription}
                    </p>
                  </div>

                  {/* Bottom-left Circular Arrow + Explore State Policies */}
                  <div className="mt-5 flex items-center gap-3 pt-2">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 motion-reduce:transition-none ${
                        isExpanded
                          ? 'border-[#FFC906] bg-[#FFC906] text-[#0B214D] shadow-[0_6px_16px_rgba(255,201,6,0.38)]'
                          : 'border-[#CBDCEB] bg-[#F2F7FC] text-[#0B214D]'
                      }`}
                    >
                      <ArrowRight
                        className={`h-4 w-4 transition-transform duration-300 motion-reduce:transition-none ${
                          isExpanded ? 'translate-x-0.5' : ''
                        }`}
                      />
                    </span>
                    <span
                      className={`text-xs font-semibold transition-colors duration-300 whitespace-nowrap ${
                        isExpanded ? 'text-[#0B214D]' : 'text-[#0F98DD]'
                      }`}
                    >
                      Explore State Policies
                    </span>
                  </div>
                </div>

                {/* Right State Photograph Panel (slides in smoothly from right on hover) */}
                <div
                  className={`relative z-10 h-full overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isExpanded
                      ? 'ml-3 w-[48%] opacity-100'
                      : 'ml-0 w-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <StatePhotoPanel
                    src={bgSrc}
                    alt={`${state.name} infrastructure and landscape`}
                    expanded={isExpanded}
                  />
                </div>
              </>
            );

            const cardClass = `group relative flex h-[340px] min-w-0 overflow-hidden rounded-[24px] border p-6 text-left transition-[flex-grow,width,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              isExpanded
                ? 'border-[#0F98DD]/65 bg-white shadow-[0_22px_48px_-24px_rgba(11,33,77,0.28)]'
                : 'border-[#D5E3F0] bg-white/90 hover:border-[#0F98DD]/55'
            }`;

            if (previewMode) {
              return (
                <div
                  key={state.id}
                  tabIndex={0}
                  onMouseEnter={() => setHoveredId(state.id)}
                  onFocus={() => setHoveredId(state.id)}
                  onBlur={() => setHoveredId(null)}
                  style={flexStyle}
                  className={`${cardClass} cursor-default`}
                >
                  {cardInner}
                </div>
              );
            }

            return (
              <Link
                key={state.id}
                to={`/state-schemes/${state.slug}`}
                onMouseEnter={() => setHoveredId(state.id)}
                onFocus={() => setHoveredId(state.id)}
                onBlur={() => setHoveredId(null)}
                style={flexStyle}
                className={`${cardClass} cursor-pointer`}
              >
                {cardInner}
              </Link>
            );
          })}
        </div>

        {/* Tablet & Mobile: Horizontal Swipeable Carousel with Tap-to-Expand */}
        <div
          ref={mobileRailRef}
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {orderedStates.map((state, idx) => {
            const isExpanded = mobileExpandedId === state.id;
            const schemeCount = resolveSchemeCount(state, schemes);
            const displayNumber = String(idx + 1).padStart(2, '0');
            const bgSrc = state.backgroundImage || `/assets/states/${state.slug}.jpg`;

            return (
              <article
                key={state.id}
                onClick={() => setMobileExpandedId(isExpanded ? null : state.id)}
                className={`relative flex shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[22px] border p-5 transition-all duration-300 motion-reduce:transition-none ${
                  isExpanded
                    ? 'w-[86vw] max-w-[390px] border-[#0F98DD]/65 bg-white shadow-[0_16px_32px_-20px_rgba(11,33,77,0.24)] sm:w-[46vw]'
                    : 'w-[74vw] max-w-[300px] border-[#D5E3F0] bg-white/95 sm:w-[42vw]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                          isExpanded
                            ? 'border-[#FFC906] bg-[#FFC906]/20 text-[#0B214D]'
                            : 'border-[#D4E2F0] bg-[#F2F7FC] text-[#0F98DD]'
                        }`}
                      >
                        <StateIconMark iconUrl={state.iconUrl} name={state.name} />
                      </span>
                      <span className="font-mono text-xs font-semibold tracking-wider text-[#0F98DD] tabular-nums">
                        {displayNumber}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#0B214D]/75 tabular-nums whitespace-nowrap">
                      {schemeCount} {schemeCount === 1 ? 'Scheme' : 'Schemes'}
                    </span>
                  </div>

                  {/* State Photograph visible when card is tapped/expanded on mobile & tablet */}
                  <div
                    className={`overflow-hidden transition-all duration-300 motion-reduce:transition-none ${
                      isExpanded ? 'mt-3.5 h-36 opacity-100' : 'mt-0 h-0 opacity-0'
                    }`}
                  >
                    <StatePhotoPanel
                      src={bgSrc}
                      alt={`${state.name} infrastructure and landscape`}
                      expanded={isExpanded}
                    />
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#0B214D]">
                    {state.name}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-slate-600">
                    {state.shortDescription}
                  </p>
                </div>

                {/* Bottom-left circular arrow + Explore State Policies */}
                <div className="mt-5 flex items-center gap-3 pt-1">
                  {previewMode ? (
                    <>
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                          isExpanded
                            ? 'border-[#FFC906] bg-[#FFC906] text-[#0B214D]'
                            : 'border-[#CBDCEB] bg-[#F2F7FC] text-[#0B214D]'
                        }`}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-semibold text-[#0B214D] whitespace-nowrap">
                        Explore State Policies
                      </span>
                    </>
                  ) : (
                    <Link
                      to={`/state-schemes/${state.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-3 text-xs font-semibold text-[#0B214D] transition-colors hover:text-[#0F98DD] whitespace-nowrap"
                    >
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isExpanded
                            ? 'border-[#FFC906] bg-[#FFC906] text-[#0B214D]'
                            : 'border-[#CBDCEB] bg-[#F2F7FC] text-[#0B214D]'
                        }`}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                      <span>Explore State Policies</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Exact Carousel Navigation Row: Arrows BELOW-LEFT, Pagination Dots BELOW-RIGHT */}
        <div className="mt-8 flex items-center justify-between gap-4">
          {/* Bottom-Left: Previous & Next Circular Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous state group"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CBDCEB] bg-white text-[#0B214D] shadow-xs transition-all duration-200 hover:border-[#FFC906] hover:bg-[#FFC906] hover:text-[#0B214D] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next state group"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CBDCEB] bg-white text-[#0B214D] shadow-xs transition-all duration-200 hover:border-[#FFC906] hover:bg-[#FFC906] hover:text-[#0B214D] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Bottom-Right: Pagination Dots ONLY (Active = short blue horizontal bar, Inactive = muted circles) */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Carousel pages">
            {desktopGroups.map((_, idx) => {
              const isActive = idx === safePage;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show carousel group ${idx + 1}`}
                  onClick={() => handleDotSelect(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none cursor-pointer ${
                    isActive
                      ? 'w-8 bg-[#0F98DD]'
                      : 'w-2 bg-[#C8D7E6] hover:bg-[#0F98DD]/60'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
