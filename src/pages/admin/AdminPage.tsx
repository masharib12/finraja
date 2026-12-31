import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  HelpCircle,
  Home,
  Image as ImageIcon,
  Landmark,
  Layers,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  Map,
  Menu as MenuIcon,
  MessageSquare,
  Plus,
  Save,
  Search,
  Settings,
  Shield,
  Trash2,
  Trophy,
  Upload,
  Users,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.tsx';
import { useCms } from '../../context/CmsContext.tsx';
import { AdminAuthGate } from './AdminAuthGate.tsx';
import { FinrajaLogo } from '../../components/FinrajaLogo.tsx';
import { ResultsInNumbers } from '../../components/ResultsInNumbers.tsx';
import { BrandingSettingsPanel } from '../../components/admin/BrandingSettingsPanel.tsx';
import { StrategicApproachEditor } from '../../components/admin/StrategicApproachEditor.tsx';
import { SchemeCategoriesPanel } from '../../components/admin/SchemeCategoriesPanel.tsx';
import { AboutAndClientsPanel } from '../../components/admin/AboutAndClientsPanel.tsx';
import { ServicesManagerPanel } from '../../components/admin/ServicesManagerPanel.tsx';
import { SchemeArticleEditor } from '../../components/admin/SchemeArticleEditor.tsx';
import { StateSchemesSection } from '../../components/StateSchemesSection.tsx';
import { formatBytes } from '../../lib/format.ts';
import type {
  AboutPageContent,
  AboutUsSectionRecord,
  AuditLogRecord,
  BlogRecord,
  CalculatorRecord,
  CaseStudyRecord,
  ClientLogoRecord,
  EnquiryRecord,
  FaqRecord,
  FounderProfile,
  HomepageData,
  HomepageStatistic,
  MediaRecord,
  MenuItem,
  NewsletterSubscriber,
  PageRecord,
  SchemeCategory,
  SchemeRecord,
  ServiceCategoryRecord,
  ServiceRecord,
  SiteSettings,
  StatePolicyItem,
  StateRecord,
  StateSchemesBanner,
  TestimonialRecord,
  WebsiteBranding,
} from '../../types/cms.ts';

type AdminTab =
  | 'dashboard'
  | 'homepage'
  | 'homepage_stats'
  | 'about_clients'
  | 'menus'
  | 'services'
  | 'scheme_categories'
  | 'schemes'
  | 'states'
  | 'blogs'
  | 'case_studies'
  | 'testimonials'
  | 'faqs'
  | 'calculators'
  | 'enquiries'
  | 'newsletter'
  | 'media'
  | 'pages'
  | 'settings'
  | 'audit';

interface AdminPayload {
  version: number;
  storageMode: 'mysql8' | 'runtime_memory';
  settings: SiteSettings;
  branding: WebsiteBranding;
  homepage: HomepageData;
  homepageStatistics: HomepageStatistic[];
  menus: MenuItem[];
  pages: PageRecord[];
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
  enquiries: EnquiryRecord[];
  newsletterSubscribers: NewsletterSubscriber[];
  media: MediaRecord[];
  auditLogs: AuditLogRecord[];
}

const NAV_ITEMS: Array<{ id: AdminTab; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'homepage', label: 'Homepage', icon: Home },
  { id: 'homepage_stats', label: 'Homepage Statistics', icon: BarChart3 },
  { id: 'about_clients', label: 'About Us Management', icon: Users },
  { id: 'menus', label: 'Navigation & Menus', icon: MenuIcon },
  { id: 'services', label: 'Services & Mega Menu', icon: Briefcase },
  { id: 'scheme_categories', label: 'Scheme Categories', icon: Layers },
  { id: 'schemes', label: 'Gov. Schemes', icon: Landmark },
  { id: 'states', label: 'State Government Schemes', icon: Map },
  { id: 'blogs', label: 'Blogs & Updates', icon: BookOpen },
  { id: 'case_studies', label: 'Case Studies', icon: Trophy },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle },
  { id: 'calculators', label: 'Calculators', icon: Calculator },
  { id: 'enquiries', label: 'Enquiries', icon: FileText },
  { id: 'newsletter', label: 'Newsletter', icon: Mail },
  { id: 'media', label: 'Media Library', icon: ImageIcon },
  { id: 'pages', label: 'Pages & SEO', icon: FileText },
  { id: 'settings', label: 'Website Settings', icon: Settings },
  { id: 'audit', label: 'Audit Logs', icon: Shield },
];

const STATE_SECTORS = [
  'Manufacturing',
  'Textile',
  'Food Processing',
  'Agriculture',
  'Electronics',
  'Renewable Energy',
  'Logistics',
  'Tourism',
  'Pharmaceuticals',
  'Mining & Metals',
];

const STATE_UNIT_SIZES = ['Micro', 'Small', 'Medium', 'Large'];

