import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { DynamicIcon } from './DynamicIcon.tsx';
import type { ServiceRecord } from '../types/cms.ts';

const FALLBACK_ICON_CYCLE = [
  'Landmark',
  'TrendingUp',
  'BarChart3',
  'Building2',
  'Scale',
  'FileCheck2',
  'Briefcase',
  'ShieldCheck',
  'Calculator',
  'Factory',
];

const DURATION_MS = 650;
const DECK_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

function getRelativeOffset(index: number, activeIndex: number, total: number): number {
  if (total <= 1) return 0;
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function ServicesCarousel({ services }: { services: ServiceRecord[] }) {
  const activeServices = useMemo(
    () => services.filter((srv) => srv.isActive !== false),
    [services],
  );
  const total = activeServices.length;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [viewportWidth, setViewportWidth] = useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1280,
  );

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setViewportWidth(containerRef.current.clientWidth);
      } else {
        setViewportWidth(window.innerWidth);
      }
    };
    updateWidth();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateWidth) : null;
    if (ro && containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', updateWidth, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [incomingIdx, setIncomingIdx] = useState<number | null>(null);
  const [outgoingIdx, setOutgoingIdx] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const lockRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);

  // Safely clamp index if Admin edits service list dynamically
  useEffect(() => {
    if (total === 0) {
      setActiveIndex(0);
    } else if (activeIndex >= total) {
      setActiveIndex(0);
    }
  }, [total, activeIndex]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const transitionTo = useCallback(
    (nextIdx: number) => {
      if (total <= 1 || lockRef.current) return;
      const wrappedNext = ((nextIdx % total) + total) % total;
      if (wrappedNext === activeIndex) return;

      lockRef.current = true;
      setOutgoingIdx(activeIndex);
      setIncomingIdx(wrappedNext);
      setActiveIndex(wrappedNext);

      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        lockRef.current = false;
        setIncomingIdx(null);
        setOutgoingIdx(null);
      }, DURATION_MS + 40);
    },
    [total, activeIndex],
  );

  const goNext = useCallback(() => transitionTo(activeIndex + 1), [activeIndex, transitionTo]);
  const goPrev = useCallback(() => transitionTo(activeIndex - 1), [activeIndex, transitionTo]);

  // Single-line horizontal geometry across desktop, tablet, and mobile
  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;

  const cardWidth = isMobile
    ? Math.max(264, Math.min(340, viewportWidth - 8))
    : isTablet
      ? Math.max(310, Math.min(360, Math.round(viewportWidth * 0.48)))
      : Math.max(350, Math.min(410, Math.round(viewportWidth * 0.34)));

  // Active card sits cleanly left of center on desktop/tablet so background cards fan horizontally in one line behind/right
  const activeAnchorX = isMobile
    ? 0
    : isTablet
      ? -Math.round(viewportWidth * 0.21)
      : -Math.round(viewportWidth * 0.28);

  // Horizontal step between overlapping cards (same horizontal line, slight overlap behind active card)
  const stepDesktop = Math.round(cardWidth * 0.78);
  const stepTablet = Math.round(cardWidth * 0.76);
  const step = isMobile ? cardWidth + 24 : isTablet ? stepTablet : stepDesktop;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (total <= 1 || lockRef.current) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointerStartXRef.current = e.clientX;
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    if (Math.abs(e.clientX - pointerStartXRef.current) > 10) {
      didDragRef.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const dx = e.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;
    if (Math.abs(dx) >= 44) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  if (total === 0) {
    return (
      <div className="mt-10 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 p-10 text-center text-sm text-slate-600">
        Services are currently being updated in the Admin CMS.
      </div>
    );
  }

  return (
    <div
      className="mt-10 select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Finraja advisory services"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Single-Line Horizontal Overlapping Card Stage */}
      <div
        ref={containerRef}
        className="relative flex w-full items-center justify-center overflow-hidden py-4 touch-pan-y cursor-grab active:cursor-grabbing"
        style={{ minHeight: isMobile ? 326 : 340 }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartXRef.current = null;
        }}
      >
        {activeServices.map((srv, idx) => {
          const offset = getRelativeOffset(idx, activeIndex, total);
          const isActive = offset === 0;
          const isIncoming = idx === incomingIdx;
          const isOutgoing = idx === outgoingIdx;

          // Keep all cards strictly aligned along the same horizontal center line (translateY = 0, rotate = 0)
          let tx = activeAnchorX;
          let scale = 1;
          let opacity = 1;
          let zIndex = 30;
          let pointerEvents: 'auto' | 'none' = 'auto';

          if (offset === 0) {
            tx = activeAnchorX;
            scale = 1;
            opacity = 1;
            zIndex = isIncoming ? 50 : 40;
          } else if (offset === 1) {
            tx = activeAnchorX + step;
            scale = isMobile ? 0.96 : 0.94;
            opacity = isMobile ? 0 : 0.68;
            zIndex = isOutgoing ? 28 : 26;
            pointerEvents = isMobile ? 'none' : 'auto';
          } else if (offset === 2) {
            tx = activeAnchorX + step * 2;
            scale = 0.92;
            opacity = isMobile ? 0 : isTablet ? 0.4 : 0.56;
            zIndex = 20;
            pointerEvents = isMobile ? 'none' : 'auto';
          } else if (offset === 3) {
            tx = activeAnchorX + step * 3;
            scale = 0.9;
            opacity = isMobile || isTablet ? 0 : 0.36;
            zIndex = 12;
            pointerEvents = 'none';
          } else if (offset === -1) {
            tx = isMobile ? -step : activeAnchorX - Math.round(cardWidth * 0.24);
            scale = isMobile ? 0.96 : 0.93;
            opacity = isMobile ? 0 : 0.32;
            zIndex = isOutgoing ? 22 : 18;
            pointerEvents = 'none';
          } else {
            tx = activeAnchorX + (offset > 0 ? step * 4 : -step);
            scale = 0.9;
            opacity = 0;
            zIndex = 1;
            pointerEvents = 'none';
          }

          if (!isActive && hoveredIdx === idx && !isIncoming && !isOutgoing && pointerEvents === 'auto') {
            zIndex = 34;
            opacity = Math.min(0.92, opacity + 0.16);
          }

          const resolvedIcon =
            srv.icon?.trim() || FALLBACK_ICON_CYCLE[idx % FALLBACK_ICON_CYCLE.length];

          return (
            <div
              key={srv.id}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx((cur) => (cur === idx ? null : cur))}
              style={{
                width: cardWidth,
                zIndex,
                opacity,
                pointerEvents,
                transform: `translate3d(${tx}px, 0, 0) scale(${scale})`,
                transition: `transform ${DURATION_MS}ms ${DECK_EASING}, opacity ${DURATION_MS}ms ${DECK_EASING}, z-index 0ms`,
              }}
              aria-hidden={!isActive}
              className="absolute will-change-transform"
            >
              <Link
                to={`/services/${srv.slug}`}
                tabIndex={isActive ? 0 : -1}
                draggable={false}
                onClick={(e) => {
                  if (didDragRef.current) {
                    e.preventDefault();
                    didDragRef.current = false;
                    return;
                  }
                  if (!isActive) {
                    e.preventDefault();
                    transitionTo(idx);
                  }
                }}
                className={`group flex min-h-[296px] flex-col overflow-hidden rounded-xl border p-6 transition-all duration-300 ease-out ${
                  isActive
                    ? 'border-[#0B214D] bg-[#0B214D] text-white shadow-[0_24px_56px_-18px_rgba(11,33,77,0.45)] hover:border-[#0F98DD] hover:bg-[#0F356E] hover:shadow-[0_28px_64px_-14px_rgba(15,152,221,0.34)]'
                    : 'border-slate-200 bg-[#F4F7FB] text-slate-700 shadow-sm hover:border-[#0F98DD]/45 hover:bg-white'
                }`}
              >
                {srv.bannerImage ? (
                  <div className="-mx-6 -mt-6 mb-4 h-28 overflow-hidden border-b border-white/10">
                    <img
                      src={srv.bannerImage}
                      alt={srv.title}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : null}

                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'bg-[#FFC906] text-[#0B214D] group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-[#0F98DD] group-hover:text-white'
                        : 'bg-[#0B214D]/10 text-[#0B214D] group-hover:bg-[#0B214D] group-hover:text-[#FFC906]'
                    }`}
                  >
                    <DynamicIcon
                      name={resolvedIcon}
                      className="h-5 w-5 transition-transform duration-300"
                    />
                  </span>
                  {srv.category && (
                    <span
                      className={`text-[11px] font-semibold transition-colors duration-300 ${
                        isActive ? 'text-[#7DD3FC]' : 'text-[#0F98DD]'
                      }`}
                    >
                      {srv.category}
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-5 font-display text-lg font-semibold leading-snug transition-colors duration-300 sm:text-xl ${
                    isActive ? 'text-white' : 'text-[#0B214D]'
                  }`}
                >
                  {srv.title}
                </h3>

                <p
                  className={`mt-2.5 flex-1 text-sm leading-relaxed line-clamp-3 transition-colors duration-300 ${
                    isActive ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {srv.shortDescription}
                </p>

                <div
                  className={`mt-5 flex items-center justify-between border-t pt-4 transition-colors duration-300 ${
                    isActive ? 'border-white/15' : 'border-slate-200/80'
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors duration-300 ${
                      isActive
                        ? 'text-[#FFC906] group-hover:text-white'
                        : 'text-[#0B214D]'
                    }`}
                  >
                    <span>Explore service</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  <span
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-8 bg-[#FDA608] group-hover:w-10 group-hover:bg-[#FFC906]'
                        : 'w-4 bg-slate-300'
                    }`}
                  />
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Bottom Navigation Row: Arrows on Left, Pagination Dots on Right (Zero Numbers) */}
      {total > 1 && (
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous service"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B214D] shadow-sm transition-all duration-200 hover:border-[#0B214D] hover:bg-[#0B214D] hover:text-white active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#0F98DD] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next service"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B214D] shadow-sm transition-all duration-200 hover:border-[#0F98DD] hover:bg-[#0F98DD] hover:text-white active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#0F98DD] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-2" role="tablist" aria-label="Service pagination">
            {activeServices.map((srv, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Show ${srv.title}`}
                  onClick={() => transitionTo(idx)}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
                    selected
                      ? 'h-2.5 w-6 bg-[#0F98DD]'
                      : 'h-2 w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
