import type { ReactNode } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { DynamicIcon } from '../DynamicIcon.tsx';

const MARKDOWN_LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g;

export function renderTextWithLinks(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  MARKDOWN_LINK_RE.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = MARKDOWN_LINK_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    const isExternal = /^https?:\/\//i.test(href);
    parts.push(
      <a
        key={`${href}-${match.index}`}
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className="font-medium text-[var(--brand-primary)] underline decoration-[var(--brand-primary)]/40 underline-offset-2 transition-colors hover:text-[var(--brand-orange)] hover:decoration-[var(--brand-orange)]"
      >
        {label}
      </a>
    );
    lastIndex = MARKDOWN_LINK_RE.lastIndex;
  }

  if (lastIndex === 0) return text;
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

interface ServiceInfoCardProps {
  title: string;
  description?: string;
  icon?: string;
  subheading?: string;
  bullets?: string[];
  boldBulletLabels?: boolean;
  extraBody?: string;
  extraBullets?: string[];
  bulletStyle?: 'check' | 'dot';
}

function renderBulletContent(text: string, boldBulletLabels: boolean) {
  if (!boldBulletLabels) return <span>{text}</span>;
  const nlIdx = text.indexOf('\n');
  if (nlIdx > 0) {
    const heading = text.slice(0, nlIdx).trim();
    const desc = text.slice(nlIdx + 1).trim();
    return (
      <span className="block">
        <strong className="block font-semibold text-[var(--svc-text-heading)]">{heading}</strong>
        <span className="mt-0.5 block text-[var(--svc-text-muted)]">{desc}</span>
      </span>
    );
  }
  const colonIdx = text.indexOf(':');
  if (colonIdx <= 0 || colonIdx > 60) return <span>{text}</span>;
  const lead = text.slice(0, colonIdx + 1);
  const rest = text.slice(colonIdx + 1);
  return (
    <span>
      <strong className="font-semibold text-[var(--svc-text-heading)]">{lead}</strong>
      {rest}
    </span>
  );
}

export function ServiceInfoCard({
  title,
  description,
  icon = 'CheckCircle2',
  subheading,
  bullets = [],
  boldBulletLabels = false,
  extraBody,
  extraBullets = [],
  bulletStyle = 'check',
}: ServiceInfoCardProps) {
  return (
    <div className="flex h-full flex-col rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-[var(--svc-surface-soft)] p-5 transition-colors hover:border-[var(--svc-border-accent)] hover:bg-white">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--svc-radius-control)] bg-[var(--brand-navy)] text-[var(--brand-yellow)]">
          <DynamicIcon name={icon} className="h-5 w-5" />
        </span>
        <h3 className="pt-1 font-display text-base font-bold leading-snug text-[var(--svc-text-heading)]">
          {title}
        </h3>
      </div>

      {description && (
        <p className="mt-3 text-sm leading-relaxed text-[var(--svc-text-muted)] whitespace-pre-line">
          {renderTextWithLinks(description)}
        </p>
      )}

      {bullets.length > 0 && (
        <div className="mt-3.5 border-t border-slate-200/80 pt-3.5">
          {subheading && (
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--svc-text-heading)]">
              {subheading}
            </p>
          )}
          <ul className="space-y-2.5">
            {bullets.map((b, idx) => (
              <li
                key={`${b}-${idx}`}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--svc-text-primary)]"
              >
                {bulletStyle === 'dot' ? (
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-orange)]" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
                )}
                {renderBulletContent(b, boldBulletLabels)}
              </li>
            ))}
          </ul>
        </div>
      )}

      {extraBody && (
        <p className="mt-3 text-sm leading-relaxed text-[var(--svc-text-muted)] whitespace-pre-line">
          {renderTextWithLinks(extraBody)}
        </p>
      )}

      {extraBullets.length > 0 && (
        <ul className="mt-2.5 space-y-2">
          {extraBullets.map((b, idx) => (
            <li
              key={`${b}-${idx}`}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--svc-text-primary)]"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-orange)]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
