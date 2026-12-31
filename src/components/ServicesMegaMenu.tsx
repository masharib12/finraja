import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ShieldCheck } from 'lucide-react';
import type { ServiceCategoryRecord, ServiceRecord } from '../types/cms.ts';
import { DynamicIcon } from './DynamicIcon.tsx';

export function getServiceHref(srv: ServiceRecord): string {
  const custom = srv.destinationUrl?.trim();
  if (custom && (custom.startsWith('/') || custom.startsWith('https://') || custom.startsWith('http://'))) {
    return custom;
  }
  return `/services/${srv.slug}`;
}

export function getCategoryHref(slug: string): string {
  return `/services?category=${encodeURIComponent(slug)}`;
}

function isExternalUrl(url: string): boolean {
  return url.startsWith('http://') || url.startsWith('https://');
}

function ServiceLink({
  srv,
  onNavigate,
  className,
  children,
}: {
  srv: ServiceRecord;
  onNavigate: () => void;
  className: string;
  children: React.ReactNode;
}) {
  const href = getServiceHref(srv);
  if (isExternalUrl(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={href} onClick={onNavigate} className={className}>
      {children}
    </Link>
  );
}

function ServiceIconBadge({ srv, size = 'sm' }: { srv: ServiceRecord; size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';
  const iconCls = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  if (srv.iconImage?.trim()) {
    return (
      <span
        className={`flex ${box} shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-0.5 transition-colors group-hover:border-[#0F98DD]`}
      >
        <img
          src={srv.iconImage}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
        />
      </span>
    );
  }
  return (
    <span
      className={`flex ${box} shrink-0 items-center justify-center rounded-lg bg-[#EBF6FC] text-[#0B214D] transition-all duration-200 group-hover:bg-[#0F98DD] group-hover:text-white`}
    >
      <DynamicIcon name={srv.icon} className={iconCls} />
    </span>
  );
}

export interface GroupedServices {
  category: {
    id: string;
    slug: string;
    name: string;
    subLabel?: string;
    description: string;
    icon: string;
  };
  items: ServiceRecord[];
}

export function buildServiceGroups(
  categories: ServiceCategoryRecord[],
  services: ServiceRecord[],
): GroupedServices[] {
  const activeServices = [...services]
    .filter((s) => s.isActive !== false)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const activeCategories = [...categories]
    .filter((c) => c.isActive !== false)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const assignedIds = new Set<string>();
  const groups: GroupedServices[] = [];

  for (const cat of activeCategories) {
    const items = activeServices.filter((s) => {
      if (s.categoryId && s.categoryId === cat.id) return true;
      if (!s.categoryId && s.category.trim().toLowerCase() === cat.name.trim().toLowerCase()) {
        return true;
      }
      return false;
    });
    if (items.length > 0) {
      for (const s of items) assignedIds.add(s.id);
      groups.push({
        category: {
          id: cat.id,
          slug: cat.slug,
          name: cat.name,
          subLabel: cat.subLabel || '',
          description: cat.description,
          icon: cat.icon || 'Briefcase',
        },
        items,
      });
    }
  }

  // Group any uncategorized active services gracefully under their category label
  const unassigned = activeServices.filter((s) => !assignedIds.has(s.id));
  if (unassigned.length > 0) {
    const fallbackMap = new Map<string, ServiceRecord[]>();
    for (const s of unassigned) {
      const label = s.category?.trim() || 'Consultancy Services';
      const list = fallbackMap.get(label) || [];
      list.push(s);
      fallbackMap.set(label, list);
    }
    for (const [label, items] of fallbackMap.entries()) {
      const slug = label
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      groups.push({
        category: {
          id: `fallback-${label}`,
          slug,
          name: label,
          subLabel: '',
          description: '',
          icon: 'Briefcase',
        },
        items,
      });
    }
  }

  return groups;
}

/** Distribute category groups cleanly into 3 balanced vertical columns */
function distributeIntoColumns(groups: GroupedServices[], numCols: number): GroupedServices[][] {
  if (groups.length <= numCols) {
    return groups.map((g) => [g]);
  }
  const cols: GroupedServices[][] = Array.from({ length: numCols }, () => []);
  const weights = new Array<number>(numCols).fill(0);

  // If the first group is significantly larger (e.g., Subsidy & Government Incentives with 9 services),
  // dedicate column 0 to it and distribute remaining groups evenly for optimal visual balance.
  const first = groups[0];
  const rest = groups.slice(1);
  if (first.items.length >= 6 && numCols === 3) {
    cols[0].push(first);
    const half = Math.ceil(rest.length / 2);
    rest.forEach((g, idx) => {
      cols[idx < half ? 1 : 2].push(g);
    });
    return cols;
  }

  for (const g of groups) {
    let minIdx = 0;
    for (let i = 1; i < numCols; i++) {
      if (weights[i] < weights[minIdx]) minIdx = i;
    }
    cols[minIdx].push(g);
    weights[minIdx] += g.items.length + 2; // weight header space + items
  }
  return cols;
}

function MegaMenuCategoryBlock({
  group,
  onClose,
}: {
  group: GroupedServices;
  onClose: () => void;
}) {
  const { category, items } = group;
  return (
    <div className="min-w-0">
      <Link
        to={getCategoryHref(category.slug)}
        onClick={onClose}
        className="group/cat mb-2 flex items-start justify-between gap-2 border-b border-slate-100 pb-2 transition-colors hover:border-[#0F98DD]/40"
      >
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-[#0B214D] transition-colors group-hover/cat:text-[#0F98DD]">
            <DynamicIcon
              name={category.icon}
              className="h-3.5 w-3.5 shrink-0 text-[#0F98DD]"
            />
            <span className="leading-tight">{category.name}</span>
          </p>
          {category.subLabel && (
            <p className="mt-0.5 pl-5 text-[10.5px] font-semibold tracking-wide text-[#0F98DD]">
              {category.subLabel}
            </p>
          )}
        </div>
        <ArrowRight className="mt-0.5 h-3 w-3 shrink-0 -translate-x-1 text-[#0F98DD] opacity-0 transition-all duration-200 group-hover/cat:translate-x-0 group-hover/cat:opacity-100" />
      </Link>

      <ul className="space-y-0.5">
        {items.map((srv) => (
          <li key={srv.id}>
            <ServiceLink
              srv={srv}
              onNavigate={onClose}
              className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-all duration-150 hover:bg-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F98DD]"
            >
              <ServiceIconBadge srv={srv} size="sm" />
              <span className="min-w-0 flex-1 text-[12.5px] font-medium leading-snug text-[#162238] transition-colors group-hover:text-[#0F98DD]">
                {srv.title}
              </span>
              <ArrowRight className="h-3 w-3 shrink-0 -translate-x-1 text-[#0F98DD] opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100" />
            </ServiceLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface ServicesMegaMenuProps {
  isOpen: boolean;
  categories: ServiceCategoryRecord[];
  services: ServiceRecord[];
  navy: string;
  primaryBlue: string;
  accentOrange: string;
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function ServicesMegaMenu({
  isOpen,
  categories,
  services,
  navy,
  primaryBlue,
  accentOrange,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: ServicesMegaMenuProps) {
  const groups = useMemo(
    () => buildServiceGroups(categories, services),
    [categories, services],
  );

  const columns = useMemo(
    () => distributeIntoColumns(groups, Math.min(Math.max(groups.length, 1), 3)),
    [groups],
  );

  const totalServices = useMemo(
    () => groups.reduce((acc, g) => acc + g.items.length, 0),
    [groups],
  );

  const featuredService = useMemo(
    () =>
      [...services]
        .filter((s) => s.isActive !== false && s.isFeatured)
        .sort((a, b) => a.sortOrder - b.sortOrder)[0] || null,
    [services],
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="services-mega-menu"
          role="region"
          aria-label="Finraja consultancy services menu"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="absolute left-1/2 top-full z-50 mt-0 w-[min(1340px,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-b-2xl border border-t-0 border-slate-200 bg-white text-[#162238] shadow-[0_24px_60px_-20px_rgba(11,33,77,0.28)]"
        >
          {/* Thin top Finraja brand bar connecting cleanly to header */}
          <div
            aria-hidden="true"
            className="h-[2px] w-full"
            style={{
              background: `linear-gradient(90deg, ${navy} 0%, ${primaryBlue} 55%, #FFC906 85%, ${accentOrange} 100%)`,
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-[196px_minmax(0,1fr)_218px]">
            {/* Left Column: Intro */}
            <div className="flex flex-col justify-between border-b border-slate-100 bg-[#F4F7FB] p-5 lg:border-b-0 lg:border-r">
              <div>
                <p
                  className="text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: primaryBlue }}
                >
                  Finraja Advisory
                </p>
                <h3
                  className="mt-1 font-display text-lg font-bold tracking-tight"
                  style={{ color: navy }}
                >
                  Our Services
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6E7171]">
                  Integrated subsidy, capital market, project finance, SEZ, secretarial, FEMA, and tax advisory.
                </p>
                <p className="mt-3 text-[11px] font-semibold text-[#0B214D]">
                  {groups.length} Categories · {totalServices} Services
                </p>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-3.5">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0B214D]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" style={{ color: primaryBlue }} />
                  Idea to Launch Advisory
                </p>
                <Link
                  to="/services"
                  onClick={onClose}
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold transition-colors hover:opacity-85"
                  style={{ color: primaryBlue }}
                >
                  <span>View all services</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Middle Area: All 7 Service Categories & 22 Individual Services */}
            <div className="p-5">
              {groups.length === 0 ? (
                <div className="flex h-full min-h-[160px] items-center justify-center rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
                  Services are currently being updated in the Admin CMS.
                </div>
              ) : (
                <div
                  className="grid gap-x-6 gap-y-5"
                  style={{
                    gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
                  }}
                >
                  {columns.map((colGroups, colIdx) => (
                    <div key={colIdx} className="min-w-0 space-y-4">
                      {colGroups.map((group) => (
                        <MegaMenuCategoryBlock
                          key={group.category.id}
                          group={group}
                          onClose={onClose}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Featured Service & Consultation CTA */}
            <div
              className="flex flex-col justify-between p-5 text-white"
              style={{
                background: `linear-gradient(155deg, #08183A 0%, ${navy} 60%, #12316B 100%)`,
              }}
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FFC906]">
                  {featuredService ? 'Featured Service' : 'Speak with Advisors'}
                </p>
                {featuredService ? (
                  <>
                    <h4 className="mt-2 font-display text-base font-bold leading-snug text-white">
                      {featuredService.title}
                    </h4>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-200">
                      {featuredService.shortDescription}
                    </p>
                    <ServiceLink
                      srv={featuredService}
                      onNavigate={onClose}
                      className="group mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFC906] transition-colors hover:text-white"
                    >
                      <span>Explore service</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </ServiceLink>
                  </>
                ) : (
                  <>
                    <h4 className="mt-2 font-display text-base font-bold leading-snug text-white">
                      Need guidance on your project?
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-200">
                      Discuss funding, incentives, approvals, or compliance directly with Finraja’s CA &amp; CS team.
                    </p>
                  </>
                )}
              </div>

              <div className="mt-5 space-y-2 border-t border-white/15 pt-4">
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-[#FDA608] px-3 text-xs font-semibold text-[#0B214D] transition-colors hover:bg-[#FFC906] whitespace-nowrap"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/#eligibility-checker"
                  onClick={onClose}
                  className="inline-flex h-9 w-full items-center justify-center rounded-lg border border-white/25 bg-white/5 px-3 text-xs font-medium text-white transition-colors hover:bg-white/15 whitespace-nowrap"
                >
                  Check Eligibility
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface MobileServicesAccordionProps {
  label: string;
  categories: ServiceCategoryRecord[];
  services: ServiceRecord[];
  isLightHeader: boolean;
  primaryBlue: string;
  headerText: string;
  onNavigate: () => void;
}

export function MobileServicesAccordion({
  label,
  categories,
  services,
  isLightHeader,
  primaryBlue,
  headerText,
  onNavigate,
}: MobileServicesAccordionProps) {
  const [expanded, setExpanded] = useState(false);
  const groups = useMemo(
    () => buildServiceGroups(categories, services),
    [categories, services],
  );

  return (
    <div className={`border-b py-1.5 ${isLightHeader ? 'border-slate-100' : 'border-white/5'}`}>
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex w-full items-center justify-between py-2 text-left text-sm font-semibold cursor-pointer"
        style={{ color: expanded ? primaryBlue : headerText }}
      >
        <span>{label}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div
              className={`mb-3 ml-1 max-h-[60vh] space-y-4 overflow-y-auto border-l pl-3 pr-1 pt-1 ${
                isLightHeader ? 'border-slate-200' : 'border-white/15'
              }`}
            >
              {groups.map(({ category, items }) => (
                <div key={category.id}>
                  <Link
                    to={getCategoryHref(category.slug)}
                    onClick={onNavigate}
                    className={`mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                      isLightHeader ? 'text-[#0B214D] hover:text-[#0F98DD]' : 'text-[#FFC906]'
                    }`}
                  >
                    <DynamicIcon name={category.icon} className="h-3.5 w-3.5 shrink-0 text-[#0F98DD]" />
                    <span>{category.name}</span>
                  </Link>
                  {category.subLabel && (
                    <p
                      className={`mb-1 pl-5 text-[10.5px] font-semibold ${
                        isLightHeader ? 'text-[#0F98DD]' : 'text-slate-300'
                      }`}
                    >
                      {category.subLabel}
                    </p>
                  )}
                  <ul className="space-y-0.5">
                    {items.map((srv) => (
                      <li key={srv.id}>
                        <ServiceLink
                          srv={srv}
                          onNavigate={onNavigate}
                          className={`group flex items-center gap-2 rounded-lg p-1.5 transition-colors ${
                            isLightHeader ? 'hover:bg-[#F4F7FB]' : 'hover:bg-white/10'
                          }`}
                        >
                          <ServiceIconBadge srv={srv} size="sm" />
                          <span
                            className={`text-xs font-medium ${
                              isLightHeader ? 'text-[#162238]' : 'text-white'
                            }`}
                          >
                            {srv.title}
                          </span>
                        </ServiceLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <Link
                to="/services"
                onClick={onNavigate}
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold"
                style={{ color: isLightHeader ? primaryBlue : '#FFC906' }}
              >
                <span>View all services</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
