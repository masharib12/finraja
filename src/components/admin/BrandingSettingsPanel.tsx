import { useState, type ChangeEvent } from 'react';
import {
  Eye,
  Loader2,
  Palette,
  RefreshCw,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  LogoVariantChoice,
  PreloaderAnimation,
  SiteSettings,
  WebsiteBranding,
} from '../../types/cms.ts';
import { FinrajaLogo } from '../FinrajaLogo.tsx';
import { FinrajaPreloader } from '../FinrajaPreloader.tsx';

const OFFICIAL_COLOURS: WebsiteBranding['brandColours'] = {
  primaryBlue: '#0F98DD',
  secondaryNavy: '#0B214D',
  accentYellow: '#FFC906',
  accentOrange: '#FDA608',
  mainBg: '#FFFFFF',
  sectionBg: '#F4F7FB',
  textColor: '#162238',
  buttonBg: '#0F98DD',
  buttonHover: '#0C7FB8',
};

type LogoSlotKey = 'primaryLogo' | 'lightLogo' | 'darkLogo' | 'mobileLogo' | 'favicon' | 'preloaderLogo';

const LOGO_SLOTS: Array<{ key: LogoSlotKey; label: string; help: string; slot: string }> = [
  { key: 'primaryLogo', label: 'Primary Website Logo', help: 'Official transparent PNG/SVG logo used across the site.', slot: 'primary' },
  { key: 'lightLogo', label: 'Light-Background Logo', help: 'Shown on white/light surfaces.', slot: 'light' },
  { key: 'darkLogo', label: 'Dark-Background Logo', help: 'Optional light-ink logo for dark navy headers/footers.', slot: 'dark' },
  { key: 'mobileLogo', label: 'Mobile Logo', help: 'Compact or responsive logo displayed on phones.', slot: 'mobile' },
  { key: 'favicon', label: 'Website Favicon', help: 'Browser tab icon (PNG, SVG, or ICO).', slot: 'favicon' },
  { key: 'preloaderLogo', label: 'Preloader Logo', help: 'Displayed in the initial loading animation.', slot: 'preloader' },
];

const COLOUR_FIELDS: Array<{ key: keyof WebsiteBranding['brandColours']; label: string }> = [
  { key: 'primaryBlue', label: 'Primary Blue (Logo Bright Blue)' },
  { key: 'secondaryNavy', label: 'Secondary Navy (Logo Dark Navy)' },
  { key: 'accentYellow', label: 'Accent Yellow (Bulb & Rocket)' },
  { key: 'accentOrange', label: 'Accent Orange (Rocket Flame)' },
  { key: 'mainBg', label: 'Main Background' },
  { key: 'sectionBg', label: 'Section Background' },
  { key: 'textColor', label: 'Body Text Colour' },
  { key: 'buttonBg', label: 'Button Background' },
  { key: 'buttonHover', label: 'Button Hover Colour' },
];

