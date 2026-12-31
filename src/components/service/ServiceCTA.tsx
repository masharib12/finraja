import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ServiceCTAProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  buttonLabel?: string;
  buttonUrl?: string;
  compact?: boolean;
}

function CtaButton({
  label,
  url,
  className,
}: {
  label: string;
  url: string;
  className: string;
}) {
  if (url.startsWith('#')) {
    return (
      <a
        href={url}
        onClick={(e) => {
          const target = document.getElementById(url.slice(1));
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }}
        className={className}
      >
        <span>{label}</span>
        <ArrowRight className="h-4 w-4" />
      </a>
    );
  }
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
        <span>{label}</span>
        <ArrowRight className="h-4 w-4" />
      </a>
    );
  }
  return (
    <Link to={url} className={className}>
      <span>{label}</span>
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

export function ServiceCTA({
  eyebrow = 'Finraja Advisory Desk',
  heading,
  description,
  buttonLabel = 'Get Expert Consultation',
  buttonUrl = '#service-enquiry',
  compact = false,
}: ServiceCTAProps) {
  if (compact) {
    return (
      <div className="flex flex-col justify-between gap-5 rounded-[var(--svc-radius-card)] bg-[var(--brand-navy)] p-6 text-white sm:flex-row sm:items-center sm:p-7">
        <div className="max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--brand-yellow)]">
            {eyebrow}
          </p>
          <h4 className="mt-1 font-display text-xl font-bold text-white">{heading}</h4>
          {description && (
            <p className="mt-2 text-sm leading-relaxed text-slate-200">{description}</p>
          )}
        </div>
        <CtaButton
          label={buttonLabel}
          url={buttonUrl}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[var(--svc-radius-control)] bg-[var(--svc-btn-primary-bg)] px-5 text-sm font-semibold text-[var(--svc-btn-primary-text)] transition-colors hover:bg-[var(--svc-btn-primary-hover)] whitespace-nowrap"
        />
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden rounded-[var(--svc-radius-card)] bg-[var(--brand-navy)] p-8 text-white sm:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--svc-cta-overlay)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-finraja-grid opacity-35"
      />
      <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-yellow)]">
            {eyebrow}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {heading}
          </h2>
          {description && (
            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
              {description}
            </p>
          )}
        </div>
        <CtaButton
          label={buttonLabel}
          url={buttonUrl}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[var(--svc-radius-control)] bg-[var(--svc-btn-primary-bg)] px-6 text-sm font-bold text-[var(--svc-btn-primary-text)] transition-colors hover:bg-[var(--svc-btn-primary-hover)] whitespace-nowrap"
        />
      </div>
    </section>
  );
}
