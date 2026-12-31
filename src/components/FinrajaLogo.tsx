import { useEffect, useState } from 'react';
import type { LogoVariantChoice, WebsiteBranding } from '../types/cms.ts';

export function resolveLogoUrl(
  branding: WebsiteBranding | undefined,
  variant: LogoVariantChoice = 'primary',
): string {
  if (!branding) return '';
  if (variant === 'dark' && branding.darkLogo) return branding.darkLogo;
  if (variant === 'light' && branding.lightLogo) return branding.lightLogo;
  if (variant === 'mobile' && branding.mobileLogo) return branding.mobileLogo;
  return branding.primaryLogo || branding.lightLogo || branding.mobileLogo || branding.darkLogo || '';
}

export function FinrajaLogo({
  branding,
  variant = 'primary',
  label = 'Finraja',
  width,
  height = 46,
  showSurface = false,
  className = '',
}: {
  branding?: WebsiteBranding;
  variant?: LogoVariantChoice;
  label?: string;
  width?: number;
  height?: number;
  showSurface?: boolean;
  className?: string;
}) {
  const src = resolveLogoUrl(branding, variant);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <span
        className={`inline-flex items-center whitespace-nowrap font-display text-xl font-bold tracking-tight ${
          showSurface ? 'rounded-lg bg-white px-3 py-1.5 text-[#0B214D]' : 'text-[#0B214D]'
        } ${className}`}
      >
        {label}
      </span>
    );
  }

  const img = (
    <img
      src={src}
      alt={branding?.logoAltText || `${label} — Idea to Launch`}
      onError={() => setFailed(true)}
      decoding="async"
      style={{
        width: width ? `${width}px` : undefined,
        maxWidth: '100%',
        height: height ? `${height}px` : 'auto',
      }}
      className={`block w-auto object-contain transition-transform duration-200 ease-out hover:scale-[1.02] ${
        showSurface ? '' : className
      }`}
    />
  );

  if (showSurface) {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm ring-1 ring-white/20 ${className}`}
      >
        {img}
      </span>
    );
  }

  return img;
}
