import { useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import { FinrajaLogo } from './FinrajaLogo.tsx';
import { safeHref } from '../lib/format.ts';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Footer() {
  const { data } = useCms();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const settings = data?.settings;
  const branding = data?.branding;
  const footerCfg = branding?.footerSettings;
  const services = data?.services.slice(0, 6) ?? [];
  const states = data?.states.slice(0, 7) ?? [];

  const bgColor = footerCfg?.bgColor || '#0B214D';
  const textColor = footerCfg?.textColor || '#E2E8F0';
  const showLogo = footerCfg?.showLogo !== false;
  const logoVariant = footerCfg?.logoVariant || 'primary';
  const logoHeight = footerCfg?.logoHeight || 48;
  const footerLogoWidth = branding?.footerLogoWidth || 168;
  const showLogoSurface = footerCfg?.showLogoSurface !== false;
  const yellow = branding?.brandColours?.accentYellow || '#FFC906';
  const primaryBlue = branding?.brandColours?.primaryBlue || '#0F98DD';
  const orange = branding?.brandColours?.accentOrange || '#FDA608';

  const socialEntries = [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: settings?.socialLinks?.linkedin?.trim() || 'https://finraja.com/',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      id: 'twitter',
      label: 'Twitter / X',
      url: settings?.socialLinks?.twitter?.trim() || 'https://finraja.com/',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: settings?.socialLinks?.facebook?.trim() || 'https://finraja.com/',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />
        </svg>
      ),
    },
    {
      id: 'youtube',
      label: 'YouTube',
      url: settings?.socialLinks?.youtube?.trim() || 'https://finraja.com/',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814M9.545 15.568V8.432L15.818 12z" />
        </svg>
      ),
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: settings?.socialLinks?.instagram?.trim() || 'https://finraja.com/',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069m0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073m0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162m0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4m6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44" />
        </svg>
      ),
    },
  ];

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!cleaned || !EMAIL_PATTERN.test(cleaned)) {
      setFeedback({ type: 'err', text: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleaned,
          sourcePage: location.pathname || 'footer',
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
      if (!res.ok) {
        setFeedback({ type: 'err', text: json.error || 'Could not subscribe. Please try again.' });
        return;
      }
      setEmail('');
      setFeedback({
        type: 'ok',
        text: json.message || 'Thank you for subscribing to Finraja updates.',
      });
    } catch {
      setFeedback({ type: 'err', text: 'Network error. Please try again shortly.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      className="border-t border-white/10"
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      {/* Subtle brand color ribbon */}
      <div
        className="h-[3px] w-full"
        style={{
          background: `linear-gradient(90deg, ${primaryBlue} 0%, ${yellow} 50%, ${orange} 100%)`,
        }}
        aria-hidden="true"
      />

      <div className="finraja-container py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,0.72fr)_minmax(0,1.1fr)_minmax(0,1.25fr)] lg:gap-7 xl:gap-8">
          {/* Brand Column */}
          <div>
            {showLogo ? (
              <Link
                to="/"
                className="inline-block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F98DD]"
                aria-label={branding?.logoAltText || 'Finraja Home'}
              >
                <FinrajaLogo
                  branding={branding}
                  variant={logoVariant}
                  label={settings?.logoText || 'Finraja'}
                  height={Math.min(72, Math.max(32, logoHeight))}
                  showSurface={showLogoSurface && logoVariant !== 'dark'}
                />
                <span className="sr-only" data-logo-target-width={footerLogoWidth}>
                  {branding?.logoAltText || 'Finraja'}
                </span>
              </Link>
            ) : (
              <Link to="/" className="font-display text-xl font-bold text-white">
                {settings?.logoText || 'Finraja'}
              </Link>
            )}

            <p className="mt-3 text-xs font-medium" style={{ color: yellow }}>
              {settings?.legalName || 'Finraja Consultancy Private Limited'} · {settings?.tagline || 'Idea to Launch'}
            </p>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed opacity-85">
              {settings?.footerSummary}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs opacity-80">
              <Link to="/calculators" className="hover:text-[#FFC906] transition-colors">Calculators</Link>
              <Link to="/success-stories" className="hover:text-[#FFC906] transition-colors">Success Stories</Link>
              <Link to="/blogs" className="hover:text-[#FFC906] transition-colors">Updates</Link>
              <Link to="/admin" className="hover:text-[#FFC906] transition-colors">Admin CMS</Link>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white">Advisory Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="opacity-80 transition-colors hover:text-[#FFC906] hover:opacity-100"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* State Policies Column */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white">State Policies</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {states.map((st) => (
                <li key={st.id}>
                  <Link
                    to={`/state-schemes/${st.slug}`}
                    className="opacity-80 transition-colors hover:text-[#FFC906] hover:opacity-100"
                  >
                    {st.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white">Head Office</h3>
            <ul className="mt-4 space-y-3 text-sm opacity-85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: yellow }} />
                <span>{settings?.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" style={{ color: yellow }} />
                <span className="tabular-nums leading-relaxed">
                  <a href={safeHref(`tel:${settings?.phonePrimary}`)} className="hover:text-white">
                    {settings?.phonePrimary}
                  </a>
                  {settings?.phoneSecondary && (
                    <>
                      <br />
                      <a href={safeHref(`tel:${settings.phoneSecondary}`)} className="hover:text-white">
                        {settings.phoneSecondary}
                      </a>
                    </>
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" style={{ color: yellow }} />
                <span className="flex flex-col gap-0.5">
                  <a href={safeHref(`mailto:${settings?.emailPrimary}`)} className="hover:text-white">
                    {settings?.emailPrimary}
                  </a>
                  {settings?.emailSecondary && (
                    <a href={safeHref(`mailto:${settings.emailSecondary}`)} className="hover:text-white">
                      {settings.emailSecondary}
                    </a>
                  )}
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="font-display text-sm font-semibold text-white">
              Stay Updated with Finraja
            </h3>
            <p className="mt-4 text-xs leading-relaxed opacity-80 sm:text-[13px]">
              Subscribe to receive the latest government subsidy updates, industrial policies and business advisory insights.
            </p>
            <form onSubmit={(e) => void handleSubscribe(e)} noValidate className="mt-4 space-y-2.5">
              <div>
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email Address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder="Enter your email address"
                  disabled={submitting}
                  className="h-10 w-full rounded-lg border border-white/20 bg-white/10 px-3.5 text-sm text-white placeholder:text-slate-300/75 transition-colors focus:border-[#FFC906] focus:bg-white/15 focus:outline-none disabled:opacity-60"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#FDA608] px-4 text-sm font-semibold text-[#0B214D] shadow-sm transition-all hover:bg-[#FFC906] disabled:cursor-not-allowed disabled:opacity-70 whitespace-nowrap cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Subscribing...</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </>
                )}
              </button>
              {feedback && (
                <p
                  role={feedback.type === 'err' ? 'alert' : 'status'}
                  className={`flex items-start gap-1.5 text-xs leading-snug ${
                    feedback.type === 'ok' ? 'text-[#FFC906]' : 'text-rose-300'
                  }`}
                >
                  {feedback.type === 'ok' ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{feedback.text}</span>
                </p>
              )}
            </form>

            {/* Social Media Icons */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5" aria-label="Finraja social media links">
              {socialEntries.map((s) => (
                <a
                  key={s.id}
                  href={safeHref(s.url, 'https://finraja.com/')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/8 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FFC906] hover:bg-[#FFC906] hover:text-[#0B214D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC906]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs opacity-70 sm:flex-row sm:items-center">
          <p>{settings?.copyrightText}</p>
          <p>Indicative scheme guides — always confirm final rates against official government notifications.</p>
        </div>
      </div>
    </footer>
  );
}
