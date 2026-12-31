import { Tag } from 'lucide-react';

interface ServiceTagsProps {
  tags: string[];
  label?: string;
  tagLinks?: Record<string, string>;
}

export function ServiceTags({ tags, label = 'Scheme Tags', tagLinks }: ServiceTagsProps) {
  if (tags.length === 0) return null;

  return (
    <section
      aria-label="Related service tags"
      style={{ boxShadow: 'var(--svc-shadow-card)' }}
      className="rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-[var(--svc-surface)] p-6"
    >
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--svc-text-heading)]">
        <Tag className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
        <span>{label}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag, idx) => {
          const href = tagLinks?.[tag];
          const cls =
            'inline-flex items-center rounded-[var(--svc-radius-control)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] px-3 py-1.5 text-xs font-medium text-[var(--svc-text-heading)] transition-colors hover:border-[var(--svc-border-accent)] hover:bg-[var(--svc-surface-tint)]';
          if (href) {
            return (
              <a
                key={`${tag}-${idx}`}
                href={href}
                onClick={(e) => {
                  if (href.startsWith('#')) {
                    const target = document.getElementById(href.slice(1));
                    if (target) {
                      e.preventDefault();
                      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }
                }}
                className={cls}
              >
                {tag}
              </a>
            );
          }
          return (
            <span key={`${tag}-${idx}`} className={cls}>
              {tag}
            </span>
          );
        })}
      </div>
    </section>
  );
}
