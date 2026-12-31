import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import { RevealLTR } from '../components/MotionPrimitives.tsx';
import { ClientLogoCarousel } from '../components/ClientLogoCarousel.tsx';
import type { AboutUsSectionRecord, FounderProfile } from '../types/cms.ts';

function getInitials(name: string): string {
  const cleaned = name.replace(/^(CA|CS|CMA|Adv\.|Dr\.)\s+/i, '').trim();
  return cleaned
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

const DEFAULT_HERO_IMAGE = '/src/assets/images/about_us_corporate_hero_1798628788059.jpg';
const DEFAULT_FINRAJA_BLUE = '#0B214D';

function resolveHexColor(value: string | undefined, fallback = DEFAULT_FINRAJA_BLUE): string {
  const trimmed = (value || '').trim();
  return /^#[0-9a-fA-F]{6}$/.test(trimmed) ? trimmed.toUpperCase() : fallback;
}

function hexToRgb(hex: string): string {
  const clean = resolveHexColor(hex).slice(1);
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

function renderHeroHeading(heading: string) {
  const match = heading.match(/\b(since\s+\d{4})\b/i);
  if (!match || match.index === undefined) return heading;
  const before = heading.slice(0, match.index);
  const highlighted = match[0];
  const after = heading.slice(match.index + highlighted.length);
  return (
    <>
      {before}
      <span className="text-[#FFC906]">{highlighted}</span>
      {after}
    </>
  );
}

function ActionButton({
  label,
  url,
  variant = 'gold',
}: {
  label: string;
  url: string;
  variant?: 'gold' | 'blue';
}) {
  if (!label || !url) return null;
  const cls =
    variant === 'gold'
      ? 'inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-[#FDA608] px-5 text-sm font-semibold text-[#0B214D] transition-colors hover:bg-[#FFC906] whitespace-nowrap'
      : 'inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-[#0F98DD] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0C7FB8] whitespace-nowrap';

  if (url.startsWith('http://') || url.startsWith('https://')) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={cls}>
        {label}
        <ArrowRight className="h-4 w-4" />
      </a>
    );
  }
  return (
    <Link to={url} className={cls}>
      {label}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

function FounderProfileRow({ founder, index }: { founder: FounderProfile; index: number }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(founder.photoUrl && founder.photoUrl.trim().length > 0 && !imgFailed);

  return (
    <RevealLTR delay={index * 0.06}>
      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left: Biography, qualifications & expertise */}
          <div className="flex flex-col justify-center p-7 sm:p-9 lg:col-span-8 lg:p-11">
            <p className="text-xs font-semibold tracking-wide text-[#0F98DD]">
              {founder.designation}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0B214D] sm:text-3xl">
              {founder.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#6E7171]">
              {founder.qualifications}
            </p>

            <div className="my-5 h-0.5 w-14 rounded-full bg-[#FDA608]" aria-hidden="true" />

            <p className="max-w-2xl text-[15px] leading-relaxed text-[#162238]">
              {founder.biography}
            </p>

            {founder.expertise && founder.expertise.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-semibold tracking-wide text-[#0B214D]">
                  Areas of Expertise
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {founder.expertise.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-2.5 text-sm leading-snug text-[#6E7171]"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0F98DD]"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right: Consistent portrait frame (real uploaded photo or branded monogram frame) */}
          <div className="flex items-center justify-center border-t border-slate-100 bg-[#F4F7FB] p-6 sm:p-8 lg:col-span-4 lg:border-l lg:border-t-0">
            <div className="relative aspect-[4/5] w-full max-w-[270px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:max-w-full">
              {showPhoto ? (
                <img
                  src={founder.photoUrl}
                  alt={founder.photoAlt || `${founder.name}, ${founder.designation}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-between bg-gradient-to-br from-[#08183A] via-[#0B214D] to-[#12316B] p-6 text-center text-white bg-finraja-grid">
                  <span className="text-[11px] font-medium tracking-wider text-[#FFC906]">
                    Finraja Leadership
                  </span>
                  <div className="flex flex-col items-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/25 bg-white/10 font-editorial text-4xl font-semibold tracking-wide text-white">
                      {getInitials(founder.name)}
                    </div>
                    <p className="mt-4 font-display text-lg font-semibold leading-tight text-white">
                      {founder.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">{founder.designation}</p>
                  </div>
                  <p className="text-[11px] leading-snug text-slate-300/85">
                    Upload portrait in Admin CMS
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    </RevealLTR>
  );
}

export function AboutPage() {
  const { data } = useCms();
  const settings = data?.settings;
  const whyChoose = data?.homepage.whyChooseItems ?? [];
  const founders = data?.founders ?? [];
  const aboutContent = data?.aboutContent;
  const clientLogos = data?.clientLogos ?? [];

  const sectionMap = useMemo(() => {
    const map = new Map<AboutUsSectionRecord['sectionKey'], AboutUsSectionRecord>();
    for (const sec of data?.aboutSections ?? []) {
      map.set(sec.sectionKey, sec);
    }
    return map;
  }, [data?.aboutSections]);

  const heroSec = sectionMap.get('hero');
  const foundersSec = sectionMap.get('founders');
  const introSec = sectionMap.get('intro');
  const taglineSec = sectionMap.get('tagline');
  const clientsSec = sectionMap.get('clients');
  const officeSec = sectionMap.get('head_office');

  const taglineHeading = taglineSec?.heading || 'Our Tagline – IDEA TO LAUNCH';
  const taglineParts = taglineHeading.split(/\s*[–—]\s*/);
  const taglinePrefix = taglineParts[0] || 'Our Tagline';
  const taglineHighlight = taglineParts.slice(1).join(' – ') || '';

  const heroBgColor = resolveHexColor(heroSec?.bgColor);
  const heroBgRgb = hexToRgb(heroBgColor);
  const heroImageSrc = heroSec?.image?.trim() || DEFAULT_HERO_IMAGE;
  const heroHeadingText =
    heroSec?.heading ||
    `Integrated business, subsidy, and corporate advisory since ${settings?.incorporatedYear || '2019'}.`;

  const taglineBgColor = resolveHexColor(taglineSec?.bgColor);
  const taglineBgRgb = hexToRgb(taglineBgColor);

  return (
    <div className="bg-[#F4F7FB] pb-20">
      {/* Hero Banner */}
      {heroSec?.status !== 'inactive' && (
        <section
          className="group relative overflow-hidden bg-[#0B214D] text-white"
          style={{ backgroundColor: heroBgColor }}
        >
          {/* Layer 1: Full-bleed corporate/industrial photograph with subtle zoom */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src={heroImageSrc}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center animate-finraja-hero-zoom transition-transform duration-1000 ease-out group-hover:scale-105"
            />
          </div>

          {/* Layer 2: Natural semi-transparent Finraja blue gradient overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `linear-gradient(105deg, rgba(8, 24, 58, 0.90) 0%, rgba(${heroBgRgb}, 0.74) 48%, rgba(15, 152, 221, 0.28) 100%)`,
            }}
          />

          {/* Layer 3: Subtle decorative architectural grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-finraja-grid opacity-45"
          />

          <div className="finraja-container relative z-10 py-16 sm:py-20 lg:py-24">
            <RevealLTR immediate>
              <p className="text-xs font-semibold tracking-wide text-[#FFC906]">
                {settings?.legalName || 'Finraja Consultancy Private Limited'}
              </p>
              <h1 className="mt-2.5 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15] text-balance">
                {renderHeroHeading(heroHeadingText)}
              </h1>
              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-100 sm:text-[15.5px]">
                {heroSec?.description || settings?.footerSummary}
              </p>
              {heroSec?.buttonText && heroSec?.buttonUrl && (
                <div className="mt-7">
                  <ActionButton label={heroSec.buttonText} url={heroSec.buttonUrl} variant="gold" />
                </div>
              )}
            </RevealLTR>
          </div>
        </section>
      )}

      {/* 1 & 2. Founder Profiles (ordered via MySQL/CMS display_order) */}
      {foundersSec?.status !== 'inactive' && founders.length > 0 && (
        <section aria-labelledby="founders-heading" className="finraja-container pt-12 sm:pt-14">
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-wide text-[#0F98DD]">
              {foundersSec?.description || 'Founders & Leadership'}
            </p>
            <h2
              id="founders-heading"
              className="mt-1 font-display text-2xl font-bold text-[#0B214D] sm:text-3xl text-balance"
            >
              {foundersSec?.heading || 'Guided by experienced Chartered Accountants & Company Secretaries'}
            </h2>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {founders.map((founder, idx) => (
              <FounderProfileRow key={founder.id} founder={founder} index={idx} />
            ))}
          </div>
        </section>
      )}

      {/* 3. About Finraja / Business Introduction Section */}
      {introSec?.status !== 'inactive' && (
        <section aria-labelledby="about-finraja-heading" className="finraja-container pt-14 sm:pt-16">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-wide text-[#0F98DD]">
                  {settings?.legalName || 'Finraja Consultancy Private Limited'}
                </p>
                <h2
                  id="about-finraja-heading"
                  className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0B214D] sm:text-3xl"
                >
                  {introSec?.heading || aboutContent?.introHeading || 'About Finraja'}
                </h2>
                <div className="mt-4 h-0.5 w-14 rounded-full bg-[#FDA608]" aria-hidden="true" />
                {introSec?.buttonText && introSec?.buttonUrl && (
                  <div className="mt-6">
                    <ActionButton label={introSec.buttonText} url={introSec.buttonUrl} variant="blue" />
                  </div>
                )}
              </div>
              <div className="space-y-4 lg:col-span-7">
                <p className="text-[15px] leading-relaxed text-[#162238]">
                  {introSec?.description || aboutContent?.introBody}
                </p>
                {settings?.footerSummary && (
                  <p className="text-sm leading-relaxed text-[#6E7171]">{settings.footerSummary}</p>
                )}
                {introSec?.image && (
                  <div className="overflow-hidden rounded-xl border border-slate-200">
                    <img
                      src={introSec.image}
                      alt={introSec.heading || 'About Finraja'}
                      referrerPolicy="no-referrer"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            {whyChoose.length > 0 && (
              <div className="mt-10 border-t border-slate-100 pt-8">
                <h3 className="font-display text-lg font-bold text-[#0B214D]">How We Work</h3>
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {whyChoose.map((item, i) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-5"
                    >
                      <span className="font-mono text-xs font-medium tabular-nums text-[#0F98DD]">
                        0{i + 1}
                      </span>
                      <h4 className="mt-2 font-display text-base font-semibold text-[#0B214D]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#6E7171]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. Tagline Section — "Our Tagline – IDEA TO LAUNCH" */}
      {taglineSec?.status !== 'inactive' && (
        <section aria-label="Our Tagline" className="finraja-container pt-12 sm:pt-14">
          <div
            className="relative overflow-hidden rounded-2xl bg-[#0B214D] px-7 py-14 text-center text-white shadow-lg sm:px-12 sm:py-16"
            style={{
              backgroundColor: taglineBgColor,
              backgroundImage: `linear-gradient(135deg, rgba(8, 24, 58, 0.96) 0%, rgba(${taglineBgRgb}, 1) 52%, rgba(15, 75, 130, 0.96) 100%)`,
            }}
          >
            {/* Layer 1: Subtle decorative brand glow shapes */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#0F98DD]/20 blur-3xl" />
              <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#FFC906]/12 blur-3xl" />
            </div>

            {/* Layer 2: Subtle architectural grid pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-finraja-grid opacity-55"
            />

            <div className="relative z-10 mx-auto max-w-3xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                <span>{taglinePrefix}</span>
                {taglineHighlight && (
                  <>
                    <span className="mx-2.5 text-[#0F98DD]" aria-hidden="true">
                      –
                    </span>
                    <span className="text-[#FFC906]">{taglineHighlight}</span>
                  </>
                )}
              </h2>
              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#0F98DD] to-[#FDA608]" />
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-100 sm:text-[15.5px]">
                {taglineSec?.description || aboutContent?.taglineDescription}
              </p>
              {taglineSec?.buttonText && taglineSec?.buttonUrl && (
                <div className="mt-7 flex justify-center">
                  <ActionButton label={taglineSec.buttonText} url={taglineSec.buttonUrl} variant="gold" />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 5. Our Clients — Seamless Infinite LEFT-TO-RIGHT Logo Carousel */}
      {clientsSec?.status !== 'inactive' && (
        <div className="pt-12 sm:pt-14">
          <ClientLogoCarousel
            heading={clientsSec?.heading || aboutContent?.clientsHeading || 'Our Clients'}
            subheading={clientsSec?.description || aboutContent?.clientsSubheading}
            logos={clientLogos}
            speedSeconds={aboutContent?.marqueeSpeedSeconds || 30}
          />
        </div>
      )}

      {/* Head Office Callout */}
      {officeSec?.status !== 'inactive' && (
        <div className="finraja-container pt-12">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0B214D] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FFC906]">
                <MapPin className="h-3.5 w-3.5" />
                {officeSec?.heading || 'Head Office'}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold">
                {officeSec?.description || settings?.address}
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                {settings?.phonePrimary} · {settings?.emailPrimary}
              </p>
            </div>
            <ActionButton
              label={officeSec?.buttonText || 'Schedule Consultation'}
              url={officeSec?.buttonUrl || '/contact'}
              variant="gold"
            />
          </div>
        </div>
      )}
    </div>
  );
}
