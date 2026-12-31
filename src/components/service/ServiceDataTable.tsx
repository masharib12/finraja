import type { ServiceSchemeTable } from '../../types/cms.ts';

function alignClass(align?: 'left' | 'center' | 'right'): string {
  if (align === 'right') return 'text-right';
  if (align === 'center') return 'text-center';
  return 'text-left';
}

interface ServiceDataTableProps {
  table: ServiceSchemeTable;
}

export function ServiceDataTable({ table }: ServiceDataTableProps) {
  const hasGroupHeaders = Boolean(table.groupHeaders && table.groupHeaders.length > 0);
  const firstColSpanned =
    hasGroupHeaders &&
    table.groupHeaders![0].colSpan === 1 &&
    table.groupHeaders![0].label.trim().toLowerCase() ===
      (table.columns[0]?.label || '').trim().toLowerCase();

  return (
    <div className="space-y-2.5">
      {table.title && (
        <h4 className="font-display text-base font-bold text-[var(--svc-text-heading)]">
          {table.title}
        </h4>
      )}
      {table.caption && (
        <p className="text-sm leading-relaxed text-[var(--svc-text-muted)]">
          {table.caption}
        </p>
      )}
      <div className="overflow-x-auto rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-white">
        <table className="w-full min-w-[540px] border-collapse text-sm">
          <thead>
            {hasGroupHeaders && (
              <tr className="bg-[var(--brand-navy)] text-white">
                {table.groupHeaders!.map((gh, ghIdx) => {
                  const isRowSpanLead = firstColSpanned && ghIdx === 0;
                  return (
                    <th
                      key={`${gh.label}-${ghIdx}`}
                      colSpan={gh.colSpan}
                      rowSpan={isRowSpanLead ? 2 : 1}
                      scope={isRowSpanLead ? 'col' : 'colgroup'}
                      className={`border-b border-r border-white/15 px-4 py-3 text-xs font-bold uppercase tracking-wider last:border-r-0 ${alignClass(
                        gh.align,
                      )} ${isRowSpanLead ? 'align-middle' : ''}`}
                    >
                      {gh.label}
                    </th>
                  );
                })}
              </tr>
            )}
            <tr
              className={
                hasGroupHeaders
                  ? 'bg-[#12306A] text-white'
                  : 'bg-[var(--brand-navy)] text-white'
              }
            >
              {table.columns.map((col, cIdx) => {
                if (firstColSpanned && cIdx === 0) return null;
                const isHighlightedCol = table.highlightColumn === cIdx;
                return (
                  <th
                    key={`${col.label}-${cIdx}`}
                    scope="col"
                    className={`border-b border-r border-white/15 px-4 py-3 text-xs font-semibold tracking-wide last:border-r-0 ${
                      isHighlightedCol ? 'bg-[#0F98DD] text-white' : ''
                    } ${alignClass(col.align)}`}
                  >
                    {col.label}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={
                  row.isTotal
                    ? 'border-t-2 border-[var(--brand-primary)]/50 bg-[var(--svc-surface-tint)] font-bold text-[var(--svc-text-heading)]'
                    : rIdx % 2 === 1
                      ? 'bg-[var(--svc-surface-muted)] text-[var(--svc-text-primary)]'
                      : 'bg-white text-[var(--svc-text-primary)]'
                }
              >
                {table.columns.map((col, cIdx) => {
                  const isHighlightedCol = table.highlightColumn === cIdx;
                  return (
                    <td
                      key={cIdx}
                      className={`border-b border-r border-slate-200/80 px-4 py-3 last:border-r-0 ${
                        row.isTotal ? 'border-b-0' : ''
                      } ${isHighlightedCol && !row.isTotal ? 'bg-[#EBF6FC]/65 font-medium text-[var(--svc-text-heading)]' : ''} ${
                        col.align === 'right' ? 'tabular-nums' : ''
                      } ${alignClass(col.align)} ${
                        cIdx === 0 ? 'font-semibold text-[var(--svc-text-heading)]' : ''
                      }`}
                    >
                      {row.cells[cIdx] ?? ''}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