export function BrandingSettingsPanel({
  draftBranding,
  setDraftBranding,
  draftSettings,
  setDraftSettings,
  authFetch,
  onSaveBranding,
  onSaveSettings,
  flash,
  busy,
}: {
  draftBranding: WebsiteBranding;
  setDraftBranding: React.Dispatch<React.SetStateAction<WebsiteBranding | null>>;
  draftSettings: SiteSettings;
  setDraftSettings: React.Dispatch<React.SetStateAction<SiteSettings | null>>;
  authFetch: (url: string, init?: RequestInit) => Promise<Response>;
  onSaveBranding: () => Promise<void>;
  onSaveSettings: () => Promise<void>;
  flash: (type: 'ok' | 'err', text: string) => void;
  busy: boolean;
}) {
  const [subTab, setSubTab] = useState<'logos' | 'colours' | 'preloader' | 'header_footer'>('logos');
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [previewPreloader, setPreviewPreloader] = useState(false);

  const inputCls =
    'h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#0F98DD] focus:outline-none';
  const primaryBtn =
    'inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[#0B214D] px-4 text-xs font-semibold text-white hover:bg-[#0F98DD] disabled:opacity-60 cursor-pointer whitespace-nowrap';
  const accentBtn =
    'inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[#FDA608] px-4 text-xs font-semibold text-[#0B214D] hover:bg-[#FFC906] disabled:opacity-60 cursor-pointer whitespace-nowrap';

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>, key: LogoSlotKey, slot: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      flash('err', 'Image must be 3 MB or smaller.');
      e.target.value = '';
      return;
    }
    setUploadingSlot(key);
    try {
      const reader = new FileReader();
      const base64 = await new Promise<string>((resolve, reject) => {
        reader.onload = () => {
          const result = String(reader.result || '');
          resolve(result.includes(',') ? result.split(',')[1] : result);
        };
        reader.onerror = () => reject(new Error('Could not read file.'));
        reader.readAsDataURL(file);
      });
      const res = await authFetch('/api/admin/branding/upload', {
        method: 'POST',
        body: JSON.stringify({
          originalName: file.name,
          mimeType: file.type,
          data: base64,
          slot,
          altText: draftBranding.logoAltText || 'Finraja logo',
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error || 'Upload failed.');
      setDraftBranding((prev) => (prev ? { ...prev, [key]: json.url } : prev));
      flash('ok', `Uploaded "${file.name}". Click Save & Publish Branding to apply it live.`);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Logo upload failed.');
    } finally {
      setUploadingSlot(null);
      e.target.value = '';
    }
  };

  const c = draftBranding.brandColours;

  return (
    <div className="space-y-5">
      {previewPreloader && (
        <FinrajaPreloader
          branding={draftBranding}
          previewMode
          onClosePreview={() => setPreviewPreloader(false)}
        />
      )}

      {/* Sub-navigation & Publish bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'logos', label: 'Logos & Favicon' },
            { id: 'colours', label: 'Brand Colours' },
            { id: 'preloader', label: 'Preloader' },
            { id: 'header_footer', label: 'Header & Footer' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubTab(item.id as typeof subTab)}
              className={`h-8 rounded-lg px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                subTab === item.id
                  ? 'bg-[#0B214D] text-white'
                  : 'bg-[#F4F7FB] text-slate-700 hover:bg-[#EBF6FC] hover:text-[#0B214D]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button type="button" onClick={() => void onSaveBranding()} disabled={busy} className={accentBtn}>
          {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
          Save &amp; Publish Branding
        </button>
      </div>

      {/* 1. LOGOS & FAVICON */}
      {subTab === 'logos' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-sm font-semibold text-[#0B214D]">Logo Alt Text &amp; Default Dimensions</h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Alternative Text</label>
                <input
                  className={inputCls}
                  value={draftBranding.logoAltText}
                  onChange={(e) => setDraftBranding((p) => (p ? { ...p, logoAltText: e.target.value } : p))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Header Logo Width ({draftBranding.headerLogoWidth}px)
                </label>
                <input
                  type="range"
                  min={100}
                  max={280}
                  value={draftBranding.headerLogoWidth}
                  onChange={(e) => setDraftBranding((p) => (p ? { ...p, headerLogoWidth: Number(e.target.value) } : p))}
                  className="mt-2 w-full accent-[#0F98DD]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Footer Logo Width ({draftBranding.footerLogoWidth}px)
                </label>
                <input
                  type="range"
                  min={100}
                  max={280}
                  value={draftBranding.footerLogoWidth}
                  onChange={(e) => setDraftBranding((p) => (p ? { ...p, footerLogoWidth: Number(e.target.value) } : p))}
                  className="mt-2 w-full accent-[#0F98DD]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {LOGO_SLOTS.map(({ key, label, help, slot }) => {
              const url = draftBranding[key];
              const isUploading = uploadingSlot === key;
              return (
                <div key={key} className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-[#0B214D]">{label}</h4>
                      <p className="mt-0.5 text-xs text-slate-500">{help}</p>
                    </div>
                  </div>

                  <div
                    className={`mt-3 flex h-24 items-center justify-center rounded-lg border border-dashed border-slate-300 p-3 ${
                      key === 'darkLogo' ? 'bg-[#0B214D]' : 'bg-[#F4F7FB]'
                    }`}
                  >
                    {url ? (
                      <img
                        src={url}
                        alt={label}
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <span className={`text-xs ${key === 'darkLogo' ? 'text-slate-300' : 'text-slate-400'}`}>
                        No image uploaded (falls back to primary logo)
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <label className={primaryBtn}>
                      {isUploading ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Upload className="h-3.5 w-3.5" />
                      )}
                      <span>{url ? 'Replace' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/svg+xml,image/x-icon"
                        onChange={(e) => void handleUpload(e, key, slot)}
                        className="hidden"
                      />
                    </label>
                    {url && key !== 'primaryLogo' && (
                      <button
                        type="button"
                        onClick={() => setDraftBranding((p) => (p ? { ...p, [key]: '' } : p))}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 px-3 text-xs text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    )}
                    <span className="truncate font-mono text-[10px] text-slate-400 max-w-[200px]">
                      {url || '—'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. BRAND COLOURS */}
      {subTab === 'colours' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4 text-[#0F98DD]" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#0B214D]">Official Brand Colour Tokens</h3>
                  <p className="text-xs text-slate-500">Extracted directly from Finraja_logo-2-1024x310.png. Changes sync live to CSS variables.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDraftBranding((p) => (p ? { ...p, brandColours: { ...OFFICIAL_COLOURS } } : p))}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-[#0B214D] hover:bg-[#F4F7FB] cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Reset to Official Logo Colours
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {COLOUR_FIELDS.map(({ key, label }) => (
                <div key={key} className="rounded-lg border border-slate-200 bg-[#F4F7FB] p-3">
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{label}</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={c[key]}
                      onChange={(e) =>
                        setDraftBranding((p) =>
                          p ? { ...p, brandColours: { ...p.brandColours, [key]: e.target.value.toUpperCase() } } : p,
                        )
                      }
                      className="h-9 w-11 shrink-0 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
                    />
                    <input
                      className={`${inputCls} font-mono uppercase`}
                      value={c[key]}
                      maxLength={7}
                      onChange={(e) =>
                        setDraftBranding((p) =>
                          p ? { ...p, brandColours: { ...p.brandColours, [key]: e.target.value } } : p,
                        )
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Live palette preview card */}
            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
              <div
                className="h-1.5 w-full"
                style={{
                  background: `linear-gradient(90deg, ${c.secondaryNavy}, ${c.primaryBlue}, ${c.accentYellow}, ${c.accentOrange})`,
                }}
              />
              <div className="p-5" style={{ backgroundColor: c.mainBg, color: c.textColor }}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <FinrajaLogo branding={draftBranding} height={38} />
                    <div>
                      <p className="font-display text-sm font-bold" style={{ color: c.secondaryNavy }}>
                        Live Brand Palette Preview
                      </p>
                      <p className="text-xs opacity-75">Preview of headings, surfaces, and primary button styling.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
                      style={{ backgroundColor: c.buttonBg }}
                    >
                      Primary Button
                    </span>
                    <span
                      className="rounded-lg px-4 py-2 text-xs font-semibold"
                      style={{ backgroundColor: c.accentOrange, color: c.secondaryNavy }}
                    >
                      Accent CTA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. PRELOADER */}
      {subTab === 'preloader' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#0B214D]">Branded Website Preloader</h3>
              <p className="text-xs text-slate-500">Shown once on initial load. Does not interrupt internal page navigation.</p>
            </div>
            <button
              type="button"
              onClick={() => setPreviewPreloader(true)}
              className={primaryBtn}
            >
              <Eye className="h-3.5 w-3.5" /> Preview Preloader
            </button>
          </div>

          <div className="flex flex-wrap gap-6 text-xs font-medium text-slate-700">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={draftBranding.preloaderEnabled}
                onChange={(e) => setDraftBranding((p) => (p ? { ...p, preloaderEnabled: e.target.checked } : p))}
              />
              Enable Initial Preloader
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={draftBranding.preloaderShowProgress}
                onChange={(e) => setDraftBranding((p) => (p ? { ...p, preloaderShowProgress: e.target.checked } : p))}
              />
              Show Animated Progress Bar
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Animation Style</label>
              <select
                className={inputCls}
                value={draftBranding.preloaderAnimation}
                onChange={(e) =>
                  setDraftBranding((p) =>
                    p ? { ...p, preloaderAnimation: e.target.value as PreloaderAnimation } : p,
                  )
                }
              >
                <option value="rocket_launch">Rocket Launch (Recommended)</option>
                <option value="pulse_glow">Subtle Pulse Glow</option>
                <option value="bar_sweep">Minimal Logo &amp; Progress Sweep</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Display Duration ({draftBranding.preloaderDuration}ms)
              </label>
              <input
                type="range"
                min={300}
                max={2500}
                step={100}
                value={draftBranding.preloaderDuration}
                onChange={(e) =>
                  setDraftBranding((p) => (p ? { ...p, preloaderDuration: Number(e.target.value) } : p))
                }
                className="mt-2 w-full accent-[#0F98DD]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Background Colour</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={draftBranding.preloaderBackground}
                  onChange={(e) =>
                    setDraftBranding((p) => (p ? { ...p, preloaderBackground: e.target.value.toUpperCase() } : p))
                  }
                  className="h-9 w-11 shrink-0 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
                />
                <input
                  className={`${inputCls} font-mono uppercase`}
                  value={draftBranding.preloaderBackground}
                  onChange={(e) =>
                    setDraftBranding((p) => (p ? { ...p, preloaderBackground: e.target.value } : p))
                  }
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. HEADER & FOOTER APPEARANCE */}
      {subTab === 'header_footer' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Header card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h3 className="font-display text-sm font-semibold text-[#0B214D] border-b border-slate-100 pb-3">
              Header Appearance
            </h3>
            <div className="flex flex-wrap gap-5 text-xs font-medium text-slate-700">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={draftBranding.headerSettings.showLogo}
                  onChange={(e) =>
                    setDraftBranding((p) =>
                      p ? { ...p, headerSettings: { ...p.headerSettings, showLogo: e.target.checked } } : p,
                    )
                  }
                />
                Show Header Logo
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={draftBranding.headerSettings.sticky}
                  onChange={(e) =>
                    setDraftBranding((p) =>
                      p ? { ...p, headerSettings: { ...p.headerSettings, sticky: e.target.checked } } : p,
                    )
                  }
                />
                Sticky Header
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Logo Version</label>
                <select
                  className={inputCls}
                  value={draftBranding.headerSettings.logoVariant}
                  onChange={(e) =>
                    setDraftBranding((p) =>
                      p
                        ? {
                            ...p,
                            headerSettings: {
                              ...p.headerSettings,
                              logoVariant: e.target.value as LogoVariantChoice,
                            },
                          }
                        : p,
                    )
                  }
                >
                  <option value="primary">Primary Logo</option>
                  <option value="light">Light-Background Logo</option>
                  <option value="dark">Dark-Background Logo</option>
                  <option value="mobile">Mobile Logo</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Height ({draftBranding.headerSettings.logoHeight}px)
                </label>
                <input
                  type="number"
                  min={28}
                  max={68}
                  className={inputCls}
                  value={draftBranding.headerSettings.logoHeight}
                  onChange={(e) =>
                    setDraftBranding((p) =>
                      p
                        ? {
                            ...p,
                            headerSettings: { ...p.headerSettings, logoHeight: Number(e.target.value) || 48 },
                          }
                        : p,
                    )
                  }
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Background Colour</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={draftBranding.headerSettings.bgColor}
                    onChange={(e) =>
                      setDraftBranding((p) =>
                        p
                          ? { ...p, headerSettings: { ...p.headerSettings, bgColor: e.target.value.toUpperCase() } }
                          : p,
                      )
                    }
                    className="h-9 w-10 cursor-pointer rounded border border-slate-300 p-0.5"
                  />
                  <input
                    className={`${inputCls} font-mono uppercase`}
                    value={draftBranding.headerSettings.bgColor}
                    onChange={(e) =>
                      setDraftBranding((p) =>
                        p ? { ...p, headerSettings: { ...p.headerSettings, bgColor: e.target.value } } : p,
                      )
                    }
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Nav Text Colour</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={draftBranding.headerSettings.textColor}
                    onChange={(e) =>
                      setDraftBranding((p) =>
                        p
                          ? { ...p, headerSettings: { ...p.headerSettings, textColor: e.target.value.toUpperCase() } }
                          : p,
                      )
                    }
                    className="h-9 w-10 cursor-pointer rounded border border-slate-300 p-0.5"
                  />
                  <input
                    className={`${inputCls} font-mono uppercase`}
                    value={draftBranding.headerSettings.textColor}
                    onChange={(e) =>
                      setDraftBranding((p) =>
                        p ? { ...p, headerSettings: { ...p.headerSettings, textColor: e.target.value } } : p,
                      )
                    }
                  />
                </div>
              </div>
            </div>
            <div
              className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3"
              style={{ backgroundColor: draftBranding.headerSettings.bgColor, color: draftBranding.headerSettings.textColor }}
            >
              {draftBranding.headerSettings.showLogo ? (
                <FinrajaLogo
                  branding={draftBranding}
                  variant={draftBranding.headerSettings.logoVariant}
                  height={Math.min(40, draftBranding.headerSettings.logoHeight)}
                />
              ) : (
                <span className="font-display font-bold">{draftSettings.logoText}</span>
              )}
              <span className="text-xs font-semibold">Home · Services · Schemes</span>
            </div>
          </div>

          {/* Footer card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h3 className="font-display text-sm font-semibold text-[#0B214D] border-b border-slate-100 pb-3">
              Footer Appearance
            </h3>
            <div className="flex flex-wrap gap-5 text-xs font-medium text-slate-700">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={draftBranding.footerSettings.showLogo}
                  onChange={(e) =>
                    setDraftBranding((p) =>
                      p ? { ...p, footerSettings: { ...p.footerSettings, showLogo: e.target.checked } } : p,
                    )
                  }
                />
                Show Footer Logo
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={draftBranding.footerSettings.showLogoSurface}
                  onChange={(e) =>
                    setDraftBranding((p) =>
                      p ? { ...p, footerSettings: { ...p.footerSettings, showLogoSurface: e.target.checked } } : p,
                    )
                  }
                />
                White Surface Behind Logo
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Logo Version</label>
                <select
                  className={inputCls}
                  value={draftBranding.footerSettings.logoVariant}
                  onChange={(e) =>
                    setDraftBranding((p) =>
                      p
                        ? {
                            ...p,
                            footerSettings: {
                              ...p.footerSettings,
                              logoVariant: e.target.value as LogoVariantChoice,
                            },
                          }
                        : p,
                    )
                  }
                >
                  <option value="primary">Primary Logo</option>
                  <option value="light">Light-Background Logo</option>
                  <option value="dark">Dark-Background Logo</option>
                  <option value="mobile">Mobile Logo</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Height ({draftBranding.footerSettings.logoHeight}px)
                </label>
                <input
                  type="number"
                  min={28}
                  max={72}
                  className={inputCls}
                  value={draftBranding.footerSettings.logoHeight}
                  onChange={(e) =>
                    setDraftBranding((p) =>
                      p
                        ? {
                            ...p,
                            footerSettings: { ...p.footerSettings, logoHeight: Number(e.target.value) || 48 },
                          }
                        : p,
                    )
                  }
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Background Colour</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={draftBranding.footerSettings.bgColor}
                    onChange={(e) =>
                      setDraftBranding((p) =>
                        p
                          ? { ...p, footerSettings: { ...p.footerSettings, bgColor: e.target.value.toUpperCase() } }
                          : p,
                      )
                    }
                    className="h-9 w-10 cursor-pointer rounded border border-slate-300 p-0.5"
                  />
                  <input
                    className={`${inputCls} font-mono uppercase`}
                    value={draftBranding.footerSettings.bgColor}
                    onChange={(e) =>
                      setDraftBranding((p) =>
                        p ? { ...p, footerSettings: { ...p.footerSettings, bgColor: e.target.value } } : p,
                      )
                    }
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Text Colour</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={draftBranding.footerSettings.textColor}
                    onChange={(e) =>
                      setDraftBranding((p) =>
                        p
                          ? { ...p, footerSettings: { ...p.footerSettings, textColor: e.target.value.toUpperCase() } }
                          : p,
                      )
                    }
                    className="h-9 w-10 cursor-pointer rounded border border-slate-300 p-0.5"
                  />
                  <input
                    className={`${inputCls} font-mono uppercase`}
                    value={draftBranding.footerSettings.textColor}
                    onChange={(e) =>
                      setDraftBranding((p) =>
                        p ? { ...p, footerSettings: { ...p.footerSettings, textColor: e.target.value } } : p,
                      )
                    }
                  />
                </div>
              </div>
            </div>
            <div
              className="flex items-center justify-between rounded-lg p-4"
              style={{ backgroundColor: draftBranding.footerSettings.bgColor, color: draftBranding.footerSettings.textColor }}
            >
              {draftBranding.footerSettings.showLogo ? (
                <FinrajaLogo
                  branding={draftBranding}
                  variant={draftBranding.footerSettings.logoVariant}
                  height={Math.min(40, draftBranding.footerSettings.logoHeight)}
                  showSurface={draftBranding.footerSettings.showLogoSurface && draftBranding.footerSettings.logoVariant !== 'dark'}
                />
              ) : (
                <span className="font-display font-bold text-white">{draftSettings.logoText}</span>
              )}
              <span className="text-[11px] opacity-80">{draftSettings.copyrightText}</span>
            </div>
          </div>

          {/* Quick sync to footer text & copyright */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <h3 className="font-display text-sm font-semibold text-[#0B214D]">Footer Copyright &amp; Summary</h3>
              <button type="button" onClick={() => void onSaveSettings()} disabled={busy} className={primaryBtn}>
                <Save className="h-3.5 w-3.5" /> Save Footer Copy
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Copyright Text</label>
                <input
                  className={inputCls}
                  value={draftSettings.copyrightText}
                  onChange={(e) => setDraftSettings((s) => (s ? { ...s, copyrightText: e.target.value } : s))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Footer Description</label>
                <input
                  className={inputCls}
                  value={draftSettings.footerSummary}
                  onChange={(e) => setDraftSettings((s) => (s ? { ...s, footerSummary: e.target.value } : s))}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
