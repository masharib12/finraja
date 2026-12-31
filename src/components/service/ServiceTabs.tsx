import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export interface ServiceTabItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface ServiceTabsProps {
  idPrefix: string;
  ariaLabel: string;
  tabs: ServiceTabItem[];
  layout?: 'horizontal' | 'vertical';
  defaultTabId?: string;
}

export function ServiceTabs({
  idPrefix,
  ariaLabel,
  tabs,
  layout = 'horizontal',
  defaultTabId,
}: ServiceTabsProps) {
  const [selectedId, setSelectedId] = useState<string>(defaultTabId || tabs[0]?.id || '');

  const currentTab = tabs.find((t) => t.id === selectedId) || tabs[0] || null;
  const isVertical = layout === 'vertical';

  if (tabs.length === 0) return null;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const last = tabs.length - 1;
    let nextIdx = -1;
    if (e.key === 'ArrowRight' || (isVertical && e.key === 'ArrowDown')) {
      nextIdx = idx === last ? 0 : idx + 1;
    } else if (e.key === 'ArrowLeft' || (isVertical && e.key === 'ArrowUp')) {
      nextIdx = idx === 0 ? last : idx - 1;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = last;
    }
    if (nextIdx >= 0) {
      e.preventDefault();
      const target = tabs[nextIdx];
      setSelectedId(target.id);
      document.getElementById(`tab-${idPrefix}-${target.id}`)?.focus();
    }
  };

  if (isVertical) {
    return (
      <div className="flex flex-col lg:grid lg:grid-cols-12">
        <div
          role="tablist"
          aria-label={ariaLabel}
          className="flex items-center gap-1 overflow-x-auto border-b border-[var(--svc-border)] bg-[var(--svc-surface-muted)] px-4 lg:col-span-3 lg:flex-col lg:items-stretch lg:gap-1.5 lg:overflow-visible lg:border-b-0 lg:border-r lg:p-4"
        >
          {tabs.map((tab, idx) => {
            const isActive = currentTab?.id === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${idPrefix}-${tab.id}`}
                type="button"
                role="tab"
                tabIndex={isActive ? 0 : -1}
                aria-selected={isActive}
                aria-controls={`panel-${idPrefix}-${tab.id}`}
                onClick={() => setSelectedId(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`relative shrink-0 rounded-[var(--svc-radius-control)] px-4 py-3 text-left text-sm font-semibold transition-colors whitespace-nowrap lg:whitespace-normal cursor-pointer ${
                  isActive
                    ? 'text-[var(--svc-text-heading)] lg:bg-[var(--svc-tab-active-bg)] lg:text-[var(--svc-tab-active-text)]'
                    : 'text-slate-600 hover:bg-[var(--svc-surface-tint)] hover:text-[var(--svc-text-heading)]'
                }`}
              >
                <span className="relative z-10 flex items-center justify-between gap-2">
                  <span>{tab.label}</span>
                  {isActive && (
                    <ArrowRight className="hidden h-4 w-4 shrink-0 text-[var(--brand-yellow)] lg:block" />
                  )}
                </span>
                {isActive && (
                  <motion.span
                    layoutId={`svc-tab-indicator-${idPrefix}`}
                    className="absolute inset-x-2 bottom-0 h-[3px] rounded-t-full bg-[var(--svc-tab-indicator)] lg:inset-x-auto lg:bottom-2 lg:left-0 lg:top-2 lg:w-[3px] lg:rounded-r-full lg:bg-[var(--svc-tab-indicator-vertical)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="p-6 sm:p-8 lg:col-span-9">
          <AnimatePresence mode="wait">
            {currentTab && (
              <motion.div
                key={currentTab.id}
                id={`panel-${idPrefix}-${currentTab.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${idPrefix}-${currentTab.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
              >
                {currentTab.content}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="flex items-center gap-1 overflow-x-auto border-b border-[var(--svc-border)] bg-[var(--svc-surface)] px-4 sm:px-8"
      >
        {tabs.map((tab, idx) => {
          const isActive = currentTab?.id === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${idPrefix}-${tab.id}`}
              type="button"
              role="tab"
              tabIndex={isActive ? 0 : -1}
              aria-selected={isActive}
              aria-controls={`panel-${idPrefix}-${tab.id}`}
              onClick={() => setSelectedId(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`relative shrink-0 px-4 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'text-[var(--svc-text-heading)]'
                  : 'text-slate-500 hover:text-[var(--brand-primary)]'
              }`}
            >
              {tab.label}
              {isActive && (
                <motion.span
                  layoutId={`svc-tab-indicator-${idPrefix}`}
                  className="absolute inset-x-2 bottom-0 h-[3px] rounded-t-full bg-[var(--svc-tab-indicator)]"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
          {currentTab && (
            <motion.div
              key={currentTab.id}
              id={`panel-${idPrefix}-${currentTab.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${idPrefix}-${currentTab.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
            >
              {currentTab.content}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
