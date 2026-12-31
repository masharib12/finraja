import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Building2,
  Eye,
  EyeOff,
  FileText,
  GripVertical,
  Loader2,
  Plus,
  Save,
  Trash2,
  Upload,
  UserRound,
  Users,
} from 'lucide-react';
import type {
  AboutPageContent,
  AboutUsSectionRecord,
  ClientLogoRecord,
  FounderProfile,
} from '../../types/cms.ts';

interface AboutAndClientsPanelProps {
  aboutContent: AboutPageContent;
  aboutSections: AboutUsSectionRecord[];
  founders: FounderProfile[];
  clientLogos: ClientLogoRecord[];
  authFetch: (input: string, init?: RequestInit) => Promise<Response>;
  onSync: (message: string) => Promise<void>;
  onError: (message: string) => void;
}

type SubTab = 'content' | 'founders' | 'clients';

const SECTION_LABELS: Record<AboutUsSectionRecord['sectionKey'], string> = {
  hero: 'Hero Banner',
  founders: 'Founders & Leadership Header',
  intro: 'About Finraja Introduction',
  tagline: 'Tagline Banner (IDEA TO LAUNCH)',
  clients: 'Our Clients Header',
  head_office: 'Head Office Callout',
};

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

export function AboutAndClientsPanel({
  aboutContent,
  aboutSections,
  founders,
  clientLogos,
  authFetch,
  onSync,
  onError,
}: AboutAndClientsPanelProps) {
  const [subTab, setSubTab] = useState<SubTab>('clients');
  const [draftAbout, setDraftAbout] = useState<AboutPageContent>(aboutContent);
  const [draftSections, setDraftSections] = useState<AboutUsSectionRecord[]>(aboutSections);
  const [draftFounders, setDraftFounders] = useState<FounderProfile[]>(founders);

  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [editingClient, setEditingClient] = useState<Partial<ClientLogoRecord> | null>(null);
  const [uploadingClientLogo, setUploadingClientLogo] = useState(false);
  const [draggingClientId, setDraggingClientId] = useState<string | null>(null);
  const [dragOverClientId, setDragOverClientId] = useState<string | null>(null);

  useEffect(() => {
    setDraftAbout(aboutContent);
  }, [aboutContent]);

  useEffect(() => {
    setDraftSections(aboutSections);
  }, [aboutSections]);

  useEffect(() => {
    setDraftFounders(founders);
  }, [founders]);

  const sortedClients = useMemo(
    () =>
      [...clientLogos].sort(
        (a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name),
      ),
    [clientLogos],
  );

  const sortedFounders = useMemo(
    () => [...draftFounders].sort((a, b) => a.sortOrder - b.sortOrder),
    [draftFounders],
  );

  const handleSectionField = (
    sectionKey: AboutUsSectionRecord['sectionKey'],
    patch: Partial<AboutUsSectionRecord>,
  ) => {
    setDraftSections((prev) =>
      prev.map((sec) => (sec.sectionKey === sectionKey ? { ...sec, ...patch } : sec)),
    );
  };

  const uploadSectionImage = async (section: AboutUsSectionRecord, file: File) => {
    setUploadingId(`sec-${section.sectionKey}`);
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const res = await authFetch('/api/admin/about/upload', {
        method: 'POST',
        body: JSON.stringify({
          originalName: file.name,
          mimeType: file.type,
          data: dataUrl,
          sectionKey: section.sectionKey,
          altText: section.heading || section.sectionKey,
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error || 'Image upload failed.');
      handleSectionField(section.sectionKey, { image: json.url });
      const saveRes = await authFetch(`/api/admin/about-sections/${section.sectionKey}`, {
        method: 'PUT',
        body: JSON.stringify({ image: json.url }),
      });
      if (!saveRes.ok) throw new Error('Image uploaded, but saving section failed.');
      await onSync(`Uploaded image for "${SECTION_LABELS[section.sectionKey]}".`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to upload section image.');
    } finally {
      setUploadingId(null);
    }
  };

  const saveSection = async (section: AboutUsSectionRecord) => {
    setSavingId(`sec-${section.sectionKey}`);
    try {
      const res = await authFetch(`/api/admin/about-sections/${section.sectionKey}`, {
        method: 'PUT',
        body: JSON.stringify(section),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Failed to save section.');
      await onSync(`Saved "${SECTION_LABELS[section.sectionKey]}" section.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to save section.');
    } finally {
      setSavingId(null);
    }
  };

  const saveAboutSpeed = async () => {
    setSavingId('speed');
    try {
      const res = await authFetch('/api/admin/about', {
        method: 'PUT',
        body: JSON.stringify(draftAbout),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Failed to save carousel speed.');
      await onSync('Carousel speed and About Us settings saved.');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to save settings.');
    } finally {
      setSavingId(null);
    }
  };

  const handleFounderField = (id: string, patch: Partial<FounderProfile>) => {
    setDraftFounders((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  };

  const moveFounder = async (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= sortedFounders.length) return;
    const copy = [...sortedFounders];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setSavingId('founder-reorder');
    try {
      const res = await authFetch('/api/admin/founders/reorder', {
        method: 'PUT',
        body: JSON.stringify({ orderedIds: copy.map((f) => f.id) }),
      });
      if (!res.ok) throw new Error('Failed to reorder founder profiles.');
      await onSync('Updated founder profile display order.');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to reorder founders.');
    } finally {
      setSavingId(null);
    }
  };

  const toggleFounderActive = async (founder: FounderProfile) => {
    setSavingId(founder.id);
    try {
      const res = await authFetch(`/api/admin/founders/${founder.id}`, {
        method: 'PUT',
        body: JSON.stringify({ isActive: !founder.isActive }),
      });
      if (!res.ok) throw new Error('Failed to update founder visibility.');
      await onSync(`${founder.name} is now ${!founder.isActive ? 'active' : 'hidden'} on About Us.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to toggle founder visibility.');
    } finally {
      setSavingId(null);
    }
  };

  const uploadFounderPhoto = async (founder: FounderProfile, file: File) => {
    setUploadingId(founder.id);
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const res = await authFetch('/api/admin/founders/upload', {
        method: 'POST',
        body: JSON.stringify({
          originalName: file.name,
          mimeType: file.type,
          data: dataUrl,
          name: founder.name,
          altText: `${founder.name}, ${founder.designation} — Finraja`,
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error || 'Photo upload failed.');
      handleFounderField(founder.id, { photoUrl: json.url });
      const saveRes = await authFetch(`/api/admin/founders/${founder.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          ...founder,
          photoUrl: json.url,
          photoAlt: founder.photoAlt || `${founder.name}, ${founder.designation} — Finraja`,
        }),
      });
      if (!saveRes.ok) throw new Error('Photo uploaded, but saving profile failed.');
      await onSync(`Uploaded and published photograph for ${founder.name}.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to upload founder photograph.');
    } finally {
      setUploadingId(null);
    }
  };

  const saveFounder = async (founder: FounderProfile) => {
    setSavingId(founder.id);
    try {
      const res = await authFetch(`/api/admin/founders/${founder.id}`, {
        method: 'PUT',
        body: JSON.stringify(founder),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Failed to save founder profile.');
      await onSync(`Saved founder profile for ${founder.name}.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to save founder profile.');
    } finally {
      setSavingId(null);
    }
  };

  const uploadClientLogoFile = async (file: File) => {
    if (!editingClient) return;
    setUploadingClientLogo(true);
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const res = await authFetch('/api/admin/client-logos/upload', {
        method: 'POST',
        body: JSON.stringify({
          originalName: file.name,
          mimeType: file.type,
          data: dataUrl,
          name: editingClient.name || file.name.replace(/\.[^.]+$/, ''),
          altText: editingClient.altText || `${editingClient.name || 'Client'} logo`,
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error || 'Logo upload failed.');
      setEditingClient((prev) => ({
        ...prev,
        logoUrl: json.url,
        altText: prev?.altText || (prev?.name ? `${prev.name} logo` : 'Client logo'),
      }));
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to upload client logo.');
    } finally {
      setUploadingClientLogo(false);
    }
  };

  const saveClientLogo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClient?.name?.trim() || !editingClient?.logoUrl?.trim()) {
      onError('Client name and logo image are required.');
      return;
    }
    setSavingId('client-form');
    try {
      const isEdit = Boolean(editingClient.id);
      const url = isEdit
        ? `/api/admin/client-logos/${editingClient.id}`
        : '/api/admin/client-logos';
      const res = await authFetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        body: JSON.stringify({
          name: editingClient.name.trim(),
          logoUrl: editingClient.logoUrl.trim(),
          websiteUrl: (editingClient.websiteUrl || '').trim(),
          altText: (editingClient.altText || `${editingClient.name.trim()} logo`).trim(),
          isActive: editingClient.isActive !== false,
          sortOrder: Number.isFinite(Number(editingClient.sortOrder))
            ? Number(editingClient.sortOrder)
            : sortedClients.length + 1,
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Failed to save client logo.');
      setEditingClient(null);
      await onSync(isEdit ? 'Client logo updated.' : 'Client logo added to carousel.');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to save client logo.');
    } finally {
      setSavingId(null);
    }
  };

  const persistClientOrder = async (ordered: ClientLogoRecord[]) => {
    setSavingId('reorder');
    try {
      const res = await authFetch('/api/admin/client-logos/reorder', {
        method: 'PUT',
        body: JSON.stringify({ orderedIds: ordered.map((c) => c.id) }),
      });
      if (!res.ok) throw new Error('Failed to reorder client logos.');
      await onSync('Updated client logo display order.');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to reorder client logos.');
    } finally {
      setSavingId(null);
    }
  };

  const moveClientLogo = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= sortedClients.length) return;
    const copy = [...sortedClients];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    void persistClientOrder(copy);
  };

  const handleClientDrop = (targetId: string) => {
    if (!draggingClientId || draggingClientId === targetId) {
      setDraggingClientId(null);
      setDragOverClientId(null);
      return;
    }
    const fromIdx = sortedClients.findIndex((c) => c.id === draggingClientId);
    const toIdx = sortedClients.findIndex((c) => c.id === targetId);
    setDraggingClientId(null);
    setDragOverClientId(null);
    if (fromIdx === -1 || toIdx === -1) return;
    const copy = [...sortedClients];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    void persistClientOrder(copy);
  };

  const toggleClientActive = async (item: ClientLogoRecord) => {
    setSavingId(item.id);
    try {
      const res = await authFetch(`/api/admin/client-logos/${item.id}`, {
        method: 'PUT',
        body: JSON.stringify({ isActive: !item.isActive }),
      });
      if (!res.ok) throw new Error('Failed to update status.');
      await onSync(`${item.name} is now ${!item.isActive ? 'active' : 'disabled'} in the carousel.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to toggle logo status.');
    } finally {
      setSavingId(null);
    }
  };

  const deleteClientLogo = async (item: ClientLogoRecord) => {
    setSavingId(item.id);
    try {
      const res = await authFetch(`/api/admin/client-logos/${item.id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete client logo.');
      await onSync(`Deleted client logo "${item.name}".`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to delete client logo.');
    } finally {
      setSavingId(null);
    }
  };

  const activeClientCount = sortedClients.filter((c) => c.isActive).length;

  return (
    <div className="space-y-6">
      {/* Sub-navigation tabs matching Finraja Admin design */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-3">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="About Us Management Sections">
          {(
            [
              { id: 'clients', label: `Our Clients & Logos (${sortedClients.length})`, icon: Building2 },
              { id: 'founders', label: `Founder Profiles (${sortedFounders.length})`, icon: Users },
              { id: 'content', label: 'About Us Content', icon: FileText },
            ] as Array<{ id: SubTab; label: string; icon: typeof Building2 }>
          ).map((item) => {
            const Icon = item.icon;
            const active = subTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(item.id)}
                className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#0B214D] text-white'
                    : 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-[#0B214D]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
        <span className="px-2 text-xs text-slate-500 tabular-nums">
          {activeClientCount} active in left-to-right carousel
        </span>
      </div>

      {/* TAB 1: OUR CLIENTS & LOGO MANAGEMENT */}
      {subTab === 'clients' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0B214D]">
                  Client Logo Management
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Drag and drop rows or use order controls to sequence logos. Only active logos appear in the automatic left-to-right carousel on the About Us page.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingClient({
                    name: '',
                    logoUrl: '',
                    websiteUrl: '',
                    altText: '',
                    isActive: true,
                    sortOrder: sortedClients.length + 1,
                  })
                }
                className={goldBtn}
              >
                <Plus className="h-3.5 w-3.5" /> Add Client
              </button>
            </div>

            {editingClient && (
              <form
                onSubmit={(e) => void saveClientLogo(e)}
                className="mt-5 space-y-4 rounded-xl border border-[#0F98DD]/40 bg-[#EBF6FC]/50 p-5"
              >
                <h3 className="font-display text-sm font-bold text-[#0B214D]">
                  {editingClient.id ? `Edit Client — ${editingClient.name}` : 'Add New Client Logo'}
                </h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Client Name *</label>
                    <input
                      className={inputCls}
                      required
                      placeholder="e.g. Raisoni Group"
                      value={editingClient.name || ''}
                      onChange={(e) => setEditingClient({ ...editingClient, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Website URL (optional)</label>
                    <input
                      className={inputCls}
                      placeholder="https://..."
                      value={editingClient.websiteUrl || ''}
                      onChange={(e) => setEditingClient({ ...editingClient, websiteUrl: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                  <div className="space-y-2 md:col-span-8">
                    <label className="block text-xs font-medium text-slate-700">
                      Logo Image (Upload or Path) *
                    </label>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        className={inputCls}
                        required
                        placeholder="/assets/clients/... or /uploads/client-..."
                        value={editingClient.logoUrl || ''}
                        onChange={(e) => setEditingClient({ ...editingClient, logoUrl: e.target.value })}
                      />
                      <label className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#0F98DD] bg-white px-4 text-xs font-semibold text-[#0B214D] transition-colors hover:bg-[#EBF6FC] whitespace-nowrap">
                        {uploadingClientLogo ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Upload className="h-3.5 w-3.5 text-[#0F98DD]" />
                        )}
                        {editingClient.logoUrl ? 'Replace Logo' : 'Upload Logo'}
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/svg+xml"
                          className="sr-only"
                          disabled={uploadingClientLogo}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) void uploadClientLogoFile(file);
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      PNG, JPG, WebP, or sanitized SVG (max 3 MB). Original aspect ratio and colors are preserved.
                    </p>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white p-3 md:col-span-4">
                    <span className="text-[10px] font-medium text-slate-400">Live Logo Preview</span>
                    {editingClient.logoUrl ? (
                      <img
                        src={editingClient.logoUrl}
                        alt={editingClient.altText || editingClient.name || 'Preview'}
                        referrerPolicy="no-referrer"
                        className="h-14 w-auto max-w-full object-contain"
                      />
                    ) : (
                      <span className="py-3 text-xs text-slate-400">No logo selected</span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Alt Text</label>
                    <input
                      className={inputCls}
                      placeholder="Accessible description"
                      value={editingClient.altText || ''}
                      onChange={(e) => setEditingClient({ ...editingClient, altText: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Display Order</label>
                    <input
                      type="number"
                      min={1}
                      className={`${inputCls} tabular-nums`}
                      value={editingClient.sortOrder ?? sortedClients.length + 1}
                      onChange={(e) =>
                        setEditingClient({ ...editingClient, sortOrder: Number(e.target.value || 1) })
                      }
                    />
                  </div>
                  <label className="flex items-end gap-2 pb-2.5 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingClient.isActive !== false}
                      onChange={(e) => setEditingClient({ ...editingClient, isActive: e.target.checked })}
                      className="h-4 w-4 rounded border-slate-300 text-[#0F98DD]"
                    />
                    Active (show in public carousel)
                  </label>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingClient(null)}
                    className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={savingId === 'client-form'} className={primaryBtn}>
                    {savingId === 'client-form' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Save className="h-3.5 w-3.5" />
                    )}
                    {editingClient.id ? 'Update Client Logo' : 'Publish Client Logo'}
                  </button>
                </div>
              </form>
            )}

            <div className="mt-5 space-y-2.5">
              {sortedClients.map((client, idx) => (
                <div
                  key={client.id}
                  draggable
                  onDragStart={() => setDraggingClientId(client.id)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverClientId(client.id);
                  }}
                  onDragLeave={() => setDragOverClientId(null)}
                  onDrop={() => handleClientDrop(client.id)}
                  onDragEnd={() => {
                    setDraggingClientId(null);
                    setDragOverClientId(null);
                  }}
                  className={`flex flex-col gap-3 rounded-xl border bg-white p-4 transition-colors sm:flex-row sm:items-center sm:justify-between ${
                    dragOverClientId === client.id
                      ? 'border-[#0F98DD] bg-[#EBF6FC]/40'
                      : 'border-slate-200'
                  } ${draggingClientId === client.id ? 'opacity-60' : ''}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      title="Drag to reorder"
                      className="hidden shrink-0 cursor-grab text-slate-400 active:cursor-grabbing sm:inline-flex"
                    >
                      <GripVertical className="h-4 w-4" />
                    </span>
                    <span className="w-6 shrink-0 font-mono text-xs tabular-nums text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex h-12 w-32 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white px-2">
                      <img
                        src={client.logoUrl}
                        alt={client.altText || client.name}
                        referrerPolicy="no-referrer"
                        className="max-h-9 w-auto max-w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#0B214D]">{client.name}</p>
                      <p className="truncate text-xs text-slate-500">
                        {client.isActive ? 'Active' : 'Disabled'} · Order {client.sortOrder}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      disabled={idx === 0 || savingId === 'reorder'}
                      onClick={() => moveClientLogo(idx, -1)}
                      aria-label={`Move ${client.name} up`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === sortedClients.length - 1 || savingId === 'reorder'}
                      onClick={() => moveClientLogo(idx, 1)}
                      aria-label={`Move ${client.name} down`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void toggleClientActive(client)}
                      className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-xs font-medium cursor-pointer ${
                        client.isActive
                          ? 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          : 'border-[#0F98DD]/40 bg-[#EBF6FC] text-[#0B214D]'
                      }`}
                    >
                      {client.isActive ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {client.isActive ? 'Disable' : 'Enable'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingClient(client)}
                      className="inline-flex h-8 items-center rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-[#0B214D] hover:bg-slate-50 cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteClientLogo(client)}
                      aria-label={`Delete ${client.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Carousel Speed */}
          <section className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-md flex-1">
              <label className="mb-1 block text-xs font-semibold text-[#0B214D]">
                Carousel Loop Duration (seconds, left-to-right)
              </label>
              <input
                type="number"
                min={12}
                max={90}
                className={`${inputCls} tabular-nums`}
                value={draftAbout.marqueeSpeedSeconds}
                onChange={(e) =>
                  setDraftAbout({ ...draftAbout, marqueeSpeedSeconds: Number(e.target.value || 30) })
                }
              />
            </div>
            <button
              type="button"
              disabled={savingId === 'speed'}
              onClick={() => void saveAboutSpeed()}
              className={primaryBtn}
            >
              {savingId === 'speed' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              Save Speed
            </button>
          </section>
        </div>
      )}

      {/* TAB 2: FOUNDER PROFILES */}
      {subTab === 'founders' && (
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="font-display text-lg font-bold text-[#0B214D]">Founder Profiles Management</h2>
            <p className="mt-1 text-xs text-slate-600">
              Edit biographies, designations, qualifications, expertise areas, display order, visibility, and upload actual photographs for CA Anand Daga and CS Rachana Daga.
            </p>
          </div>

          <div className="mt-5 space-y-6">
            {sortedFounders.map((founder, idx) => (
              <div
                key={founder.id}
                className="grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 lg:grid-cols-12"
              >
                <div className="space-y-3 lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                    <span className="font-mono text-xs tabular-nums text-slate-500">
                      Order {String(idx + 1).padStart(2, '0')} · {founder.isActive ? 'Active' : 'Hidden'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={idx === 0 || savingId === 'founder-reorder'}
                        onClick={() => void moveFounder(idx, -1)}
                        aria-label={`Move ${founder.name} up`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === sortedFounders.length - 1 || savingId === 'founder-reorder'}
                        onClick={() => void moveFounder(idx, 1)}
                        aria-label={`Move ${founder.name} down`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void toggleFounderActive(founder)}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        {founder.isActive ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        {founder.isActive ? 'Disable' : 'Enable'}
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">Name</label>
                      <input
                        className={inputCls}
                        value={founder.name}
                        onChange={(e) => handleFounderField(founder.id, { name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">Designation</label>
                      <input
                        className={inputCls}
                        value={founder.designation}
                        onChange={(e) => handleFounderField(founder.id, { designation: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Qualifications</label>
                    <input
                      className={inputCls}
                      value={founder.qualifications}
                      onChange={(e) => handleFounderField(founder.id, { qualifications: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Biography</label>
                    <textarea
                      rows={3}
                      className={textAreaCls}
                      value={founder.biography}
                      onChange={(e) => handleFounderField(founder.id, { biography: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      Areas of Expertise (one per line)
                    </label>
                    <textarea
                      rows={3}
                      className={textAreaCls}
                      value={(founder.expertise || []).join('\n')}
                      onChange={(e) =>
                        handleFounderField(founder.id, {
                          expertise: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                        })
                      }
                    />
                  </div>
                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      disabled={savingId === founder.id}
                      onClick={() => void saveFounder(founder)}
                      className={primaryBtn}
                    >
                      {savingId === founder.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Save className="h-3.5 w-3.5" />
                      )}
                      Save {founder.name}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:col-span-4">
                  <div className="relative aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                    {founder.photoUrl ? (
                      <img
                        src={founder.photoUrl}
                        alt={founder.photoAlt || founder.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center px-4 text-center text-slate-400">
                        <UserRound className="h-10 w-10 stroke-[1.5]" />
                        <p className="mt-2 text-xs font-medium text-slate-500">No photograph uploaded</p>
                        <p className="mt-0.5 text-[11px] text-slate-400">Upload actual PNG/JPG/WebP portrait</p>
                      </div>
                    )}
                  </div>

                  <div className="w-full space-y-2">
                    <label className="flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#0F98DD] bg-[#EBF6FC] px-3 text-xs font-semibold text-[#0B214D] transition-colors hover:bg-[#D9EEF9]">
                      {uploadingId === founder.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Upload className="h-3.5 w-3.5 text-[#0F98DD]" />
                      )}
                      {founder.photoUrl ? 'Replace Photograph' : 'Upload Photograph'}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="sr-only"
                        disabled={uploadingId === founder.id}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) void uploadFounderPhoto(founder, file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                    {founder.photoUrl && (
                      <button
                        type="button"
                        onClick={() => handleFounderField(founder.id, { photoUrl: '' })}
                        className="w-full rounded-lg border border-slate-200 py-1.5 text-[11px] font-medium text-slate-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                      >
                        Remove Photo
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: ABOUT US SECTION-BY-SECTION CONTENT */}
      {subTab === 'content' && (
        <div className="space-y-4">
          {draftSections.map((sec) => (
            <section
              key={sec.sectionKey}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B214D]">
                    {SECTION_LABELS[sec.sectionKey] || sec.sectionKey}
                  </h3>
                  <p className="font-mono text-[11px] text-slate-400">section_key: {sec.sectionKey}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleSectionField(sec.sectionKey, {
                        status: sec.status === 'active' ? 'inactive' : 'active',
                      })
                    }
                    className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium cursor-pointer ${
                      sec.status === 'active'
                        ? 'border-slate-200 bg-white text-slate-700'
                        : 'border-[#FDA608]/60 bg-[#FFF8E1] text-[#0B214D]'
                    }`}
                  >
                    {sec.status === 'active' ? <Eye className="h-3.5 w-3.5 text-[#0F98DD]" /> : <EyeOff className="h-3.5 w-3.5" />}
                    {sec.status === 'active' ? 'Visible' : 'Hidden'}
                  </button>
                  <button
                    type="button"
                    disabled={savingId === `sec-${sec.sectionKey}`}
                    onClick={() => void saveSection(sec)}
                    className={primaryBtn}
                  >
                    {savingId === `sec-${sec.sectionKey}` ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Save className="h-3.5 w-3.5" />
                    )}
                    Save Section
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="mb-1 block text-xs font-medium text-slate-700">Heading</label>
                  <input
                    className={inputCls}
                    value={sec.heading}
                    onChange={(e) => handleSectionField(sec.sectionKey, { heading: e.target.value })}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="mb-1 block text-xs font-medium text-slate-700">Description / Paragraph</label>
                  <textarea
                    rows={3}
                    className={textAreaCls}
                    value={sec.description}
                    onChange={(e) => handleSectionField(sec.sectionKey, { description: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Button Label (optional)</label>
                  <input
                    className={inputCls}
                    value={sec.buttonText}
                    onChange={(e) => handleSectionField(sec.sectionKey, { buttonText: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Button URL (optional)</label>
                  <input
                    className={inputCls}
                    placeholder="/contact or /services"
                    value={sec.buttonUrl}
                    onChange={(e) => handleSectionField(sec.sectionKey, { buttonUrl: e.target.value })}
                  />
                </div>
                {(sec.sectionKey === 'hero' || sec.sectionKey === 'tagline') && (
                  <div className="md:col-span-2">
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      {sec.sectionKey === 'hero'
                        ? 'Overlay Tint / Background Colour (Finraja Blue)'
                        : 'Section Background Colour (Finraja Blue)'}
                    </label>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <input
                        type="color"
                        aria-label={`${SECTION_LABELS[sec.sectionKey]} background colour`}
                        className="h-10 w-12 cursor-pointer rounded-lg border border-slate-300 bg-white p-1"
                        value={
                          sec.bgColor && /^#[0-9a-fA-F]{6}$/.test(sec.bgColor)
                            ? sec.bgColor
                            : '#0B214D'
                        }
                        onChange={(e) =>
                          handleSectionField(sec.sectionKey, {
                            bgColor: e.target.value.toUpperCase(),
                          })
                        }
                      />
                      <input
                        className={`${inputCls} max-w-[140px] font-mono uppercase`}
                        placeholder="#0B214D"
                        value={sec.bgColor || '#0B214D'}
                        onChange={(e) =>
                          handleSectionField(sec.sectionKey, {
                            bgColor: e.target.value.toUpperCase(),
                          })
                        }
                      />
                      <button
                        type="button"
                        onClick={() =>
                          handleSectionField(sec.sectionKey, { bgColor: '#0B214D' })
                        }
                        className="inline-flex h-10 items-center rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                      >
                        Reset to #0B214D
                      </button>
                    </div>
                  </div>
                )}
                <div className="md:col-span-2">
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    {sec.sectionKey === 'hero'
                      ? 'Hero Background Image'
                      : 'Section Image (optional)'}
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      className={inputCls}
                      placeholder="/uploads/about-..."
                      value={sec.image}
                      onChange={(e) => handleSectionField(sec.sectionKey, { image: e.target.value })}
                    />
                    <label className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#0F98DD] bg-white px-4 text-xs font-semibold text-[#0B214D] hover:bg-[#EBF6FC] whitespace-nowrap">
                      {uploadingId === `sec-${sec.sectionKey}` ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Upload className="h-3.5 w-3.5 text-[#0F98DD]" />
                      )}
                      {sec.image ? 'Replace Image' : 'Upload Image'}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="sr-only"
                        disabled={uploadingId === `sec-${sec.sectionKey}`}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) void uploadSectionImage(sec, file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                  {sec.image && (
                    <div className="mt-2.5 flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-2">
                      <img
                        src={sec.image}
                        alt={sec.heading || SECTION_LABELS[sec.sectionKey]}
                        referrerPolicy="no-referrer"
                        className="h-14 w-24 shrink-0 rounded-md object-cover border border-slate-200"
                      />
                      <span className="truncate text-[11px] text-slate-500">{sec.image}</span>
                    </div>
                  )}
                </div>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