function AdminConsole() {
  const { authFetch, user, logout } = useAuth();
  const { refresh: refreshPublicCms } = useCms();

  const [tab, setTab] = useState<AdminTab>('dashboard');
  const [payload, setPayload] = useState<AdminPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Editable copies for Homepage, Homepage Statistics, Branding & Settings
  const [draftHome, setDraftHome] = useState<HomepageData | null>(null);
  const [draftStats, setDraftStats] = useState<HomepageStatistic[]>([]);
  const [newStat, setNewStat] = useState<{ value: string; label: string; description: string; icon: string } | null>(null);
  const [draftBranding, setDraftBranding] = useState<WebsiteBranding | null>(null);
  const [draftSettings, setDraftSettings] = useState<SiteSettings | null>(null);
  const [draftStateBanner, setDraftStateBanner] = useState<StateSchemesBanner | null>(null);
  const [settingsSubTab, setSettingsSubTab] = useState<'branding' | 'general'>('branding');

  // Quick add/edit states
  const [editingScheme, setEditingScheme] = useState<Partial<SchemeRecord> | null>(null);
  const [editingBlog, setEditingBlog] = useState<Partial<BlogRecord> | null>(null);
  const [editingMenu, setEditingMenu] = useState<Partial<MenuItem> | null>(null);
  const [editingState, setEditingState] = useState<Partial<StateRecord> | null>(null);
  const [editingCaseStudy, setEditingCaseStudy] = useState<Partial<CaseStudyRecord> | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Partial<TestimonialRecord> | null>(null);
  const [editingFaq, setEditingFaq] = useState<Partial<FaqRecord> | null>(null);
  const [editingPage, setEditingPage] = useState<Partial<PageRecord> | null>(null);
  const [enquiryFilter, setEnquiryFilter] = useState('all');
  const [newsletterSearch, setNewsletterSearch] = useState('');
  const [schemeStateFilter, setSchemeStateFilter] = useState('All');
  const [newPolicyText, setNewPolicyText] = useState('');
  const [newPolicyDesc, setNewPolicyDesc] = useState('');

  const flash = (type: 'ok' | 'err', text: string) => {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 4500);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const res = await authFetch('/api/admin/all');
      if (!res.ok) throw new Error('Unable to load CMS data.');
      const json = (await res.json()) as AdminPayload;
      setPayload(json);
      setDraftHome(json.homepage);
      setDraftStats(
        [...(json.homepageStatistics || [])].sort((a, b) => a.sortOrder - b.sortOrder),
      );
      setDraftBranding(json.branding);
      setDraftSettings(json.settings);
      setDraftStateBanner(json.stateSchemesBanner);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to load CMS data.');
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const syncAfterSave = async (message: string) => {
    await Promise.all([loadAll(), refreshPublicCms()]);
    flash('ok', message);
  };

  const saveHomepage = async () => {
    if (!draftHome) return;
    setBusy(true);
    try {
      const res = await authFetch('/api/admin/homepage', {
        method: 'PUT',
        body: JSON.stringify(draftHome),
      });
      if (!res.ok) throw new Error('Failed to save homepage.');
      await syncAfterSave('Homepage saved and published to the live website.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error saving homepage.');
    } finally {
      setBusy(false);
    }
  };

  const saveSettings = async () => {
    if (!draftSettings) return;
    setBusy(true);
    try {
      const res = await authFetch('/api/admin/settings', {
        method: 'PUT',
        body: JSON.stringify(draftSettings),
      });
      if (!res.ok) throw new Error('Failed to save settings.');
      await syncAfterSave('Website settings updated and synced live.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error saving settings.');
    } finally {
      setBusy(false);
    }
  };

  const saveBranding = async () => {
    if (!draftBranding) return;
    setBusy(true);
    try {
      const res = await authFetch('/api/admin/branding', {
        method: 'PUT',
        body: JSON.stringify(draftBranding),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Failed to save branding settings.');
      await syncAfterSave('Branding & appearance saved and published live.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error saving branding settings.');
    } finally {
      setBusy(false);
    }
  };

  const moveSection = (index: number, delta: -1 | 1) => {
    if (!draftHome) return;
    const sorted = [...draftHome.sections].sort((a, b) => a.sortOrder - b.sortOrder);
    const target = index + delta;
    if (target < 0 || target >= sorted.length) return;
    const copy = [...sorted];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    setDraftHome({
      ...draftHome,
      sections: copy.map((sec, idx) => ({ ...sec, sortOrder: idx + 1 })),
    });
  };

  const moveStat = (index: number, delta: -1 | 1) => {
    const sorted = [...draftStats].sort((a, b) => a.sortOrder - b.sortOrder);
    const target = index + delta;
    if (target < 0 || target >= sorted.length) return;
    const copy = [...sorted];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    setDraftStats(copy.map((stat, idx) => ({ ...stat, sortOrder: idx + 1 })));
  };

  const uploadStateBannerImage = async (file: File) => {
    if (!draftStateBanner) return;
    if (file.size > 5 * 1024 * 1024) {
      flash('err', 'Banner image must be 5 MB or smaller.');
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read image file.'));
        reader.readAsDataURL(file);
      });
      const res = await authFetch('/api/admin/states/upload', {
        method: 'POST',
        body: JSON.stringify({
          kind: 'banner',
          originalName: file.name,
          mimeType: file.type,
          data: dataUrl,
          stateSlug: 'state-schemes-hero',
          altText: 'State Government Schemes hero banner',
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        throw new Error(json.error || 'Could not upload hero banner image.');
      }
      setDraftStateBanner({ ...draftStateBanner, backgroundImage: json.url });
      flash('ok', 'Banner image uploaded. Click Save Banner to publish live.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const saveStateBanner = async (e: FormEvent) => {
    e.preventDefault();
    if (!draftStateBanner) return;
    setBusy(true);
    try {
      const res = await authFetch('/api/admin/state-schemes-banner', {
        method: 'PUT',
        body: JSON.stringify(draftStateBanner),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Failed to save banner settings.');
      await syncAfterSave('State Government Schemes hero banner saved and published.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error saving banner.');
    } finally {
      setBusy(false);
    }
  };

  const uploadStateBackground = async (file: File) => {
    if (!editingState) return;
    if (file.size > 5 * 1024 * 1024) {
      flash('err', 'State background image must be 5 MB or smaller.');
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read image file.'));
        reader.readAsDataURL(file);
      });
      const res = await authFetch('/api/admin/states/upload', {
        method: 'POST',
        body: JSON.stringify({
          originalName: file.name,
          mimeType: file.type,
          data: dataUrl,
          stateSlug: editingState.slug || editingState.name || 'state',
          altText: `${editingState.name || 'State'} background`,
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        throw new Error(json.error || 'Could not upload state background image.');
      }
      setEditingState({ ...editingState, backgroundImage: json.url });
      flash('ok', 'Background image uploaded. Click Save State to apply.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const uploadStateIcon = async (file: File) => {
    if (!editingState) return;
    if (file.size > 5 * 1024 * 1024) {
      flash('err', 'State icon must be 5 MB or smaller.');
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read icon file.'));
        reader.readAsDataURL(file);
      });
      const res = await authFetch('/api/admin/states/upload', {
        method: 'POST',
        body: JSON.stringify({
          originalName: file.name,
          mimeType: file.type,
          data: dataUrl,
          stateSlug: `${editingState.slug || editingState.name || 'state'}-icon`,
          altText: `${editingState.name || 'State'} icon`,
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        throw new Error(json.error || 'Could not upload state icon.');
      }
      setEditingState({ ...editingState, iconUrl: json.url });
      flash('ok', 'State icon uploaded. Click Save State to apply.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const uploadBlogFeaturedImage = async (file: File) => {
    if (!editingBlog) return;
    if (file.size > 5 * 1024 * 1024) {
      flash('err', 'Featured image must be 5 MB or smaller.');
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read image file.'));
        reader.readAsDataURL(file);
      });
      const res = await authFetch('/api/admin/blogs/upload', {
        method: 'POST',
        body: JSON.stringify({
          originalName: file.name,
          mimeType: file.type,
          data: dataUrl,
          slug: editingBlog.slug || editingBlog.title || 'article',
          altText: editingBlog.title || 'Article featured image',
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        throw new Error(json.error || 'Could not upload featured image.');
      }
      setEditingBlog({ ...editingBlog, featuredImage: json.url });
      flash('ok', 'Featured image uploaded. Click Save Article to apply.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleTestimonialPhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingTestimonial) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      flash('err', 'Only PNG, JPG, or WebP profile photos are allowed.');
      e.target.value = '';
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      flash('err', 'Profile photo must be 3 MB or smaller.');
      e.target.value = '';
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read image file.'));
        reader.readAsDataURL(file);
      });
      const res = await authFetch('/api/admin/testimonials/upload', {
        method: 'POST',
        body: JSON.stringify({
          originalName: file.name,
          mimeType: file.type,
          data: dataUrl,
          authorName: editingTestimonial.authorName || 'client',
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        throw new Error(json.error || 'Could not upload profile photo.');
      }
      setEditingTestimonial({ ...editingTestimonial, profileImage: json.url });
      flash('ok', 'Profile photo uploaded. Click Save Testimonial to apply.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Profile photo upload failed.');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  const moveStateOrder = async (index: number, delta: -1 | 1) => {
    if (!payload) return;
    const sorted = [...payload.states].sort((a, b) => a.sortOrder - b.sortOrder);
    const target = index + delta;
    if (target < 0 || target >= sorted.length) return;
    const current = sorted[index];
    const swapWith = sorted[target];
    setBusy(true);
    try {
      await Promise.all([
        authFetch(`/api/admin/states/${encodeURIComponent(current.id)}`, {
          method: 'PUT',
          body: JSON.stringify({ sortOrder: target + 1 }),
        }),
        authFetch(`/api/admin/states/${encodeURIComponent(swapWith.id)}`, {
          method: 'PUT',
          body: JSON.stringify({ sortOrder: index + 1 }),
        }),
      ]);
      await syncAfterSave('State display order updated.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to reorder states.');
    } finally {
      setBusy(false);
    }
  };

  const toggleStatePublished = async (st: StateRecord) => {
    setBusy(true);
    try {
      const res = await authFetch(`/api/admin/states/${encodeURIComponent(st.id)}`, {
        method: 'PUT',
        body: JSON.stringify({ isPublished: !st.isPublished }),
      });
      if (!res.ok) throw new Error('Failed to update state visibility.');
      await syncAfterSave(`${st.name} ${!st.isPublished ? 'enabled' : 'hidden'} on the live website.`);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error updating state.');
    } finally {
      setBusy(false);
    }
  };

  const toggleSchemeStateAssignment = async (scheme: SchemeRecord, stateName: string) => {
    const trimmedState = stateName.trim();
    if (!trimmedState) return;
    const normalizedTarget = trimmedState.toLowerCase();
    const currentStates = Array.isArray(scheme.states) ? scheme.states : [];
    const exists = currentStates.some((s) => s.trim().toLowerCase() === normalizedTarget);
    const nextStates = exists
      ? currentStates.filter((s) => s.trim().toLowerCase() !== normalizedTarget)
      : [...currentStates, trimmedState];

    setBusy(true);
    try {
      const res = await authFetch(`/api/admin/schemes/${encodeURIComponent(scheme.id)}`, {
        method: 'PUT',
        body: JSON.stringify({ states: nextStates }),
      });
      if (!res.ok) throw new Error('Failed to update scheme assignment.');
      await syncAfterSave(
        `${scheme.title} ${exists ? 'removed from' : 'assigned to'} ${trimmedState}.`,
      );
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error updating scheme assignment.');
    } finally {
      setBusy(false);
    }
  };

  const uploadSchemeAsset = async (file: File, field: 'iconUrl' | 'featuredImage') => {
    if (!editingScheme) return;
    if (file.size > 5 * 1024 * 1024) {
      flash('err', 'Image must be 5 MB or smaller.');
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read image file.'));
        reader.readAsDataURL(file);
      });
      const res = await authFetch('/api/admin/states/upload', {
        method: 'POST',
        body: JSON.stringify({
          originalName: file.name,
          mimeType: file.type,
          data: dataUrl,
          stateSlug: editingScheme.slug || editingScheme.title || 'scheme',
          altText: `${editingScheme.title || 'Scheme'} ${field === 'featuredImage' ? 'image' : 'icon'}`,
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        throw new Error(json.error || 'Could not upload image.');
      }
      setEditingScheme({ ...editingScheme, [field]: json.url });
      flash('ok', `${field === 'featuredImage' ? 'Scheme image' : 'Scheme icon'} uploaded. Click Save Scheme to apply.`);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const moveSchemeOrder = async (filteredList: SchemeRecord[], index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= filteredList.length) return;
    const current = filteredList[index];
    const swapWith = filteredList[target];
    const currentOrder = current.sortOrder ?? index + 1;
    const targetOrder = swapWith.sortOrder ?? target + 1;
    const nextCurrentOrder = currentOrder === targetOrder ? target + 1 : targetOrder;
    const nextTargetOrder = currentOrder === targetOrder ? index + 1 : currentOrder;
    setBusy(true);
    try {
      const [resA, resB] = await Promise.all([
        authFetch(`/api/admin/schemes/${encodeURIComponent(current.id)}`, {
          method: 'PUT',
          body: JSON.stringify({ sortOrder: nextCurrentOrder }),
        }),
        authFetch(`/api/admin/schemes/${encodeURIComponent(swapWith.id)}`, {
          method: 'PUT',
          body: JSON.stringify({ sortOrder: nextTargetOrder }),
        }),
      ]);
      if (!resA.ok || !resB.ok) throw new Error('Failed to reorder schemes.');
      await syncAfterSave('Scheme display order updated.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to reorder schemes.');
    } finally {
      setBusy(false);
    }
  };

  const toggleSchemeStatus = async (sch: SchemeRecord) => {
    const nextStatus = sch.status === 'published' ? 'draft' : 'published';
    setBusy(true);
    try {
      const res = await authFetch(`/api/admin/schemes/${encodeURIComponent(sch.id)}`, {
        method: 'PUT',
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) throw new Error('Failed to update scheme status.');
      await syncAfterSave(`${sch.title} marked as ${nextStatus}.`);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error updating scheme status.');
    } finally {
      setBusy(false);
    }
  };

  const saveHomepageStats = async () => {
    setBusy(true);
    try {
      const normalized = [...draftStats]
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((stat, idx) => {
          const trimmedValue = stat.value.trim();
          return {
            ...stat,
            value: trimmedValue,
            label: stat.label.trim(),
            description: stat.description.trim(),
            isVerified: trimmedValue.length > 0 ? stat.isVerified : false,
            sortOrder: idx + 1,
          };
        });
      const res = await authFetch('/api/admin/homepage-statistics', {
        method: 'PUT',
        body: JSON.stringify({ items: normalized }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Failed to save homepage statistics.');
      await syncAfterSave('Homepage statistics saved and synced to the live website.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error saving homepage statistics.');
    } finally {
      setBusy(false);
    }
  };

  const addHomepageStat = async (e: FormEvent) => {
    e.preventDefault();
    if (!newStat || !newStat.value.trim() || !newStat.label.trim()) return;
    setBusy(true);
    try {
      const res = await authFetch('/api/admin/homepage-statistics', {
        method: 'POST',
        body: JSON.stringify({
          value: newStat.value.trim(),
          label: newStat.label.trim(),
          description: (newStat.description || newStat.label).trim(),
          icon: newStat.icon || 'Landmark',
          isVerified: true,
          isEnabled: true,
          sortOrder: draftStats.length + 1,
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Could not add statistic card.');
      setNewStat(null);
      await syncAfterSave('Statistic card added and published live.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error adding statistic card.');
    } finally {
      setBusy(false);
    }
  };

  const deleteHomepageStat = async (id: string, label: string) => {
    setBusy(true);
    try {
      const res = await authFetch(`/api/admin/homepage-statistics/${id}`, { method: 'DELETE' });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Could not delete statistic card.');
      await syncAfterSave(`Deleted "${label}" card and synced live.`);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Error deleting statistic card.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveEntity = async (
    endpoint: string,
    body: Record<string, unknown>,
    id?: string,
    onDone?: () => void,
    msg = 'Changes saved and synced live.',
  ) => {
    setBusy(true);
    try {
      const url = id ? `${endpoint}/${id}` : endpoint;
      const method = id ? 'PUT' : 'POST';
      const res = await authFetch(url, { method, body: JSON.stringify(body) });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Could not save record.');
      onDone?.();
      await syncAfterSave(msg);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteEntity = async (endpoint: string, id: string, label: string) => {
    setBusy(true);
    try {
      const res = await authFetch(`${endpoint}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error(`Could not delete ${label}.`);
      await syncAfterSave(`Deleted ${label} and refreshed website.`);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleMediaUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      flash('err', 'File must be under 3 MB.');
      return;
    }
    setBusy(true);
    try {
      const reader = new FileReader();
      const base64 = await new Promise<string>((resolve, reject) => {
        reader.onload = () => {
          const result = String(reader.result || '');
          resolve(result.includes(',') ? result.split(',')[1] : result);
        };
        reader.onerror = () => reject(new Error('Failed to read file.'));
        reader.readAsDataURL(file);
      });
      const res = await authFetch('/api/admin/media', {
        method: 'POST',
        body: JSON.stringify({
          originalName: file.name,
          mimeType: file.type,
          data: base64,
          folder: 'uploads',
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Upload failed.');
      await syncAfterSave(`Uploaded "${file.name}".`);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  const exportEnquiriesCsv = async () => {
    try {
      const res = await authFetch('/api/admin/enquiries/export');
      if (!res.ok) throw new Error('Export failed.');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'finraja-enquiries.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'CSV export failed.');
    }
  };

  const exportNewsletterCsv = async () => {
    try {
      const qs = newsletterSearch.trim() ? `?q=${encodeURIComponent(newsletterSearch.trim())}` : '';
      const res = await authFetch(`/api/admin/newsletter/export${qs}`);
      if (!res.ok) throw new Error('Export failed.');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'finraja-newsletter-subscribers.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'CSV export failed.');
    }
  };

  const deleteNewsletterSubscriber = async (id: string) => {
    setBusy(true);
    try {
      const res = await authFetch(`/api/admin/newsletter/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Could not remove subscriber.');
      await loadAll();
      flash('ok', 'Subscriber removed.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusy(false);
    }
  };

  const updateCalculatorParam = (calc: CalculatorRecord, paramId: string, nextVal: number) => {
    if (!payload) return;
    const updatedCalcs = payload.calculators.map((c) =>
      c.id === calc.id
        ? {
            ...c,
            parameters: c.parameters.map((p) => (p.id === paramId ? { ...p, value: nextVal } : p)),
          }
        : c,
    );
    setPayload({ ...payload, calculators: updatedCalcs });
  };

  if (loading || !payload || !draftHome || !draftSettings || !draftBranding) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F7FB] text-sm text-slate-600">
        <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#0F98DD]" />
        Loading Finraja Admin CMS...
      </div>
    );
  }

  const inputCls =
    'h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#0F98DD] focus:outline-none';
  const textAreaCls =
    'w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-[#0F98DD] focus:outline-none';
  const primaryBtn =
    'inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[#0B214D] px-4 text-xs font-semibold text-white hover:bg-[#0F98DD] disabled:opacity-60 cursor-pointer whitespace-nowrap';
  const goldBtn =
    'inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[#FDA608] px-4 text-xs font-semibold text-[#0B214D] hover:bg-[#FFC906] disabled:opacity-60 cursor-pointer whitespace-nowrap';

  const filteredEnquiries =
    enquiryFilter === 'all'
      ? payload.enquiries
      : payload.enquiries.filter((e) => e.status === enquiryFilter);

  const newsletterList = payload.newsletterSubscribers ?? [];
  const filteredNewsletter = newsletterSearch.trim()
    ? newsletterList.filter(
        (s) =>
          s.email.toLowerCase().includes(newsletterSearch.trim().toLowerCase()) ||
          s.sourcePage.toLowerCase().includes(newsletterSearch.trim().toLowerCase()),
      )
    : newsletterList;

  return (
    <div className="flex min-h-screen bg-[#F4F7FB]">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-[#0B214D] text-slate-200 lg:flex">
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
          <FinrajaLogo branding={draftBranding} label="Finraja CMS" height={34} showSurface className="py-1.5 px-2.5" />
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                  active ? 'bg-[#0F98DD] text-white font-semibold' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="border-t border-white/10 p-4 text-xs">
          <p className="truncate font-medium text-white">{user?.email}</p>
          <p className="mt-0.5 text-[11px] text-slate-400">
            Storage: {payload.storageMode === 'mysql8' ? 'MySQL 8 Connected' : 'Runtime Store (Attach MySQL env)'}
          </p>
          <button
            type="button"
            onClick={logout}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/15 py-1.5 text-xs text-slate-200 hover:bg-white/10 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <select
              value={tab}
              onChange={(e) => setTab(e.target.value as AdminTab)}
              className="h-9 rounded-lg border border-slate-300 bg-white px-2 text-xs font-medium lg:hidden"
              aria-label="Select CMS section"
            >
              {NAV_ITEMS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
            <h1 className="truncate font-display text-lg font-bold text-slate-900">
              {NAV_ITEMS.find((n) => n.id === tab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/"
              target="_blank"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              View Website
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        {/* Notice banner */}
        {notice && (
          <div
            className={`mx-4 mt-4 flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-medium sm:mx-6 ${
              notice.type === 'ok'
                ? 'border-[#0F98DD]/30 bg-[#EBF6FC] text-[#0B214D]'
                : 'border-red-200 bg-red-50 text-red-800'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {notice.text}
          </div>
        )}

        <main className="mx-auto w-full max-w-[1200px] flex-1 p-4 sm:p-6">
          {/* 1. DASHBOARD */}
          {tab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
                {[
                  { label: 'Enquiries', value: payload.enquiries.length },
                  { label: 'Services', value: payload.services.length },
                  { label: 'Schemes', value: payload.schemes.length },
                  { label: 'States', value: payload.states.length },
                  { label: 'Blogs', value: payload.blogs.length },
                  { label: 'Case Studies', value: payload.caseStudies.length },
                ].map((k) => (
                  <div key={k.label} className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500">{k.label}</p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0B214D]">{k.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setTab('homepage')} className={goldBtn}>Edit Homepage</button>
                <button type="button" onClick={() => setTab('homepage_stats')} className={primaryBtn}>Homepage Statistics</button>
                <button type="button" onClick={() => setTab('schemes')} className={primaryBtn}>Manage Schemes</button>
                <button type="button" onClick={() => setTab('blogs')} className={primaryBtn}>Manage Blogs</button>
                <button type="button" onClick={() => setTab('menus')} className={primaryBtn}>Edit Mega Menu</button>
                <button type="button" onClick={() => setTab('enquiries')} className={primaryBtn}>View Enquiries</button>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h2 className="font-display text-base font-semibold text-slate-900">Recent Enquiries</h2>
                  {payload.enquiries.length === 0 ? (
                    <p className="mt-4 text-xs text-slate-500">No enquiries submitted yet.</p>
                  ) : (
                    <ul className="mt-3 divide-y divide-slate-100 text-xs">
                      {payload.enquiries.slice(0, 5).map((enq) => (
                        <li key={enq.id} className="flex items-center justify-between py-2.5">
                          <div>
                            <p className="font-semibold text-slate-900">{enq.fullName}</p>
                            <p className="text-slate-500">{enq.serviceOrScheme || enq.sourcePage}</p>
                          </div>
                          <span className="font-mono text-[#0F98DD]">{enq.status}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h2 className="font-display text-base font-semibold text-slate-900">Recent Content Updates</h2>
                  <ul className="mt-3 divide-y divide-slate-100 text-xs">
                    {payload.auditLogs.slice(0, 6).map((log) => (
                      <li key={log.id} className="py-2.5">
                        <p className="font-medium text-slate-900">{log.summary}</p>
                        <p className="mt-0.5 text-slate-500">
                          {log.actorEmail} · {log.resource} · {log.createdAt.slice(0, 16).replace('T', ' ')}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* 2. HOMEPAGE */}
          {tab === 'homepage' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h2 className="font-display text-base font-semibold text-slate-900">Hero Content</h2>
                  <button type="button" onClick={saveHomepage} disabled={busy} className={goldBtn}>
                    <Save className="h-3.5 w-3.5" />
                    Save & Publish Homepage
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <label className="mb-1 block text-xs font-medium text-slate-700">Hero Eyebrow</label>
                    <input
                      className={inputCls}
                      value={draftHome.heroEyebrow}
                      onChange={(e) => setDraftHome({ ...draftHome, heroEyebrow: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="mb-1 block text-xs font-medium text-slate-700">Hero Heading (H1)</label>
                    <input
                      className={inputCls}
                      value={draftHome.heroTitle}
                      onChange={(e) => setDraftHome({ ...draftHome, heroTitle: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="mb-1 block text-xs font-medium text-slate-700">Hero Subtitle</label>
                    <textarea
                      rows={3}
                      className={textAreaCls}
                      value={draftHome.heroSubtitle}
                      onChange={(e) => setDraftHome({ ...draftHome, heroSubtitle: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Primary CTA Label</label>
                    <input
                      className={inputCls}
                      value={draftHome.heroPrimaryCtaLabel}
                      onChange={(e) => setDraftHome({ ...draftHome, heroPrimaryCtaLabel: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Secondary CTA Label</label>
                    <input
                      className={inputCls}
                      value={draftHome.heroSecondaryCtaLabel}
                      onChange={(e) => setDraftHome({ ...draftHome, heroSecondaryCtaLabel: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-base font-semibold text-slate-900">Homepage Sections (Order, Headings & Visibility)</h2>
                <div className="mt-4 space-y-3">
                  {[...draftHome.sections]
                    .sort((a, b) => a.sortOrder - b.sortOrder)
                    .map((sec, idx, arr) => (
                      <div key={sec.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={sec.isEnabled}
                              onChange={(e) =>
                                setDraftHome({
                                  ...draftHome,
                                  sections: draftHome.sections.map((s) =>
                                    s.id === sec.id ? { ...s, isEnabled: e.target.checked } : s,
                                  ),
                                })
                              }
                            />
                            <span className="text-sm font-semibold text-slate-900">{sec.label}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => moveSection(idx, -1)}
                              disabled={idx === 0}
                              className="rounded border border-slate-300 bg-white p-1 disabled:opacity-40 cursor-pointer"
                              aria-label="Move section up"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveSection(idx, 1)}
                              disabled={idx === arr.length - 1}
                              className="rounded border border-slate-300 bg-white p-1 disabled:opacity-40 cursor-pointer"
                              aria-label="Move section down"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          <input
                            className={inputCls}
                            value={sec.heading}
                            onChange={(e) =>
                              setDraftHome({
                                ...draftHome,
                                sections: draftHome.sections.map((s) =>
                                  s.id === sec.id ? { ...s, heading: e.target.value } : s,
                                ),
                              })
                            }
                            placeholder="Section heading"
                          />
                          <input
                            className={inputCls}
                            value={sec.subheading}
                            onChange={(e) =>
                              setDraftHome({
                                ...draftHome,
                                sections: draftHome.sections.map((s) =>
                                  s.id === sec.id ? { ...s, subheading: e.target.value } : s,
                                ),
                              })
                            }
                            placeholder="Section subheading"
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <StrategicApproachEditor
                draftHome={draftHome}
                onChange={setDraftHome}
                onSave={saveHomepage}
                busy={busy}
                inputCls={inputCls}
                textAreaCls={textAreaCls}
                goldBtn={goldBtn}
              />
            </div>
          )}

          {/* 2B. HOMEPAGE STATISTICS */}
          {tab === 'homepage_stats' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="font-display text-base font-semibold text-[#0B214D]">
                      Homepage Statistics Cards (1 Row · 4 Cards)
                    </h2>
                    <p className="mt-1 text-xs text-slate-600">
                      Add, edit, delete, reorder, or enable/disable the statistic cards displayed on the homepage. Changes sync live from MySQL.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setNewStat({ value: '', label: '', description: '', icon: 'Landmark' })
                      }
                      className={primaryBtn}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Card
                    </button>
                    <button
                      type="button"
                      onClick={saveHomepageStats}
                      disabled={busy}
                      className={goldBtn}
                    >
                      {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                      Save &amp; Publish
                    </button>
                  </div>
                </div>

                {newStat && (
                  <form
                    onSubmit={addHomepageStat}
                    className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-[#0F98DD]/40 bg-[#EBF6FC]/60 p-4 md:grid-cols-3"
                  >
                    <input
                      className={inputCls}
                      placeholder="Value (e.g. 500+)"
                      required
                      value={newStat.value}
                      onChange={(e) => setNewStat({ ...newStat, value: e.target.value })}
                    />
                    <input
                      className={inputCls}
                      placeholder="Short title / description"
                      required
                      value={newStat.label}
                      onChange={(e) =>
                        setNewStat({ ...newStat, label: e.target.value, description: e.target.value })
                      }
                    />
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setNewStat(null)}
                        className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button type="submit" disabled={busy} className={goldBtn}>
                        Add Card
                      </button>
                    </div>
                  </form>
                )}

                <div className="mt-5">
                  <p className="mb-2 text-xs font-medium text-slate-500">Live Admin Preview (Cards Only · 1 Row on Desktop)</p>
                  <ResultsInNumbers stats={draftStats} previewMode />
                </div>
              </div>

              <div className="space-y-4">
                {[...draftStats]
                  .sort((a, b) => a.sortOrder - b.sortOrder)
                  .map((stat, idx, arr) => {
                    const hasValue = stat.value.trim().length > 0;
                    const updateField = (patch: Partial<HomepageStatistic>) => {
                      setDraftStats((prev) =>
                        prev.map((item) => (item.id === stat.id ? { ...item, ...patch } : item)),
                      );
                    };
                    return (
                      <div key={stat.id} className="rounded-xl border border-slate-200 bg-white p-5">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-mono text-xs font-semibold text-[#0B214D]">
                              Card {idx + 1}
                            </span>
                            <span className="text-xs font-medium text-slate-500">
                              {stat.statKey}
                            </span>
                            <span
                              className={`text-xs font-medium ${
                                !stat.isEnabled
                                  ? 'text-slate-400'
                                  : stat.isVerified && hasValue
                                    ? 'text-[#0F98DD]'
                                    : 'text-[#B46900]'
                              }`}
                            >
                              {!stat.isEnabled
                                ? 'Disabled'
                                : stat.isVerified && hasValue
                                  ? 'Published Live'
                                  : hasValue
                                    ? 'Unverified Draft'
                                    : 'Needs Value (Unpublished)'}
                            </span>
                          </div>
                          <div className="flex items-center gap-4">
                            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                              <input
                                type="checkbox"
                                checked={stat.isEnabled}
                                onChange={(e) => updateField({ isEnabled: e.target.checked })}
                              />
                              Enabled
                            </label>
                            <label
                              className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                                hasValue ? 'text-slate-700' : 'text-slate-400'
                              }`}
                            >
                              <input
                                type="checkbox"
                                disabled={!hasValue}
                                checked={hasValue && stat.isVerified}
                                onChange={(e) => updateField({ isVerified: e.target.checked })}
                              />
                              Verified &amp; Published
                            </label>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => moveStat(idx, -1)}
                                disabled={idx === 0}
                                className="rounded border border-slate-300 bg-white p-1 disabled:opacity-40 cursor-pointer"
                                aria-label="Move statistic up"
                              >
                                <ArrowUp className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => moveStat(idx, 1)}
                                disabled={idx === arr.length - 1}
                                className="rounded border border-slate-300 bg-white p-1 disabled:opacity-40 cursor-pointer"
                                aria-label="Move statistic down"
                              >
                                <ArrowDown className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => void deleteHomepageStat(stat.id, stat.value || stat.label)}
                                disabled={busy}
                                className="rounded border border-red-200 bg-white p-1 text-red-600 hover:bg-red-50 disabled:opacity-40 cursor-pointer"
                                aria-label={`Delete ${stat.label}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                          <div>
                            <label className="mb-1 block text-xs font-medium text-slate-700">
                              Display Value
                            </label>
                            <input
                              className={inputCls}
                              placeholder="Add Value"
                              value={stat.value}
                              onChange={(e) => {
                                const nextVal = e.target.value;
                                updateField({
                                  value: nextVal,
                                  isVerified: nextVal.trim().length === 0 ? false : stat.isVerified,
                                });
                              }}
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-xs font-medium text-slate-700">
                              Card Heading
                            </label>
                            <input
                              className={inputCls}
                              value={stat.label}
                              onChange={(e) => updateField({ label: e.target.value })}
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-xs font-medium text-slate-700">
                              Icon
                            </label>
                            <select
                              className={inputCls}
                              value={stat.icon}
                              onChange={(e) => updateField({ icon: e.target.value })}
                            >
                              {[
                                'Landmark',
                                'Award',
                                'Clock',
                                'IndianRupee',
                                'TrendingUp',
                                'ShieldCheck',
                                'Building2',
                                'CheckCircle2',
                              ].map((iconName) => (
                                <option key={iconName} value={iconName}>
                                  {iconName}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="md:col-span-3">
                            <label className="mb-1 block text-xs font-medium text-slate-700">
                              Supporting Description
                            </label>
                            <textarea
                              rows={2}
                              className={textAreaCls}
                              value={stat.description}
                              onChange={(e) => updateField({ description: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* 3. MENUS */}
          {tab === 'menus' && (
            <div className="space-y-5">
              <div className="flex justify-between">
                <p className="text-sm text-slate-600">Changes sync directly to the sticky header & mega menus.</p>
                <button
                  type="button"
                  onClick={() =>
                    setEditingMenu({ label: '', url: '/', parentId: null, isMegaMenu: false, isEnabled: true, sortOrder: payload.menus.length + 1 })
                  }
                  className={goldBtn}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Menu Item
                </button>
              </div>
              {editingMenu && (
                <form
                  onSubmit={(e: FormEvent) => {
                    e.preventDefault();
                    void handleSaveEntity('/api/admin/menus', editingMenu as Record<string, unknown>, editingMenu.id, () => setEditingMenu(null));
                  }}
                  className="grid grid-cols-1 gap-3 rounded-xl border border-[#0F98DD]/40 bg-[#EBF6FC]/60 p-5 md:grid-cols-3"
                >
                  <input className={inputCls} placeholder="Label" required value={editingMenu.label || ''} onChange={(e) => setEditingMenu({ ...editingMenu, label: e.target.value })} />
                  <input className={inputCls} placeholder="URL (e.g. /schemes)" required value={editingMenu.url || ''} onChange={(e) => setEditingMenu({ ...editingMenu, url: e.target.value })} />
                  <select className={inputCls} value={editingMenu.parentId || ''} onChange={(e) => setEditingMenu({ ...editingMenu, parentId: e.target.value || null })}>
                    <option value="">Top-Level Menu Item</option>
                    {payload.menus.filter((m) => !m.parentId && m.id !== editingMenu.id).map((p) => (
                      <option key={p.id} value={p.id}>Under: {p.label}</option>
                    ))}
                  </select>
                  <input className={inputCls} placeholder="Mega Menu Column Group" value={editingMenu.columnGroup || ''} onChange={(e) => setEditingMenu({ ...editingMenu, columnGroup: e.target.value })} />
                  <input className={inputCls} placeholder="Description" value={editingMenu.description || ''} onChange={(e) => setEditingMenu({ ...editingMenu, description: e.target.value })} />
                  <input className={inputCls} type="number" placeholder="Order" value={editingMenu.sortOrder ?? 1} onChange={(e) => setEditingMenu({ ...editingMenu, sortOrder: Number(e.target.value) })} />
                  <div className="flex flex-wrap items-center gap-4 md:col-span-2 text-xs">
                    <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={Boolean(editingMenu.isMegaMenu)} onChange={(e) => setEditingMenu({ ...editingMenu, isMegaMenu: e.target.checked })} />Mega Menu Parent</label>
                    <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={editingMenu.isEnabled !== false} onChange={(e) => setEditingMenu({ ...editingMenu, isEnabled: e.target.checked })} />Enabled</label>
                    <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={Boolean(editingMenu.isFeatured)} onChange={(e) => setEditingMenu({ ...editingMenu, isFeatured: e.target.checked })} />Highlighted</label>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setEditingMenu(null)} className="rounded-lg border border-slate-300 bg-white px-3 text-xs cursor-pointer">Cancel</button>
                    <button type="submit" disabled={busy} className={primaryBtn}>Save</button>
                  </div>
                </form>
              )}
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <tr>
                      <th className="p-3">Label</th>
                      <th className="p-3">URL</th>
                      <th className="p-3">Type</th>
                      <th className="p-3">Order</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {payload.menus.map((m) => (
                      <tr key={m.id}>
                        <td className="p-3 font-medium text-slate-900">{m.parentId ? `↳ ${m.label}` : m.label}</td>
                        <td className="p-3 font-mono text-slate-600">{m.url}</td>
                        <td className="p-3">{m.isMegaMenu ? 'Mega Parent' : m.parentId ? m.columnGroup || 'Dropdown Link' : 'Top Link'}</td>
                        <td className="p-3 font-mono">{m.sortOrder}</td>
                        <td className="p-3 text-right space-x-2">
                          <button type="button" onClick={() => setEditingMenu(m)} className="font-semibold text-[#0B214D] hover:underline cursor-pointer">Edit</button>
                          <button type="button" onClick={() => void handleDeleteEntity('/api/admin/menus', m.id, m.label)} className="text-red-600 hover:underline cursor-pointer">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. SERVICES & MEGA MENU */}
          {tab === 'services' && (
            <ServicesManagerPanel
              categories={payload.serviceCategories || []}
              services={payload.services || []}
              pages={payload.pages || []}
              authFetch={authFetch}
              onSync={syncAfterSave}
              onError={(msg) => flash('err', msg)}
            />
          )}

          {/* 4B. SCHEME CATEGORIES (DIRECTORY) */}
          {tab === 'scheme_categories' && (
            <SchemeCategoriesPanel
              categories={payload.schemeCategories}
              authFetch={authFetch}
              onSynced={syncAfterSave}
              onError={(msg) => flash('err', msg)}
              inputCls={inputCls}
              textAreaCls={textAreaCls}
              primaryBtn={primaryBtn}
              goldBtn={goldBtn}
            />
          )}

          {/* 5. SCHEMES */}
          {tab === 'schemes' && (() => {
            const sortedSchemes = [...payload.schemes].sort(
              (a, b) => (a.sortOrder ?? 9999) - (b.sortOrder ?? 9999) || a.title.localeCompare(b.title),
            );
            const filteredSchemes =
              schemeStateFilter === 'All'
                ? sortedSchemes
                : sortedSchemes.filter((sch) => sch.states.includes(schemeStateFilter));
            return (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="text-xs font-semibold text-slate-600" htmlFor="scheme-state-filter">
                      Filter by State:
                    </label>
                    <select
                      id="scheme-state-filter"
                      className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-800 outline-none focus:border-[#0F98DD]"
                      value={schemeStateFilter}
                      onChange={(e) => setSchemeStateFilter(e.target.value)}
                    >
                      <option value="All">All States ({payload.schemes.length})</option>
                      <option value="All India">
                        All India ({payload.schemes.filter((s) => s.states.includes('All India')).length})
                      </option>
                      {[...payload.states]
                        .sort((a, b) => a.sortOrder - b.sortOrder)
                        .map((st) => (
                          <option key={st.id} value={st.name}>
                            {st.name} ({payload.schemes.filter((s) => s.states.includes(st.name)).length})
                          </option>
                        ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingScheme({
                        title: '',
                        slug: '',
                        level: schemeStateFilter !== 'All' && schemeStateFilter !== 'All India' ? 'State' : 'Central',
                        categoryId: payload.schemeCategories[0]?.id || 'cat-state',
                        sector: 'Manufacturing',
                        states:
                          schemeStateFilter !== 'All'
                            ? [schemeStateFilter]
                            : ['All India'],
                        unitSizes: ['Micro', 'Small', 'Medium', 'Large'],
                        summary: '',
                        introduction: '',
                        benefitHeadline: '',
                        maxAssistance: '',
                        whoCanApplyShort: '',
                        validityDate: 'Active policy framework',
                        benefitTiers: [],
                        eligibility: [],
                        requiredDocuments: [],
                        applicationSteps: [],
                        faqs: [],
                        workedExample: '',
                        officialNotificationUrl: '',
                        externalUrl: '',
                        featuredImage: '',
                        iconUrl: '',
                        seoTitle: '',
                        seoDescription: '',
                        sortOrder: filteredSchemes.length + 1,
                        showInStateDetail: true,
                        status: 'published',
                      })
                    }
                    className={goldBtn}
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Scheme
                  </button>
                </div>
                {editingScheme && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void handleSaveEntity(
                        '/api/admin/schemes',
                        {
                          ...editingScheme,
                          externalUrl: '',
                          eligibility: (editingScheme.eligibility || []).map((x) => x.trim()).filter(Boolean),
                          requiredDocuments: (editingScheme.requiredDocuments || []).map((x) => x.trim()).filter(Boolean),
                          applicationSteps: (editingScheme.applicationSteps || []).map((x) => x.trim()).filter(Boolean),
                          benefitTiers: (editingScheme.benefitTiers || []).filter((t) => t.unitSize.trim() || t.benefit.trim()),
                          faqs: (editingScheme.faqs || []).filter((f) => f.question.trim()),
                          sortOrder: Number(editingScheme.sortOrder) || 999,
                        } as Record<string, unknown>,
                        editingScheme.id,
                        () => setEditingScheme(null),
                      );
                    }}
                    className="space-y-4 rounded-xl border border-[#0F98DD]/40 bg-[#EBF6FC]/60 p-5"
                  >
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                      <input
                        className={`${inputCls} md:col-span-2`}
                        placeholder="Scheme Title"
                        required
                        value={editingScheme.title || ''}
                        onChange={(e) => setEditingScheme({ ...editingScheme, title: e.target.value })}
                      />
                      <select
                        className={inputCls}
                        value={editingScheme.status || 'published'}
                        onChange={(e) => setEditingScheme({ ...editingScheme, status: e.target.value as 'draft' | 'published' })}
                      >
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                      </select>
                      <input
                        className={`${inputCls} md:col-span-2 font-mono`}
                        placeholder="Internal URL Slug (e.g. maharashtra-it-ites-policy-2023)"
                        value={editingScheme.slug || ''}
                        onChange={(e) => setEditingScheme({ ...editingScheme, slug: e.target.value })}
                      />
                      <input
                        type="number"
                        min={1}
                        className={inputCls}
                        placeholder="Display Order (e.g. 1)"
                        value={editingScheme.sortOrder ?? ''}
                        onChange={(e) =>
                          setEditingScheme({
                            ...editingScheme,
                            sortOrder: e.target.value ? Number(e.target.value) : undefined,
                          })
                        }
                      />
                      <select
                        className={inputCls}
                        value={editingScheme.level || 'State'}
                        onChange={(e) => setEditingScheme({ ...editingScheme, level: e.target.value as 'Central' | 'State' })}
                      >
                        <option value="State">State</option>
                        <option value="Central">Central</option>
                      </select>
                      <input
                        className={inputCls}
                        placeholder="Sector (e.g. IT & ITeS)"
                        value={editingScheme.sector || ''}
                        onChange={(e) => setEditingScheme({ ...editingScheme, sector: e.target.value })}
                      />
                      <input
                        className={inputCls}
                        placeholder="Policy Validity / Framework Label"
                        value={editingScheme.validityDate || ''}
                        onChange={(e) => setEditingScheme({ ...editingScheme, validityDate: e.target.value })}
                      />
                      <input
                        className={inputCls}
                        placeholder="Benefit Headline (e.g. Up to 20% capital subsidy)"
                        value={editingScheme.benefitHeadline || ''}
                        onChange={(e) => setEditingScheme({ ...editingScheme, benefitHeadline: e.target.value })}
                      />
                      <input
                        className={inputCls}
                        placeholder="Max Assistance"
                        value={editingScheme.maxAssistance || ''}
                        onChange={(e) => setEditingScheme({ ...editingScheme, maxAssistance: e.target.value })}
                      />
                      <input
                        className={inputCls}
                        placeholder="Who can apply (short line)"
                        value={editingScheme.whoCanApplyShort || ''}
                        onChange={(e) => setEditingScheme({ ...editingScheme, whoCanApplyShort: e.target.value })}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs">
                      <span className="font-mono text-slate-600">
                        Internal page route: <strong className="text-[#0B214D]">/schemes/{editingScheme.slug || 'auto-from-title'}</strong>
                      </span>
                      <label className="inline-flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingScheme.showInStateDetail !== false}
                          onChange={(e) => setEditingScheme({ ...editingScheme, showInStateDetail: e.target.checked })}
                        />
                        <span>Show in State Detail Overview</span>
                      </label>
                    </div>

                    {/* Scheme Icon & Featured Image Upload */}
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white p-3">
                        {editingScheme.iconUrl ? (
                          <img src={editingScheme.iconUrl} alt="Scheme icon" className="h-9 w-9 rounded-md border border-slate-200 object-cover" />
                        ) : (
                          <div className="flex h-9 w-9 items-center justify-center rounded-md border border-dashed border-slate-300 bg-slate-50 text-[10px] text-slate-400">Icon</div>
                        )}
                        <input
                          className={`${inputCls} flex-1 min-w-[140px]`}
                          placeholder="Optional Icon URL"
                          value={editingScheme.iconUrl || ''}
                          onChange={(e) => setEditingScheme({ ...editingScheme, iconUrl: e.target.value })}
                        />
                        <label className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0B214D] bg-white px-3 text-xs font-semibold text-[#0B214D] hover:bg-[#0B214D] hover:text-white cursor-pointer">
                          <Upload className="h-3.5 w-3.5" /> Icon
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/svg+xml"
                            className="sr-only"
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              const file = e.target.files?.[0];
                              e.target.value = '';
                              if (file) void uploadSchemeAsset(file, 'iconUrl');
                            }}
                          />
                        </label>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white p-3">
                        {editingScheme.featuredImage ? (
                          <img src={editingScheme.featuredImage} alt="Scheme banner" className="h-9 w-14 rounded-md border border-slate-200 object-cover" />
                        ) : (
                          <div className="flex h-9 w-14 items-center justify-center rounded-md border border-dashed border-slate-300 bg-slate-50 text-[10px] text-slate-400">Image</div>
                        )}
                        <input
                          className={`${inputCls} flex-1 min-w-[140px]`}
                          placeholder="Detail Page Featured Image URL"
                          value={editingScheme.featuredImage || ''}
                          onChange={(e) => setEditingScheme({ ...editingScheme, featuredImage: e.target.value })}
                        />
                        <label className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0B214D] bg-white px-3 text-xs font-semibold text-[#0B214D] hover:bg-[#0B214D] hover:text-white cursor-pointer">
                          <Upload className="h-3.5 w-3.5" /> Image
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/svg+xml"
                            className="sr-only"
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              const file = e.target.files?.[0];
                              e.target.value = '';
                              if (file) void uploadSchemeAsset(file, 'featuredImage');
                            }}
                          />
                        </label>
                      </div>
                    </div>

                    <textarea rows={2} className={textAreaCls} placeholder="Short card summary" value={editingScheme.summary || ''} onChange={(e) => setEditingScheme({ ...editingScheme, summary: e.target.value })} />
                    <textarea rows={4} className={textAreaCls} placeholder="Full scheme introduction (displayed on internal detail page)" value={editingScheme.introduction || ''} onChange={(e) => setEditingScheme({ ...editingScheme, introduction: e.target.value })} />

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                      <textarea
                        rows={4}
                        className={textAreaCls}
                        placeholder="Eligibility criteria (one per line)"
                        value={(editingScheme.eligibility || []).join('\n')}
                        onChange={(e) => setEditingScheme({ ...editingScheme, eligibility: e.target.value.split('\n') })}
                      />
                      <textarea
                        rows={4}
                        className={textAreaCls}
                        placeholder="Required documents (one per line)"
                        value={(editingScheme.requiredDocuments || []).join('\n')}
                        onChange={(e) => setEditingScheme({ ...editingScheme, requiredDocuments: e.target.value.split('\n') })}
                      />
                      <textarea
                        rows={4}
                        className={textAreaCls}
                        placeholder="Application process steps (one per line)"
                        value={(editingScheme.applicationSteps || []).join('\n')}
                        onChange={(e) => setEditingScheme({ ...editingScheme, applicationSteps: e.target.value.split('\n') })}
                      />
                    </div>

                    {/* Benefit Tiers Editor */}
                    <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-[#0B214D]">Benefits &amp; Incentives Table Rows</p>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingScheme({
                              ...editingScheme,
                              benefitTiers: [
                                ...(editingScheme.benefitTiers || []),
                                { unitSize: '', benefit: '', maximum: '', period: '' },
                              ],
                            })
                          }
                          className="inline-flex items-center gap-1 rounded border border-[#0B214D] px-2 py-1 text-[11px] font-semibold text-[#0B214D] hover:bg-[#0B214D] hover:text-white cursor-pointer"
                        >
                          <Plus className="h-3 w-3" /> Add Row
                        </button>
                      </div>
                      {(editingScheme.benefitTiers || []).map((tier, tIdx) => (
                        <div key={`tier-${tIdx}`} className="grid grid-cols-1 gap-2 sm:grid-cols-9 items-center">
                          <input className={`${inputCls} h-9 sm:col-span-2`} placeholder="Category / Unit" value={tier.unitSize} onChange={(e) => {
                            const next = [...(editingScheme.benefitTiers || [])];
                            next[tIdx] = { ...tier, unitSize: e.target.value };
                            setEditingScheme({ ...editingScheme, benefitTiers: next });
                          }} />
                          <input className={`${inputCls} h-9 sm:col-span-2`} placeholder="Benefit" value={tier.benefit} onChange={(e) => {
                            const next = [...(editingScheme.benefitTiers || [])];
                            next[tIdx] = { ...tier, benefit: e.target.value };
                            setEditingScheme({ ...editingScheme, benefitTiers: next });
                          }} />
                          <input className={`${inputCls} h-9 sm:col-span-2`} placeholder="Maximum" value={tier.maximum} onChange={(e) => {
                            const next = [...(editingScheme.benefitTiers || [])];
                            next[tIdx] = { ...tier, maximum: e.target.value };
                            setEditingScheme({ ...editingScheme, benefitTiers: next });
                          }} />
                          <input className={`${inputCls} h-9 sm:col-span-2`} placeholder="Basis / Period" value={tier.period} onChange={(e) => {
                            const next = [...(editingScheme.benefitTiers || [])];
                            next[tIdx] = { ...tier, period: e.target.value };
                            setEditingScheme({ ...editingScheme, benefitTiers: next });
                          }} />
                          <button type="button" onClick={() => setEditingScheme({ ...editingScheme, benefitTiers: (editingScheme.benefitTiers || []).filter((_, i) => i !== tIdx) })} className="flex h-9 items-center justify-center rounded border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Scheme FAQs Editor */}
                    <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-[#0B214D]">Scheme FAQs</p>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingScheme({
                              ...editingScheme,
                              faqs: [...(editingScheme.faqs || []), { question: '', answer: '' }],
                            })
                          }
                          className="inline-flex items-center gap-1 rounded border border-[#0B214D] px-2 py-1 text-[11px] font-semibold text-[#0B214D] hover:bg-[#0B214D] hover:text-white cursor-pointer"
                        >
                          <Plus className="h-3 w-3" /> Add FAQ
                        </button>
                      </div>
                      {(editingScheme.faqs || []).map((faq, fIdx) => (
                        <div key={`sfaq-${fIdx}`} className="grid grid-cols-1 gap-2 sm:grid-cols-12 items-start">
                          <input className={`${inputCls} h-9 sm:col-span-5`} placeholder="Question" value={faq.question} onChange={(e) => {
                            const next = [...(editingScheme.faqs || [])];
                            next[fIdx] = { ...faq, question: e.target.value };
                            setEditingScheme({ ...editingScheme, faqs: next });
                          }} />
                          <input className={`${inputCls} h-9 sm:col-span-6`} placeholder="Answer" value={faq.answer} onChange={(e) => {
                            const next = [...(editingScheme.faqs || [])];
                            next[fIdx] = { ...faq, answer: e.target.value };
                            setEditingScheme({ ...editingScheme, faqs: next });
                          }} />
                          <button type="button" onClick={() => setEditingScheme({ ...editingScheme, faqs: (editingScheme.faqs || []).filter((_, i) => i !== fIdx) })} className="flex h-9 items-center justify-center rounded border border-red-200 text-red-600 hover:bg-red-50 sm:col-span-1 cursor-pointer">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <SchemeArticleEditor
                      value={editingScheme}
                      onChange={setEditingScheme}
                      inputCls={inputCls}
                      textAreaCls={textAreaCls}
                    />

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <input className={inputCls} placeholder="Advisory / Calculation Note" value={editingScheme.workedExample || ''} onChange={(e) => setEditingScheme({ ...editingScheme, workedExample: e.target.value })} />
                      <input className={inputCls} placeholder="Official Gov. Portal URL (optional, leave blank if none)" value={editingScheme.officialNotificationUrl || ''} onChange={(e) => setEditingScheme({ ...editingScheme, officialNotificationUrl: e.target.value })} />
                      <input className={inputCls} placeholder="SEO Title" value={editingScheme.seoTitle || ''} onChange={(e) => setEditingScheme({ ...editingScheme, seoTitle: e.target.value })} />
                      <input className={inputCls} placeholder="SEO Meta Description" value={editingScheme.seoDescription || ''} onChange={(e) => setEditingScheme({ ...editingScheme, seoDescription: e.target.value })} />
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <div className="rounded-lg border border-slate-200 bg-white p-3">
                        <p className="text-xs font-semibold text-[#0B214D]">Applicable States</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {['All India', ...payload.states.map((s) => s.name)].map((stName) => {
                            const list = editingScheme.states || [];
                            const checked = list.includes(stName);
                            return (
                              <label key={stName} className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2 py-1 text-xs cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={(e) => {
                                    const next = e.target.checked
                                      ? [...list, stName]
                                      : list.filter((x) => x !== stName);
                                    setEditingScheme({ ...editingScheme, states: next });
                                  }}
                                />
                                <span>{stName}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-white p-3">
                        <p className="text-xs font-semibold text-[#0B214D]">Eligible Unit Sizes</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {STATE_UNIT_SIZES.map((sz) => {
                            const list = editingScheme.unitSizes || [];
                            const checked = list.includes(sz);
                            return (
                              <label key={sz} className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2 py-1 text-xs cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={(e) => {
                                    const next = e.target.checked
                                      ? [...list, sz]
                                      : list.filter((x) => x !== sz);
                                    setEditingScheme({ ...editingScheme, unitSizes: next });
                                  }}
                                />
                                <span>{sz}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      {editingScheme.slug && (
                        <Link
                          to={`/schemes/${editingScheme.slug}?preview=1`}
                          className="rounded-lg border border-[#0F98DD]/40 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F98DD] transition-colors hover:bg-[#EBF6FC]"
                        >
                          Preview page
                        </Link>
                      )}
                      <button type="button" onClick={() => setEditingScheme(null)} className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs cursor-pointer">Cancel</button>
                      <button type="submit" disabled={busy} className={primaryBtn}>Save Scheme</button>
                    </div>
                  </form>
                )}
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                      <tr>
                        <th className="p-3 w-20">Order</th>
                        <th className="p-3">Scheme Title &amp; Internal Page</th>
                        <th className="p-3">States</th>
                        <th className="p-3">Level</th>
                        <th className="p-3">Sector</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredSchemes.map((sch, idx) => (
                        <tr key={sch.id} className="hover:bg-slate-50/70">
                          <td className="p-3">
                            <div className="inline-flex items-center gap-1">
                              <span className="w-5 font-mono text-slate-500">{sch.sortOrder ?? idx + 1}</span>
                              <button
                                type="button"
                                disabled={busy || idx === 0}
                                aria-label={`Move ${sch.title} up`}
                                onClick={() => void moveSchemeOrder(filteredSchemes, idx, -1)}
                                className="rounded border border-slate-200 p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                              >
                                <ArrowUp className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                disabled={busy || idx === filteredSchemes.length - 1}
                                aria-label={`Move ${sch.title} down`}
                                onClick={() => void moveSchemeOrder(filteredSchemes, idx, 1)}
                                className="rounded border border-slate-200 p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                              >
                                <ArrowDown className="h-3 w-3" />
                              </button>
                            </div>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              {sch.iconUrl && (
                                <img src={sch.iconUrl} alt="" className="h-6 w-6 rounded object-cover shrink-0 border border-slate-200" />
                              )}
                              <div>
                                <p className="font-medium text-slate-900">{sch.title}</p>
                                <Link
                                  to={`/schemes/${sch.slug}`}
                                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#0F98DD] hover:underline"
                                >
                                  /schemes/{sch.slug}
                                </Link>
                                {sch.showInStateDetail === false && (
                                  <span className="ml-2 text-[10px] font-semibold text-amber-600">(Hidden in State View)</span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="p-3 text-slate-600 max-w-[180px] truncate" title={sch.states.join(', ')}>
                            {sch.states.join(', ')}
                          </td>
                          <td className="p-3">{sch.level}</td>
                          <td className="p-3">{sch.sector}</td>
                          <td className="p-3">
                            <span
                              className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                                sch.status === 'published'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {sch.status === 'published' ? 'Published' : 'Draft'}
                            </span>
                          </td>
                          <td className="p-3 text-right whitespace-nowrap space-x-2">
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void toggleSchemeStatus(sch)}
                              className="text-slate-600 hover:text-[#0B214D] hover:underline cursor-pointer"
                            >
                              {sch.status === 'published' ? 'Unpublish' : 'Publish'}
                            </button>
                            <button type="button" onClick={() => setEditingScheme(sch)} className="font-semibold text-[#0B214D] hover:underline cursor-pointer">Edit</button>
                            <button type="button" onClick={() => void handleDeleteEntity('/api/admin/schemes', sch.id, sch.title)} className="text-red-600 hover:underline cursor-pointer">Delete</button>
                          </td>
                        </tr>
                      ))}
                      {filteredSchemes.length === 0 && (
                        <tr>
                          <td colSpan={7} className="p-6 text-center text-slate-500">
                            No schemes assigned to {schemeStateFilter}.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })()}

          {/* 6. STATES */}
          {tab === 'states' && (
            <div className="space-y-6">
              {/* Hero Banner Management */}
              {draftStateBanner && (
                <form
                  onSubmit={(e) => void saveStateBanner(e)}
                  className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <h2 className="font-display text-base font-bold text-[#0B214D]">
                        Hero Banner Management
                      </h2>
                      <p className="text-xs text-slate-500">
                        Control the top photograph banner displayed on /state-schemes.
                      </p>
                    </div>
                    <label className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draftStateBanner.isEnabled}
                        onChange={(e) => setDraftStateBanner({ ...draftStateBanner, isEnabled: e.target.checked })}
                      />
                      <span>Banner Enabled</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <div className="relative h-36 w-full overflow-hidden rounded-lg border border-slate-200 bg-[#08183A]">
                        {draftStateBanner.backgroundImage && (
                          <img
                            src={draftStateBanner.backgroundImage}
                            alt="Hero banner preview"
                            className={`h-full w-full object-cover ${
                              draftStateBanner.imagePosition === 'top'
                                ? 'object-top'
                                : draftStateBanner.imagePosition === 'bottom'
                                  ? 'object-bottom'
                                  : 'object-center'
                            }`}
                          />
                        )}
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#08183A]/60 px-4 text-center text-white">
                          <p className="font-display text-sm font-bold line-clamp-1">{draftStateBanner.heading}</p>
                          <p className="mt-1 text-[11px] text-slate-200 line-clamp-2">{draftStateBanner.subtitle}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 lg:col-span-7">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                          className={`${inputCls} sm:col-span-2`}
                          placeholder="Banner Heading"
                          required
                          value={draftStateBanner.heading}
                          onChange={(e) => setDraftStateBanner({ ...draftStateBanner, heading: e.target.value })}
                        />
                        <select
                          className={inputCls}
                          aria-label="Image crop position"
                          value={draftStateBanner.imagePosition}
                          onChange={(e) =>
                            setDraftStateBanner({
                              ...draftStateBanner,
                              imagePosition: e.target.value as 'top' | 'center' | 'bottom',
                            })
                          }
                        >
                          <option value="top">Crop: Top</option>
                          <option value="center">Crop: Center</option>
                          <option value="bottom">Crop: Bottom</option>
                        </select>
                      </div>
                      <textarea
                        rows={2}
                        className={textAreaCls}
                        placeholder="Banner subtitle"
                        value={draftStateBanner.subtitle}
                        onChange={(e) => setDraftStateBanner({ ...draftStateBanner, subtitle: e.target.value })}
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          className={`${inputCls} flex-1 min-w-[200px]`}
                          placeholder="/assets/banners/state-schemes-hero.jpg or /uploads/..."
                          value={draftStateBanner.backgroundImage}
                          onChange={(e) => setDraftStateBanner({ ...draftStateBanner, backgroundImage: e.target.value })}
                        />
                        <label className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0B214D] bg-white px-3 text-xs font-semibold text-[#0B214D] transition-colors hover:bg-[#0B214D] hover:text-white cursor-pointer">
                          <Upload className="h-3.5 w-3.5" />
                          <span>Upload Banner</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/svg+xml"
                            className="sr-only"
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              const file = e.target.files?.[0];
                              e.target.value = '';
                              if (file) void uploadStateBannerImage(file);
                            }}
                          />
                        </label>
                        <button type="submit" disabled={busy} className={primaryBtn}>
                          <Save className="h-3.5 w-3.5" /> Save Banner
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              )}

              {/* Live Homepage State Cards Preview */}
              {(() => {
                const secStates = payload.homepage?.sections?.find((s) => s.key === 'states');
                const previewStates = payload.states.map((st) =>
                  editingState && editingState.id === st.id
                    ? ({ ...st, ...editingState } as StateRecord)
                    : st,
                );
                return (
                  <StateSchemesSection
                    previewMode
                    heading={secStates?.heading}
                    subheading={secStates?.subheading}
                    states={previewStates}
                    schemes={payload.schemes}
                  />
                );
              })()}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-600">
                  Manage state cards, photographs, descriptions, URL slugs, display order, scheme assignments, and visibility. Scheme counts update automatically.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setEditingState({
                      name: '',
                      slug: '',
                      shortDescription: '',
                      backgroundImage: '',
                      policySummary: '',
                      keyPolicies: [],
                      sectors: ['Manufacturing', 'Food Processing'],
                      unitSizes: ['Micro', 'Small', 'Medium', 'Large'],
                      isPublished: true,
                      sortOrder: payload.states.length + 1,
                    })
                  }
                  className={goldBtn}
                >
                  <Plus className="h-3.5 w-3.5" /> Add State
                </button>
              </div>
              {editingState && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleSaveEntity(
                      '/api/admin/states',
                      {
                        ...editingState,
                        keyPolicies: Array.isArray(editingState.keyPolicies)
                          ? editingState.keyPolicies.filter((p) => String(p).trim().length > 0)
                          : [],
                        sectors: editingState.sectors || [],
                        unitSizes: editingState.unitSizes || STATE_UNIT_SIZES,
                      } as Record<string, unknown>,
                      editingState.id,
                      () => setEditingState(null),
                    );
                  }}
                  className="space-y-4 rounded-xl border border-[#0F98DD]/40 bg-[#EBF6FC]/60 p-5"
                >
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <input
                      className={inputCls}
                      placeholder="State Name (e.g. Maharashtra)"
                      required
                      value={editingState.name || ''}
                      onChange={(e) => setEditingState({ ...editingState, name: e.target.value })}
                    />
                    <input
                      className={inputCls}
                      placeholder="URL Slug (e.g. maharashtra)"
                      value={editingState.slug || ''}
                      onChange={(e) => setEditingState({ ...editingState, slug: e.target.value })}
                    />
                    <label className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingState.isPublished !== false}
                        onChange={(e) => setEditingState({ ...editingState, isPublished: e.target.checked })}
                      />
                      <span>Published on website</span>
                    </label>
                  </div>

                  <input
                    className={inputCls}
                    placeholder="Short card description"
                    value={editingState.shortDescription || ''}
                    onChange={(e) => setEditingState({ ...editingState, shortDescription: e.target.value })}
                  />
                  <textarea
                    rows={3}
                    className={textAreaCls}
                    placeholder="Policy summary shown on the state detail page"
                    value={editingState.policySummary || ''}
                    onChange={(e) => setEditingState({ ...editingState, policySummary: e.target.value })}
                  />
                  {(() => {
                    const currentPolicies: StatePolicyItem[] =
                      Array.isArray(editingState.policyItems) && editingState.policyItems.length > 0
                        ? editingState.policyItems
                        : (editingState.keyPolicies || []).map((name, idx) => ({
                            id: `pol-tmp-${idx}`,
                            name,
                            description: '',
                            isVisible: true,
                            sortOrder: idx + 1,
                          }));
                    const commitPolicies = (next: StatePolicyItem[]) => {
                      const normalized = next.map((item, idx) => ({ ...item, sortOrder: idx + 1 }));
                      setEditingState({
                        ...editingState,
                        policyItems: normalized,
                        keyPolicies: normalized.filter((p) => p.isVisible).map((p) => p.name),
                      });
                    };
                    return (
                      <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-[#0B214D]">
                            Key Policy Frameworks ({currentPolicies.filter((p) => p.isVisible).length} visible / {currentPolicies.length} total)
                          </p>
                          <span className="text-[11px] text-slate-500">Edit names, descriptions, visibility &amp; order</span>
                        </div>
                        <div className="space-y-2.5">
                          {currentPolicies.map((pol, pIdx) => (
                            <div key={pol.id || `policy-${pIdx}`} className={`rounded-lg border p-2.5 space-y-2 ${pol.isVisible ? 'border-slate-200 bg-slate-50/40' : 'border-dashed border-slate-200 bg-slate-100/70 opacity-75'}`}>
                              <div className="flex items-center gap-2">
                                <span className={`h-2 w-2 shrink-0 rounded-full ${pIdx % 2 === 0 ? 'bg-[#FDA608]' : 'bg-[#0F98DD]'}`} />
                                <input
                                  className={`${inputCls} flex-1 h-9`}
                                  placeholder="Policy framework name"
                                  value={pol.name}
                                  aria-label={`Policy framework ${pIdx + 1} name`}
                                  onChange={(e) => {
                                    const next = [...currentPolicies];
                                    next[pIdx] = { ...pol, name: e.target.value };
                                    commitPolicies(next);
                                  }}
                                />
                                <label className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 h-9 text-[11px] font-semibold text-slate-600 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={pol.isVisible !== false}
                                    onChange={(e) => {
                                      const next = [...currentPolicies];
                                      next[pIdx] = { ...pol, isVisible: e.target.checked };
                                      commitPolicies(next);
                                    }}
                                  />
                                  <span>Visible</span>
                                </label>
                                <button
                                  type="button"
                                  disabled={pIdx === 0}
                                  aria-label="Move policy up"
                                  onClick={() => {
                                    const next = [...currentPolicies];
                                    [next[pIdx - 1], next[pIdx]] = [next[pIdx], next[pIdx - 1]];
                                    commitPolicies(next);
                                  }}
                                  className="rounded border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                                >
                                  <ArrowUp className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={pIdx === currentPolicies.length - 1}
                                  aria-label="Move policy down"
                                  onClick={() => {
                                    const next = [...currentPolicies];
                                    [next[pIdx + 1], next[pIdx]] = [next[pIdx], next[pIdx + 1]];
                                    commitPolicies(next);
                                  }}
                                  className="rounded border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                                >
                                  <ArrowDown className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Delete policy ${pIdx + 1}`}
                                  onClick={() => commitPolicies(currentPolicies.filter((_, i) => i !== pIdx))}
                                  className="rounded border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <input
                                className={`${inputCls} h-8 text-xs`}
                                placeholder="Short description (optional)"
                                value={pol.description || ''}
                                onChange={(e) => {
                                  const next = [...currentPolicies];
                                  next[pIdx] = { ...pol, description: e.target.value };
                                  commitPolicies(next);
                                }}
                              />
                            </div>
                          ))}
                          {currentPolicies.length === 0 && (
                            <p className="text-xs text-slate-400">No key policy frameworks added yet.</p>
                          )}
                        </div>
                        <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-12">
                          <input
                            className={`${inputCls} h-9 sm:col-span-5`}
                            placeholder="New policy framework name..."
                            value={newPolicyText}
                            onChange={(e) => setNewPolicyText(e.target.value)}
                          />
                          <input
                            className={`${inputCls} h-9 sm:col-span-5`}
                            placeholder="Optional short description..."
                            value={newPolicyDesc}
                            onChange={(e) => setNewPolicyDesc(e.target.value)}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const trimmed = newPolicyText.trim();
                              if (!trimmed) return;
                              commitPolicies([
                                ...currentPolicies,
                                {
                                  id: `pol-${Date.now()}`,
                                  name: trimmed,
                                  description: newPolicyDesc.trim(),
                                  isVisible: true,
                                  sortOrder: currentPolicies.length + 1,
                                },
                              ]);
                              setNewPolicyText('');
                              setNewPolicyDesc('');
                            }}
                            className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-[#0B214D] px-3 text-xs font-semibold text-white hover:bg-[#08183A] sm:col-span-2 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" /> Add
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Background Image & State Icon Upload */}
                  <div className="grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-white p-4 md:grid-cols-12 md:items-center">
                    <div className="md:col-span-4">
                      <div className="relative h-28 w-full overflow-hidden rounded-lg border border-slate-200 bg-[#0B214D]">
                        {editingState.backgroundImage || editingState.slug ? (
                          <img
                            src={editingState.backgroundImage || `/assets/states/${editingState.slug}.jpg`}
                            alt="State background preview"
                            className="h-full w-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : null}
                      </div>
                    </div>
                    <div className="space-y-3 md:col-span-8">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-[#0B214D]">
                          Card Background Photograph (PNG, JPG, WebP, or SVG — max 5 MB)
                        </label>
                        <div className="flex flex-wrap gap-2">
                          <input
                            className={`${inputCls} flex-1 min-w-[200px]`}
                            placeholder="/assets/states/maharashtra.jpg or /uploads/..."
                            value={editingState.backgroundImage || ''}
                            onChange={(e) => setEditingState({ ...editingState, backgroundImage: e.target.value })}
                          />
                          <label className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0B214D] bg-white px-3 text-xs font-semibold text-[#0B214D] transition-colors hover:bg-[#0B214D] hover:text-white cursor-pointer">
                            <Upload className="h-3.5 w-3.5" />
                            <span>Upload Photo</span>
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/webp,image/svg+xml"
                              className="sr-only"
                              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                const file = e.target.files?.[0];
                                e.target.value = '';
                                if (file) void uploadStateBackground(file);
                              }}
                            />
                          </label>
                        </div>
                      </div>

                      <div className="space-y-1.5 border-t border-slate-100 pt-2.5">
                        <label className="block text-xs font-semibold text-[#0B214D]">
                          Optional State Icon (replaces default map pin on card)
                        </label>
                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            className={`${inputCls} flex-1 min-w-[200px]`}
                            placeholder="/uploads/state-icon.svg or https://..."
                            value={editingState.iconUrl || ''}
                            onChange={(e) => setEditingState({ ...editingState, iconUrl: e.target.value })}
                          />
                          <label className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F98DD] bg-white px-3 text-xs font-semibold text-[#0F98DD] transition-colors hover:bg-[#0F98DD] hover:text-white cursor-pointer">
                            <Upload className="h-3.5 w-3.5" />
                            <span>Upload Icon</span>
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/webp,image/svg+xml"
                              className="sr-only"
                              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                const file = e.target.files?.[0];
                                e.target.value = '';
                                if (file) void uploadStateIcon(file);
                              }}
                            />
                          </label>
                          {editingState.iconUrl && (
                            <button
                              type="button"
                              onClick={() => setEditingState({ ...editingState, iconUrl: '' })}
                              className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                            >
                              Reset
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sectors & Unit Sizes */}
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                      <p className="text-xs font-semibold text-[#0B214D]">Priority Sectors</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {STATE_SECTORS.map((sec) => {
                          const list = editingState.sectors || [];
                          const checked = list.includes(sec);
                          return (
                            <label key={sec} className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2 py-1 text-xs cursor-pointer">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) => {
                                  const next = e.target.checked ? [...list, sec] : list.filter((x) => x !== sec);
                                  setEditingState({ ...editingState, sectors: next });
                                }}
                              />
                              <span>{sec}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                      <p className="text-xs font-semibold text-[#0B214D]">Eligible Unit Sizes</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {STATE_UNIT_SIZES.map((sz) => {
                          const list = editingState.unitSizes || [];
                          const checked = list.includes(sz);
                          return (
                            <label key={sz} className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2 py-1 text-xs cursor-pointer">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) => {
                                  const next = e.target.checked ? [...list, sz] : list.filter((x) => x !== sz);
                                  setEditingState({ ...editingState, unitSizes: next });
                                }}
                              />
                              <span>{sz}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Assign / Remove Schemes for This State */}
                  {editingState.id && editingState.name?.trim() && (
                    <div className="rounded-lg border border-slate-200 bg-white p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-xs font-semibold text-[#0B214D]">
                          Assigned Schemes for {editingState.name}
                        </p>
                        <span className="text-[11px] text-slate-500">
                          Changes save immediately and update the live scheme count
                        </span>
                      </div>
                      <div className="mt-3 grid max-h-56 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
                        {[...payload.schemes]
                          .sort((a, b) => a.title.localeCompare(b.title))
                          .map((sch) => {
                            const targetName = editingState.name!.trim().toLowerCase();
                            const isAssigned = (sch.states || []).some(
                              (s) => s.trim().toLowerCase() === targetName,
                            );
                            return (
                              <label
                                key={sch.id}
                                className={`flex items-start gap-2 rounded-md border px-2.5 py-2 text-xs transition-colors cursor-pointer ${
                                  isAssigned
                                    ? 'border-[#0F98DD]/50 bg-[#EBF6FC]/60 text-[#0B214D]'
                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={isAssigned}
                                  disabled={busy}
                                  onChange={() =>
                                    void toggleSchemeStateAssignment(sch, editingState.name!)
                                  }
                                  className="mt-0.5 shrink-0"
                                />
                                <span className="leading-snug">
                                  <span className="block font-medium line-clamp-1">{sch.title}</span>
                                  <span className="text-[10px] text-slate-500">
                                    {sch.level} · {sch.status}
                                  </span>
                                </span>
                              </label>
                            );
                          })}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setEditingState(null)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs cursor-pointer">Cancel</button>
                    <button type="submit" disabled={busy} className={primaryBtn}>Save State</button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[...payload.states]
                  .sort((a, b) => a.sortOrder - b.sortOrder)
                  .map((st, idx, arr) => (
                    <div key={st.id} className={`overflow-hidden rounded-xl border bg-white ${st.isPublished ? 'border-slate-200' : 'border-dashed border-slate-300 opacity-75'}`}>
                      <div className="relative h-28 w-full bg-[#0B214D]">
                        <img
                          src={st.backgroundImage || `/assets/states/${st.slug}.jpg`}
                          alt={st.name}
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08183A]/90 via-[#0B214D]/40 to-transparent" />
                        <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between text-white">
                          <h3 className="font-display text-base font-bold">{st.name}</h3>
                          <span className="text-[11px] font-semibold text-[#FFC906]">#{st.sortOrder}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <p className="line-clamp-2 text-xs text-slate-600">{st.shortDescription}</p>
                        <p className="mt-2 text-[11px] text-slate-500 tabular-nums">
                          {st.publishedSchemeCount ?? 0} published schemes · {(st.keyPolicies || []).length} policies · {st.isPublished ? 'Visible' : 'Hidden'}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={idx === 0 || busy}
                              onClick={() => void moveStateOrder(idx, -1)}
                              title="Move up"
                              className="rounded border border-slate-200 p-1 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === arr.length - 1 || busy}
                              onClick={() => void moveStateOrder(idx, 1)}
                              title="Move down"
                              className="rounded border border-slate-200 p-1 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void toggleStatePublished(st)}
                              className="ml-1 font-medium text-slate-600 hover:text-[#0B214D] cursor-pointer"
                            >
                              {st.isPublished ? 'Hide' : 'Enable'}
                            </button>
                          </div>
                          <div className="flex items-center gap-3">
                            <button type="button" onClick={() => setEditingState(st)} className="font-semibold text-[#0B214D] hover:underline cursor-pointer">Edit</button>
                            <button type="button" onClick={() => void handleDeleteEntity('/api/admin/states', st.id, st.name)} className="text-red-600 hover:underline cursor-pointer">Delete</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* 7. BLOGS */}
          {tab === 'blogs' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-600">
                  The 3 most recently published articles (excluding drafts and future-dated scheduled posts) appear automatically on the homepage.
                </p>
                <button
                  type="button"
                  onClick={() => setEditingBlog({ title: '', slug: '', category: 'Central Schemes', excerpt: '', featuredImage: '', content: '', author: 'Finraja Advisory Desk', publishedAt: new Date().toISOString().slice(0, 10), status: 'published', isTicker: false, seoTitle: '', seoDescription: '' })}
                  className={goldBtn}
                >
                  <Plus className="h-3.5 w-3.5" /> Add Blog Post
                </button>
              </div>
              {editingBlog && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleSaveEntity('/api/admin/blogs', editingBlog as Record<string, unknown>, editingBlog.id, () => setEditingBlog(null));
                  }}
                  className="space-y-4 rounded-xl border border-[#0F98DD]/40 bg-[#EBF6FC]/60 p-5"
                >
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <input className={`${inputCls} md:col-span-2`} placeholder="Article Title" required value={editingBlog.title || ''} onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })} />
                    <input className={inputCls} placeholder="Category (e.g. Central Schemes)" value={editingBlog.category || ''} onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <input className={inputCls} placeholder="URL Slug (auto if blank)" value={editingBlog.slug || ''} onChange={(e) => setEditingBlog({ ...editingBlog, slug: e.target.value })} />
                    <input className={inputCls} placeholder="Author" value={editingBlog.author || ''} onChange={(e) => setEditingBlog({ ...editingBlog, author: e.target.value })} />
                    <input type="date" className={inputCls} aria-label="Published date" value={editingBlog.publishedAt || ''} onChange={(e) => setEditingBlog({ ...editingBlog, publishedAt: e.target.value })} />
                  </div>

                  {/* Featured Image Preview, URL, Upload & Remove */}
                  <div className="grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-white p-4 md:grid-cols-12 md:items-center">
                    <div className="md:col-span-4">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-200 bg-[#0B214D]">
                        {editingBlog.featuredImage ? (
                          <img
                            src={editingBlog.featuredImage}
                            alt="Article featured preview"
                            className="h-full w-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs text-slate-300">
                            No featured image
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="space-y-2 md:col-span-8">
                      <label className="block text-xs font-semibold text-[#0B214D]">
                        Featured Article Image (PNG, JPG, WebP, or SVG — max 5 MB)
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          className={`${inputCls} flex-1 min-w-[200px]`}
                          placeholder="/uploads/blog-...jpg or /src/assets/images/..."
                          value={editingBlog.featuredImage || ''}
                          onChange={(e) => setEditingBlog({ ...editingBlog, featuredImage: e.target.value })}
                        />
                        <label className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0B214D] bg-white px-3 text-xs font-semibold text-[#0B214D] transition-colors hover:bg-[#0B214D] hover:text-white cursor-pointer">
                          <Upload className="h-3.5 w-3.5" />
                          <span>Upload Image</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/svg+xml"
                            className="sr-only"
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              const file = e.target.files?.[0];
                              e.target.value = '';
                              if (file) void uploadBlogFeaturedImage(file);
                            }}
                          />
                        </label>
                        {editingBlog.featuredImage && (
                          <button
                            type="button"
                            onClick={() => setEditingBlog({ ...editingBlog, featuredImage: '' })}
                            className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <input className={inputCls} placeholder="Short Excerpt / Description" value={editingBlog.excerpt || ''} onChange={(e) => setEditingBlog({ ...editingBlog, excerpt: e.target.value })} />
                  <textarea rows={4} className={textAreaCls} placeholder="Article content" value={editingBlog.content || ''} onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })} />
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <input className={inputCls} placeholder="SEO Title (optional)" value={editingBlog.seoTitle || ''} onChange={(e) => setEditingBlog({ ...editingBlog, seoTitle: e.target.value })} />
                    <input className={inputCls} placeholder="SEO Meta Description (optional)" value={editingBlog.seoDescription || ''} onChange={(e) => setEditingBlog({ ...editingBlog, seoDescription: e.target.value })} />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-4 text-xs">
                      <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={Boolean(editingBlog.isTicker)} onChange={(e) => setEditingBlog({ ...editingBlog, isTicker: e.target.checked })} />Show in Homepage Ticker</label>
                      <select className="rounded border border-slate-300 bg-white px-2 py-1" value={editingBlog.status || 'published'} onChange={(e) => setEditingBlog({ ...editingBlog, status: e.target.value as 'draft' | 'published' })}>
                        <option value="published">Published (set future date to schedule)</option>
                        <option value="draft">Draft / Unpublished</option>
                      </select>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setEditingBlog(null)} className="rounded-lg border border-slate-300 bg-white px-3 text-xs cursor-pointer">Cancel</button>
                      <button type="submit" disabled={busy} className={primaryBtn}>Save Article</button>
                    </div>
                  </div>
                </form>
              )}
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <tr>
                      <th className="p-3">Image</th>
                      <th className="p-3">Title</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Date</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {payload.blogs.map((b) => {
                      const isScheduled = b.status === 'published' && b.publishedAt > new Date().toISOString().slice(0, 10);
                      return (
                        <tr key={b.id}>
                          <td className="p-3">
                            {b.featuredImage ? (
                              <img src={b.featuredImage} alt="" className="h-10 w-16 rounded object-cover border border-slate-200" />
                            ) : (
                              <div className="h-10 w-16 rounded bg-slate-100 border border-dashed border-slate-300" />
                            )}
                          </td>
                          <td className="p-3 font-medium text-slate-900">{b.title}</td>
                          <td className="p-3">{b.category}</td>
                          <td className="p-3 font-mono tabular-nums">{b.publishedAt}</td>
                          <td className="p-3">{isScheduled ? 'scheduled' : b.status}</td>
                          <td className="p-3 text-right space-x-2 whitespace-nowrap">
                            <button type="button" onClick={() => setEditingBlog(b)} className="font-semibold text-[#0B214D] hover:underline cursor-pointer">Edit</button>
                            <button type="button" onClick={() => void handleDeleteEntity('/api/admin/blogs', b.id, b.title)} className="text-red-600 hover:underline cursor-pointer">Delete</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 8. CASE STUDIES */}
          {tab === 'case_studies' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs text-slate-600">Only case studies with verified written client consent can be published live.</p>
                <button
                  type="button"
                  onClick={() => setEditingCaseStudy({ title: '', industry: '', location: '', schemeName: '', projectCost: '', sanctionedAmount: '', problem: '', finrajaContribution: '', result: '', consentVerified: false, status: 'draft' })}
                  className={goldBtn}
                >
                  <Plus className="h-3.5 w-3.5" /> Add Case Study
                </button>
              </div>
              {editingCaseStudy && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleSaveEntity('/api/admin/case-studies', editingCaseStudy as Record<string, unknown>, editingCaseStudy.id, () => setEditingCaseStudy(null));
                  }}
                  className="space-y-3 rounded-xl border border-[#0F98DD]/40 bg-[#EBF6FC]/60 p-5"
                >
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <input className={inputCls} placeholder="Project Title" required value={editingCaseStudy.title || ''} onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, title: e.target.value })} />
                    <input className={inputCls} placeholder="Industry" value={editingCaseStudy.industry || ''} onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, industry: e.target.value })} />
                    <input className={inputCls} placeholder="Location (District, State)" value={editingCaseStudy.location || ''} onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, location: e.target.value })} />
                    <input className={inputCls} placeholder="Scheme Name" value={editingCaseStudy.schemeName || ''} onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, schemeName: e.target.value })} />
                    <input className={inputCls} placeholder="Project Cost" value={editingCaseStudy.projectCost || ''} onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, projectCost: e.target.value })} />
                    <input className={inputCls} placeholder="Sanctioned Amount" value={editingCaseStudy.sanctionedAmount || ''} onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, sanctionedAmount: e.target.value })} />
                  </div>
                  <textarea rows={2} className={textAreaCls} placeholder="The Problem" value={editingCaseStudy.problem || ''} onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, problem: e.target.value })} />
                  <textarea rows={2} className={textAreaCls} placeholder="What Finraja Did" value={editingCaseStudy.finrajaContribution || ''} onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, finrajaContribution: e.target.value })} />
                  <textarea rows={2} className={textAreaCls} placeholder="The Result" value={editingCaseStudy.result || ''} onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, result: e.target.value })} />
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                    <label className="inline-flex items-center gap-2 font-medium text-slate-800">
                      <input type="checkbox" checked={Boolean(editingCaseStudy.consentVerified)} onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, consentVerified: e.target.checked, status: e.target.checked ? 'published' : 'draft' })} />
                      Client written consent verified (allows live publication)
                    </label>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setEditingCaseStudy(null)} className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 cursor-pointer">Cancel</button>
                      <button type="submit" disabled={busy} className={primaryBtn}>Save Case Study</button>
                    </div>
                  </div>
                </form>
              )}
              <div className="space-y-3">
                {payload.caseStudies.map((cs) => (
                  <div key={cs.id} className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs text-slate-500">{cs.status} · Consent: {cs.consentVerified ? 'Verified' : 'Pending'}</p>
                        <h3 className="font-display text-base font-semibold text-slate-900">{cs.title}</h3>
                      </div>
                      <div className="space-x-2 text-xs">
                        <button type="button" onClick={() => setEditingCaseStudy(cs)} className="font-semibold text-[#0B214D] hover:underline cursor-pointer">Edit</button>
                        <button type="button" onClick={() => void handleDeleteEntity('/api/admin/case-studies', cs.id, cs.title)} className="text-red-600 hover:underline cursor-pointer">Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 9. TESTIMONIALS */}
          {tab === 'testimonials' && (
            <div className="space-y-5">
              {/* Editable Section Heading, Description & CTA Controls */}
              {draftHome && (() => {
                const secCfg = draftHome.testimonialsSection ?? {
                  heading: 'What Our Clients Say',
                  description:
                    'Hear directly from businesses and entrepreneurs who have worked with Finraja for government subsidies, project financing, industrial incentives and business advisory services.',
                  ctaLabel: 'Check Your Eligibility',
                  ctaUrl: '/#eligibility-checker',
                  showCta: true,
                };
                const patchSec = (patch: Partial<typeof secCfg>) =>
                  setDraftHome({
                    ...draftHome,
                    testimonialsSection: { ...secCfg, ...patch },
                  });
                return (
                  <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                      <div>
                        <h3 className="font-display text-sm font-bold text-[#0B214D]">
                          Homepage Section Content &amp; CTA
                        </h3>
                        <p className="text-xs text-slate-500">
                          Edit the heading, description, CTA button text, destination, and visibility for the Client Testimonials section.
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void saveHomepage()}
                        className={primaryBtn}
                      >
                        <Save className="h-3.5 w-3.5" /> Save Section Settings
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] font-medium text-slate-600">
                          Section Heading
                        </label>
                        <input
                          className={inputCls}
                          value={secCfg.heading}
                          onChange={(e) => patchSec({ heading: e.target.value })}
                          placeholder="What Our Clients Say"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] font-medium text-slate-600">
                          CTA Button Text
                        </label>
                        <input
                          className={inputCls}
                          value={secCfg.ctaLabel}
                          onChange={(e) => patchSec({ ctaLabel: e.target.value })}
                          placeholder="Check Your Eligibility"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">
                        Section Description
                      </label>
                      <textarea
                        rows={2}
                        className={textAreaCls}
                        value={secCfg.description}
                        onChange={(e) => patchSec({ description: e.target.value })}
                        placeholder="Hear directly from businesses and entrepreneurs..."
                      />
                    </div>
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div className="min-w-[260px] flex-1">
                        <label className="mb-1 block text-[11px] font-medium text-slate-600">
                          CTA Button URL / Destination
                        </label>
                        <input
                          className={inputCls}
                          value={secCfg.ctaUrl}
                          onChange={(e) => patchSec({ ctaUrl: e.target.value })}
                          placeholder="/#eligibility-checker"
                        />
                      </div>
                      <label className="mb-2 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                        <input
                          type="checkbox"
                          checked={secCfg.showCta !== false}
                          onChange={(e) => patchSec({ showCta: e.target.checked })}
                        />
                        Show CTA Button
                      </label>
                    </div>
                  </div>
                );
              })()}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-600">
                  Only published and verified testimonials render on the public homepage carousel and success stories page.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setEditingTestimonial({
                      authorName: '',
                      designation: '',
                      company: '',
                      profileImage: '',
                      quote: '',
                      rating: 5,
                      sourceUrl: '',
                      isVerified: true,
                      isFeatured: false,
                      isActive: true,
                      sortOrder: payload.testimonials.length + 1,
                    })
                  }
                  className={goldBtn}
                >
                  <Plus className="h-3.5 w-3.5" /> Add Testimonial
                </button>
              </div>
              {editingTestimonial && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleSaveEntity(
                      '/api/admin/testimonials',
                      editingTestimonial as Record<string, unknown>,
                      editingTestimonial.id,
                      () => setEditingTestimonial(null),
                    );
                  }}
                  className="space-y-4 rounded-xl border border-[#0F98DD]/40 bg-[#EBF6FC]/60 p-5"
                >
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <input
                      className={inputCls}
                      placeholder="Client Name *"
                      required
                      value={editingTestimonial.authorName || ''}
                      onChange={(e) => setEditingTestimonial({ ...editingTestimonial, authorName: e.target.value })}
                    />
                    <input
                      className={inputCls}
                      placeholder="Designation (e.g. Director)"
                      value={editingTestimonial.designation || ''}
                      onChange={(e) => setEditingTestimonial({ ...editingTestimonial, designation: e.target.value })}
                    />
                    <input
                      className={inputCls}
                      placeholder="Company Name"
                      value={editingTestimonial.company || ''}
                      onChange={(e) => setEditingTestimonial({ ...editingTestimonial, company: e.target.value })}
                    />
                  </div>
                  <textarea
                    rows={3}
                    className={textAreaCls}
                    placeholder="Approved client testimonial quote *"
                    required
                    value={editingTestimonial.quote || ''}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, quote: e.target.value })}
                  />
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">Rating (1–5)</label>
                      <select
                        className={inputCls}
                        value={editingTestimonial.rating ?? 5}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, rating: Number(e.target.value) })}
                      >
                        {[5, 4, 3, 2, 1].map((r) => (
                          <option key={r} value={r}>{r} Stars</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">Display Order</label>
                      <input
                        type="number"
                        className={inputCls}
                        value={editingTestimonial.sortOrder ?? 1}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, sortOrder: Number(e.target.value) })}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">Source URL (optional)</label>
                      <input
                        className={inputCls}
                        placeholder="https://..."
                        value={editingTestimonial.sourceUrl || ''}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, sourceUrl: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 rounded-lg border border-slate-200 bg-white p-3">
                    {editingTestimonial.profileImage ? (
                      <img
                        src={editingTestimonial.profileImage}
                        alt="Client profile preview"
                        className="h-12 w-12 rounded-full object-cover ring-2 ring-[#FFC906]"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-[10px] font-semibold text-slate-400">
                        No Photo
                      </div>
                    )}
                    <div className="flex-1 min-w-[200px] space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <label className={`${primaryBtn} cursor-pointer`}>
                          <Upload className="h-3.5 w-3.5" />
                          <span>Upload Photo</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={(e) => void handleTestimonialPhotoUpload(e)}
                          />
                        </label>
                        {editingTestimonial.profileImage && (
                          <button
                            type="button"
                            onClick={() => setEditingTestimonial({ ...editingTestimonial, profileImage: '' })}
                            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-600 hover:text-red-600 cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500">Circular client profile photo (PNG, JPG, or WebP, max 3 MB).</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-5 text-xs text-slate-700">
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingTestimonial.isActive !== false}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, isActive: e.target.checked })}
                      />
                      Published
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(editingTestimonial.isVerified)}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, isVerified: e.target.checked })}
                      />
                      Verified / Approved
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(editingTestimonial.isFeatured)}
                        onChange={(e) => setEditingTestimonial({ ...editingTestimonial, isFeatured: e.target.checked })}
                      />
                      Featured
                    </label>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingTestimonial(null)}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button type="submit" disabled={busy} className={primaryBtn}>
                      <Save className="h-3.5 w-3.5" /> Save Testimonial
                    </button>
                  </div>
                </form>
              )}
              {payload.testimonials.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  No verified testimonials added yet. Click &ldquo;Add Testimonial&rdquo; to publish approved client feedback to the homepage carousel.
                </div>
              ) : (
                <div className="space-y-3">
                  {[...payload.testimonials]
                    .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99))
                    .map((t) => (
                      <div
                        key={t.id}
                        className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5"
                      >
                        <div className="flex min-w-0 flex-1 items-start gap-3.5">
                          {t.profileImage ? (
                            <img
                              src={t.profileImage}
                              alt={t.authorName}
                              className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-slate-200"
                            />
                          ) : (
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EBF6FC] text-xs font-bold text-[#0B214D]">
                              {t.authorName.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-sm text-slate-800">“{t.quote}”</p>
                            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                              <span className="font-semibold text-slate-900">{t.authorName}</span>
                              {t.designation && <span>{t.designation}</span>}
                              {t.company && <span>{t.company}</span>}
                              <span className="font-mono text-[11px]">Order #{t.sortOrder}</span>
                              <span className="text-amber-600">{t.rating}/5</span>
                              {t.isFeatured && <span className="font-semibold text-[#0F98DD]">Featured</span>}
                              <span className={t.isActive && t.isVerified ? 'text-emerald-700 font-medium' : 'text-slate-400'}>
                                {t.isActive ? (t.isVerified ? 'Live' : 'Unverified') : 'Unpublished'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-3 text-xs">
                          <button
                            type="button"
                            onClick={() =>
                              void handleSaveEntity(
                                '/api/admin/testimonials',
                                { isActive: !t.isActive },
                                t.id,
                                undefined,
                                t.isActive ? 'Testimonial unpublished.' : 'Testimonial published.',
                              )
                            }
                            className="font-medium text-slate-600 hover:text-[#0B214D] cursor-pointer"
                          >
                            {t.isActive ? 'Unpublish' : 'Publish'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingTestimonial(t)}
                            className="font-medium text-[#0F98DD] hover:underline cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteEntity('/api/admin/testimonials', t.id, t.authorName)}
                            className="font-medium text-red-600 hover:underline cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}

          {/* 10. FAQS */}
          {tab === 'faqs' && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setEditingFaq({ question: '', answer: '', category: 'General', isActive: true, sortOrder: payload.faqs.length + 1 })}
                  className={goldBtn}
                >
                  <Plus className="h-3.5 w-3.5" /> Add FAQ
                </button>
              </div>
              {editingFaq && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleSaveEntity('/api/admin/faqs', editingFaq as Record<string, unknown>, editingFaq.id, () => setEditingFaq(null));
                  }}
                  className="space-y-3 rounded-xl border border-[#0F98DD]/40 bg-[#EBF6FC]/60 p-5"
                >
                  <input className={inputCls} placeholder="Question" required value={editingFaq.question || ''} onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })} />
                  <textarea rows={3} className={textAreaCls} placeholder="Answer" required value={editingFaq.answer || ''} onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })} />
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setEditingFaq(null)} className="rounded-lg border border-slate-300 bg-white px-3 text-xs cursor-pointer">Cancel</button>
                    <button type="submit" disabled={busy} className={primaryBtn}>Save FAQ</button>
                  </div>
                </form>
              )}
              <div className="space-y-3">
                {payload.faqs.map((f) => (
                  <div key={f.id} className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-sm text-slate-900">{f.question}</p>
                        <p className="mt-1 text-xs text-slate-600">{f.answer}</p>
                      </div>
                      <div className="shrink-0 space-x-2 text-xs">
                        <button type="button" onClick={() => setEditingFaq(f)} className="font-semibold text-[#0B214D] cursor-pointer">Edit</button>
                        <button type="button" onClick={() => void handleDeleteEntity('/api/admin/faqs', f.id, 'FAQ')} className="text-red-600 cursor-pointer">Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 11. CALCULATORS */}
          {tab === 'calculators' && (
            <div className="space-y-6">
              {payload.calculators.map((calc) => (
                <div key={calc.id} className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900">{calc.title}</h3>
                      <p className="text-xs text-slate-500">{calc.description}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="inline-flex items-center gap-1.5 text-xs">
                        <input
                          type="checkbox"
                          checked={calc.isEnabled}
                          onChange={(e) => {
                            const updated = payload.calculators.map((c) =>
                              c.id === calc.id ? { ...c, isEnabled: e.target.checked } : c,
                            );
                            setPayload({ ...payload, calculators: updated });
                          }}
                        />
                        Enabled
                      </label>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handleSaveEntity('/api/admin/calculators', calc as unknown as Record<string, unknown>, calc.id, undefined, `Saved "${calc.title}" parameters.`)}
                        className={goldBtn}
                      >
                        <Save className="h-3.5 w-3.5" /> Save Calculator
                      </button>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {calc.parameters.map((p) => (
                      <div key={p.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                        <label className="block text-xs font-medium text-slate-700">{p.label}</label>
                        <div className="mt-1.5 flex items-center gap-2">
                          <input
                            type="number"
                            step="0.25"
                            className={inputCls}
                            value={p.value}
                            onChange={(e) => updateCalculatorParam(calc, p.id, Number(e.target.value))}
                          />
                          <span className="shrink-0 font-mono text-xs text-slate-500">{p.unit}</span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-500">{p.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 12. ENQUIRIES */}
          {tab === 'enquiries' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <select value={enquiryFilter} onChange={(e) => setEnquiryFilter(e.target.value)} className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs">
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="in_review">In Review</option>
                  <option value="closed">Closed</option>
                </select>
                <button type="button" onClick={() => void exportEnquiriesCsv()} className={primaryBtn}>
                  <Download className="h-3.5 w-3.5" /> Export CSV
                </button>
              </div>
              {filteredEnquiries.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                  No enquiries found. Submit a test enquiry from the public homepage or contact page to see it appear here.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredEnquiries.map((enq) => (
                    <div key={enq.id} className="rounded-xl border border-slate-200 bg-white p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold text-sm text-slate-900">{enq.fullName} · <span className="font-mono font-normal text-slate-600">{enq.phone}</span></h3>
                          <p className="text-xs text-slate-500">{enq.email} · {enq.state} {enq.district ? `(${enq.district})` : ''} · {enq.projectCost}</p>
                          <p className="mt-1 text-xs text-slate-700">{enq.serviceOrScheme} {enq.message ? `— ${enq.message}` : ''}</p>
                        </div>
                        <select
                          value={enq.status}
                          onChange={(e) =>
                            void handleSaveEntity('/api/admin/enquiries', { status: e.target.value }, enq.id, undefined, 'Enquiry status updated.')
                          }
                          className="h-8 rounded border border-slate-300 bg-white px-2 text-xs font-medium"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="in_review">In Review</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 12B. NEWSLETTER SUBSCRIBERS */}
          {tab === 'newsletter' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative w-full max-w-sm">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={newsletterSearch}
                    onChange={(e) => setNewsletterSearch(e.target.value)}
                    placeholder="Search subscribers by email or page..."
                    className="h-9 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-xs text-slate-900 focus:border-[#0F98DD] focus:outline-none"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-slate-600 tabular-nums">
                    {filteredNewsletter.length} of {newsletterList.length} subscribers
                  </span>
                  <button type="button" onClick={() => void exportNewsletterCsv()} className={primaryBtn}>
                    <Download className="h-3.5 w-3.5" /> Export CSV
                  </button>
                </div>
              </div>

              {filteredNewsletter.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                  {newsletterList.length === 0
                    ? 'No newsletter subscribers yet. Subscriptions from the website footer will appear here.'
                    : 'No subscribers match your search query.'}
                </div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
                    <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      <tr>
                        <th className="px-4 py-3">Email Address</th>
                        <th className="px-4 py-3">Source Page</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Subscribed At</th>
                        <th className="px-4 py-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {filteredNewsletter.map((sub) => (
                        <tr key={sub.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-medium text-slate-900">{sub.email}</td>
                          <td className="px-4 py-3 text-slate-500">{sub.sourcePage}</td>
                          <td className="px-4 py-3">
                            <span className="font-medium text-emerald-700 capitalize">{sub.status}</span>
                          </td>
                          <td className="px-4 py-3 font-mono text-[11px] text-slate-500 tabular-nums">
                            {new Date(sub.subscribedAt).toLocaleString()}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void deleteNewsletterSubscriber(sub.id)}
                              className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 disabled:opacity-50 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 13. MEDIA LIBRARY */}
          {tab === 'media' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between rounded-xl border border-dashed border-slate-300 bg-white p-6">
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900">Central Media Library</h3>
                  <p className="text-xs text-slate-500">Upload PNG, JPG, WEBP images or PDF checklists (max 3 MB).</p>
                </div>
                <label className={goldBtn}>
                  <Upload className="h-3.5 w-3.5" />
                  <span>Upload File</span>
                  <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml,image/x-icon,application/pdf" onChange={handleMediaUpload} className="hidden" />
                </label>
              </div>
              {payload.media.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                  No uploaded files yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {payload.media.map((m) => (
                    <div key={m.id} className="rounded-xl border border-slate-200 bg-white p-4">
                      {m.mimeType.startsWith('image/') && (
                        <img src={m.url} alt={m.altText || m.originalName} className="mb-3 h-36 w-full rounded-lg object-cover bg-slate-100" />
                      )}
                      <p className="truncate text-xs font-semibold text-slate-900">{m.originalName}</p>
                      <p className="text-[11px] text-slate-500">{formatBytes(m.sizeBytes)} · <span className="font-mono">{m.url}</span></p>
                      <button
                        type="button"
                        onClick={() => void handleDeleteEntity('/api/admin/media', m.id, m.originalName)}
                        className="mt-2 inline-flex items-center gap-1 text-xs text-red-600 hover:underline cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" /> Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 14. PAGES */}
          {tab === 'pages' && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setEditingPage({ title: '', slug: '', subtitle: '', content: '', status: 'published', seoTitle: '', seoDescription: '' })}
                  className={goldBtn}
                >
                  <Plus className="h-3.5 w-3.5" /> Add Page
                </button>
              </div>
              {editingPage && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleSaveEntity('/api/admin/pages', editingPage as Record<string, unknown>, editingPage.id, () => setEditingPage(null));
                  }}
                  className="space-y-3 rounded-xl border border-[#0F98DD]/40 bg-[#EBF6FC]/60 p-5"
                >
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <input className={inputCls} placeholder="Page Title" required value={editingPage.title || ''} onChange={(e) => setEditingPage({ ...editingPage, title: e.target.value })} />
                    <input className={inputCls} placeholder="URL Slug" value={editingPage.slug || ''} onChange={(e) => setEditingPage({ ...editingPage, slug: e.target.value })} />
                  </div>
                  <input className={inputCls} placeholder="SEO Title" value={editingPage.seoTitle || ''} onChange={(e) => setEditingPage({ ...editingPage, seoTitle: e.target.value })} />
                  <textarea rows={3} className={textAreaCls} placeholder="Page Content" value={editingPage.content || ''} onChange={(e) => setEditingPage({ ...editingPage, content: e.target.value })} />
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setEditingPage(null)} className="rounded-lg border border-slate-300 bg-white px-3 text-xs cursor-pointer">Cancel</button>
                    <button type="submit" disabled={busy} className={primaryBtn}>Save Page</button>
                  </div>
                </form>
              )}
              <div className="space-y-3">
                {payload.pages.map((p) => (
                  <div key={p.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-xs">
                    <div>
                      <p className="font-semibold text-sm text-slate-900">{p.title}</p>
                      <p className="font-mono text-slate-500">/{p.slug} · {p.status}</p>
                    </div>
                    <div className="space-x-2">
                      <button type="button" onClick={() => setEditingPage(p)} className="font-semibold text-[#0B214D] cursor-pointer">Edit</button>
                      <button type="button" onClick={() => void handleDeleteEntity('/api/admin/pages', p.id, p.title)} className="text-red-600 cursor-pointer">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ABOUT US MANAGEMENT */}
          {tab === 'about_clients' && (
            <AboutAndClientsPanel
              aboutContent={payload.aboutContent}
              aboutSections={payload.aboutSections || []}
              founders={payload.founders || []}
              clientLogos={payload.clientLogos || []}
              authFetch={authFetch}
              onSync={syncAfterSave}
              onError={(msg) => flash('err', msg)}
            />
          )}

          {/* 15. WEBSITE SETTINGS (BRANDING & APPEARANCE + GENERAL) */}
          {tab === 'settings' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
                <button
                  type="button"
                  onClick={() => setSettingsSubTab('branding')}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    settingsSubTab === 'branding'
                      ? 'bg-[#0F98DD] text-white'
                      : 'bg-white border border-slate-200 text-[#0B214D] hover:bg-[#EBF6FC]'
                  }`}
                >
                  Branding &amp; Appearance
                </button>
                <button
                  type="button"
                  onClick={() => setSettingsSubTab('general')}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    settingsSubTab === 'general'
                      ? 'bg-[#0F98DD] text-white'
                      : 'bg-white border border-slate-200 text-[#0B214D] hover:bg-[#EBF6FC]'
                  }`}
                >
                  General, Contact &amp; SEO
                </button>
              </div>

              {settingsSubTab === 'branding' ? (
                <BrandingSettingsPanel
                  draftBranding={draftBranding}
                  setDraftBranding={setDraftBranding}
                  draftSettings={draftSettings}
                  setDraftSettings={setDraftSettings}
                  authFetch={authFetch}
                  onSaveBranding={saveBranding}
                  onSaveSettings={saveSettings}
                  flash={flash}
                  busy={busy}
                />
              ) : (
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <h2 className="font-display text-base font-semibold text-[#0B214D]">
                      General, Contact, Social &amp; SEO Settings
                    </h2>
                    <button type="button" onClick={saveSettings} disabled={busy} className={goldBtn}>
                      <Save className="h-3.5 w-3.5" /> Save Settings
                    </button>
                  </div>
                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">Brand Name (Fallback)</label>
                      <input className={inputCls} value={draftSettings.logoText} onChange={(e) => setDraftSettings({ ...draftSettings, logoText: e.target.value })} />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">Tagline</label>
                      <input className={inputCls} value={draftSettings.tagline} onChange={(e) => setDraftSettings({ ...draftSettings, tagline: e.target.value })} />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">Primary Phone</label>
                      <input className={inputCls} value={draftSettings.phonePrimary} onChange={(e) => setDraftSettings({ ...draftSettings, phonePrimary: e.target.value })} />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">Primary Email</label>
                      <input className={inputCls} value={draftSettings.emailPrimary} onChange={(e) => setDraftSettings({ ...draftSettings, emailPrimary: e.target.value })} />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">Header CTA Label</label>
                      <input className={inputCls} value={draftSettings.headerCtaLabel} onChange={(e) => setDraftSettings({ ...draftSettings, headerCtaLabel: e.target.value })} />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">Header CTA URL</label>
                      <input className={inputCls} value={draftSettings.headerCtaUrl} onChange={(e) => setDraftSettings({ ...draftSettings, headerCtaUrl: e.target.value })} />
                    </div>
                    <div className="md:col-span-2">
                      <label className="mb-1 block text-xs font-medium text-slate-700">Head Office Address</label>
                      <input className={inputCls} value={draftSettings.address} onChange={(e) => setDraftSettings({ ...draftSettings, address: e.target.value })} />
                    </div>
                    <div className="md:col-span-2">
                      <label className="mb-1 block text-xs font-medium text-slate-700">Footer Summary</label>
                      <textarea rows={3} className={textAreaCls} value={draftSettings.footerSummary} onChange={(e) => setDraftSettings({ ...draftSettings, footerSummary: e.target.value })} />
                    </div>
                    <div className="md:col-span-2">
                      <label className="mb-1 block text-xs font-medium text-slate-700">Copyright Text</label>
                      <input className={inputCls} value={draftSettings.copyrightText} onChange={(e) => setDraftSettings({ ...draftSettings, copyrightText: e.target.value })} />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">LinkedIn URL</label>
                      <input
                        className={inputCls}
                        value={draftSettings.socialLinks.linkedin}
                        onChange={(e) => setDraftSettings({ ...draftSettings, socialLinks: { ...draftSettings.socialLinks, linkedin: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">Twitter / X URL</label>
                      <input
                        className={inputCls}
                        value={draftSettings.socialLinks.twitter}
                        onChange={(e) => setDraftSettings({ ...draftSettings, socialLinks: { ...draftSettings.socialLinks, twitter: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">Facebook URL</label>
                      <input
                        className={inputCls}
                        value={draftSettings.socialLinks.facebook}
                        onChange={(e) => setDraftSettings({ ...draftSettings, socialLinks: { ...draftSettings.socialLinks, facebook: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">Instagram URL</label>
                      <input
                        className={inputCls}
                        value={draftSettings.socialLinks.instagram}
                        onChange={(e) => setDraftSettings({ ...draftSettings, socialLinks: { ...draftSettings.socialLinks, instagram: e.target.value } })}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="mb-1 block text-xs font-medium text-slate-700">Default SEO Title</label>
                      <input className={inputCls} value={draftSettings.seoDefaultTitle} onChange={(e) => setDraftSettings({ ...draftSettings, seoDefaultTitle: e.target.value })} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 16. AUDIT LOGS */}
          {tab === 'audit' && (
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="p-3">Timestamp</th>
                    <th className="p-3">Actor</th>
                    <th className="p-3">Action</th>
                    <th className="p-3">Resource</th>
                    <th className="p-3">Summary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {payload.auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="p-3 font-mono text-slate-500">{log.createdAt.slice(0, 19).replace('T', ' ')}</td>
                      <td className="p-3">{log.actorEmail}</td>
                      <td className="p-3 font-mono font-semibold text-[#0B214D]">{log.action}</td>
                      <td className="p-3 font-mono">{log.resource}</td>
                      <td className="p-3 text-slate-700">{log.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export function AdminPage() {
  return (
    <AdminAuthGate>
      <AdminConsole />
    </AdminAuthGate>
  );
}
