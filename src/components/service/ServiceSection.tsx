import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { DynamicIcon } from '../DynamicIcon.tsx';

interface ServiceSectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  icon?: string;
  image?: string;
  statusLabel?: string;
  children: ReactNode;
  noBodyPadding?: boolean;
  className?: string;
}

export function ServiceSection({
  id,
  eyebrow,
  title,
  subtitle,
  icon,
  image,
  statusLabel,
  children,
  noBodyPadding = false,
  className = '',
}: ServiceSectionProps) {
  const hasHeader = Boolean(eyebrow || title || subtitle || icon || image || statusLabel);

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      style={{ boxShadow: 'var(--svc-shadow-card)' }}
      className={`scroll-mt-24 overflow-hidden rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-[var(--svc-surface)] ${className}`}
    >
      {hasHeader && (
        <div className="border-b border-slate-100 bg-gradient-to-r from-[var(--svc-surface-soft)] via-white to-white p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              {icon && (
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--svc-radius-inner)] bg-[var(--brand-navy)] text-[var(--brand-yellow)]">
                  <DynamicIcon name={icon} className="h-6 w-6" />
                </span>
              )}
              <div className="min-w-0">
                {(eyebrow || statusLabel) && (
                  <div className="flex flex-wrap items-center gap-2.5">
                    {eyebrow && (
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--brand-primary)]">
                        {eyebrow}
                      </p>
                    )}
                    {statusLabel && (
                      <span className="inline-flex items-center rounded border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-amber-800">
                        {statusLabel}
                      </span>
                    )}
                  </div>
                )}
                {title && (
                  <h2
                    className={`${
                      eyebrow ? 'mt-1' : ''
                    } font-display text-xl font-bold leading-snug text-[var(--svc-text-heading)] sm:text-2xl`}
                  >
                    {title}
                  </h2>
                )}
                {subtitle && (
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--svc-text-muted)]">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>

            {image?.trim() && (
              <div className="h-24 w-full shrink-0 overflow-hidden rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] sm:w-44">
                <img
                  src={image}
                  alt={title || ''}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      )}

      <div className={noBodyPadding ? '' : 'p-6 sm:p-8'}>{children}</div>
    </motion.section>
  );
}
