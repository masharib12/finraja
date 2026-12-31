import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  GripVertical,
  LayoutGrid,
  Loader2,
  Plus,
  Save,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  PageRecord,
  ServiceCategoryRecord,
  ServiceFaqItem,
  ServiceProcessStep,
  ServiceRecord,
} from '../../types/cms.ts';
import { AVAILABLE_ICONS, DynamicIcon } from '../DynamicIcon.tsx';
import { buildServiceGroups, getServiceHref } from '../ServicesMegaMenu.tsx';
import { SchemeSectionsEditor } from './SchemeSectionsEditor.tsx';

interface ServicesManagerPanelProps {
  categories: ServiceCategoryRecord[];
  services: ServiceRecord[];
  pages: PageRecord[];
  authFetch: (input: string, init?: RequestInit) => Promise<Response>;
  onSync: (message: string) => Promise<void>;
  onError: (message: string) => void;
}

type SubTab = 'services' | 'categories' | 'preview';

const inputCls =
  'h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F98DD] focus:outline-none';
const textAreaCls =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F98DD] focus:outline-none';
const primaryBtn =
  'inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F98DD] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0C7FB8] disabled:opacity-60 cursor-pointer whitespace-nowrap';
const goldBtn =
  'inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#FDA608] px-4 text-xs font-semibold text-[#0B214D] transition-colors hover:bg-[#FFC906] disabled:opacity-60 cursor-pointer whitespace-nowrap';

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

