import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { AVAILABLE_ICONS, DynamicIcon } from '../DynamicIcon.tsx';
import { SchemeDirectorySection } from '../SchemeDirectorySection.tsx';
import type { SchemeCategory } from '../../types/cms.ts';

interface SchemeCategoriesPanelProps {
  categories: SchemeCategory[];
  authFetch: (input: string, init?: RequestInit) => Promise<Response>;
  onSynced: (message: string) => Promise<void>;
  onError: (message: string) => void;
  inputCls: string;
  textAreaCls: string;
  primaryBtn: string;
  goldBtn: string;
}

const EMPTY_FORM: Partial<SchemeCategory> = {
  name: '',
  slug: '',
  description: '',
  highlightBenefit: '',
  image: '',
  icon: 'Briefcase',
  isActive: true,
  status: 'active',
};

export function SchemeCategoriesPanel({
  categories,
  authFetch,
  onSynced,
  onError,
  inputCls,
  textAreaCls,
  primaryBtn,
  goldBtn,
}: SchemeCategoriesPanelProps) {
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [editing, setEditing] = useState<Partial<SchemeCategory> | null>(null);

  const sorted = [...categories].sort((a, b) => a.sortOrder - b.sortOrder);

  // Merge live unsaved edits into the preview deck so admins preview changes before saving/publishing
  const previewCategories: SchemeCategory[] = (() => {
    if (!editing) return sorted;
    if (editing.id) {
      return sorted.map((c) =>
        c.id === editing.id
          ? {
              ...c,
              ...editing,
              name: editing.name || c.name,
              description: editing.description ?? c.description,
              image: editing.image ?? c.image,
              icon: editing.icon || c.icon,
              isActive: editing.isActive ?? c.isActive,
              status: editing.isActive === false ? 'inactive' : 'active',
            }
          : c,
      );
    }
    if (editing.name?.trim()) {
      return [
        ...sorted,
        {
          id: 'preview-new',
          slug: editing.slug || 'preview-new',
          name: editing.name.trim(),
          description: editing.description || '',
          highlightBenefit: editing.highlightBenefit || '',
          image: editing.image || '',
          icon: editing.icon || 'Briefcase',
          isActive: editing.isActive !== false,
          status: editing.isActive === false ? 'inactive' : 'active',
          sortOrder: sorted.length + 1,
        },
      ];
    }
    return sorted;
  })();

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    if (file.size > 5 * 1024 * 1024) {
      onError('Category image must be 5 MB or smaller.');
      e.target.value = '';
      return;
    }
    if (!['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/svg+xml'].includes(file.type)) {
      onError('Allowed formats: PNG, JPG, JPEG, WebP, or SVG.');
      e.target.value = '';
      return;
    }
    setUploading(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read image file.'));
        reader.readAsDataURL(file);
      });
      const res = await authFetch('/api/admin/scheme-categories/upload', {
        method: 'POST',
        body: JSON.stringify({
          originalName: file.name,
          mimeType: file.type,
          data: dataUrl,
          slug: editing.slug || editing.name || 'category',
          altText: editing.name || 'Scheme category image',
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        throw new Error(json.error || 'Could not upload category image.');
      }
      setEditing({ ...editing, image: json.url });
      setShowPreview(true);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name?.trim()) {
      onError('Category title is required.');
      return;
    }
    setBusy(true);
    try {
      const isEdit = Boolean(editing.id);
      const url = isEdit
        ? `/api/admin/scheme-categories/${encodeURIComponent(editing.id!)}`
        : '/api/admin/scheme-categories';
      const res = await authFetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        body: JSON.stringify({
          name: editing.name.trim(),
          slug: editing.slug?.trim() || undefined,
          description: editing.description?.trim() || '',
          highlightBenefit: editing.highlightBenefit?.trim() || '',
          image: editing.image?.trim() || '',
          icon: editing.icon || 'Briefcase',
          isActive: editing.isActive !== false,
          status: editing.isActive === false ? 'inactive' : 'active',
          sortOrder: editing.sortOrder ?? sorted.length + 1,
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Failed to save category.');
      setEditing(null);
      await onSynced(
        isEdit
          ? 'Scheme category updated and published to the homepage.'
          : 'New scheme category added and published to the homepage.',
      );
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error saving category.');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleActive = async (cat: SchemeCategory) => {
    setBusy(true);
    try {
      const nextActive = !(cat.isActive && cat.status !== 'inactive');
      const res = await authFetch(`/api/admin/scheme-categories/${encodeURIComponent(cat.id)}`, {
        method: 'PUT',
        body: JSON.stringify({
          isActive: nextActive,
          status: nextActive ? 'active' : 'inactive',
        }),
      });
      if (!res.ok) throw new Error('Could not update category status.');
      await onSynced(`"${cat.name}" is now ${nextActive ? 'active' : 'hidden'} on the homepage.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error toggling category.');
    } finally {
      setBusy(false);
    }
  };

  const handleMove = async (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= sorted.length) return;
    const copy = [...sorted];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setBusy(true);
    try {
      const res = await authFetch('/api/admin/scheme-categories/reorder', {
        method: 'PUT',
        body: JSON.stringify({ orderedIds: copy.map((c) => c.id) }),
      });
      if (!res.ok) throw new Error('Failed to reorder categories.');
      await onSynced('Category display order updated.');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error reordering categories.');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (cat: SchemeCategory) => {
    setBusy(true);
    try {
      const res = await authFetch(`/api/admin/scheme-categories/${encodeURIComponent(cat.id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete category.');
      if (editing?.id === cat.id) setEditing(null);
      await onSynced(`Deleted "${cat.name}" category.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error deleting category.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900">
            Scheme Directory Categories ({sorted.length})
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Manage sectors, descriptions, uploaded photographs, display order, and live visibility. Stored in MySQL 8.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            {showPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showPreview ? 'Hide Live Preview' : 'Preview Homepage'}
          </button>
          <button
            type="button"
            onClick={() => setEditing({ ...EMPTY_FORM, sortOrder: sorted.length + 1 })}
            className={goldBtn}
          >
            <Plus className="h-3.5 w-3.5" />
            Add Category
          </button>
        </div>
      </div>

      {/* Add / Edit Form */}
      {editing && (
        <form onSubmit={handleSave} className="rounded-xl border border-[#D4B896] bg-[#FAF8F4] p-6">
          <div className="flex items-center justify-between border-b border-[#D4B896]/50 pb-3">
            <h3 className="font-display text-base font-semibold text-[#1A1126]">
              {editing.id ? `Edit Category: ${editing.name}` : 'Add New Scheme Category'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-lg p-1 text-slate-500 hover:bg-white cursor-pointer"
              aria-label="Close editor"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-5">
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Category Title *
              </label>
              <input
                required
                className={inputCls}
                value={editing.name || ''}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                placeholder="e.g. Agriculture & Farmers"
              />
            </div>

            <div className="md:col-span-4">
              <label className="mb-1 block text-xs font-medium text-slate-700">
                URL Slug
              </label>
              <input
                className={inputCls}
                value={editing.slug || ''}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                placeholder="auto-generated-from-title"
              />
            </div>

            <div className="md:col-span-3">
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Fallback Icon
              </label>
              <select
                className={inputCls}
                value={editing.icon || 'Briefcase'}
                onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
              >
                {AVAILABLE_ICONS.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-12">
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Description
              </label>
              <textarea
                rows={2}
                className={textAreaCls}
                value={editing.description || ''}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                placeholder="Short editorial description shown on the Scheme Directory card"
              />
            </div>

            <div className="md:col-span-6">
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Highlight Note (Optional)
              </label>
              <input
                className={inputCls}
                value={editing.highlightBenefit || ''}
                onChange={(e) => setEditing({ ...editing, highlightBenefit: e.target.value })}
                placeholder="e.g. Up to 60% MAGNET · Agri grants"
              />
            </div>

            <div className="md:col-span-6">
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Category Photograph (Upload or Path)
              </label>
              <div className="flex items-center gap-2">
                <input
                  className={inputCls}
                  value={editing.image || ''}
                  onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                  placeholder="/uploads/... or /src/assets/images/..."
                />
                <label className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#3C245C] px-3 text-xs font-semibold text-white hover:bg-[#2A1840] whitespace-nowrap">
                  {uploading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                  Upload
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    onChange={(e) => void handleImageUpload(e)}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-12">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.isActive !== false}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      isActive: e.target.checked,
                      status: e.target.checked ? 'active' : 'inactive',
                    })
                  }
                />
                Published & visible on homepage Scheme Directory
              </label>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button type="submit" disabled={busy || uploading} className={primaryBtn}>
                  {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                  {editing.id ? 'Save & Publish' : 'Create Category'}
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Categories List Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="divide-y divide-slate-100">
          {sorted.map((cat, idx) => {
            const active = cat.isActive && cat.status !== 'inactive';
            return (
              <div
                key={cat.id}
                className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg border border-[#D4B896]/60 bg-[#F1EBE3]">
                    {cat.image ? (
                      <img
                        src={cat.image}
                        alt={cat.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#3C245C]">
                        <DynamicIcon name={cat.icon} className="h-5 w-5" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#866D4B]">
                        0{idx + 1}
                      </span>
                      <h3 className="truncate font-display text-sm font-semibold text-slate-900">
                        {cat.name}
                      </h3>
                      <span
                        className={`text-[11px] font-medium ${
                          active ? 'text-[#3C245C]' : 'text-slate-400'
                        }`}
                      >
                        {active ? 'Active' : 'Hidden'}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-600">{cat.description}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-400">/{cat.slug}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => void handleMove(idx, -1)}
                    disabled={busy || idx === 0}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    aria-label="Move category up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleMove(idx, 1)}
                    disabled={busy || idx === sorted.length - 1}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    aria-label="Move category down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleToggleActive(cat)}
                    disabled={busy}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    {active ? 'Disable' : 'Enable'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing({ ...cat, isActive: active });
                      setShowPreview(true);
                    }}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-[#3C245C] hover:bg-slate-50 cursor-pointer"
                    aria-label="Edit category"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(cat)}
                    disabled={busy}
                    className="rounded-lg border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50 disabled:opacity-40 cursor-pointer"
                    aria-label="Delete category"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Preview Before Publishing */}
      {showPreview && (
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            Live Homepage Preview {editing ? '(Includes unsaved draft changes)' : ''}
          </p>
          <SchemeDirectorySection
            categories={previewCategories}
            previewMode
          />
        </div>
      )}
    </div>
  );
}
