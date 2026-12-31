import { useMemo, useState } from 'react';
import { Building2 } from 'lucide-react';
import type { ClientLogoRecord } from '../types/cms.ts';

interface ClientLogoCarouselProps {
  heading?: string;
  subheading?: string;
  logos: ClientLogoRecord[];
  speedSeconds?: number;
}

function LogoItem({ logo }: { logo: ClientLogoRecord }) {
  const [failed, setFailed] = useState(false);

  const inner = (
    <div
      title={logo.name}
      className="group flex h-24 w-48 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white px-6 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F98DD]/50 hover:shadow-md sm:h-28 sm:w-56 md:w-60"
    >
      {!failed && logo.logoUrl ? (
        <img
          src={logo.logoUrl}
          alt={logo.altText || logo.name}
          referrerPolicy="no-referrer"
          loading="eager"
          draggable={false}
          onError={() => setFailed(true)}
          className="h-14 w-auto max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.04] sm:h-16"
        />
      ) : (
        <span className="truncate text-center font-display text-sm font-semibold text-[#0B214D]">
          {logo.name}
        </span>
      )}
    </div>
  );

  if (logo.websiteUrl) {
    return (
      <a
        href={logo.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={logo.name}
        className="shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F98DD]"
      >
        {inner}
      </a>
    );
  }

  return <div className="shrink-0">{inner}</div>;
}

export function ClientLogoCarousel({
  heading = 'Our Clients',
  subheading = 'Trusted by manufacturing units, food processors, infrastructure consultancies, educational groups, and growing enterprises across India.',
  logos,
  speedSeconds = 30,
}: ClientLogoCarouselProps) {
  const [isTouchPaused, setIsTouchPaused] = useState(false);

  const activeLogos = useMemo(
    () =>
      logos
        .filter((l) => l.isActive && l.logoUrl.trim().length > 0)
        .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name)),
    [logos],
  );

  // Repeat inside each half-track when fewer than 8 logos are active so the
  // continuous left-to-right loop never shows a gap on wide desktop viewports.
  const halfTrackLogos = useMemo(() => {
    if (activeLogos.length === 0) return [];
    const targetMinItems = 8;
    const copies = Math.max(1, Math.ceil(targetMinItems / activeLogos.length));
    const result: Array<ClientLogoRecord & { trackKey: string }> = [];
    for (let c = 0; c < copies; c += 1) {
      for (const item of activeLogos) {
        result.push({ ...item, trackKey: `${c}-${item.id}` });
      }
    }
    return result;
  }, [activeLogos]);

  const durationStyle = {
    ['--finraja-marquee-duration' as string]: `${Math.min(90, Math.max(12, speedSeconds))}s`,
  } as React.CSSProperties;

  return (
    <section
      aria-labelledby="our-clients-heading"
      className="border-y border-slate-200 bg-white py-16 sm:py-20 overflow-x-clip"
    >
      <div className="finraja-container">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="our-clients-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#0B214D] sm:text-4xl text-balance"
          >
            {heading}
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-3.5 h-1 w-16 rounded-full bg-gradient-to-r from-[#0F98DD] to-[#FDA608]"
          />
          {subheading && (
            <p className="mt-4 text-sm leading-relaxed text-[#6E7171] sm:text-[15px]">
              {subheading}
            </p>
          )}
        </div>
      </div>

      {activeLogos.length > 0 ? (
        <div
          className="finraja-client-marquee-wrap relative mt-12 w-full overflow-x-clip"
          style={durationStyle}
          onTouchStart={() => setIsTouchPaused(true)}
          onTouchEnd={() => setIsTouchPaused(false)}
          onTouchCancel={() => setIsTouchPaused(false)}
          onPointerDown={(e) => {
            if (e.pointerType === 'touch') setIsTouchPaused(true);
          }}
          onPointerUp={(e) => {
            if (e.pointerType === 'touch') setIsTouchPaused(false);
          }}
          onPointerCancel={() => setIsTouchPaused(false)}
        >
          {/* Soft white edge gradients so logos enter & exit smoothly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-20 lg:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20 lg:w-28"
          />

          <div
            className={`animate-finraja-client-marquee flex items-center py-2 ${
              isTouchPaused ? 'finraja-client-marquee-paused' : ''
            }`}
          >
            {/* Half-track A */}
            <div className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8 lg:gap-10 lg:pr-10">
              {halfTrackLogos.map((logo) => (
                <LogoItem key={`a-${logo.trackKey}`} logo={logo} />
              ))}
            </div>
            {/* Duplicate half-track B for genuine infinite left-to-right loop */}
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8 lg:gap-10 lg:pr-10"
            >
              {halfTrackLogos.map((logo) => (
                <LogoItem key={`b-${logo.trackKey}`} logo={logo} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="finraja-container mt-10">
          <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-[#F4F7FB] px-6 py-10 text-center">
            <Building2 className="mx-auto h-7 w-7 text-[#0F98DD]" />
            <p className="mt-3 font-display text-base font-semibold text-[#0B214D]">
              No active client logos configured
            </p>
            <p className="mt-1 text-xs text-[#6E7171]">
              Enable or add client logos in Admin → About Us Management to display them in this carousel.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