function linesToArray(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function arrayToLines(list?: string[]): string {
  return (list || []).join('\n');
}

export function ServicesManagerPanel({
  categories,
  services,
  pages,
  authFetch,
  onSync,
  onError,
}: ServicesManagerPanelProps) {
  const [subTab, setSubTab] = useState<SubTab>('services');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [uploadingKind, setUploadingKind] = useState<'icon' | 'banner' | null>(null);

  const [editingCat, setEditingCat] = useState<Partial<ServiceCategoryRecord> | null>(null);
  const [editingSrv, setEditingSrv] = useState<Partial<ServiceRecord> | null>(null);

  const [draggingCatId, setDraggingCatId] = useState<string | null>(null);
  const [draggingSrvId, setDraggingSrvId] = useState<string | null>(null);

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name)),
    [categories],
  );

  const sortedServices = useMemo(
    () => [...services].sort((a, b) => a.sortOrder - b.sortOrder || a.title.localeCompare(b.title)),
    [services],
  );

  const internalRouteOptions = useMemo(() => {
    const base = [
      { label: 'Services Directory (/services)', url: '/services' },
      { label: 'Eligibility Checker (/#eligibility-checker)', url: '/#eligibility-checker' },
      { label: 'Contact Us (/contact)', url: '/contact' },
      { label: 'Calculators (/calculators)', url: '/calculators' },
    ];
    const srvRoutes = sortedServices.map((s) => ({
      label: `Service: ${s.title} (/services/${s.slug})`,
      url: `/services/${s.slug}`,
    }));
    const cmsPages = pages.map((p) => ({
      label: `Page: ${p.title} (/${p.slug === 'home' ? '' : p.slug})`,
      url: p.slug === 'home' ? '/' : `/${p.slug}`,
    }));
    return [...base, ...srvRoutes, ...cmsPages];
  }, [sortedServices, pages]);

  const previewGroups = useMemo(
    () => buildServiceGroups(sortedCategories, sortedServices),
    [sortedCategories, sortedServices],
  );

  // Category CRUD & reorder
  const saveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCat?.name?.trim()) {
      onError('Category name is required.');
      return;
    }
    setSavingId('cat-form');
    try {
      const isEdit = Boolean(editingCat.id);
      const res = await authFetch(
        isEdit
          ? `/api/admin/service-categories/${editingCat.id}`
          : '/api/admin/service-categories',
        {
          method: isEdit ? 'PUT' : 'POST',
          body: JSON.stringify({
            name: editingCat.name.trim(),
            slug: editingCat.slug?.trim() || undefined,
            description: (editingCat.description || '').trim(),
            subLabel: (editingCat.subLabel || '').trim(),
            icon: editingCat.icon || 'Briefcase',
            isActive: editingCat.isActive !== false,
            sortOrder: Number.isFinite(Number(editingCat.sortOrder))
              ? Number(editingCat.sortOrder)
              : sortedCategories.length + 1,
          }),
        },
      );
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Failed to save category.');
      setEditingCat(null);
      await onSync(isEdit ? 'Service category updated.' : 'Service category added.');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to save category.');
    } finally {
      setSavingId(null);
    }
  };

  const persistCategoryOrder = async (ordered: ServiceCategoryRecord[]) => {
    setSavingId('cat-reorder');
    try {
      const res = await authFetch('/api/admin/service-categories/reorder', {
        method: 'PUT',
        body: JSON.stringify({ orderedIds: ordered.map((c) => c.id) }),
      });
      if (!res.ok) throw new Error('Failed to reorder categories.');
      await onSync('Updated service category order in Mega Menu.');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to reorder categories.');
    } finally {
      setSavingId(null);
    }
  };

  const moveCategory = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= sortedCategories.length) return;
    const copy = [...sortedCategories];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    void persistCategoryOrder(copy);
  };

  const toggleCategoryActive = async (cat: ServiceCategoryRecord) => {
    setSavingId(cat.id);
    try {
      const res = await authFetch(`/api/admin/service-categories/${cat.id}`, {
        method: 'PUT',
        body: JSON.stringify({ isActive: !cat.isActive }),
      });
      if (!res.ok) throw new Error('Failed to toggle category visibility.');
      await onSync(`Category "${cat.name}" is now ${!cat.isActive ? 'active' : 'hidden'}.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to update category.');
    } finally {
      setSavingId(null);
    }
  };

  const deleteCategory = async (cat: ServiceCategoryRecord) => {
    setSavingId(cat.id);
    try {
      const res = await authFetch(`/api/admin/service-categories/${cat.id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete category.');
      await onSync(`Deleted category "${cat.name}". Assigned services were preserved.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to delete category.');
    } finally {
      setSavingId(null);
    }
  };

  // Service CRUD, upload & reorder
  const uploadServiceAsset = async (kind: 'icon' | 'banner', file: File) => {
    if (!editingSrv) return;
    setUploadingKind(kind);
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const res = await authFetch('/api/admin/services/upload', {
        method: 'POST',
        body: JSON.stringify({
          originalName: file.name,
          mimeType: file.type,
          data: dataUrl,
          slug: editingSrv.slug || editingSrv.title || 'service',
          kind,
          altText: `${editingSrv.title || 'Service'} ${kind}`,
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error || 'Upload failed.');
      setEditingSrv((prev) =>
        prev ? (kind === 'icon' ? { ...prev, iconImage: json.url } : { ...prev, bannerImage: json.url }) : prev,
      );
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to upload image.');
    } finally {
      setUploadingKind(null);
    }
  };

  const saveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSrv?.title?.trim()) {
      onError('Service title is required.');
      return;
    }
    setSavingId('srv-form');
    try {
      const isEdit = Boolean(editingSrv.id);
      const selectedCat = sortedCategories.find((c) => c.id === editingSrv.categoryId);
      const payload = {
        ...editingSrv,
        title: editingSrv.title.trim(),
        categoryId: selectedCat?.id || editingSrv.categoryId || '',
        category: selectedCat?.name || editingSrv.category || 'Advisory',
        deliverables:
          editingSrv.whatWeProvide && editingSrv.whatWeProvide.length > 0
            ? editingSrv.whatWeProvide
            : editingSrv.deliverables || [],
      };
      const res = await authFetch(
        isEdit ? `/api/admin/services/${editingSrv.id}` : '/api/admin/services',
        {
          method: isEdit ? 'PUT' : 'POST',
          body: JSON.stringify(payload),
        },
      );
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Failed to save service.');
      setEditingSrv(null);
      await onSync(isEdit ? 'Service updated and synced to Mega Menu.' : 'Service created and published.');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to save service.');
    } finally {
      setSavingId(null);
    }
  };

  const persistServiceOrder = async (ordered: ServiceRecord[]) => {
    setSavingId('srv-reorder');
    try {
      const res = await authFetch('/api/admin/services/reorder', {
        method: 'PUT',
        body: JSON.stringify({ orderedIds: ordered.map((s) => s.id) }),
      });
      if (!res.ok) throw new Error('Failed to reorder services.');
      await onSync('Updated service display order.');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to reorder services.');
    } finally {
      setSavingId(null);
    }
  };

  const moveService = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= sortedServices.length) return;
    const copy = [...sortedServices];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    void persistServiceOrder(copy);
  };

  const toggleServiceActive = async (srv: ServiceRecord) => {
    setSavingId(srv.id);
    try {
      const res = await authFetch(`/api/admin/services/${srv.id}`, {
        method: 'PUT',
        body: JSON.stringify({ isActive: !srv.isActive }),
      });
      if (!res.ok) throw new Error('Failed to toggle service.');
      await onSync(`"${srv.title}" is now ${!srv.isActive ? 'active' : 'hidden'}.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to update service.');
    } finally {
      setSavingId(null);
    }
  };

  const toggleServiceFeatured = async (srv: ServiceRecord) => {
    setSavingId(srv.id);
    try {
      const res = await authFetch(`/api/admin/services/${srv.id}`, {
        method: 'PUT',
        body: JSON.stringify({ isFeatured: !srv.isFeatured }),
      });
      if (!res.ok) throw new Error('Failed to update featured flag.');
      await onSync(
        `"${srv.title}" ${!srv.isFeatured ? 'marked as Featured' : 'removed from Featured'}.`,
      );
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to update featured status.');
    } finally {
      setSavingId(null);
    }
  };

  const deleteService = async (srv: ServiceRecord) => {
    setSavingId(srv.id);
    try {
      const res = await authFetch(`/api/admin/services/${srv.id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete service.');
      await onSync(`Deleted service "${srv.title}".`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to delete service.');
    } finally {
      setSavingId(null);
    }
  };

  const updateStep = (idx: number, patch: Partial<ServiceProcessStep>) => {
    setEditingSrv((prev) => {
      if (!prev) return prev;
      const steps = [...(prev.processSteps || [])];
      steps[idx] = { ...steps[idx], ...patch };
      return { ...prev, processSteps: steps };
    });
  };

  const updateFaq = (idx: number, patch: Partial<ServiceFaqItem>) => {
    setEditingSrv((prev) => {
      if (!prev) return prev;
      const faqs = [...(prev.faqs || [])];
      faqs[idx] = { ...faqs[idx], ...patch };
      return { ...prev, faqs };
    });
  };

  return (
    <div className="space-y-6">
      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-3">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Services Management Tabs">
          {(
            [
              { id: 'services', label: `Services (${sortedServices.length})`, icon: Briefcase },
              { id: 'categories', label: `Service Categories (${sortedCategories.length})`, icon: FolderKanban },
              { id: 'preview', label: 'Mega Menu Preview', icon: LayoutGrid },
            ] as Array<{ id: SubTab; label: string; icon: typeof Briefcase }>
          ).map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(t.id)}
                className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#0B214D] text-white'
                    : 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-[#0B214D]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
        <span className="px-2 text-xs text-slate-500">
          State Government Schemes stay separate from Services Mega Menu
        </span>
      </div>

      {/* TAB 1: SERVICES */}
      {subTab === 'services' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B214D]">
                Consultancy Services &amp; Inner Pages
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                Drag and drop rows or use arrows to reorder. Edit full inner-page content, icons, SEO metadata, and destination URLs.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setEditingSrv({
                  categoryId: sortedCategories[0]?.id || '',
                  category: sortedCategories[0]?.name || 'Subsidy & Government Incentives',
                  subGroup: sortedCategories[0]?.subLabel || '',
                  title: '',
                  pageHeading: '',
                  slug: '',
                  destinationUrl: '',
                  shortDescription: '',
                  overview: '',
                  detailedContent: '',
                  icon: 'Landmark',
                  iconImage: '',
                  bannerImage: '',
                  deliverables: [],
                  whatWeProvide: [],
                  whoCanBenefit: [],
                  keyBenefits: [],
                  processSteps: [],
                  requiredDocuments: [],
                  faqs: [],
                  schemeSections: [],
                  pageTags: [],
                  ctaLabel: 'Schedule Consultation',
                  ctaUrl: '/contact',
                  isFeatured: false,
                  needsContentReview: true,
                  seoTitle: '',
                  seoDescription: '',
                  seoKeywords: '',
                  isActive: true,
                  sortOrder: sortedServices.length + 1,
                })
              }
              className={goldBtn}
            >
              <Plus className="h-3.5 w-3.5" /> Add Service
            </button>
          </div>

          {editingSrv && (
            <form
              onSubmit={(e) => void saveService(e)}
              className="space-y-5 rounded-xl border border-[#0F98DD]/40 bg-[#F4F9FD] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <h3 className="font-display text-base font-bold text-[#0B214D]">
                  {editingSrv.id ? `Edit Service — ${editingSrv.title}` : 'Create New Consultancy Service'}
                </h3>
                <div className="flex items-center gap-3">
                  {editingSrv.slug && (
                    <a
                      href={getServiceHref(editingSrv as ServiceRecord)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#0F98DD] bg-white px-3 text-xs font-semibold text-[#0B214D] hover:bg-[#EBF6FC]"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#0F98DD]" />
                      Preview Page
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setEditingSrv(null)}
                    className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Close Editor
                  </button>
                </div>
              </div>

              {/* Basic & Mega Menu Metadata */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Service Title *</label>
                  <input
                    className={inputCls}
                    required
                    value={editingSrv.title || ''}
                    onChange={(e) => setEditingSrv({ ...editingSrv, title: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">URL Slug</label>
                  <input
                    className={`${inputCls} font-mono`}
                    placeholder="auto-generated-from-title"
                    value={editingSrv.slug || ''}
                    onChange={(e) => setEditingSrv({ ...editingSrv, slug: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Category</label>
                  <select
                    className={inputCls}
                    value={editingSrv.categoryId || ''}
                    onChange={(e) => {
                      const cat = sortedCategories.find((c) => c.id === e.target.value);
                      setEditingSrv({
                        ...editingSrv,
                        categoryId: e.target.value,
                        category: cat?.name || editingSrv.category || '',
                      });
                    }}
                  >
                    <option value="">Uncategorized</option>
                    {sortedCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Page Heading Override (optional, e.g. Mofpi Consultants)
                  </label>
                  <input
                    className={inputCls}
                    placeholder="Defaults to Service Title"
                    value={editingSrv.pageHeading || ''}
                    onChange={(e) =>
                      setEditingSrv({ ...editingSrv, pageHeading: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Sub-group Label (optional, e.g. Central Government Subsidy)
                  </label>
                  <input
                    className={inputCls}
                    placeholder="Central Government Subsidy"
                    value={editingSrv.subGroup || ''}
                    onChange={(e) =>
                      setEditingSrv({ ...editingSrv, subGroup: e.target.value })
                    }
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(editingSrv.needsContentReview)}
                      onChange={(e) =>
                        setEditingSrv({ ...editingSrv, needsContentReview: e.target.checked })
                      }
                      className="h-4 w-4 rounded border-slate-300 text-[#FDA608]"
                    />
                    Mark as requiring content review
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Destination URL (optional — defaults to /services/slug)
                  </label>
                  <input
                    className={`${inputCls} font-mono`}
                    placeholder="/services/your-slug"
                    value={editingSrv.destinationUrl || ''}
                    onChange={(e) =>
                      setEditingSrv({ ...editingSrv, destinationUrl: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Pick Existing Internal Page
                  </label>
                  <select
                    className={inputCls}
                    value=""
                    onChange={(e) => {
                      if (e.target.value) {
                        setEditingSrv({ ...editingSrv, destinationUrl: e.target.value });
                      }
                    }}
                  >
                    <option value="">— Select page to fill URL —</option>
                    {internalRouteOptions.map((opt) => (
                      <option key={opt.url} value={opt.url}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Short Description (shown in Mega Menu &amp; service cards)
                </label>
                <input
                  className={inputCls}
                  value={editingSrv.shortDescription || ''}
                  onChange={(e) =>
                    setEditingSrv({ ...editingSrv, shortDescription: e.target.value })
                  }
                />
              </div>

              {/* Icons & Banner Upload */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Lucide Icon Name
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B214D]">
                      <DynamicIcon name={editingSrv.icon} className="h-4 w-4" />
                    </span>
                    <select
                      className={inputCls}
                      value={editingSrv.icon || 'Landmark'}
                      onChange={(e) => setEditingSrv({ ...editingSrv, icon: e.target.value })}
                    >
                      {AVAILABLE_ICONS.map((iconName) => (
                        <option key={iconName} value={iconName}>
                          {iconName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Custom Icon Image (optional)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      className={inputCls}
                      placeholder="/uploads/service-icon-..."
                      value={editingSrv.iconImage || ''}
                      onChange={(e) =>
                        setEditingSrv({ ...editingSrv, iconImage: e.target.value })
                      }
                    />
                    <label className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#0F98DD] bg-white px-3 text-xs font-semibold text-[#0B214D] hover:bg-[#EBF6FC]">
                      {uploadingKind === 'icon' ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Upload className="h-3.5 w-3.5 text-[#0F98DD]" />
                      )}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) void uploadServiceAsset('icon', file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Hero Banner Image (optional)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      className={inputCls}
                      placeholder="/uploads/service-banner-..."
                      value={editingSrv.bannerImage || ''}
                      onChange={(e) =>
                        setEditingSrv({ ...editingSrv, bannerImage: e.target.value })
                      }
                    />
                    <label className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#0F98DD] bg-white px-3 text-xs font-semibold text-[#0B214D] hover:bg-[#EBF6FC]">
                      {uploadingKind === 'banner' ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Upload className="h-3.5 w-3.5 text-[#0F98DD]" />
                      )}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) void uploadServiceAsset('banner', file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Inner Page Content Sections */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Service Overview (inner page main intro)
                  </label>
                  <textarea
                    rows={3}
                    className={textAreaCls}
                    value={editingSrv.overview ?? editingSrv.detailedContent ?? ''}
                    onChange={(e) =>
                      setEditingSrv({
                        ...editingSrv,
                        overview: e.target.value,
                        detailedContent: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    What Finraja Provides (one per line)
                  </label>
                  <textarea
                    rows={4}
                    className={textAreaCls}
                    value={arrayToLines(
                      editingSrv.whatWeProvide && editingSrv.whatWeProvide.length > 0
                        ? editingSrv.whatWeProvide
                        : editingSrv.deliverables,
                    )}
                    onChange={(e) => {
                      const list = linesToArray(e.target.value);
                      setEditingSrv({
                        ...editingSrv,
                        whatWeProvide: list,
                        deliverables: list,
                      });
                    }}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Who Can Benefit (one per line)
                  </label>
                  <textarea
                    rows={4}
                    className={textAreaCls}
                    value={arrayToLines(editingSrv.whoCanBenefit)}
                    onChange={(e) =>
                      setEditingSrv({ ...editingSrv, whoCanBenefit: linesToArray(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Key Benefits &amp; Features (one per line)
                  </label>
                  <textarea
                    rows={4}
                    className={textAreaCls}
                    value={arrayToLines(editingSrv.keyBenefits)}
                    onChange={(e) =>
                      setEditingSrv({ ...editingSrv, keyBenefits: linesToArray(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Required Documents (one per line)
                  </label>
                  <textarea
                    rows={4}
                    className={textAreaCls}
                    value={arrayToLines(editingSrv.requiredDocuments)}
                    onChange={(e) =>
                      setEditingSrv({
                        ...editingSrv,
                        requiredDocuments: linesToArray(e.target.value),
                      })
                    }
                  />
                </div>
              </div>

              {/* Process Steps */}
              <div className="space-y-2.5 rounded-lg border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-[#0B214D]">Consultancy Process Steps</p>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingSrv({
                        ...editingSrv,
                        processSteps: [
                          ...(editingSrv.processSteps || []),
                          { title: '', description: '' },
                        ],
                      })
                    }
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-[11px] font-semibold text-[#0B214D] hover:bg-slate-50 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" /> Add Step
                  </button>
                </div>
                {(editingSrv.processSteps || []).map((st, idx) => (
                  <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                    <input
                      className={`${inputCls} sm:col-span-4`}
                      placeholder={`Step ${idx + 1} title`}
                      value={st.title}
                      onChange={(e) => updateStep(idx, { title: e.target.value })}
                    />
                    <input
                      className={`${inputCls} sm:col-span-7`}
                      placeholder="Short description"
                      value={st.description}
                      onChange={(e) => updateStep(idx, { description: e.target.value })}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditingSrv({
                          ...editingSrv,
                          processSteps: (editingSrv.processSteps || []).filter((_, i) => i !== idx),
                        })
                      }
                      aria-label="Remove step"
                      className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer sm:col-span-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Service FAQs */}
              <div className="space-y-2.5 rounded-lg border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-[#0B214D]">Service FAQs</p>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingSrv({
                        ...editingSrv,
                        faqs: [...(editingSrv.faqs || []), { question: '', answer: '' }],
                      })
                    }
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-[11px] font-semibold text-[#0B214D] hover:bg-slate-50 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" /> Add FAQ
                  </button>
                </div>
                {(editingSrv.faqs || []).map((faq, idx) => (
                  <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                    <input
                      className={`${inputCls} sm:col-span-5`}
                      placeholder="Question"
                      value={faq.question}
                      onChange={(e) => updateFaq(idx, { question: e.target.value })}
                    />
                    <input
                      className={`${inputCls} sm:col-span-6`}
                      placeholder="Answer"
                      value={faq.answer}
                      onChange={(e) => updateFaq(idx, { answer: e.target.value })}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditingSrv({
                          ...editingSrv,
                          faqs: (editingSrv.faqs || []).filter((_, i) => i !== idx),
                        })
                      }
                      aria-label="Remove FAQ"
                      className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer sm:col-span-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Structured Schemes & Tabs Builder (e.g. Mofpi Consultants) */}
              <SchemeSectionsEditor
                schemes={editingSrv.schemeSections || []}
                pageTags={editingSrv.pageTags || []}
                enquirySection={editingSrv.enquirySection}
                serviceSlug={editingSrv.slug || editingSrv.title || 'service'}
                authFetch={authFetch}
                onError={onError}
                onChangeSchemes={(next) =>
                  setEditingSrv({ ...editingSrv, schemeSections: next })
                }
                onChangeTags={(next) =>
                  setEditingSrv({ ...editingSrv, pageTags: next })
                }
                onChangeEnquiry={(next) =>
                  setEditingSrv({ ...editingSrv, enquirySection: next })
                }
              />

              {/* CTA & SEO */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Primary CTA Label</label>
                  <input
                    className={inputCls}
                    placeholder="Check Eligibility or Schedule Consultation"
                    value={editingSrv.ctaLabel || ''}
                    onChange={(e) => setEditingSrv({ ...editingSrv, ctaLabel: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Primary CTA URL</label>
                  <input
                    className={`${inputCls} font-mono`}
                    placeholder="/contact or /#eligibility-checker"
                    value={editingSrv.ctaUrl || ''}
                    onChange={(e) => setEditingSrv({ ...editingSrv, ctaUrl: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">SEO Title</label>
                  <input
                    className={inputCls}
                    value={editingSrv.seoTitle || ''}
                    onChange={(e) => setEditingSrv({ ...editingSrv, seoTitle: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">SEO Keywords</label>
                  <input
                    className={inputCls}
                    value={editingSrv.seoKeywords || ''}
                    onChange={(e) => setEditingSrv({ ...editingSrv, seoKeywords: e.target.value })}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="mb-1 block text-xs font-medium text-slate-700">SEO Meta Description</label>
                  <textarea
                    rows={2}
                    className={textAreaCls}
                    value={editingSrv.seoDescription || ''}
                    onChange={(e) =>
                      setEditingSrv({ ...editingSrv, seoDescription: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
                <div className="flex flex-wrap items-center gap-5">
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingSrv.isActive !== false}
                      onChange={(e) =>
                        setEditingSrv({ ...editingSrv, isActive: e.target.checked })
                      }
                      className="h-4 w-4 rounded border-slate-300 text-[#0F98DD]"
                    />
                    Active (visible in Mega Menu &amp; website)
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(editingSrv.isFeatured)}
                      onChange={(e) =>
                        setEditingSrv({ ...editingSrv, isFeatured: e.target.checked })
                      }
                      className="h-4 w-4 rounded border-slate-300 text-[#FDA608]"
                    />
                    Featured in Mega Menu spotlight
                  </label>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingSrv(null)}
                    className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={savingId === 'srv-form'} className={primaryBtn}>
                    {savingId === 'srv-form' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Save className="h-3.5 w-3.5" />
                    )}
                    {editingSrv.id ? 'Update Service' : 'Publish Service'}
                  </button>
                </div>
              </div>
            </form>
          )}

          <div className="space-y-2.5">
            {sortedServices.map((srv, idx) => (
              <div
                key={srv.id}
                draggable
                onDragStart={() => setDraggingSrvId(srv.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (!draggingSrvId || draggingSrvId === srv.id) return;
                  const from = sortedServices.findIndex((x) => x.id === draggingSrvId);
                  const to = sortedServices.findIndex((x) => x.id === srv.id);
                  setDraggingSrvId(null);
                  if (from === -1 || to === -1) return;
                  const copy = [...sortedServices];
                  const [moved] = copy.splice(from, 1);
                  copy.splice(to, 0, moved);
                  void persistServiceOrder(copy);
                }}
                onDragEnd={() => setDraggingSrvId(null)}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="hidden cursor-grab text-slate-400 sm:inline-flex">
                    <GripVertical className="h-4 w-4" />
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EBF6FC] text-[#0B214D]">
                    {srv.iconImage ? (
                      <img src={srv.iconImage} alt="" className="h-6 w-6 object-contain" />
                    ) : (
                      <DynamicIcon name={srv.icon} className="h-4 w-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#0B214D]">
                      {srv.title}
                      {srv.isFeatured && (
                        <span className="ml-2 text-[10px] font-semibold uppercase tracking-wide text-[#FDA608]">
                          Featured
                        </span>
                      )}
                      {srv.needsContentReview && (
                        <span className="ml-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                          · Review Pending
                        </span>
                      )}
                      {(srv.schemeSections || []).some((sec) => Boolean(sec.adminWarning?.trim())) && (
                        <span className="ml-2 inline-flex items-center rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800">
                          Content Mismatch
                        </span>
                      )}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {srv.category}
                      {srv.subGroup ? ` › ${srv.subGroup}` : ''} · /services/{srv.slug} · {srv.isActive ? 'Active' : 'Hidden'}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                  <a
                    href={getServiceHref(srv)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Preview live service page"
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-medium text-[#0B214D] hover:bg-[#EBF6FC] hover:border-[#0F98DD]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#0F98DD]" />
                    Preview
                  </a>
                  <button
                    type="button"
                    disabled={idx === 0 || savingId === 'srv-reorder'}
                    onClick={() => moveService(idx, -1)}
                    aria-label={`Move ${srv.title} up`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === sortedServices.length - 1 || savingId === 'srv-reorder'}
                    onClick={() => moveService(idx, 1)}
                    aria-label={`Move ${srv.title} down`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void toggleServiceFeatured(srv)}
                    title="Toggle Featured in Mega Menu"
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer ${
                      srv.isFeatured
                        ? 'border-[#FDA608] bg-[#FFF8E1] text-[#0B214D]'
                        : 'border-slate-200 text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <Star className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void toggleServiceActive(srv)}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {srv.isActive ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {srv.isActive ? 'Hide' : 'Show'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingSrv(srv)}
                    className="inline-flex h-8 items-center rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-[#0B214D] hover:bg-slate-50 cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => void deleteService(srv)}
                    aria-label={`Delete ${srv.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: SERVICE CATEGORIES */}
      {subTab === 'categories' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B214D]">
                Service Categories (Mega Menu Columns)
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                Organize Finraja consultancy services into Mega Menu columns. Keep State Government Schemes in their dedicated section.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setEditingCat({
                  name: '',
                  slug: '',
                  subLabel: '',
                  description: '',
                  icon: 'Briefcase',
                  isActive: true,
                  sortOrder: sortedCategories.length + 1,
                })
              }
              className={goldBtn}
            >
              <Plus className="h-3.5 w-3.5" /> Add Category
            </button>
          </div>

          {editingCat && (
            <form
              onSubmit={(e) => void saveCategory(e)}
              className="space-y-4 rounded-xl border border-[#0F98DD]/40 bg-[#F4F9FD] p-5"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Category Name *</label>
                  <input
                    className={inputCls}
                    required
                    value={editingCat.name || ''}
                    onChange={(e) => setEditingCat({ ...editingCat, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Slug</label>
                  <input
                    className={`${inputCls} font-mono`}
                    placeholder="auto-generated"
                    value={editingCat.slug || ''}
                    onChange={(e) => setEditingCat({ ...editingCat, slug: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Icon</label>
                  <select
                    className={inputCls}
                    value={editingCat.icon || 'Briefcase'}
                    onChange={(e) => setEditingCat({ ...editingCat, icon: e.target.value })}
                  >
                    {AVAILABLE_ICONS.map((iconName) => (
                      <option key={iconName} value={iconName}>
                        {iconName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Sub-heading / Sub-label (optional, e.g. Central Government Subsidy)
                  </label>
                  <input
                    className={inputCls}
                    placeholder="Central Government Subsidy"
                    value={editingCat.subLabel || ''}
                    onChange={(e) => setEditingCat({ ...editingCat, subLabel: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Short Description</label>
                  <input
                    className={inputCls}
                    value={editingCat.description || ''}
                    onChange={(e) => setEditingCat({ ...editingCat, description: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingCat.isActive !== false}
                    onChange={(e) =>
                      setEditingCat({ ...editingCat, isActive: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-slate-300 text-[#0F98DD]"
                  />
                  Active (show in Mega Menu)
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingCat(null)}
                    className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={savingId === 'cat-form'} className={primaryBtn}>
                    <Save className="h-3.5 w-3.5" /> Save Category
                  </button>
                </div>
              </div>
            </form>
          )}

          <div className="space-y-2.5">
            {sortedCategories.map((cat, idx) => {
              const count = sortedServices.filter((s) => s.categoryId === cat.id).length;
              return (
                <div
                  key={cat.id}
                  draggable
                  onDragStart={() => setDraggingCatId(cat.id)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (!draggingCatId || draggingCatId === cat.id) return;
                    const from = sortedCategories.findIndex((x) => x.id === draggingCatId);
                    const to = sortedCategories.findIndex((x) => x.id === cat.id);
                    setDraggingCatId(null);
                    if (from === -1 || to === -1) return;
                    const copy = [...sortedCategories];
                    const [moved] = copy.splice(from, 1);
                    copy.splice(to, 0, moved);
                    void persistCategoryOrder(copy);
                  }}
                  onDragEnd={() => setDraggingCatId(null)}
                  className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="hidden cursor-grab text-slate-400 sm:inline-flex">
                      <GripVertical className="h-4 w-4" />
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EBF6FC] text-[#0B214D]">
                      <DynamicIcon name={cat.icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#0B214D]">{cat.name}</p>
                      <p className="truncate text-xs text-slate-500">
                        {count} assigned service{count === 1 ? '' : 's'} · {cat.isActive ? 'Active' : 'Hidden'}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      disabled={idx === 0 || savingId === 'cat-reorder'}
                      onClick={() => moveCategory(idx, -1)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === sortedCategories.length - 1 || savingId === 'cat-reorder'}
                      onClick={() => moveCategory(idx, 1)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void toggleCategoryActive(cat)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      {cat.isActive ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {cat.isActive ? 'Hide' : 'Show'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingCat(cat)}
                      className="inline-flex h-8 items-center rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-[#0B214D] hover:bg-slate-50 cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteCategory(cat)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: LIVE MEGA MENU PREVIEW */}
      {subTab === 'preview' && (
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#0B214D]">
            Live Services Mega Menu Structure
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Exact active categories and consultancy services currently rendered in the header Mega Menu (excludes State Government Schemes).
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {previewGroups.map(({ category, items }) => (
              <div key={category.id} className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-4">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0B214D]">
                  <DynamicIcon name={category.icon} className="h-3.5 w-3.5 text-[#0F98DD]" />
                  <span>{category.name}</span>
                </p>
                {category.subLabel && (
                  <p className="mt-0.5 pl-5 text-[10.5px] font-semibold text-[#0F98DD]">
                    {category.subLabel}
                  </p>
                )}
                <p className="mt-1 pl-5 text-[10.5px] text-slate-500">
                  {items.length} {items.length === 1 ? 'service' : 'services'}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {items.map((srv) => (
                    <li key={srv.id} className="rounded-lg border border-slate-200 bg-white p-2.5">
                      <a
                        href={getServiceHref(srv)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block"
                      >
                        <p className="text-xs font-semibold text-[#0B214D] group-hover:text-[#0F98DD]">
                          {srv.title}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500">
                          {srv.destinationUrl || `/services/${srv.slug}`}
                        </p>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
