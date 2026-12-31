import { useMemo, useState } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import type {
  ServiceEnquirySection,
  ServiceSchemeAccordionItem,
  ServiceSchemeNumberedItem,
  ServiceSchemeSection,
  ServiceSchemeSubsection,
  ServiceSchemeTab,
} from '../types/cms.ts';
import { DynamicIcon } from './DynamicIcon.tsx';
import {
  FinancialAssistanceCard,
  ServiceCTA,
  ServiceDataTable,
  ServiceFeatureGrid,
  ServiceInfoCard,
  ServiceProcessSteps,
  ServiceSection,
  ServiceTabs,
  ServiceTags,
} from './service/index.ts';
import { renderTextWithLinks } from './service/ServiceInfoCard.tsx';

function NumberedItemsList({ items }: { items: ServiceSchemeNumberedItem[] }) {
  if (items.length === 0) return null;
  return (
    <ol className="space-y-3">
      {items.map((item, idx) => (
        <li
          key={`${item.number || idx}-${item.text.slice(0, 24)}`}
          className="rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-white p-4 text-sm leading-relaxed text-[var(--svc-text-primary)]"
        >
          <div className="flex items-start gap-3">
            <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-[var(--svc-radius-control)] bg-[var(--brand-navy)] px-1.5 font-display text-xs font-bold text-[var(--brand-yellow)]">
              {item.number || idx + 1}
            </span>
            <div className="min-w-0 flex-1 space-y-2.5 pt-0.5">
              <p className="whitespace-pre-line">{item.text}</p>
              {item.subItems && item.subItems.length > 0 && (
                <ul className="space-y-1.5 border-l-2 border-[var(--brand-primary)]/35 pl-4">
                  {item.subItems.map((sub, sIdx) => (
                    <li
                      key={`${sIdx}-${sub.slice(0, 20)}`}
                      className="flex items-start gap-2 text-sm leading-relaxed text-[var(--svc-text-primary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-orange)]" />
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

function RegulatoryAccordionBlock({
  eyebrow,
  heading,
  description,
  items,
  defaultOpen = true,
}: {
  eyebrow?: string;
  heading?: string;
  description?: string;
  items: ServiceSchemeAccordionItem[];
  defaultOpen?: boolean;
}) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    items.forEach((item, idx) => {
      init[item.id] = defaultOpen ? true : idx === 0;
    });
    return init;
  });

  const allExpanded = items.every((item) => openIds[item.id]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    const nextState = !allExpanded;
    const next: Record<string, boolean> = {};
    items.forEach((item) => {
      next[item.id] = nextState;
    });
    setOpenIds(next);
  };

  return (
    <div className="space-y-4">
      {(eyebrow || heading || description) && (
        <div className="rounded-[var(--svc-radius-inner)] border border-[var(--brand-navy)]/15 bg-gradient-to-r from-[#0B214D] via-[#0B214D] to-[#12316B] p-5 text-white sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              {eyebrow && (
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-yellow)]">
                  {eyebrow}
                </p>
              )}
              {heading && (
                <h3 className="mt-1 font-display text-lg font-bold leading-snug text-white sm:text-xl">
                  {heading}
                </h3>
              )}
              {description && (
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={toggleAll}
              className="shrink-0 self-start rounded-[var(--svc-radius-control)] border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:self-center cursor-pointer"
            >
              {allExpanded ? 'Collapse All Sections' : 'Expand All Sections'}
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {items.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          return (
            <div
              key={item.id}
              id={item.id}
              className="scroll-mt-24 overflow-hidden rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-white transition-colors hover:border-[var(--svc-border-accent)]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`acc-panel-${item.id}`}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-4 bg-[var(--svc-surface-soft)] px-5 py-4 text-left transition-colors hover:bg-[var(--svc-surface-tint)]/70 cursor-pointer"
              >
                <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                  {item.badge && (
                    <span className="inline-flex shrink-0 items-center rounded-[var(--svc-radius-control)] bg-[var(--brand-navy)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--brand-yellow)]">
                      {item.badge}
                    </span>
                  )}
                  <span className="font-display text-sm font-bold leading-snug text-[var(--svc-text-heading)] sm:text-base">
                    {item.title}
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--brand-primary)] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                id={`acc-panel-${item.id}`}
                hidden={!isOpen}
                className="border-t border-[var(--svc-border)] bg-[var(--svc-surface-muted)]/60 p-5 space-y-4"
              >
                {item.intro && (
                  <p className="text-sm font-medium leading-relaxed text-[var(--svc-text-heading)] whitespace-pre-line">
                    {item.intro}
                  </p>
                )}
                {item.items.length > 0 && <NumberedItemsList items={item.items} />}
                {item.closingNote && (
                  <p className="rounded-[var(--svc-radius-control)] border border-[var(--svc-border-accent)] bg-[var(--svc-surface-tint)]/60 px-4 py-3 text-sm leading-relaxed text-[var(--svc-text-heading)]">
                    {item.closingNote}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function accentContainerClass(accent?: ServiceSchemeSubsection['accent']): string {
  if (accent === 'navy') {
    return 'border-[var(--brand-navy)]/20 border-l-4 border-l-[var(--brand-navy)] bg-[var(--svc-surface-muted)]';
  }
  if (accent === 'blue') {
    return 'border-[var(--svc-border-accent)] border-l-4 border-l-[var(--brand-primary)] bg-[var(--svc-surface-tint)]/35';
  }
  if (accent === 'amber') {
    return 'border-amber-200 border-l-4 border-l-[var(--brand-orange)] bg-amber-50/45';
  }
  return 'border-[var(--svc-border)] bg-[var(--svc-surface-muted)]';
}

function SubsectionBlock({ sec }: { sec: ServiceSchemeSubsection }) {
  const hasTopContent = Boolean(
    sec.heading ||
      sec.body ||
      (sec.bullets && sec.bullets.length > 0) ||
      (sec.numberedItems && sec.numberedItems.length > 0) ||
      (sec.cards && sec.cards.length > 0),
  );

  return (
    <div
      className={`rounded-[var(--svc-radius-inner)] border p-5 sm:p-6 ${accentContainerClass(
        sec.accent,
      )}`}
    >
      {sec.heading && (
        <h4 className="font-display text-base font-bold text-[var(--svc-text-heading)]">
          {sec.heading}
        </h4>
      )}
      {sec.body && (
        <p
          className={`${
            sec.heading ? 'mt-2.5' : ''
          } text-sm leading-relaxed text-[var(--svc-text-primary)] whitespace-pre-line`}
        >
          {sec.body}
        </p>
      )}
      {sec.bullets && sec.bullets.length > 0 && (
        <div className={sec.heading || sec.body ? 'mt-4' : ''}>
          <ServiceFeatureGrid
            items={sec.bullets}
            style={sec.bulletStyle}
            columns={
              sec.bulletStyle === 'decimal' && sec.bullets.length > 6
                ? 2
                : sec.bullets.length === 1
                  ? 1
                  : undefined
            }
          />
        </div>
      )}
      {sec.numberedItems && sec.numberedItems.length > 0 && (
        <div className={sec.heading || sec.body || (sec.bullets && sec.bullets.length > 0) ? 'mt-4' : ''}>
          <NumberedItemsList items={sec.numberedItems} />
        </div>
      )}
      {sec.cards && sec.cards.length > 0 && (
        <div
          className={`${
            sec.heading ||
            sec.body ||
            (sec.bullets && sec.bullets.length > 0) ||
            (sec.numberedItems && sec.numberedItems.length > 0)
              ? 'mt-4'
              : ''
          } grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3`}
        >
          {sec.cards.map((card, cIdx) => (
            <div
              key={`${card.title}-${cIdx}`}
              className="flex items-start gap-3 rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-white p-4 transition-colors hover:border-[var(--svc-border-accent)]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--svc-radius-control)] bg-[var(--svc-surface-tint)] text-[var(--brand-primary)]">
                <DynamicIcon name={card.icon || 'CheckCircle2'} className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <p className="pt-1 text-sm font-semibold leading-snug text-[var(--svc-text-heading)]">
                  {card.title}
                </p>
                {card.description && (
                  <p className="mt-1 text-xs leading-relaxed text-[var(--svc-text-muted)]">
                    {card.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      {sec.steps && sec.steps.length > 0 && (
        <div className={hasTopContent ? 'mt-5' : ''}>
          <ServiceProcessSteps steps={sec.steps} />
        </div>
      )}
      {sec.tables && sec.tables.length > 0 && (
        <div
          className={`${hasTopContent ? 'mt-5' : ''} grid grid-cols-1 gap-5 ${
            sec.tables.length === 2 ? 'xl:grid-cols-2' : ''
          }`}
        >
          {sec.tables.map((table, tbIdx) => (
            <ServiceDataTable key={`${table.title || 'sub-table'}-${tbIdx}`} table={table} />
          ))}
        </div>
      )}
      {sec.subsections && sec.subsections.length > 0 && (
        <div className={`${hasTopContent ? 'mt-5' : ''} space-y-4`}>
          {sec.subsections.map((child, chIdx) => (
            <SubsectionBlock key={`${child.heading || 'child'}-${chIdx}`} sec={child} />
          ))}
        </div>
      )}
    </div>
  );
}

function SchemeTabPanel({ tab }: { tab: ServiceSchemeTab }) {
  const metrics = tab.metrics ?? [];
  const steps = tab.steps ?? [];
  const cards = tab.cards ?? [];
  const bullets = tab.bullets ?? [];
  const secondaryBullets = tab.secondaryBullets ?? [];
  const tables = tab.tables ?? [];
  const accordions = tab.accordions ?? [];
  const secondarySections = tab.secondarySections ?? [];

  const cardColsClass =
    cards.length === 2 ||
    cards.length === 4 ||
    cards.length === 8 ||
    cards.length === 10 ||
    cards.length === 14
      ? 'md:grid-cols-2'
      : cards.length === 3
        ? 'md:grid-cols-3'
        : 'sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="space-y-6">
      {(tab.leadHeading || tab.intro) && (
        <div className="space-y-2.5">
          {tab.leadHeading && (
            <h3 className="font-display text-lg font-bold leading-snug text-[var(--svc-text-heading)] sm:text-xl">
              {tab.leadHeading}
            </h3>
          )}
          {tab.intro && (
            <p className="text-[15px] leading-relaxed text-[var(--svc-text-primary)] whitespace-pre-line">
              {renderTextWithLinks(tab.intro)}
            </p>
          )}
        </div>
      )}

      {(tab.subheading || bullets.length > 0) && (
        <div>
          {tab.subheading && (
            <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wide text-[var(--svc-text-heading)]">
              {tab.subheading}
            </h4>
          )}
          <ServiceFeatureGrid
            items={bullets}
            style={tab.bulletStyle}
            columns={tab.bulletStyle === 'decimal' && bullets.length >= 10 ? 1 : undefined}
          />
        </div>
      )}

      {(tab.secondarySubheading || secondaryBullets.length > 0) && (
        <div className="rounded-[var(--svc-radius-inner)] border border-[var(--svc-border)] bg-[var(--svc-surface-muted)] p-5">
          {tab.secondarySubheading && (
            <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wide text-[var(--svc-text-heading)]">
              {tab.secondarySubheading}
            </h4>
          )}
          {secondaryBullets.length > 0 && (
            <ul
              className={`grid grid-cols-1 gap-2.5 ${
                secondaryBullets.length === 1 ? '' : 'sm:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {secondaryBullets.map((item, idx) => (
                <li
                  key={`${item}-${idx}`}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--svc-text-primary)]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-orange)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {cards.length > 0 && (
        <div className={`grid grid-cols-1 gap-4 ${cardColsClass}`}>
          {cards.map((card, idx) => (
            <ServiceInfoCard
              key={`${card.title}-${idx}`}
              title={card.title}
              description={card.description}
              icon={card.icon}
              subheading={card.subheading}
              bullets={card.bullets}
              boldBulletLabels={card.boldBulletLabels}
              extraBody={card.extraBody}
              extraBullets={card.extraBullets}
              bulletStyle={card.bulletStyle}
            />
          ))}
        </div>
      )}

      {tables.length > 0 && (
        <div className="space-y-5">
          {tables.map((table, tbIdx) => (
            <ServiceDataTable key={`${table.title || 'table'}-${tbIdx}`} table={table} />
          ))}
        </div>
      )}

      {metrics.length > 0 && (
        <div className="space-y-3">
          {tab.metricsHeading && (
            <h4 className="font-display text-sm font-bold uppercase tracking-wide text-[var(--svc-text-heading)]">
              {tab.metricsHeading}
            </h4>
          )}
          <div
            className={`grid grid-cols-1 gap-4 ${
              metrics.length === 1
                ? 'max-w-lg'
                : metrics.length === 3
                  ? 'md:grid-cols-3'
                  : metrics.length === 4
                    ? 'sm:grid-cols-2 xl:grid-cols-4'
                    : metrics.length >= 6
                      ? 'sm:grid-cols-2 lg:grid-cols-3'
                      : 'md:grid-cols-2'
            }`}
          >
            {metrics.map((metric, idx) => (
              <FinancialAssistanceCard
                key={`${metric.label}-${idx}`}
                metric={metric}
                variant={idx % 2 === 1 || metrics.length === 1 ? 'dark' : 'light'}
              />
            ))}
          </div>
        </div>
      )}

      {steps.length > 0 && <ServiceProcessSteps steps={steps} />}

      {accordions.length > 0 && (
        <RegulatoryAccordionBlock
          eyebrow={tab.accordionsEyebrow}
          heading={tab.accordionsHeading}
          description={tab.accordionsDescription}
          items={accordions}
          defaultOpen={tab.accordionsDefaultOpen !== false}
        />
      )}

      {secondarySections.length > 0 && (
        <div className="space-y-5">
          {secondarySections.map((sec, sIdx) => (
            <SubsectionBlock key={`${sec.heading || 'sub'}-${sIdx}`} sec={sec} />
          ))}
        </div>
      )}

      {tab.note && (
        <div className="flex items-start gap-3 rounded-[var(--svc-radius-inner)] border border-[var(--svc-border-accent)] bg-[var(--svc-surface-tint)]/70 p-4 text-sm leading-relaxed text-[var(--svc-text-heading)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
          <p className="whitespace-pre-line">{tab.note}</p>
        </div>
      )}

      {tab.ctaHeading && (
        <ServiceCTA
          compact
          eyebrow="Expert Advisory"
          heading={tab.ctaHeading}
          description={tab.ctaDescription}
          buttonLabel={tab.ctaButtonLabel || 'Get Expert Consultation'}
          buttonUrl={tab.ctaButtonUrl || '#service-enquiry'}
        />
      )}
    </div>
  );
}

function SchemeCardSection({ scheme }: { scheme: ServiceSchemeSection }) {
  const activeTabs = useMemo(
    () =>
      [...(scheme.tabs || [])]
        .filter((t) => t.isEnabled !== false)
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((tab) => ({
          id: tab.id,
          label: tab.title,
          content: <SchemeTabPanel tab={tab} />,
        })),
    [scheme.tabs],
  );

  if (activeTabs.length === 0) return null;

  return (
    <ServiceSection
      id={scheme.id}
      eyebrow={scheme.numberLabel}
      title={scheme.title}
      subtitle={scheme.shortIntro}
      icon={scheme.icon || 'Landmark'}
      image={scheme.image}
      statusLabel={scheme.statusLabel}
      noBodyPadding
    >
      <ServiceTabs
        idPrefix={scheme.id}
        ariaLabel={`${scheme.title} sections`}
        tabs={activeTabs}
        layout="horizontal"
      />
    </ServiceSection>
  );
}

interface ServiceSchemesShowcaseProps {
  schemes: ServiceSchemeSection[];
  pageTags?: string[];
  enquirySection?: ServiceEnquirySection;
  showTagsAndCta?: boolean;
  showQuickJump?: boolean;
}

export function ServiceSchemesShowcase({
  schemes,
  pageTags = [],
  enquirySection,
  showTagsAndCta = true,
  showQuickJump = true,
}: ServiceSchemesShowcaseProps) {
  const activeSchemes = useMemo(
    () =>
      [...schemes]
        .filter((s) => s.isEnabled !== false)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [schemes],
  );

  if (activeSchemes.length === 0) return null;

  return (
    <div className="space-y-8">
      {/* Quick-Jump Scheme Navigation Strip */}
      {showQuickJump && (
      <nav
        aria-label="Jump to scheme"
        style={{ boxShadow: 'var(--svc-shadow-card)' }}
        className="rounded-[var(--svc-radius-card)] border border-[var(--svc-border)] bg-[var(--svc-surface)] p-4 sm:p-5"
      >
        <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[var(--brand-primary)]">
          Explore All {activeSchemes.length}{' '}
          {activeSchemes.every((s) => /^section\b/i.test(s.numberLabel.trim()))
            ? 'Sections'
            : 'Schemes'}
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {activeSchemes.map((s) => {
            const numMatch = s.numberLabel.match(/(\d+)\s*$/);
            const badgeNum = numMatch
              ? numMatch[1].padStart(2, '0')
              : s.numberLabel.replace(/^(Scheme|Section)\s*/i, '0').slice(-2);
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => {
                  const el = document.getElementById(s.id);
                  if (el) {
                    e.preventDefault();
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="group flex items-center gap-2.5 rounded-[var(--svc-radius-inner)] border border-slate-100 bg-[var(--svc-surface-soft)] px-3.5 py-2.5 transition-colors hover:border-[var(--svc-border-accent)] hover:bg-[var(--svc-surface-tint)]"
              >
                <span className="shrink-0 font-mono text-[11px] font-bold text-[var(--brand-primary)]">
                  {badgeNum}
                </span>
                <span className="line-clamp-1 flex-1 text-xs font-semibold text-[var(--svc-text-heading)] group-hover:text-[var(--brand-primary)]">
                  {s.title}
                </span>
                {s.statusLabel && (
                  <span className="shrink-0 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-800">
                    {s.statusLabel.toLowerCase().includes('closed') ? 'Closed' : s.statusLabel}
                  </span>
                )}
              </a>
            );
          })}
        </div>
      </nav>
      )}

      {/* All Scheme Sections */}
      <div className="space-y-8">
        {activeSchemes.map((scheme) => (
          <SchemeCardSection key={scheme.id} scheme={scheme} />
        ))}
      </div>

      {showTagsAndCta && (
        <>
          <ServiceTags tags={pageTags} />
          {enquirySection?.heading && (
            <ServiceCTA
              eyebrow="Finraja Subsidy Desk"
              heading={enquirySection.heading}
              description={enquirySection.description}
              buttonLabel={enquirySection.buttonLabel || 'Get Expert Consultation'}
              buttonUrl={enquirySection.buttonUrl || '#service-enquiry'}
            />
          )}
        </>
      )}
    </div>
  );
}
