import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  AboutPageContent,
  AboutUsSectionRecord,
  BlogRecord,
  CalculatorRecord,
  CaseStudyRecord,
  ClientLogoRecord,
  FaqRecord,
  FounderProfile,
  HomepageData,
  HomepageStatistic,
  MenuItem,
  SchemeCategory,
  SchemeRecord,
  ServiceCategoryRecord,
  ServiceRecord,
  SiteSettings,
  StateRecord,
  StateSchemesBanner,
  TestimonialRecord,
  WebsiteBranding,
} from '../types/cms.ts';

interface CmsBootstrapPayload {
  version: number;
  settings: SiteSettings;
  branding: WebsiteBranding;
  homepage: HomepageData;
  homepageStatistics: HomepageStatistic[];
  menus: MenuItem[];
  serviceCategories: ServiceCategoryRecord[];
  services: ServiceRecord[];
  schemeCategories: SchemeCategory[];
  schemes: SchemeRecord[];
  states: StateRecord[];
  stateSchemesBanner: StateSchemesBanner;
  blogs: BlogRecord[];
  caseStudies: CaseStudyRecord[];
  testimonials: TestimonialRecord[];
  faqs: FaqRecord[];
  calculators: CalculatorRecord[];
  founders: FounderProfile[];
  aboutContent: AboutPageContent;
  aboutSections: AboutUsSectionRecord[];
  clientLogos: ClientLogoRecord[];
}

interface CmsContextValue {
  data: CmsBootstrapPayload | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | undefined>(undefined);

export function applyBrandingToDocument(branding?: WebsiteBranding) {
  if (!branding || typeof document === 'undefined') return;
  const root = document.documentElement.style;
  const c = branding.brandColours;
  if (c) {
    root.setProperty('--brand-primary-blue', c.primaryBlue);
    root.setProperty('--brand-primary', c.primaryBlue);
    root.setProperty('--brand-navy', c.secondaryNavy);
    root.setProperty('--brand-yellow', c.accentYellow);
    root.setProperty('--brand-orange', c.accentOrange);
    root.setProperty('--brand-accent', c.accentOrange);
    root.setProperty('--brand-accent-light', c.accentYellow);
    root.setProperty('--brand-bg', c.mainBg);
    root.setProperty('--brand-section-bg', c.sectionBg);
    root.setProperty('--brand-text', c.textColor);
    root.setProperty('--brand-button-bg', c.buttonBg);
    root.setProperty('--brand-button-hover', c.buttonHover);
  }
  if (branding.headerSettings) {
    root.setProperty('--brand-header-bg', branding.headerSettings.bgColor);
    root.setProperty('--brand-header-text', branding.headerSettings.textColor);
  }
  if (branding.footerSettings) {
    root.setProperty('--brand-footer-bg', branding.footerSettings.bgColor);
    root.setProperty('--brand-footer-text', branding.footerSettings.textColor);
  }
  // Sync dynamic favicon
  if (branding.favicon) {
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = branding.favicon;
  }
}

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<CmsBootstrapPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/bootstrap', { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`Unable to load website content (${res.status})`);
      }
      const payload = (await res.json()) as CmsBootstrapPayload;
      setData(payload);
      setError(null);
      if (payload.settings?.seoDefaultTitle) {
        document.title = payload.settings.seoDefaultTitle;
      }
      applyBrandingToDocument(payload.branding);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach Finraja API.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <CmsContext.Provider value={{ data, loading, error, refresh }}>
      {children}
    </CmsContext.Provider>
  );
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error('useCms must be used inside CmsProvider');
  return ctx;
}
