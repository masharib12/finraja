import { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  ServiceEnquirySection,
  ServiceSchemeCard,
  ServiceSchemeMetric,
  ServiceSchemeSection,
  ServiceSchemeStep,
  ServiceSchemeSubsection,
  ServiceSchemeTab,
  ServiceSchemeTable,
} from '../../types/cms.ts';
import { AVAILABLE_ICONS, DynamicIcon } from '../DynamicIcon.tsx';

interface SchemeSectionsEditorProps {
  schemes: ServiceSchemeSection[];
  pageTags: string[];
  enquirySection?: ServiceEnquirySection;
  serviceSlug: string;
  authFetch: (input: string, init?: RequestInit) => Promise<Response>;
  onError: (msg: string) => void;
  onChangeSchemes: (next: ServiceSchemeSection[]) => void;
  onChangeTags: (next: string[]) => void;
  onChangeEnquiry: (next: ServiceEnquirySection) => void;
}

const inputCls =
  'h-9 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0F98DD] focus:outline-none';
const textAreaCls =
  'w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0F98DD] focus:outline-none';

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
    .map((l) => l.trim())
    .filter(Boolean);
}

function arrayToLines(list?: string[]): string {
  return (list || []).join('\n');
}

function moveItem<T>(arr: T[], idx: number, delta: -1 | 1): T[] {
  const target = idx + delta;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  const [moved] = copy.splice(idx, 1);
  copy.splice(target, 0, moved);
  return copy;
}

