import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import type { HomepageStatistic } from '../types/cms.ts';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function parseAnimatedValue(raw: string): {
  prefix: string;
  target: number | null;
  decimals: number;
  suffix: string;
  useGrouping: boolean;
} {
  // Keep "Since 2016" style year strings crisp without counting from 0
  if (/^since\s+\d{4}$/i.test(raw.trim())) {
    return { prefix: '', target: null, decimals: 0, suffix: raw, useGrouping: false };
  }
  const match = raw.match(/^([^0-9]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
  if (!match) {
    return { prefix: '', target: null, decimals: 0, suffix: raw, useGrouping: false };
  }
  const prefix = match[1] || '';
  const numStr = match[2];
  const suffix = match[3] || '';
  const cleanNum = numStr.replace(/,/g, '');
  const target = Number(cleanNum);
  const decIdx = cleanNum.indexOf('.');
  const decimals = decIdx === -1 ? 0 : cleanNum.length - decIdx - 1;
  return {
    prefix,
    target: Number.isFinite(target) ? target : null,
    decimals,
    suffix,
    useGrouping: numStr.includes(','),
  };
}

function AnimatedStatValue({ value, previewMode }: { value: string; previewMode?: boolean }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();

  const parsed = useMemo(() => parseAnimatedValue(value), [value]);
  const [display, setDisplay] = useState<string>(value || 'Add Value');

  useEffect(() => {
    if (!value.trim()) {
      setDisplay('Add Value');
      return;
    }
    if (previewMode || shouldReduceMotion || parsed.target === null || !inView) {
      setDisplay(value);
      return;
    }

    const duration = 850;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = parsed.target! * eased;
      const formatted = parsed.useGrouping
        ? new Intl.NumberFormat('en-IN', {
            minimumFractionDigits: parsed.decimals,
            maximumFractionDigits: parsed.decimals,
          }).format(parsed.decimals === 0 ? Math.round(current) : current)
        : parsed.decimals === 0
          ? String(Math.round(current))
          : current.toFixed(parsed.decimals);
      setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, parsed, inView, shouldReduceMotion, previewMode]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

export function ResultsInNumbers({
  stats,
  previewMode = false,
}: {
  stats: HomepageStatistic[];
  previewMode?: boolean;
}) {
  const ordered = useMemo(
    () => [...stats].sort((a, b) => a.sortOrder - b.sortOrder),
    [stats],
  );

  // On the live site, render only enabled, verified, non-empty cards from MySQL.
  const visibleCards = previewMode
    ? ordered
    : ordered.filter((s) => s.isEnabled && s.isVerified && s.value.trim().length > 0);

  if (!previewMode && visibleCards.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Key Statistics"
      className={`relative overflow-hidden bg-gradient-to-br from-[#071B36] via-[#0B2B4C] to-[#0E3F5E] text-white ${
        previewMode ? 'rounded-2xl p-6 sm:p-8' : 'py-12 sm:py-16 lg:py-20'
      }`}
    >
      {/* Subtle dotted pattern backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: 'radial-gradient(rgba(148, 197, 232, 0.28) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#0F98DD]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#0F98DD]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className={`relative ${previewMode ? '' : 'finraja-container'}`}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {visibleCards.map((card, idx) => {
            const hasValue = card.value.trim().length > 0;
            const caption = card.description?.trim() || card.label;
            const isDraftPreview = previewMode && (!card.isVerified || !card.isEnabled || !hasValue);
            return (
              <motion.div
                key={card.id}
                initial={previewMode ? false : { opacity: 0, y: 16 }}
                whileInView={previewMode ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.07, ease: EASE_OUT }}
                className={`flex h-full min-h-[132px] flex-col justify-center rounded-2xl border px-6 py-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 lg:px-7 lg:py-7 ${
                  isDraftPreview
                    ? 'border-dashed border-[#FFC906]/50 bg-[#143D66]/45'
                    : 'border-white/15 bg-[#15426B]/60 hover:border-[#0F98DD]/60 hover:bg-[#194E7D]/70'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p
                    className={`font-display text-3xl font-bold leading-tight tracking-tight sm:text-[2.1rem] ${
                      hasValue ? 'text-white' : 'text-[#FFC906]'
                    }`}
                  >
                    <AnimatedStatValue value={card.value} previewMode={previewMode} />
                  </p>
                  {previewMode && (
                    <span
                      className={`shrink-0 text-[10px] font-medium ${
                        !card.isEnabled
                          ? 'text-slate-400'
                          : card.isVerified && hasValue
                            ? 'text-[#7DD3FC]'
                            : 'text-[#FFC906]'
                      }`}
                    >
                      {!card.isEnabled ? 'Hidden' : card.isVerified && hasValue ? 'Published' : 'Unverified'}
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD9E8] sm:text-[0.95rem]">
                  {caption}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
