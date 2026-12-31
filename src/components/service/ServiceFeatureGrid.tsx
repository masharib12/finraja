import { CheckCircle2 } from 'lucide-react';

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

function toRoman(num: number): string {
  return ROMAN_NUMERALS[num - 1] || String(num);
}

interface ServiceFeatureGridProps {
  items: string[];
  style?: 'disc' | 'decimal' | 'roman';
  columns?: 1 | 2 | 3;
  accent?: 'blue' | 'orange';
}

export function ServiceFeatureGrid({
  items,
  style = 'disc',
  columns,
  accent = 'blue',
}: ServiceFeatureGridProps) {
  if (items.length === 0) return null;

  if (style === 'decimal' || style === 'roman') {
    const colClass =
      columns === 2
        ? 'grid grid-cols-1 gap-3 md:grid-cols-2'
        : 'space-y-3';
    return (
      <ol className={colClass}>
        {items.map((item, idx) => (
          <li
            key={`${idx}-${item.slice(0, 24)}`}
            className="flex items-start gap-3.5 rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] p-4 text-sm leading-relaxed text-[var(--svc-text-primary)] transition-colors hover:border-[var(--svc-border-accent)] hover:bg-white"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--svc-radius-control)] bg-[var(--brand-navy)] font-display text-xs font-bold text-[var(--brand-yellow)]">
              {style === 'roman' ? toRoman(idx + 1) : idx + 1}
            </span>
            <span className="pt-0.5">{item}</span>
          </li>
        ))}
      </ol>
    );
  }

  const gridCols =
    columns === 1
      ? ''
      : columns === 2
        ? 'sm:grid-cols-2'
        : items.length === 1
          ? ''
          : 'sm:grid-cols-2 lg:grid-cols-3';

  return (
    <ul className={`grid grid-cols-1 gap-3 ${gridCols}`}>
      {items.map((item, idx) => (
        <li
          key={`${item}-${idx}`}
          className="flex items-start gap-2.5 rounded-[var(--svc-radius-inner)] border border-slate-100 bg-[var(--svc-surface-soft)] px-4 py-3.5 text-sm leading-snug text-[var(--svc-text-primary)] transition-colors hover:border-[var(--svc-border-accent)] hover:bg-white"
        >
          <CheckCircle2
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              accent === 'orange' ? 'text-[var(--brand-orange)]' : 'text-[var(--brand-primary)]'
            }`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