export function SchemeSectionsEditor({
  schemes,
  pageTags,
  enquirySection,
  serviceSlug,
  authFetch,
  onError,
  onChangeSchemes,
  onChangeTags,
  onChangeEnquiry,
}: SchemeSectionsEditorProps) {
  const [expandedSchemeId, setExpandedSchemeId] = useState<string | null>(
    schemes[0]?.id || null,
  );
  const [expandedTabId, setExpandedTabId] = useState<string | null>(null);
  const [uploadingSchemeId, setUploadingSchemeId] = useState<string | null>(null);

  const reindexSchemes = (list: ServiceSchemeSection[]) =>
    list.map((s, idx) => ({ ...s, sortOrder: idx + 1 }));

  const reindexTabs = (list: ServiceSchemeTab[]) =>
    list.map((t, idx) => ({ ...t, sortOrder: idx + 1 }));

  const updateScheme = (sIdx: number, patch: Partial<ServiceSchemeSection>) => {
    const next = [...schemes];
    next[sIdx] = { ...next[sIdx], ...patch };
    onChangeSchemes(next);
  };

  const addScheme = () => {
    const id = `scheme-${Date.now()}`;
    const num = schemes.length + 1;
    const next: ServiceSchemeSection = {
      id,
      numberLabel: `Scheme ${String(num).padStart(2, '0')}`,
      title: `New Scheme ${num}`,
      shortIntro: '',
      icon: 'Landmark',
      image: '',
      isEnabled: true,
      sortOrder: num,
      tabs: [
        {
          id: `${id}-tab-1`,
          title: 'Overview',
          isEnabled: true,
          sortOrder: 1,
          intro: '',
          bullets: [],
        },
      ],
    };
    onChangeSchemes([...schemes, next]);
    setExpandedSchemeId(id);
    setExpandedTabId(`${id}-tab-1`);
  };

  const uploadSchemeImage = async (sIdx: number, scheme: ServiceSchemeSection, file: File) => {
    setUploadingSchemeId(scheme.id);
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const res = await authFetch('/api/admin/services/upload', {
        method: 'POST',
        body: JSON.stringify({
          originalName: file.name,
          mimeType: file.type,
          data: dataUrl,
          slug: `${serviceSlug || 'service'}-${scheme.id}`.slice(0, 48),
          kind: 'banner',
          altText: scheme.title,
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error || 'Upload failed.');
      updateScheme(sIdx, { image: json.url });
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to upload scheme image.');
    } finally {
      setUploadingSchemeId(null);
    }
  };

  const updateTab = (
    sIdx: number,
    tIdx: number,
    patch: Partial<ServiceSchemeTab>,
  ) => {
    const tabs = [...schemes[sIdx].tabs];
    tabs[tIdx] = { ...tabs[tIdx], ...patch };
    updateScheme(sIdx, { tabs });
  };

  const addTab = (sIdx: number) => {
    const scheme = schemes[sIdx];
    const tabId = `${scheme.id}-tab-${Date.now()}`;
    const nextTab: ServiceSchemeTab = {
      id: tabId,
      title: `Tab ${scheme.tabs.length + 1}`,
      isEnabled: true,
      sortOrder: scheme.tabs.length + 1,
      intro: '',
      bullets: [],
      metrics: [],
      steps: [],
      cards: [],
    };
    updateScheme(sIdx, { tabs: [...scheme.tabs, nextTab] });
    setExpandedTabId(tabId);
  };

  const safeEnquiry: ServiceEnquirySection = enquirySection || {
    heading: '',
    description: '',
    buttonLabel: 'Get Expert Consultation',
    buttonUrl: '#service-enquiry',
  };

  return (
    <div className="space-y-5 rounded-xl border border-[#0F98DD]/35 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div>
          <h4 className="font-display text-sm font-bold text-[#0B214D]">
            Structured Schemes &amp; Tabs Builder ({schemes.length})
          </h4>
          <p className="mt-0.5 text-[11.5px] text-slate-500">
            Add, edit, reorder, enable/disable schemes and their tabs (bullets, financial highlight cards, installment steps, feature cards, images, and CTAs).
          </p>
        </div>
        <button
          type="button"
          onClick={addScheme}
          className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#FDA608] px-3 text-xs font-semibold text-[#0B214D] hover:bg-[#FFC906] cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" /> Add Scheme
        </button>
      </div>

      {/* Schemes List */}
      <div className="space-y-3">
        {schemes.map((scheme, sIdx) => {
          const isOpen = expandedSchemeId === scheme.id;
          return (
            <div
              key={scheme.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]"
            >
              {/* Scheme Row Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-3">
                <button
                  type="button"
                  onClick={() => setExpandedSchemeId(isOpen ? null : scheme.id)}
                  className="flex min-w-0 flex-1 items-center gap-2.5 text-left cursor-pointer"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EBF6FC] text-[#0B214D]">
                    <DynamicIcon name={scheme.icon || 'Landmark'} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0B214D]">
                      <span className="truncate">{scheme.numberLabel}: {scheme.title}</span>
                      {scheme.adminWarning?.trim() && (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800">
                          <AlertTriangle className="h-3 w-3" />
                          Mismatch Flag
                        </span>
                      )}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {scheme.tabs.length} tabs · {scheme.isEnabled ? 'Visible' : 'Hidden'}
                    </p>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="ml-auto h-4 w-4 shrink-0 text-slate-400" />
                  ) : (
                    <ChevronDown className="ml-auto h-4 w-4 shrink-0 text-slate-400" />
                  )}
                </button>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    disabled={sIdx === 0}
                    onClick={() => onChangeSchemes(reindexSchemes(moveItem(schemes, sIdx, -1)))}
                    aria-label="Move scheme up"
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={sIdx === schemes.length - 1}
                    onClick={() => onChangeSchemes(reindexSchemes(moveItem(schemes, sIdx, 1)))}
                    aria-label="Move scheme down"
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateScheme(sIdx, { isEnabled: !scheme.isEnabled })}
                    title={scheme.isEnabled ? 'Hide scheme' : 'Show scheme'}
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    {scheme.isEnabled ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeSchemes(reindexSchemes(schemes.filter((_, i) => i !== sIdx)))
                    }
                    aria-label="Delete scheme"
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Scheme Body */}
              {isOpen && (
                <div className="space-y-4 border-t border-slate-200 p-4">
                  {scheme.adminWarning?.trim() && (
                    <div className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div className="min-w-0">
                        <p className="font-bold">Admin Review Flag</p>
                        <p className="mt-0.5">{scheme.adminWarning}</p>
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
                    <div className="md:col-span-2">
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">Number</label>
                      <input
                        className={inputCls}
                        value={scheme.numberLabel}
                        onChange={(e) => updateScheme(sIdx, { numberLabel: e.target.value })}
                      />
                    </div>
                    <div className="md:col-span-6">
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">Scheme Title</label>
                      <input
                        className={inputCls}
                        value={scheme.title}
                        onChange={(e) => updateScheme(sIdx, { title: e.target.value })}
                      />
                    </div>
                    <div className="md:col-span-4">
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">Icon</label>
                      <select
                        className={inputCls}
                        value={scheme.icon || 'Landmark'}
                        onChange={(e) => updateScheme(sIdx, { icon: e.target.value })}
                      >
                        {AVAILABLE_ICONS.map((ic) => (
                          <option key={ic} value={ic}>{ic}</option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-5">
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">Short Intro</label>
                      <input
                        className={inputCls}
                        value={scheme.shortIntro || ''}
                        onChange={(e) => updateScheme(sIdx, { shortIntro: e.target.value })}
                      />
                    </div>
                    <div className="md:col-span-3">
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">Tab Layout</label>
                      <select
                        className={inputCls}
                        value={scheme.tabLayout || 'horizontal'}
                        onChange={(e) =>
                          updateScheme(sIdx, {
                            tabLayout: e.target.value === 'vertical' ? 'vertical' : 'horizontal',
                          })
                        }
                      >
                        <option value="horizontal">Horizontal Tabs</option>
                        <option value="vertical">Vertical Tabs (Desktop)</option>
                      </select>
                    </div>
                    <div className="md:col-span-4">
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">Status Label (optional)</label>
                      <input
                        className={inputCls}
                        placeholder="e.g. Closed/Temporarily Closed"
                        value={scheme.statusLabel || ''}
                        onChange={(e) => updateScheme(sIdx, { statusLabel: e.target.value })}
                      />
                    </div>
                    <div className="md:col-span-8">
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">Scheme Image (optional)</label>
                      <div className="flex gap-1.5">
                        <input
                          className={inputCls}
                          placeholder="/uploads/..."
                          value={scheme.image || ''}
                          onChange={(e) => updateScheme(sIdx, { image: e.target.value })}
                        />
                        <label className="inline-flex h-9 shrink-0 cursor-pointer items-center rounded-lg border border-[#0F98DD] bg-white px-2.5 text-[#0F98DD] hover:bg-[#EBF6FC]">
                          {uploadingSchemeId === scheme.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" />
                          )}
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="sr-only"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) void uploadSchemeImage(sIdx, scheme, file);
                              e.target.value = '';
                            }}
                          />
                        </label>
                      </div>
                    </div>
                    <div className="md:col-span-12">
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">
                        Admin Review Warning (optional — internal CMS flag only, not shown on public page)
                      </label>
                      <textarea
                        rows={2}
                        className={textAreaCls}
                        placeholder="Flag any source-content mismatch or note for administrator review (leave blank once resolved)"
                        value={scheme.adminWarning || ''}
                        onChange={(e) => updateScheme(sIdx, { adminWarning: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Scheme Tabs */}
                  <div className="space-y-2 border-t border-slate-200 pt-3">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B214D]">
                        Tabs in {scheme.numberLabel} ({scheme.tabs.length})
                      </p>
                      <button
                        type="button"
                        onClick={() => addTab(sIdx)}
                        className="inline-flex h-7 items-center gap-1 rounded-lg border border-[#0F98DD] bg-white px-2.5 text-[11px] font-semibold text-[#0B214D] hover:bg-[#EBF6FC] cursor-pointer"
                      >
                        <Plus className="h-3 w-3" /> Add Tab
                      </button>
                    </div>

                    {scheme.tabs.map((tab, tIdx) => {
                      const tOpen = expandedTabId === tab.id;
                      const metrics = tab.metrics || [];
                      const steps = tab.steps || [];
                      const cards = tab.cards || [];
                      return (
                        <div
                          key={tab.id}
                          className="overflow-hidden rounded-lg border border-slate-200 bg-white"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
                            <button
                              type="button"
                              onClick={() => setExpandedTabId(tOpen ? null : tab.id)}
                              className="flex min-w-0 flex-1 items-center gap-2 text-left text-xs font-semibold text-[#0B214D] cursor-pointer"
                            >
                              <span>{tIdx + 1}. {tab.title}</span>
                              {!tab.isEnabled && (
                                <span className="text-[10px] font-normal text-slate-400">(Hidden)</span>
                              )}
                              {tOpen ? (
                                <ChevronUp className="ml-auto h-3.5 w-3.5 text-slate-400" />
                              ) : (
                                <ChevronDown className="ml-auto h-3.5 w-3.5 text-slate-400" />
                              )}
                            </button>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={tIdx === 0}
                                onClick={() =>
                                  updateScheme(sIdx, {
                                    tabs: reindexTabs(moveItem(scheme.tabs, tIdx, -1)),
                                  })
                                }
                                className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-200 text-slate-600 disabled:opacity-40 cursor-pointer"
                              >
                                <ArrowUp className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                disabled={tIdx === scheme.tabs.length - 1}
                                onClick={() =>
                                  updateScheme(sIdx, {
                                    tabs: reindexTabs(moveItem(scheme.tabs, tIdx, 1)),
                                  })
                                }
                                className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-200 text-slate-600 disabled:opacity-40 cursor-pointer"
                              >
                                <ArrowDown className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => updateTab(sIdx, tIdx, { isEnabled: !tab.isEnabled })}
                                className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-200 text-slate-600 cursor-pointer"
                              >
                                {tab.isEnabled ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  updateScheme(sIdx, {
                                    tabs: reindexTabs(scheme.tabs.filter((_, i) => i !== tIdx)),
                                  })
                                }
                                className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-200 text-red-600 cursor-pointer"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                          </div>

                          {tOpen && (
                            <div className="space-y-3 border-t border-slate-100 bg-[#F9FBFD] p-3">
                              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                                <div>
                                  <label className="mb-1 block text-[11px] font-medium text-slate-600">Tab Title</label>
                                  <input
                                    className={inputCls}
                                    value={tab.title}
                                    onChange={(e) => updateTab(sIdx, tIdx, { title: e.target.value })}
                                  />
                                </div>
                                <div>
                                  <label className="mb-1 block text-[11px] font-medium text-slate-600">Lead Heading (optional)</label>
                                  <input
                                    className={inputCls}
                                    value={tab.leadHeading || ''}
                                    onChange={(e) => updateTab(sIdx, tIdx, { leadHeading: e.target.value })}
                                  />
                                </div>
                                <div>
                                  <label className="mb-1 block text-[11px] font-medium text-slate-600">List Style</label>
                                  <select
                                    className={inputCls}
                                    value={tab.bulletStyle || 'disc'}
                                    onChange={(e) =>
                                      updateTab(sIdx, tIdx, {
                                        bulletStyle:
                                          e.target.value === 'decimal' || e.target.value === 'roman'
                                            ? e.target.value
                                            : 'disc',
                                      })
                                    }
                                  >
                                    <option value="disc">Bullet Grid</option>
                                    <option value="decimal">Numbered (1, 2, 3)</option>
                                    <option value="roman">Roman (I, II, III)</option>
                                  </select>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                <div>
                                  <label className="mb-1 block text-[11px] font-medium text-slate-600">Intro Paragraph</label>
                                  <textarea
                                    rows={2}
                                    className={textAreaCls}
                                    value={tab.intro || ''}
                                    onChange={(e) => updateTab(sIdx, tIdx, { intro: e.target.value })}
                                  />
                                </div>
                                <div>
                                  <label className="mb-1 block text-[11px] font-medium text-slate-600">Note Callout (optional)</label>
                                  <textarea
                                    rows={2}
                                    className={textAreaCls}
                                    value={tab.note || ''}
                                    onChange={(e) => updateTab(sIdx, tIdx, { note: e.target.value })}
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                <div>
                                  <label className="mb-1 block text-[11px] font-medium text-slate-600">Subheading (optional)</label>
                                  <input
                                    className={inputCls}
                                    value={tab.subheading || ''}
                                    onChange={(e) => updateTab(sIdx, tIdx, { subheading: e.target.value })}
                                  />
                                  <label className="mb-1 mt-2 block text-[11px] font-medium text-slate-600">Bullet Points (one per line)</label>
                                  <textarea
                                    rows={4}
                                    className={textAreaCls}
                                    value={arrayToLines(tab.bullets)}
                                    onChange={(e) => updateTab(sIdx, tIdx, { bullets: linesToArray(e.target.value) })}
                                  />
                                </div>
                                <div>
                                  <label className="mb-1 block text-[11px] font-medium text-slate-600">Secondary Subheading (optional)</label>
                                  <input
                                    className={inputCls}
                                    value={tab.secondarySubheading || ''}
                                    onChange={(e) =>
                                      updateTab(sIdx, tIdx, { secondarySubheading: e.target.value })
                                    }
                                  />
                                  <label className="mb-1 mt-2 block text-[11px] font-medium text-slate-600">Secondary Bullets (one per line)</label>
                                  <textarea
                                    rows={4}
                                    className={textAreaCls}
                                    value={arrayToLines(tab.secondaryBullets)}
                                    onChange={(e) =>
                                      updateTab(sIdx, tIdx, { secondaryBullets: linesToArray(e.target.value) })
                                    }
                                  />
                                </div>
                              </div>

                              {/* Financial Highlight Cards */}
                              <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-[11px] font-bold text-[#0B214D]">Financial Assistance Cards ({metrics.length})</span>
                                  <div className="flex items-center gap-2">
                                    <input
                                      className="h-7 w-44 rounded border border-slate-300 px-2 text-[11px] text-slate-900 placeholder:text-slate-400 focus:border-[#0F98DD] focus:outline-none"
                                      placeholder="Cards heading (optional)"
                                      value={tab.metricsHeading || ''}
                                      onChange={(e) => updateTab(sIdx, tIdx, { metricsHeading: e.target.value })}
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateTab(sIdx, tIdx, {
                                          metrics: [
                                            ...metrics,
                                            { label: '', value: '', cap: '', note: '' },
                                          ],
                                        })
                                      }
                                      className="text-[11px] font-semibold text-[#0F98DD] cursor-pointer"
                                    >
                                      + Add Card
                                    </button>
                                  </div>
                                </div>
                                {metrics.map((m, mIdx) => (
                                  <div key={mIdx} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                                    <input
                                      className={`${inputCls} sm:col-span-3`}
                                      placeholder="Area Label"
                                      value={m.label}
                                      onChange={(e) => {
                                        const next: ServiceSchemeMetric[] = [...metrics];
                                        next[mIdx] = { ...next[mIdx], label: e.target.value };
                                        updateTab(sIdx, tIdx, { metrics: next });
                                      }}
                                    />
                                    <input
                                      className={`${inputCls} sm:col-span-2`}
                                      placeholder="e.g. 50%"
                                      value={m.value}
                                      onChange={(e) => {
                                        const next = [...metrics];
                                        next[mIdx] = { ...next[mIdx], value: e.target.value };
                                        updateTab(sIdx, tIdx, { metrics: next });
                                      }}
                                    />
                                    <input
                                      className={`${inputCls} sm:col-span-3`}
                                      placeholder="Max cap"
                                      value={m.cap || ''}
                                      onChange={(e) => {
                                        const next = [...metrics];
                                        next[mIdx] = { ...next[mIdx], cap: e.target.value };
                                        updateTab(sIdx, tIdx, { metrics: next });
                                      }}
                                    />
                                    <input
                                      className={`${inputCls} sm:col-span-3`}
                                      placeholder="Full note"
                                      value={m.note || ''}
                                      onChange={(e) => {
                                        const next = [...metrics];
                                        next[mIdx] = { ...next[mIdx], note: e.target.value };
                                        updateTab(sIdx, tIdx, { metrics: next });
                                      }}
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateTab(sIdx, tIdx, {
                                          metrics: metrics.filter((_, i) => i !== mIdx),
                                        })
                                      }
                                      className="inline-flex h-9 items-center justify-center rounded border border-slate-200 text-red-600 cursor-pointer sm:col-span-1"
                                    >
                                      <Trash2 className="h-3 w-3" />
                                    </button>
                                  </div>
                                ))}
                              </div>

                              {/* Installment Release Steps */}
                              <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-2.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-[#0B214D]">Grant Release Installment Steps ({steps.length})</span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateTab(sIdx, tIdx, {
                                        steps: [
                                          ...steps,
                                          {
                                            stepLabel: `Installment ${steps.length + 1}`,
                                            percent: 0,
                                            title: '',
                                            description: '',
                                          },
                                        ],
                                      })
                                    }
                                    className="text-[11px] font-semibold text-[#0F98DD] cursor-pointer"
                                  >
                                    + Add Step
                                  </button>
                                </div>
                                {steps.map((st, stIdx) => (
                                  <div key={stIdx} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                                    <input
                                      className={`${inputCls} sm:col-span-2`}
                                      placeholder="Label"
                                      value={st.stepLabel}
                                      onChange={(e) => {
                                        const next: ServiceSchemeStep[] = [...steps];
                                        next[stIdx] = { ...next[stIdx], stepLabel: e.target.value };
                                        updateTab(sIdx, tIdx, { steps: next });
                                      }}
                                    />
                                    <input
                                      type="number"
                                      min={0}
                                      max={100}
                                      className={`${inputCls} sm:col-span-2`}
                                      placeholder="%"
                                      value={st.percent ?? ''}
                                      onChange={(e) => {
                                        const next = [...steps];
                                        next[stIdx] = {
                                          ...next[stIdx],
                                          percent: e.target.value === '' ? undefined : Number(e.target.value),
                                        };
                                        updateTab(sIdx, tIdx, { steps: next });
                                      }}
                                    />
                                    <input
                                      className={`${inputCls} sm:col-span-3`}
                                      placeholder="Title"
                                      value={st.title}
                                      onChange={(e) => {
                                        const next = [...steps];
                                        next[stIdx] = { ...next[stIdx], title: e.target.value };
                                        updateTab(sIdx, tIdx, { steps: next });
                                      }}
                                    />
                                    <input
                                      className={`${inputCls} sm:col-span-4`}
                                      placeholder="Description"
                                      value={st.description}
                                      onChange={(e) => {
                                        const next = [...steps];
                                        next[stIdx] = { ...next[stIdx], description: e.target.value };
                                        updateTab(sIdx, tIdx, { steps: next });
                                      }}
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateTab(sIdx, tIdx, {
                                          steps: steps.filter((_, i) => i !== stIdx),
                                        })
                                      }
                                      className="inline-flex h-9 items-center justify-center rounded border border-slate-200 text-red-600 cursor-pointer sm:col-span-1"
                                    >
                                      <Trash2 className="h-3 w-3" />
                                    </button>
                                  </div>
                                ))}
                              </div>

                              {/* Feature / Category Cards */}
                              <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-2.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-[#0B214D]">Feature / Category Cards ({cards.length})</span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateTab(sIdx, tIdx, {
                                        cards: [
                                          ...cards,
                                          { title: '', icon: 'CheckCircle2', description: '', bullets: [] },
                                        ],
                                      })
                                    }
                                    className="text-[11px] font-semibold text-[#0F98DD] cursor-pointer"
                                  >
                                    + Add Card
                                  </button>
                                </div>
                                {cards.map((c, cIdx) => (
                                  <div key={cIdx} className="space-y-2 rounded border border-slate-100 bg-slate-50 p-2">
                                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                                      <input
                                        className={`${inputCls} sm:col-span-5`}
                                        placeholder="Card Title"
                                        value={c.title}
                                        onChange={(e) => {
                                          const next: ServiceSchemeCard[] = [...cards];
                                          next[cIdx] = { ...next[cIdx], title: e.target.value };
                                          updateTab(sIdx, tIdx, { cards: next });
                                        }}
                                      />
                                      <select
                                        className={`${inputCls} sm:col-span-3`}
                                        value={c.icon || 'CheckCircle2'}
                                        onChange={(e) => {
                                          const next = [...cards];
                                          next[cIdx] = { ...next[cIdx], icon: e.target.value };
                                          updateTab(sIdx, tIdx, { cards: next });
                                        }}
                                      >
                                        {AVAILABLE_ICONS.map((ic) => (
                                          <option key={ic} value={ic}>{ic}</option>
                                        ))}
                                      </select>
                                      <input
                                        className={`${inputCls} sm:col-span-3`}
                                        placeholder="Description"
                                        value={c.description || ''}
                                        onChange={(e) => {
                                          const next = [...cards];
                                          next[cIdx] = { ...next[cIdx], description: e.target.value };
                                          updateTab(sIdx, tIdx, { cards: next });
                                        }}
                                      />
                                      <button
                                        type="button"
                                        onClick={() =>
                                          updateTab(sIdx, tIdx, {
                                            cards: cards.filter((_, i) => i !== cIdx),
                                          })
                                        }
                                        className="inline-flex h-9 items-center justify-center rounded border border-slate-200 bg-white text-red-600 cursor-pointer sm:col-span-1"
                                      >
                                        <Trash2 className="h-3 w-3" />
                                      </button>
                                    </div>
                                    <textarea
                                      rows={2}
                                      className={textAreaCls}
                                      placeholder="Card bullets (optional, one per line)"
                                      value={arrayToLines(c.bullets)}
                                      onChange={(e) => {
                                        const next = [...cards];
                                        next[cIdx] = { ...next[cIdx], bullets: linesToArray(e.target.value) };
                                        updateTab(sIdx, tIdx, { cards: next });
                                      }}
                                    />
                                  </div>
                                ))}
                              </div>

                              {/* Data Tables Builder */}
                              <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-2.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-[#0B214D]">
                                    Data Tables ({(tab.tables || []).length})
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const tables: ServiceSchemeTable[] = tab.tables || [];
                                      updateTab(sIdx, tIdx, {
                                        tables: [
                                          ...tables,
                                          {
                                            title: 'New Table',
                                            caption: '',
                                            columns: [
                                              { label: 'Column 1', align: 'left' },
                                              { label: 'Column 2', align: 'right' },
                                            ],
                                            rows: [{ cells: ['', ''] }],
                                          },
                                        ],
                                      });
                                    }}
                                    className="text-[11px] font-semibold text-[#0F98DD] cursor-pointer"
                                  >
                                    + Add Table
                                  </button>
                                </div>
                                {(tab.tables || []).map((tb, tbIdx) => {
                                  const allTables = tab.tables || [];
                                  const updateTable = (patch: Partial<ServiceSchemeTable>) => {
                                    const next = [...allTables];
                                    next[tbIdx] = { ...next[tbIdx], ...patch };
                                    updateTab(sIdx, tIdx, { tables: next });
                                  };
                                  return (
                                    <div key={tbIdx} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-2.5">
                                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                                        <input
                                          className={`${inputCls} sm:col-span-5`}
                                          placeholder="Table title"
                                          value={tb.title || ''}
                                          onChange={(e) => updateTable({ title: e.target.value })}
                                        />
                                        <input
                                          className={`${inputCls} sm:col-span-6`}
                                          placeholder="Table caption / note"
                                          value={tb.caption || ''}
                                          onChange={(e) => updateTable({ caption: e.target.value })}
                                        />
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updateTab(sIdx, tIdx, {
                                              tables: allTables.filter((_, i) => i !== tbIdx),
                                            })
                                          }
                                          className="inline-flex h-9 items-center justify-center rounded border border-slate-200 bg-white text-red-600 cursor-pointer sm:col-span-1"
                                        >
                                          <Trash2 className="h-3 w-3" />
                                        </button>
                                      </div>

                                      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                                        <div>
                                          <label className="mb-1 block text-[10px] font-semibold text-slate-600">
                                            Group Headers (optional: Label | colSpan | align)
                                          </label>
                                          <textarea
                                            rows={2}
                                            className={textAreaCls}
                                            placeholder="Financial Year | 1 | left"
                                            value={(tb.groupHeaders || [])
                                              .map((g) => `${g.label} | ${g.colSpan} | ${g.align || 'left'}`)
                                              .join('\n')}
                                            onChange={(e) => {
                                              const parsed = linesToArray(e.target.value).map((line) => {
                                                const [label, spanStr, alignStr] = line.split('|').map((p) => p.trim());
                                                const colSpan = Math.max(1, Number(spanStr) || 1);
                                                const align: 'left' | 'center' | 'right' =
                                                  alignStr === 'right' || alignStr === 'center' ? alignStr : 'left';
                                                return { label, colSpan, align };
                                              });
                                              updateTable({ groupHeaders: parsed.length > 0 ? parsed : undefined });
                                            }}
                                          />
                                        </div>
                                        <div>
                                          <label className="mb-1 block text-[10px] font-semibold text-slate-600">
                                            Columns (one per line: Label | left/center/right)
                                          </label>
                                          <textarea
                                            rows={2}
                                            className={textAreaCls}
                                            value={tb.columns
                                              .map((c) => `${c.label} | ${c.align || 'left'}`)
                                              .join('\n')}
                                            onChange={(e) => {
                                              const parsed = linesToArray(e.target.value).map((line) => {
                                                const [label, alignStr] = line.split('|').map((p) => p.trim());
                                                const align: 'left' | 'center' | 'right' =
                                                  alignStr === 'right' || alignStr === 'center' ? alignStr : 'left';
                                                return { label, align };
                                              });
                                              updateTable({ columns: parsed });
                                            }}
                                          />
                                        </div>
                                      </div>

                                      <div>
                                        <div className="mb-1 flex items-center justify-between">
                                          <span className="text-[10px] font-semibold text-slate-600">
                                            Rows ({tb.rows.length}) — pipe-separated cells
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              updateTable({
                                                rows: [...tb.rows, { cells: tb.columns.map(() => '') }],
                                              })
                                            }
                                            className="text-[10px] font-semibold text-[#0F98DD] cursor-pointer"
                                          >
                                            + Add Row
                                          </button>
                                        </div>
                                        <div className="space-y-1.5">
                                          {tb.rows.map((row, rIdx) => (
                                            <div key={rIdx} className="flex items-center gap-2">
                                              <input
                                                className={`${inputCls} flex-1 font-mono`}
                                                value={row.cells.join(' | ')}
                                                onChange={(e) => {
                                                  const nextRows = [...tb.rows];
                                                  nextRows[rIdx] = {
                                                    ...nextRows[rIdx],
                                                    cells: e.target.value.split('|').map((c) => c.trim()),
                                                  };
                                                  updateTable({ rows: nextRows });
                                                }}
                                              />
                                              <label className="flex shrink-0 items-center gap-1 text-[10px] font-medium text-slate-600">
                                                <input
                                                  type="checkbox"
                                                  checked={Boolean(row.isTotal)}
                                                  onChange={(e) => {
                                                    const nextRows = [...tb.rows];
                                                    nextRows[rIdx] = {
                                                      ...nextRows[rIdx],
                                                      isTotal: e.target.checked,
                                                    };
                                                    updateTable({ rows: nextRows });
                                                  }}
                                                />
                                                Total
                                              </label>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  updateTable({
                                                    rows: tb.rows.filter((_, i) => i !== rIdx),
                                                  })
                                                }
                                                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-slate-200 bg-white text-red-600 cursor-pointer"
                                              >
                                                <Trash2 className="h-3 w-3" />
                                              </button>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>

                              {/* Additional Structured Subsections */}
                              <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-2.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-[#0B214D]">
                                    Additional Subsections ({(tab.secondarySections || []).length})
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const subs: ServiceSchemeSubsection[] = tab.secondarySections || [];
                                      updateTab(sIdx, tIdx, {
                                        secondarySections: [...subs, { heading: '', body: '', cards: [] }],
                                      });
                                    }}
                                    className="text-[11px] font-semibold text-[#0F98DD] cursor-pointer"
                                  >
                                    + Add Subsection
                                  </button>
                                </div>
                                {(tab.secondarySections || []).map((sub, subIdx) => {
                                  const allSubs = tab.secondarySections || [];
                                  const updateSub = (patch: Partial<ServiceSchemeSubsection>) => {
                                    const next = [...allSubs];
                                    next[subIdx] = { ...next[subIdx], ...patch };
                                    updateTab(sIdx, tIdx, { secondarySections: next });
                                  };
                                  return (
                                    <div key={subIdx} className="space-y-2 rounded border border-slate-200 bg-slate-50 p-2.5">
                                      <div className="flex items-center gap-2">
                                        <input
                                          className={`${inputCls} flex-1`}
                                          placeholder="Subsection heading"
                                          value={sub.heading || ''}
                                          onChange={(e) => updateSub({ heading: e.target.value })}
                                        />
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updateTab(sIdx, tIdx, {
                                              secondarySections: allSubs.filter((_, i) => i !== subIdx),
                                            })
                                          }
                                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-slate-200 bg-white text-red-600 cursor-pointer"
                                        >
                                          <Trash2 className="h-3 w-3" />
                                        </button>
                                      </div>
                                      <textarea
                                        rows={3}
                                        className={textAreaCls}
                                        placeholder="Paragraph content"
                                        value={sub.body || ''}
                                        onChange={(e) => updateSub({ body: e.target.value })}
                                      />
                                      <div>
                                        <div className="mb-1 flex items-center justify-between">
                                          <span className="text-[10px] font-semibold text-slate-600">
                                            Icon Cards ({(sub.cards || []).length})
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              updateSub({
                                                cards: [...(sub.cards || []), { title: '', icon: 'CheckCircle2' }],
                                              })
                                            }
                                            className="text-[10px] font-semibold text-[#0F98DD] cursor-pointer"
                                          >
                                            + Add Icon Card
                                          </button>
                                        </div>
                                        {(sub.cards || []).map((sc, scIdx) => (
                                          <div key={scIdx} className="mb-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-12">
                                            <input
                                              className={`${inputCls} sm:col-span-7`}
                                              placeholder="Card title"
                                              value={sc.title}
                                              onChange={(e) => {
                                                const nextCards = [...(sub.cards || [])];
                                                nextCards[scIdx] = { ...nextCards[scIdx], title: e.target.value };
                                                updateSub({ cards: nextCards });
                                              }}
                                            />
                                            <select
                                              className={`${inputCls} sm:col-span-4`}
                                              value={sc.icon || 'CheckCircle2'}
                                              onChange={(e) => {
                                                const nextCards = [...(sub.cards || [])];
                                                nextCards[scIdx] = { ...nextCards[scIdx], icon: e.target.value };
                                                updateSub({ cards: nextCards });
                                              }}
                                            >
                                              {AVAILABLE_ICONS.map((ic) => (
                                                <option key={ic} value={ic}>{ic}</option>
                                              ))}
                                            </select>
                                            <button
                                              type="button"
                                              onClick={() =>
                                                updateSub({
                                                  cards: (sub.cards || []).filter((_, i) => i !== scIdx),
                                                })
                                              }
                                              className="inline-flex h-9 items-center justify-center rounded border border-slate-200 bg-white text-red-600 cursor-pointer sm:col-span-1"
                                            >
                                              <Trash2 className="h-3 w-3" />
                                            </button>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>

                              {/* Optional In-Tab CTA Card */}
                              <div className="grid grid-cols-1 gap-2 rounded-lg border border-slate-200 bg-white p-2.5 md:grid-cols-2">
                                <input
                                  className={inputCls}
                                  placeholder="In-tab CTA heading (optional)"
                                  value={tab.ctaHeading || ''}
                                  onChange={(e) => updateTab(sIdx, tIdx, { ctaHeading: e.target.value })}
                                />
                                <input
                                  className={inputCls}
                                  placeholder="In-tab CTA button label"
                                  value={tab.ctaButtonLabel || ''}
                                  onChange={(e) => updateTab(sIdx, tIdx, { ctaButtonLabel: e.target.value })}
                                />
                                <input
                                  className={inputCls}
                                  placeholder="In-tab CTA description"
                                  value={tab.ctaDescription || ''}
                                  onChange={(e) => updateTab(sIdx, tIdx, { ctaDescription: e.target.value })}
                                />
                                <input
                                  className={`${inputCls} font-mono`}
                                  placeholder="#service-enquiry"
                                  value={tab.ctaButtonUrl || ''}
                                  onChange={(e) => updateTab(sIdx, tIdx, { ctaButtonUrl: e.target.value })}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Page Tags & Bottom Enquiry Section */}
      <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#0B214D]">
            Page Tags (one per line)
          </label>
          <textarea
            rows={4}
            className={textAreaCls}
            value={arrayToLines(pageTags)}
            onChange={(e) => onChangeTags(linesToArray(e.target.value))}
          />
        </div>
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#0B214D]">
            Bottom Enquiry CTA Section
          </label>
          <input
            className={inputCls}
            placeholder="Heading"
            value={safeEnquiry.heading}
            onChange={(e) => onChangeEnquiry({ ...safeEnquiry, heading: e.target.value })}
          />
          <textarea
            rows={2}
            className={textAreaCls}
            placeholder="Description"
            value={safeEnquiry.description}
            onChange={(e) => onChangeEnquiry({ ...safeEnquiry, description: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              className={inputCls}
              placeholder="Button label"
              value={safeEnquiry.buttonLabel}
              onChange={(e) => onChangeEnquiry({ ...safeEnquiry, buttonLabel: e.target.value })}
            />
            <input
              className={`${inputCls} font-mono`}
              placeholder="#service-enquiry"
              value={safeEnquiry.buttonUrl || ''}
              onChange={(e) => onChangeEnquiry({ ...safeEnquiry, buttonUrl: e.target.value })}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
