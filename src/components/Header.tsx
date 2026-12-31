import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import type { MenuItem } from '../types/cms.ts';
import { FinrajaLogo } from './FinrajaLogo.tsx';
import { DynamicIcon } from './DynamicIcon.tsx';
import { MobileServicesAccordion, ServicesMegaMenu } from './ServicesMegaMenu.tsx';
import { safeHref } from '../lib/format.ts';

function isLightHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return true;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 155;
}

export function Header() {
  const { data } = useCms();
  const location = useLocation();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const settings = data?.settings;
  const branding = data?.branding;
  const headerCfg = branding?.headerSettings;
  const allMenus = data?.menus ?? [];
  const serviceCategories = data?.serviceCategories ?? [];
  const servicesList = data?.services ?? [];
  const servicesMenuItem = useMemo(
    () =>
      allMenus.find(
        (m) =>
          !m.parentId &&
          m.isEnabled &&
          (m.id === 'm-services' || m.url.split('?')[0] === '/services'),
      ) || null,
    [allMenus],
  );

  const headerBg = headerCfg?.bgColor || '#FFFFFF';
  const headerText = headerCfg?.textColor || '#0B214D';
  const isLightHeader = isLightHex(headerBg);
  const isSticky = headerCfg?.sticky !== false;
  const showLogo = headerCfg?.showLogo !== false;
  const logoVariant = headerCfg?.logoVariant || 'primary';
  const logoHeight = headerCfg?.logoHeight || 48;
  const headerLogoWidth = branding?.headerLogoWidth || 176;
  const primaryBlue = branding?.brandColours?.primaryBlue || '#0F98DD';
  const navy = branding?.brandColours?.secondaryNavy || '#0B214D';
  const buttonBg = branding?.brandColours?.buttonBg || primaryBlue;
  const accentOrange = branding?.brandColours?.accentOrange || '#FDA608';

  const topMenus = useMemo(
    () => allMenus.filter((m) => !m.parentId && m.showDesktop && m.isEnabled).sort((a, b) => a.sortOrder - b.sortOrder),
    [allMenus],
  );

  const mobileMenus = useMemo(
    () => allMenus.filter((m) => !m.parentId && m.showMobile && m.isEnabled).sort((a, b) => a.sortOrder - b.sortOrder),
    [allMenus],
  );

  const tickerBlogs = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const published = (data?.blogs ?? [])
      .filter(
        (b) =>
          (!b.status || b.status === 'published') &&
          (!b.publishedAt || b.publishedAt.slice(0, 10) <= today),
      )
      .sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
    const flagged = published.filter((b) => b.isTicker);
    return flagged.length > 0 ? flagged : published.slice(0, 4);
  }, [data?.blogs]);

  const tickerLoop = useMemo(() => {
    if (tickerBlogs.length === 0) return [];
    const half =
      tickerBlogs.length < 4
        ? [...tickerBlogs, ...tickerBlogs]
        : tickerBlogs;
    return [...half, ...half];
  }, [tickerBlogs]);

  const getChildren = (parentId: string): MenuItem[] =>
    allMenus.filter((m) => m.parentId === parentId && m.isEnabled).sort((a, b) => a.sortOrder - b.sortOrder);

  const groupChildren = (items: MenuItem[]) => {
    const map = new Map<string, MenuItem[]>();
    for (const item of items) {
      const group = item.columnGroup || 'Directory';
      const list = map.get(group) || [];
      list.push(item);
      map.set(group, list);
    }
    return Array.from(map.entries());
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenuId(null);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenuId(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (!openMenuId) return;
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, [openMenuId]);

  const handleMouseEnter = (id: string) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenMenuId(id);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenuId(null);
    }, 150);
  };

  const isActive = (url: string) => {
    if (url === '/') return location.pathname === '/';
    return location.pathname.startsWith(url.split('?')[0]);
  };

  const ctaUrl = safeHref(settings?.headerCtaUrl, '/#eligibility-checker');

  const isServicesMenu = (item: MenuItem) =>
    item.id === 'm-services' || item.url.split('?')[0] === '/services';
  const isServicesOpen = Boolean(servicesMenuItem && openMenuId === servicesMenuItem.id);

  return (
    <header
      ref={headerRef}
      className={`${isSticky ? 'sticky top-0' : 'relative'} z-50 w-full transition-shadow duration-200 ${
        isLightHeader ? 'border-b border-slate-200' : 'border-b border-white/10'
      } ${scrolled ? 'shadow-md' : ''}`}
      style={{ backgroundColor: headerBg, color: headerText }}
    >
      {/* Slim official logo color accent bar across the very top */}
      <div
        className="h-[3px] w-full"
        style={{
          background: `linear-gradient(90deg, ${navy} 0%, ${primaryBlue} 50%, ${branding?.brandColours?.accentYellow || '#FFC906'} 82%, ${accentOrange} 100%)`,
        }}
        aria-hidden="true"
      />

      {/* Dynamic Latest Updates Topbar Ticker (hidden when no published updates exist) */}
      {tickerLoop.length > 0 && (
        <div
          className="w-full overflow-hidden border-b border-white/10 bg-[#0B214D] text-white"
          role="region"
          aria-label="Latest policy updates and notifications"
        >
          <div className="finraja-container flex items-stretch">
            <div className="relative z-10 flex shrink-0 items-center bg-[#FDA608] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0B214D] whitespace-nowrap sm:px-4">
              Latest Updates
            </div>
            <div className="relative flex flex-1 items-center overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#0B214D] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#0B214D] to-transparent"
              />
              <div className="animate-finraja-marquee flex items-center py-1.5">
                {tickerLoop.map((b, idx) => (
                  <span
                    key={`${b.id}-${idx}`}
                    className="inline-flex shrink-0 items-center"
                  >
                    <Link
                      to={`/blogs/${b.slug}`}
                      className="inline-flex items-center gap-2 px-4 text-[11px] text-slate-100 transition-colors hover:text-[#FFC906] whitespace-nowrap sm:px-5 sm:text-xs"
                    >
                      {b.publishedAt && (
                        <span className="font-mono text-[10px] font-medium text-[#FFC906] tabular-nums sm:text-[11px]">
                          {b.publishedAt}
                        </span>
                      )}
                      <span>{b.title}</span>
                    </Link>
                    <span
                      aria-hidden="true"
                      className="h-3 w-px shrink-0 bg-white/25"
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Slim Header Contact Strip */}
      {(settings?.phonePrimary || settings?.phoneSecondary || settings?.emailPrimary) && (
        <div
          className={`w-full border-b text-[11px] ${
            isLightHeader
              ? 'border-slate-200/80 bg-[#F8FAFC] text-[#0B214D]'
              : 'border-white/10 bg-[#08183A] text-slate-200'
          }`}
        >
          <div className="finraja-container flex flex-wrap items-center justify-end gap-x-5 gap-y-1 py-1.5">
            {settings?.phonePrimary && (
              <a
                href={safeHref(`tel:${settings.phonePrimary}`)}
                className="inline-flex items-center gap-1.5 font-medium tabular-nums transition-colors hover:text-[#0F98DD] whitespace-nowrap"
              >
                <Phone className="h-3 w-3 shrink-0 text-[#0F98DD]" aria-hidden="true" />
                <span>{settings.phonePrimary}</span>
              </a>
            )}
            {settings?.phoneSecondary && (
              <a
                href={safeHref(`tel:${settings.phoneSecondary}`)}
                className="inline-flex items-center gap-1.5 font-medium tabular-nums transition-colors hover:text-[#0F98DD] whitespace-nowrap"
              >
                <Phone className="h-3 w-3 shrink-0 text-[#0F98DD]" aria-hidden="true" />
                <span>{settings.phoneSecondary}</span>
              </a>
            )}
            {settings?.emailPrimary && (
              <a
                href={safeHref(`mailto:${settings.emailPrimary}`)}
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#0F98DD] whitespace-nowrap"
              >
                <Mail className="h-3 w-3 shrink-0 text-[#0F98DD]" aria-hidden="true" />
                <span>{settings.emailPrimary}</span>
              </a>
            )}
          </div>
        </div>
      )}

      <div className="finraja-container flex h-[74px] items-center justify-between gap-4">
        {/* Zone 1: Official Finraja logo */}
        {showLogo ? (
          <Link
            to="/"
            className="flex shrink-0 items-center rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F98DD]"
            aria-label={branding?.logoAltText || 'Finraja Home'}
          >
            {/* Desktop/tablet logo */}
            <span className="hidden sm:inline-flex items-center">
              <FinrajaLogo
                branding={branding}
                variant={logoVariant}
                label={settings?.logoText || 'Finraja'}
                height={Math.min(60, Math.max(32, logoHeight))}
                width={undefined}
                className="max-w-[240px]"
                showSurface={!isLightHeader && logoVariant !== 'dark'}
              />
            </span>
            {/* Mobile logo (preserves aspect ratio & fits comfortably) */}
            <span className="inline-flex items-center sm:hidden">
              <FinrajaLogo
                branding={branding}
                variant={branding?.mobileLogo ? 'mobile' : logoVariant}
                label={settings?.logoText || 'Finraja'}
                height={Math.min(44, Math.max(30, Math.round(logoHeight * 0.8)))}
                className="max-w-[165px]"
                showSurface={!isLightHeader && logoVariant !== 'dark'}
              />
            </span>
            <span className="sr-only" data-logo-target-width={headerLogoWidth}>
              {branding?.logoAltText || 'Finraja'}
            </span>
          </Link>
        ) : (
          <Link
            to="/"
            className="font-display text-xl font-bold tracking-tight whitespace-nowrap shrink-0"
            style={{ color: headerText }}
          >
            {settings?.logoText || 'Finraja'}
          </Link>
        )}

        {/* Zone 2: Dynamic Database-driven Navigation & Mega Menus */}
        <nav
          className="hidden xl:flex items-center gap-5"
          aria-label="Main navigation"
        >
          {topMenus.map((item) => {
            const isSrv = isServicesMenu(item);
            const children = getChildren(item.id);
            const hasMega = isSrv ? true : item.isMegaMenu && children.length > 0;
            const active = isActive(item.url);

            if (!hasMega) {
              return (
                <Link
                  key={item.id}
                  to={item.url}
                  className="relative py-2 text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F98DD] rounded hover:opacity-80"
                  style={{
                    color: active ? primaryBlue : item.isFeatured ? accentOrange : headerText,
                  }}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full"
                      style={{ backgroundColor: primaryBlue }}
                    />
                  )}
                </Link>
              );
            }

            const isOpen = openMenuId === item.id;

            // Dynamic database-driven Services Mega Menu (rendered flush below header)
            if (isSrv) {
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    onClick={() => setOpenMenuId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls="services-mega-menu"
                    className="relative inline-flex items-center gap-1 py-2 text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F98DD] rounded cursor-pointer hover:opacity-80"
                    style={{ color: active || isOpen ? primaryBlue : headerText }}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                    {(active || isOpen) && (
                      <span
                        className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full"
                        style={{ backgroundColor: primaryBlue }}
                      />
                    )}
                  </button>
                </div>
              );
            }

            const groups = groupChildren(children);

            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.id)}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenuId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="inline-flex items-center gap-1 py-2 text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F98DD] rounded cursor-pointer hover:opacity-80"
                  style={{ color: active || isOpen ? primaryBlue : headerText }}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="fixed left-1/2 top-[77px] z-50 w-[min(920px,calc(100vw-3rem))] -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-6 text-[#162238] shadow-2xl"
                      onMouseEnter={() => handleMouseEnter(item.id)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="grid grid-cols-12 gap-6">
                        <div
                          className="col-span-9 grid gap-6"
                          style={{
                            gridTemplateColumns: `repeat(${Math.min(Math.max(groups.length, 2), 3)}, minmax(0, 1fr))`,
                          }}
                        >
                          {groups.map(([groupName, groupItems]) => (
                            <div key={groupName}>
                              <p className="mb-3 border-b border-slate-100 pb-2 text-xs font-semibold text-slate-500">
                                {groupName}
                              </p>
                              <ul className="space-y-1.5">
                                {groupItems.map((child) => (
                                  <li key={child.id}>
                                    <Link
                                      to={child.url}
                                      onClick={() => setOpenMenuId(null)}
                                      className="group flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-[#F4F7FB]"
                                    >
                                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#EBF6FC] text-[#0B214D] transition-colors group-hover:bg-[#0F98DD] group-hover:text-white">
                                        <DynamicIcon name={child.icon} className="h-4 w-4" />
                                      </span>
                                      <span className="min-w-0">
                                        <span className="block text-[13px] font-semibold text-[#0B214D] group-hover:text-[#0F98DD]">
                                          {child.label}
                                        </span>
                                        {child.description && (
                                          <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                                            {child.description}
                                          </span>
                                        )}
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>

                        <div
                          className="col-span-3 flex flex-col justify-between rounded-lg p-5 text-white"
                          style={{ backgroundColor: navy }}
                        >
                          <div>
                            <p className="text-xs font-medium text-[#FFC906]">Finraja Advisory</p>
                            <h4 className="mt-2 font-display text-base font-semibold leading-snug">
                              Unsure which scheme fits your project?
                            </h4>
                            <p className="mt-2 text-xs leading-relaxed text-slate-300">
                              Map your sector, district, and estimated investment against active policies.
                            </p>
                          </div>
                          <Link
                            to="/#eligibility-checker"
                            onClick={() => setOpenMenuId(null)}
                            className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 whitespace-nowrap"
                            style={{ backgroundColor: primaryBlue }}
                          >
                            <span>Start check</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          {ctaUrl.startsWith('/#') || ctaUrl.startsWith('#') ? (
            <Link
              to={ctaUrl}
              className="hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B214D]"
              style={{ backgroundColor: buttonBg }}
            >
              {settings?.headerCtaLabel || 'Check Eligibility'}
            </Link>
          ) : (
            <a
              href={ctaUrl}
              className="hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B214D]"
              style={{ backgroundColor: buttonBg }}
            >
              {settings?.headerCtaLabel || 'Check Eligibility'}
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors xl:hidden cursor-pointer ${
              isLightHeader
                ? 'border-slate-300 text-[#0B214D] hover:bg-slate-100'
                : 'border-white/20 text-white hover:bg-white/10'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Wide Services Mega Menu anchored flush below header (desktop) */}
      {servicesMenuItem && (
        <div className="hidden xl:block">
          <ServicesMegaMenu
            isOpen={isServicesOpen}
            categories={serviceCategories}
            services={servicesList}
            navy={navy}
            primaryBlue={primaryBlue}
            accentOrange={accentOrange}
            onClose={() => setOpenMenuId(null)}
            onMouseEnter={() => handleMouseEnter(servicesMenuItem.id)}
            onMouseLeave={handleMouseLeave}
          />
        </div>
      )}

      {/* Responsive Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className={`overflow-hidden border-t xl:hidden ${
              isLightHeader ? 'border-slate-200 bg-white' : 'border-white/10 bg-[#08183A]'
            }`}
          >
            <div className="max-h-[75vh] overflow-y-auto px-4 py-4 sm:px-6">
              <div className="space-y-1">
                {mobileMenus.map((item) => {
                  if (isServicesMenu(item)) {
                    return (
                      <MobileServicesAccordion
                        key={item.id}
                        label={item.label}
                        categories={serviceCategories}
                        services={servicesList}
                        isLightHeader={isLightHeader}
                        primaryBlue={primaryBlue}
                        headerText={headerText}
                        onNavigate={() => setMobileOpen(false)}
                      />
                    );
                  }
                  const children = getChildren(item.id);
                  return (
                    <div
                      key={item.id}
                      className={`border-b py-1.5 ${isLightHeader ? 'border-slate-100' : 'border-white/5'}`}
                    >
                      <Link
                        to={item.url}
                        className="block py-2 text-sm font-semibold"
                        style={{ color: isActive(item.url) ? primaryBlue : headerText }}
                      >
                        {item.label}
                      </Link>
                      {children.length > 0 && (
                        <div
                          className={`mb-2 ml-3 space-y-1 border-l pl-3 ${
                            isLightHeader ? 'border-slate-200' : 'border-white/15'
                          }`}
                        >
                          {children.map((child) => (
                            <Link
                              key={child.id}
                              to={child.url}
                              className={`block py-1 text-xs ${
                                isLightHeader
                                  ? 'text-slate-600 hover:text-[#0F98DD]'
                                  : 'text-slate-300 hover:text-[#FFC906]'
                              }`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  to={ctaUrl}
                  className="inline-flex h-11 items-center justify-center rounded-lg px-4 text-sm font-semibold text-white"
                  style={{ backgroundColor: buttonBg }}
                >
                  {settings?.headerCtaLabel || 'Check Eligibility'}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
