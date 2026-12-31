import { IndianRupee } from 'lucide-react';
import type { ServiceSchemeMetric } from '../../types/cms.ts';
import { DynamicIcon } from '../DynamicIcon.tsx';

interface FinancialAssistanceCardProps {
  metric: ServiceSchemeMetric;
  variant?: 'light' | 'dark';
}

export function FinancialAssistanceCard({
  metric,
  variant = 'light',
}: FinancialAssistanceCardProps) {
  const isDark = variant === 'dark';
  return (
    <div
      className={`relative overflow-hidden rounded-[var(--svc-radius-card)] border p-6 ${
        isDark
          ? 'border-[var(--brand-navy)] bg-[var(--brand-navy)] text-white'
          : 'border-[var(--svc-border-accent)] bg-[var(--svc-surface-tint)] text-[var(--svc-text-heading)]'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <p
          className={`text-xs font-bold uppercase tracking-wider ${
            isDark ? 'text-[var(--brand-yellow)]' : 'text-[var(--brand-primary)]'
          }`}
        >
          {metric.label}
        </p>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--svc-radius-control)] ${
            isDark
              ? 'bg-white/10 text-[var(--brand-yellow)]'
              : 'bg-white text-[var(--brand-primary)]'
          }`}
        >
          {metric.icon ? (
            <DynamicIcon name={metric.icon} className="h-4 w-4" />
          ) : (
            <IndianRupee className="h-4 w-4" />
          )}
        </span>
      </div>
      <p
        className={`mt-3 font-display text-3xl font-bold tracking-tight tabular-nums sm:text-4xl ${
          isDark ? 'text-white' : 'text-[var(--svc-text-heading)]'
        }`}
      >
        {metric.value}
      </p>
      {metric.cap && (
        <p
          className={`mt-1.5 text-sm font-semibold ${
            isDark ? 'text-[var(--brand-yellow)]' : 'text-[var(--svc-text-heading)]'
          }`}
        >
          {metric.cap}
        </p>
      )}
      {metric.note && (
        <p
          className={`mt-2.5 text-xs leading-relaxed ${
            isDark ? 'text-slate-200' : 'text-[var(--svc-text-muted)]'
          }`}
        >
          {metric.note}
        </p>
      )}
    </div>
  );
}
