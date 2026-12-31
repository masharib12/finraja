import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RevealLTR } from '../MotionPrimitives.tsx';
import { ServiceBreadcrumb, type BreadcrumbItem } from './ServiceBreadcrumb.tsx';
import type { ReactNode } from 'react';

interface ServicePageBannerProps {
  breadcrumbs: BreadcrumbItem[];
  icon: ReactNode;
  eyebrow: string;
  title: string;
  subtitleHeading?: string;
  description: string;
  bannerImage?: string;
  primaryCtaLabel: string;
  primaryCtaUrl: string;
  secondaryCtaLabel?: string;
  secondaryCtaUrl?: string;
  anchorCtaLabel?: string;
  anchorCtaUrl?: string;
}

function BannerActionButton({
  label,
  url,
  className,
  showArrow = false,
}: {
  label: string;
  url: string;
  className: string;
  showArrow?: boolean;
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
        {showArrow && <ArrowRight className="h-4 w-4" />}
      </a>
    );
  }
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
        <span>{label}</span>
        {showArrow && <ArrowRight className="h-4 w-4" />}
      </a>
    );
  }
  return (
    <Link to={url} className={className}>
      <span>{label}</span>
      {showArrow && <ArrowRight className="h-4 w-4" />}
    </Link>
  );
}

export function ServicePageBanner({
  breadcrumbs,
  icon,
  eyebrow,
  title,
  subtitleHeading,
  description,
  bannerImage,
  primaryCtaLabel,
  primaryCtaUrl,
  secondaryCtaLabel = 'Check Eligibility',
  secondaryCtaUrl = '/#eligibility-checker',
  anchorCtaLabel = 'Speak to an Advisor',
  anchorCtaUrl = '#service-enquiry',
}: ServicePageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[var(--brand-navy)] text-white">
      {bannerImage?.trim() && (
        <img
          src={bannerImage}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--svc-hero-overlay)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-finraja-grid opacity-50"
      />

      <div className="finraja-container relative z-10 py-14 sm:py-16 lg:py-20">
        <RevealLTR immediate>
          <ServiceBreadcrumb items={breadcrumbs} />

          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[var(--svc-radius-inner)] border border-white/20 bg-white/10 text-[var(--brand-yellow)]">
              {icon}
            </span>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-yellow)]">
                {eyebrow}
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15] text-balance">
                {title}
              </h1>
              {subtitleHeading && (
                <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-[var(--brand-yellow)] sm:text-2xl text-balance">
                  {subtitleHeading}
                </h2>
              )}
              <p className="mt-3 text-sm leading-relaxed text-slate-100 whitespace-pre-line sm:text-[15.5px]">
                {description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <BannerActionButton
                  label={primaryCtaLabel}
                  url={primaryCtaUrl}
                  showArrow
                  className="inline-flex h-11 items-center gap-2 rounded-[var(--svc-radius-control)] bg-[var(--svc-btn-primary-bg)] px-5 text-sm font-semibold text-[var(--svc-btn-primary-text)] transition-colors hover:bg-[var(--svc-btn-primary-hover)] whitespace-nowrap"
                />
                {secondaryCtaUrl && primaryCtaUrl !== secondaryCtaUrl && (
                  <BannerActionButton
                    label={secondaryCtaLabel}
                    url={secondaryCtaUrl}
                    className="inline-flex h-11 items-center gap-2 rounded-[var(--svc-radius-control)] border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                  />
                )}
                {anchorCtaUrl && primaryCtaUrl !== anchorCtaUrl && (
                  <BannerActionButton
                    label={anchorCtaLabel}
                    url={anchorCtaUrl}
                    className="inline-flex h-11 items-center gap-2 rounded-[var(--svc-radius-control)] border border-white/25 px-5 text-sm font-medium text-slate-100 transition-colors hover:bg-white/10 whitespace-nowrap"
                  />
                )}
              </div>
            </div>
          </div>
        </RevealLTR>
      </div>
    </section>
  );
}
