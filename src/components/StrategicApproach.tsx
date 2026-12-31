import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Clock, Loader2 } from 'lucide-react';
import { DynamicIcon } from './DynamicIcon.tsx';
import type { ApplicationTrackerConfig, ProcessStageItem } from '../types/cms.ts';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const DEFAULT_STAGE_ICONS = ['Compass', 'FileCheck2', 'Wallet'];

interface StrategicApproachProps {
  heading?: string;
  subheading?: string;
  stages: ProcessStageItem[];
  tracker?: ApplicationTrackerConfig;
}

export function StrategicApproach({
  heading,
  subheading,
  stages,
  tracker,
}: StrategicApproachProps) {
  const shouldReduceMotion = useReducedMotion();

  const orderedStages = useMemo(
    () =>
      [...stages].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    [stages],
  );

  const orderedSteps = useMemo(
    () =>
      [...(tracker?.steps ?? [])].sort((a, b) => a.sortOrder - b.sortOrder),
    [tracker?.steps],
  );

  const eyebrow = tracker?.eyebrow || 'OUR STRATEGIC APPROACH';
  const cardLabel = tracker?.cardLabel || 'Application File';
  const cardTitle = tracker?.title || 'PSI – Industrial Promotion Subsidy';
  const badgeLabel = tracker?.badgeLabel || 'ILLUSTRATION';
  const disclaimer = tracker?.disclaimer || '';

  const completedCount = orderedSteps.filter((s) => s.state === 'completed').length;
  const activeStepIndex = orderedSteps.findIndex((s) => s.state === 'active');

  // Smooth clamped percentage between 0 and 100
  const progressRatio = useMemo(() => {
    const raw =
      typeof tracker?.progressPercent === 'number' && Number.isFinite(tracker.progressPercent)
        ? tracker.progressPercent
        : orderedSteps.length > 0
          ? Math.round(((completedCount + (activeStepIndex >= 0 ? 0.6 : 0)) / orderedSteps.length) * 100)
          : 72;
    return Math.min(100, Math.max(0, raw)) / 100;
  }, [tracker?.progressPercent, orderedSteps.length, completedCount, activeStepIndex]);

  const progressCaption =
    activeStepIndex >= 0
      ? `Stage ${activeStepIndex + 1} of ${orderedSteps.length} in progress`
      : `${completedCount} of ${orderedSteps.length} steps completed`;

  return (
    <section
      id="strategic-approach"
      aria-labelledby="strategic-approach-heading"
      className="relative overflow-hidden border-y border-white/10 bg-gradient-to-br from-[#040E22] via-[#091D42] to-[#0B2B59] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle architectural grid texture */}
      <div
        className="bg-finraja-grid pointer-events-none absolute inset-0 opacity-35"
        aria-hidden="true"
      />

      {/* Ambient Finraja blue & warm accent lighting */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[440px] w-[440px] rounded-full bg-[#0F98DD]/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-36 left-8 h-[360px] w-[360px] rounded-full bg-[#0F98DD]/12 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-1/3 h-[220px] w-[220px] rounded-full bg-[#FDA608]/[0.06] blur-[100px]"
        aria-hidden="true"
      />

      <div className="finraja-container relative">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
          {/* Left Side — 3-Stage Vertical Roadmap */}
          <div className="md:col-span-6 lg:col-span-6">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFC906]">
                {eyebrow}
              </p>
              <h2
                id="strategic-approach-heading"
                className="mt-3 font-display text-[clamp(1.85rem,3.1vw,2.65rem)] font-bold leading-[1.12] tracking-tight text-white text-balance"
              >
                {heading}
              </h2>
              {subheading && (
                <p className="mt-4 max-w-xl text-[15px] leading-[1.68] text-slate-300">
                  {subheading}
                </p>
              )}
            </motion.div>

            {/* Vertically connected stages */}
            <div className="relative mt-10 sm:mt-12">
              {orderedStages.length > 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-8 left-[23px] top-6 w-[1.5px] bg-gradient-to-b from-[#0F98DD]/80 via-[#0F98DD]/40 to-[#FFC906]/50"
                />
              )}

              <ol className="space-y-8 sm:space-y-9">
                {orderedStages.map((stage, idx) => {
                  const isFinal = idx === orderedStages.length - 1;
                  const iconName = stage.icon || DEFAULT_STAGE_ICONS[idx % DEFAULT_STAGE_ICONS.length];

                  return (
                    <motion.li
                      key={stage.id || `${stage.stage}-${idx}`}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.5,
                        delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.12,
                        ease: EASE_OUT,
                      }}
                      className="group relative flex items-start gap-5 sm:gap-6"
                    >
                      {/* Stage Icon Node with subtle glow */}
                      <div
                        className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
                          isFinal
                            ? 'border-[#FFC906]/45 bg-[#10254D]/95 text-[#FFC906] shadow-[0_0_24px_-4px_rgba(255,201,6,0.4)] group-hover:border-[#FFC906]/70 group-hover:shadow-[0_0_30px_-2px_rgba(255,201,6,0.5)]'
                            : 'border-[#0F98DD]/45 bg-[#0D2752]/95 text-[#38BDF8] shadow-[0_0_24px_-4px_rgba(15,152,221,0.48)] group-hover:border-[#38BDF8]/75 group-hover:shadow-[0_0_30px_-2px_rgba(15,152,221,0.6)]'
                        }`}
                      >
                        <DynamicIcon name={iconName} className="h-5 w-5" />
                      </div>

                      {/* Stage Copy */}
                      <div className="min-w-0 flex-1 pt-0.5">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFC906]">
                            {stage.stage}
                          </span>
                          {stage.timeline && (
                            <>
                              <span aria-hidden="true" className="text-white/25">
                                ·
                              </span>
                              <span className="text-xs text-slate-400">{stage.timeline}</span>
                            </>
                          )}
                        </div>
                        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug tracking-tight text-white sm:text-[1.2rem]">
                          {stage.title}
                        </h3>
                        <p className="mt-1.5 max-w-[52ch] text-sm leading-[1.68] text-slate-300">
                          {stage.description}
                        </p>
                      </div>
                    </motion.li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Right Side — Dark Glass Animated Application Progress Tracker */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.12, ease: EASE_OUT }}
            className="md:col-span-6 lg:col-span-6"
          >
            <div className="relative mx-auto w-full max-w-[560px] md:mr-0">
              {/* Soft atmospheric glow behind glass card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#0F98DD]/20 via-transparent to-[#FFC906]/10 blur-2xl"
              />

              {/* Glass-style Application Status Card */}
              <div className="relative overflow-hidden rounded-2xl border border-white/14 bg-gradient-to-b from-[#0E2957]/80 via-[#0A1E44]/85 to-[#071633]/90 p-6 shadow-[0_32px_90px_-20px_rgba(2,8,23,0.85)] backdrop-blur-xl sm:p-8">
                {/* Top specular edge highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/60 to-transparent"
                />

                {/* Card Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-medium tracking-wide text-slate-400">
                      {cardLabel}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold leading-snug tracking-tight text-white sm:text-[1.28rem]">
                      {cardTitle}
                    </h3>
                  </div>
                  <span className="shrink-0 pt-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFC906]">
                    {badgeLabel}
                  </span>
                </div>

                {/* Animated Horizontal Progress Bar */}
                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-300">{progressCaption}</span>
                    <span className="font-mono tabular-nums text-sky-300">
                      {Math.round(progressRatio * 100)}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progressRatio * 100)}
                    aria-label={`${cardTitle} illustrative progress`}
                    className="relative h-2 w-full overflow-hidden rounded-full bg-white/10"
                  >
                    <motion.div
                      initial={shouldReduceMotion ? { scaleX: progressRatio } : { scaleX: 0 }}
                      whileInView={{ scaleX: progressRatio }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 1.05, delay: 0.18, ease: EASE_OUT }}
                      className="relative h-full w-full origin-left overflow-hidden rounded-full bg-gradient-to-r from-[#0F98DD] via-[#27AEF0] to-[#FFC906]"
                    >
                      <span
                        aria-hidden="true"
                        className="animate-finraja-bar-shimmer absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Five Status Items */}
                <ol className="mt-7 space-y-2.5 sm:space-y-3">
                  {orderedSteps.map((step, i) => {
                    const isCompleted = step.state === 'completed';
                    const isActive = step.state === 'active';
                    const isPending = step.state === 'pending';

                    return (
                      <motion.li
                        key={step.id || `${step.label}-${i}`}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.42,
                          delay: shouldReduceMotion ? 0 : 0.22 + i * 0.08,
                          ease: EASE_OUT,
                        }}
                        className={`relative flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 transition-colors sm:px-4 ${
                          isActive
                            ? 'border border-[#FFC906]/50 bg-[#0F98DD]/14 shadow-[0_0_26px_-8px_rgba(255,201,6,0.38)]'
                            : isCompleted
                              ? 'border border-white/[0.08] bg-white/[0.04]'
                              : 'border border-white/[0.05] bg-white/[0.015] opacity-55'
                        }`}
                      >
                        {/* Subtle pulsing inner glow overlay on the active step (compositor opacity only) */}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="animate-finraja-active-glow pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-[#0F98DD]/18 via-transparent to-[#FFC906]/14"
                          />
                        )}

                        <div className="relative flex min-w-0 items-center gap-3.5">
                          {isCompleted && (
                            <span
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#0F98DD]/55 bg-[#0F98DD]/22 text-[#38BDF8]"
                              aria-hidden="true"
                            >
                              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                            </span>
                          )}

                          {isActive && (
                            <span
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#FFC906]/50 bg-[#FFC906]/12 text-[#FFC906]"
                              aria-label="In progress"
                            >
                              <Loader2 className="animate-finraja-spin h-4 w-4" strokeWidth={2.25} />
                            </span>
                          )}

                          {isPending && (
                            <span
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-slate-400"
                              aria-hidden="true"
                            >
                              <Clock className="h-3.5 w-3.5" />
                            </span>
                          )}

                          <span
                            className={`text-sm leading-snug ${
                              isActive
                                ? 'font-semibold text-white'
                                : isCompleted
                                  ? 'font-medium text-slate-100'
                                  : 'font-normal text-slate-200'
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>

                        <span
                          className={`relative shrink-0 text-[11px] font-medium whitespace-nowrap ${
                            isActive
                              ? 'text-[#FFC906]'
                              : isCompleted
                                ? 'text-sky-300/85'
                                : 'text-slate-400'
                          }`}
                        >
                          {isActive ? 'In progress' : isCompleted ? 'Done' : 'Pending'}
                        </span>
                      </motion.li>
                    );
                  })}
                </ol>

                {disclaimer && (
                  <p className="mt-6 border-t border-white/10 pt-4 text-[11.5px] leading-relaxed text-slate-400">
                    {disclaimer}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
