export interface ProcessStepCardItem {
  stepLabel?: string;
  percent?: number;
  title: string;
  description: string;
}

interface ServiceProcessStepsProps {
  steps: ProcessStepCardItem[];
}

export function ServiceProcessSteps({ steps }: ServiceProcessStepsProps) {
  if (steps.length === 0) return null;

  const colsClass =
    steps.length === 2
      ? 'md:grid-cols-2'
      : steps.length === 3
        ? 'md:grid-cols-3'
        : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 right-6 top-6 hidden h-0.5 bg-slate-200 md:block"
      />
      <div className={`grid grid-cols-1 gap-4 ${colsClass}`}>
        {steps.map((step, idx) => (
          <div
            key={`${step.title}-${idx}`}
            className="relative flex flex-col rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-white p-5 transition-colors hover:border-[var(--svc-border-accent)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand-navy)] font-display text-sm font-bold text-[var(--brand-yellow)] ring-4 ring-white">
                {String(idx + 1).padStart(2, '0')}
              </span>
              {step.percent !== undefined && (
                <span className="font-display text-2xl font-bold tabular-nums text-[var(--brand-primary)]">
                  {step.percent}%
                </span>
              )}
            </div>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {step.stepLabel || `Step ${String(idx + 1).padStart(2, '0')}`}
            </p>
            <h4 className="mt-0.5 font-display text-base font-bold text-[var(--svc-text-heading)]">
              {step.title}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--svc-text-muted)]">
              {step.description}
            </p>
            {step.percent !== undefined && (
              <div
                aria-hidden="true"
                className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0F98DD] to-[#FDA608]"
                  style={{ width: `${Math.min(100, Math.max(8, step.percent))}%` }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
