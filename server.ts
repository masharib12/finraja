import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import {
  authRateLimit,
  claimInitialAdmin,
  getAdminAuthStatus,
  requireAdmin,
  signSessionToken,
  verifyAdminCredentials,
  verifySessionToken,
  type AuthedRequest,
} from './src/server/auth.ts';
import { cmsRepo, getContentVersion, getStorageMode, verifyMysqlConnection } from './src/server/repository.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Confined local uploads directory
const UPLOAD_DIR = path.resolve(__dirname, 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const ALLOWED_UPLOAD_MIMES: Record<string, string> = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/webp': '.webp',
  'image/svg+xml': '.svg',
  'image/x-icon': '.ico',
  'image/vnd.microsoft.icon': '.ico',
  'application/pdf': '.pdf',
};

const ALLOWED_IMAGE_MIMES: Record<string, string> = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/webp': '.webp',
  'image/svg+xml': '.svg',
  'image/x-icon': '.ico',
  'image/vnd.microsoft.icon': '.ico',
};

function sanitizeSvg(rawSvg: string): string | null {
  if (!/<svg[\s>]/i.test(rawSvg)) return null;
  let cleaned = rawSvg
    // Strip XML processing instructions / DOCTYPE / entities
    .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
    .replace(/<!ENTITY[\s\S]*?>/gi, '')
    .replace(/<\?xml-stylesheet[\s\S]*?\?>/gi, '')
    // Strip dangerous embedded elements
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/<object[\s\S]*?<\/object>/gi, '')
    .replace(/<embed[^>]*\/?>/gi, '')
    .replace(/<script[^>]*\/?>/gi, '')
    // Strip inline event handlers
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    // Strip javascript:/data: href or xlink:href URLs
    .replace(/\s(?:xlink:)?href\s*=\s*(?:"\s*(?:javascript:|data:|https?:)[^"]*"|'\s*(?:javascript:|data:|https?:)[^']*')/gi, '');
  if (/<script|javascript:|onerror=|onload=/i.test(cleaned)) {
    return null;
  }
  return cleaned;
}

function validateImageSignature(buffer: Buffer, mimeType: string): boolean {
  if (mimeType === 'image/png') {
    return buffer.length >= 8 && buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
  }
  if (mimeType === 'image/jpeg' || mimeType === 'image/jpg') {
    return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === 'image/webp') {
    return buffer.length >= 12 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP';
  }
  if (mimeType === 'image/x-icon' || mimeType === 'image/vnd.microsoft.icon') {
    return buffer.length >= 4 && buffer[0] === 0x00 && buffer[1] === 0x00 && buffer[2] === 0x01 && buffer[3] === 0x00;
  }
  if (mimeType === 'image/svg+xml') {
    return true;
  }
  if (mimeType === 'application/pdf') {
    return buffer.length >= 5 && buffer.toString('ascii', 0, 5) === '%PDF-';
  }
  return false;
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

// Basic security headers (compatible with AI Studio iframe embedding — NO X-Frame-Options!)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(express.json({ limit: '6mb' }));

// Attach version header so clients detect CMS updates immediately
app.use('/api', (_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.setHeader('X-Finraja-CMS-Version', String(getContentVersion()));
  next();
});

// Serve uploaded media safely with strict path confinement
app.get('/uploads/:fileName', (req, res) => {
  const safeName = path.basename(String(req.params.fileName || ''));
  const resolved = path.resolve(UPLOAD_DIR, safeName);
  if (!resolved.startsWith(UPLOAD_DIR + path.sep) || !fs.existsSync(resolved)) {
    res.status(404).json({ error: 'File not found.' });
    return;
  }
  if (safeName.toLowerCase().endsWith('.svg')) {
    res.setHeader('Content-Security-Policy', "sandbox; default-src 'none'; style-src 'unsafe-inline'");
  }
  res.sendFile(resolved);
});

// Helper: sanitize slugs
function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 140) || `item-${Date.now()}`;
}

function csvCell(value: unknown): string {
  const s = String(value ?? '').replace(/"/g, '""');
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
  return `"${safe}"`;
}

// ---------- Validation Schemas ----------
const enquirySchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(7).max(24),
  serviceOrScheme: z.string().trim().max(200).optional().default(''),
  industry: z.string().trim().max(120).optional().default(''),
  state: z.string().trim().max(120).optional().default(''),
  district: z.string().trim().max(120).optional().default(''),
  projectCost: z.string().trim().max(120).optional().default(''),
  unitSize: z.string().trim().max(60).optional().default(''),
  projectStage: z.string().trim().max(60).optional().default(''),
  message: z.string().trim().max(2000).optional().default(''),
  sourcePage: z.string().trim().max(120).optional().default('website'),
});

const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address.').max(160),
  sourcePage: z.string().trim().max(120).optional().default('footer'),
});

const authClaimSchema = z.object({
  email: z.string().trim().email().max(160),
  password: z.string().min(8, 'Password must be at least 8 characters.').max(128),
});

const authLoginSchema = z.object({
  email: z.string().trim().max(160).optional().default('office@finraja.com'),
  password: z.string().min(1).max(128),
});

// ---------- Public REST APIs ----------
app.get('/api/bootstrap', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json(cmsRepo.getBootstrap());
});

app.get('/api/version', (_req, res) => {
  res.json({ version: getContentVersion(), storageMode: getStorageMode() });
});

app.get('/api/settings', (_req, res) => {
  res.json({ data: cmsRepo.getSettings() });
});

app.get('/api/branding', (_req, res) => {
  res.json({ data: cmsRepo.getBranding() });
});

app.get('/api/homepage', (_req, res) => {
  res.json({ data: cmsRepo.getHomepage() });
});

app.get('/api/homepage-statistics', (_req, res) => {
  res.json({ data: cmsRepo.getHomepageStatistics(false) });
});

app.get('/api/menus', (_req, res) => {
  res.json({ data: cmsRepo.getMenus(false) });
});

app.get('/api/pages', (_req, res) => {
  res.json({ data: cmsRepo.getPages(false) });
});

app.get('/api/pages/:slug', (req, res) => {
  const page = cmsRepo.getPageBySlug(String(req.params.slug));
  if (!page || page.status !== 'published') {
    res.status(404).json({ error: 'Page not found.' });
    return;
  }
  res.json({ data: page });
});

app.get('/api/services', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  let items = cmsRepo.getServices(false);
  if (q) {
    items = items.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q),
    );
  }
  res.json({ data: items });
});

app.get('/api/service-categories', (_req, res) => {
  res.json({ data: cmsRepo.getServiceCategories(false) });
});

app.get('/api/scheme-categories', (_req, res) => {
  res.json({ data: cmsRepo.getSchemeCategories(false) });
});

app.get('/api/schemes', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  const level = String(req.query.level || '').trim();
  const category = String(req.query.category || '').trim();
  const stateFilter = String(req.query.state || '').trim().toLowerCase();

  let items = cmsRepo.getSchemes(false);
  if (q) {
    items = items.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.sector.toLowerCase().includes(q),
    );
  }
  if (level === 'Central' || level === 'State') {
    items = items.filter((s) => s.level === level);
  }
  if (category) {
    const cat = cmsRepo.getSchemeCategories().find((c) => c.slug === category || c.id === category);
    if (cat) items = items.filter((s) => s.categoryId === cat.id);
  }
  if (stateFilter) {
    items = items.filter((s) =>
      s.states.some((st) => st.toLowerCase() === 'all india' || st.toLowerCase() === stateFilter),
    );
  }
  res.json({ data: items });
});

app.get('/api/schemes/:slug', (req, res) => {
  const scheme = cmsRepo.getSchemeBySlug(String(req.params.slug));
  if (!scheme) {
    res.status(404).json({ error: 'Scheme not found.' });
    return;
  }
  if (scheme.status !== 'published') {
    const isPreview = String(req.query.preview || '') === '1';
    const header = req.headers.authorization;
    const token = header && header.startsWith('Bearer ') ? header.slice('Bearer '.length).trim() : '';
    const admin = isPreview && token ? verifySessionToken(token) : null;
    if (!admin) {
      res.status(404).json({ error: 'Scheme not found.' });
      return;
    }
  }
  res.json({ data: scheme });
});

app.get('/api/state-schemes-banner', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({ data: cmsRepo.getStateSchemesBanner() });
});

app.get('/api/states', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const q = String(req.query.q || '').trim().toLowerCase();
  const sector = String(req.query.sector || '').trim().toLowerCase();
  const unitSize = String(req.query.unitSize || '').trim().toLowerCase();

  const publishedStates = cmsRepo.getStates(false);
  const publishedSchemes = cmsRepo.getSchemes(false);
  const sectorSet = new Set<string>();
  publishedStates.forEach((s) => (s.sectors || []).forEach((sec) => sec.trim() && sectorSet.add(sec.trim())));
  publishedSchemes.forEach((sch) => sch.sector.trim() && sectorSet.add(sch.sector.trim()));
  const sectors = Array.from(sectorSet).sort((a, b) => a.localeCompare(b));

  let items = publishedStates;
  if (q) {
    items = items.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.keyPolicies.some((p) => p.toLowerCase().includes(q)),
    );
  }
  if (sector) {
    items = items.filter(
      (s) =>
        (s.sectors || []).some((sec) => sec.toLowerCase() === sector) ||
        publishedSchemes.some(
          (sch) =>
            sch.sector.toLowerCase() === sector &&
            sch.states.some((ss) => ss.toLowerCase() === s.name.toLowerCase()),
        ),
    );
  }
  if (unitSize) {
    items = items.filter((s) =>
      (s.unitSizes || []).some((sz) => sz.toLowerCase() === unitSize),
    );
  }
  res.json({
    data: items,
    total: items.length,
    totalPublished: publishedStates.length,
    sectors,
    banner: cmsRepo.getStateSchemesBanner(),
  });
});

app.get('/api/states/:slug', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const stateItem = cmsRepo.getStateBySlug(String(req.params.slug));
  if (!stateItem || !stateItem.isPublished) {
    res.status(404).json({ error: 'State not found.' });
    return;
  }
  const target = stateItem.name.trim().toLowerCase();
  const allPublished = cmsRepo.getSchemes(false);
  const stateSchemes = allPublished.filter(
    (s) =>
      s.showInStateDetail !== false &&
      s.states.some((st) => st.trim().toLowerCase() === target),
  );
  const centralSchemes = allPublished.filter(
    (s) =>
      !s.states.some((st) => st.trim().toLowerCase() === target) &&
      s.states.some((st) => st.trim().toLowerCase() === 'all india'),
  );
  res.json({ data: stateItem, schemes: stateSchemes, centralSchemes });
});

app.get('/api/blogs', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const q = String(req.query.q || '').trim().toLowerCase();
  const limitRaw = Number(req.query.limit || 0);
  const limit = Number.isFinite(limitRaw) && limitRaw > 0 ? Math.min(Math.floor(limitRaw), 100) : undefined;
  let items = cmsRepo.getBlogs(false);
  if (q) {
    items = items.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q),
    );
  }
  const total = items.length;
  if (limit) {
    items = items.slice(0, limit);
  }
  res.json({ data: items, total });
});

app.get('/api/blogs/:slug', (req, res) => {
  const blog = cmsRepo.getBlogBySlug(String(req.params.slug));
  const today = new Date().toISOString().slice(0, 10);
  if (!blog || blog.status !== 'published' || blog.publishedAt > today) {
    res.status(404).json({ error: 'Article not found.' });
    return;
  }
  res.json({ data: blog });
});

app.get('/api/case-studies', (_req, res) => {
  res.json({ data: cmsRepo.getCaseStudies(false) });
});

app.get('/api/testimonials', (_req, res) => {
  res.json({ data: cmsRepo.getTestimonials(false) });
});

app.get('/api/faqs', (_req, res) => {
  res.json({ data: cmsRepo.getFaqs(false) });
});

app.get('/api/calculators', (_req, res) => {
  res.json({ data: cmsRepo.getCalculators(false) });
});

app.get('/api/about', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    data: {
      aboutContent: cmsRepo.getAboutContent(),
      aboutSections: cmsRepo.getAboutSections(false),
      founders: cmsRepo.getFounders(false),
      clientLogos: cmsRepo.getClientLogos(false),
    },
  });
});

app.get('/api/founders', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({ data: cmsRepo.getFounders(false) });
});

app.get('/api/client-logos', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({ data: cmsRepo.getClientLogos(false) });
});

app.post('/api/enquiries', async (req, res) => {
  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid enquiry details.' });
    return;
  }
  try {
    const saved = await cmsRepo.createEnquiry(parsed.data);
    res.status(201).json({ data: saved, message: 'Enquiry received. Our Nagpur desk will contact you.' });
  } catch (err) {
    console.error('Failed to save enquiry:', err);
    res.status(500).json({ error: 'Could not submit enquiry. Please try again.' });
  }
});

app.post('/api/newsletter', async (req, res) => {
  const parsed = newsletterSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Please enter a valid email address.' });
    return;
  }
  try {
    const result = await cmsRepo.createNewsletterSubscriber(parsed.data.email, parsed.data.sourcePage);
    if (result.duplicate) {
      res.status(409).json({ error: 'This email is already subscribed to Finraja updates.' });
      return;
    }
    res.status(201).json({
      data: result.subscriber,
      message: 'Thank you for subscribing to Finraja updates.',
    });
  } catch (err) {
    console.error('Failed to save newsletter subscription:', err);
    res.status(500).json({ error: 'Could not complete subscription. Please try again.' });
  }
});

// ---------- Admin Auth Endpoints ----------
app.get('/api/admin/auth/status', (_req, res) => {
  res.json(getAdminAuthStatus());
});

app.post('/api/admin/auth/setup', authRateLimit, (req, res) => {
  const parsed = authClaimSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid setup input.' });
    return;
  }
  const principal = claimInitialAdmin(parsed.data.email, parsed.data.password);
  if (!principal) {
    res.status(409).json({ error: 'Admin account is already configured. Please sign in.' });
    return;
  }
  const token = signSessionToken(principal);
  res.status(201).json({ token, user: principal });
});

app.post('/api/admin/auth/login', authRateLimit, (req, res) => {
  const parsed = authLoginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }
  const principal = verifyAdminCredentials(parsed.data.email, parsed.data.password);
  if (!principal) {
    res.status(401).json({ error: 'Invalid administrator credentials.' });
    return;
  }
  const token = signSessionToken(principal);
  res.json({ token, user: principal });
});

app.get('/api/admin/auth/me', requireAdmin, (req: AuthedRequest, res) => {
  res.json({ user: req.admin });
});

// ---------- Protected Admin Dashboard & Audit Logs ----------
app.get('/api/admin/dashboard', requireAdmin, (_req, res) => {
  res.json({ data: cmsRepo.getDashboardStats() });
});

app.get('/api/admin/audit-logs', requireAdmin, (_req, res) => {
  res.json({ data: cmsRepo.getAuditLogs() });
});

// Full admin collection read (includes drafts & disabled items)
app.get('/api/admin/all', requireAdmin, async (_req, res) => {
  const newsletterSubscribers = await cmsRepo.getNewsletterSubscribers();
  res.json({
    version: getContentVersion(),
    storageMode: getStorageMode(),
    settings: cmsRepo.getSettings(),
    branding: cmsRepo.getBranding(),
    homepage: cmsRepo.getHomepage(),
    homepageStatistics: cmsRepo.getHomepageStatistics(true),
    menus: cmsRepo.getMenus(true),
    pages: cmsRepo.getPages(true),
    serviceCategories: cmsRepo.getServiceCategories(true),
    services: cmsRepo.getServices(true),
    schemeCategories: cmsRepo.getSchemeCategories(true),
    schemes: cmsRepo.getSchemes(true),
    states: cmsRepo.getStates(true),
    stateSchemesBanner: cmsRepo.getStateSchemesBanner(),
    blogs: cmsRepo.getBlogs(true),
    caseStudies: cmsRepo.getCaseStudies(true),
    testimonials: cmsRepo.getTestimonials(true),
    faqs: cmsRepo.getFaqs(true),
    calculators: cmsRepo.getCalculators(true),
    founders: cmsRepo.getFounders(true),
    aboutContent: cmsRepo.getAboutContent(),
    aboutSections: cmsRepo.getAboutSections(true),
    clientLogos: cmsRepo.getClientLogos(true),
    enquiries: cmsRepo.getEnquiries(),
    newsletterSubscribers,
    media: cmsRepo.getMedia(),
    auditLogs: cmsRepo.getAuditLogs(),
  });
});

// Settings & Homepage updates
app.put('/api/admin/settings', requireAdmin, async (req: AuthedRequest, res) => {
  const updated = await cmsRepo.updateSettings(req.body || {}, req.admin!.email);
  res.json({ data: updated, version: getContentVersion() });
});

const hexColorSchema = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Colours must be valid 6-digit hex codes.');
const safeAssetUrlSchema = z
  .string()
  .max(500)
  .refine(
    (v) => v === '' || v.startsWith('/') || v.startsWith('https://'),
    'Asset path must be a relative upload/asset URL or HTTPS URL.',
  );

const brandingUpdateSchema = z.object({
  primaryLogo: safeAssetUrlSchema.optional(),
  lightLogo: safeAssetUrlSchema.optional(),
  darkLogo: safeAssetUrlSchema.optional(),
  mobileLogo: safeAssetUrlSchema.optional(),
  favicon: safeAssetUrlSchema.optional(),
  logoAltText: z.string().trim().min(1).max(200).optional(),
  headerLogoWidth: z.number().int().min(80).max(320).optional(),
  footerLogoWidth: z.number().int().min(80).max(320).optional(),
  preloaderLogo: safeAssetUrlSchema.optional(),
  preloaderEnabled: z.boolean().optional(),
  preloaderBackground: hexColorSchema.optional(),
  preloaderAnimation: z.enum(['rocket_launch', 'pulse_glow', 'bar_sweep']).optional(),
  preloaderDuration: z.number().int().min(300).max(3000).optional(),
  preloaderShowProgress: z.boolean().optional(),
  headerSettings: z
    .object({
      showLogo: z.boolean(),
      logoVariant: z.enum(['primary', 'light', 'dark', 'mobile']),
      logoHeight: z.number().int().min(28).max(80),
      bgColor: hexColorSchema,
      textColor: hexColorSchema,
      sticky: z.boolean(),
    })
    .partial()
    .optional(),
  footerSettings: z
    .object({
      showLogo: z.boolean(),
      logoVariant: z.enum(['primary', 'light', 'dark', 'mobile']),
      logoHeight: z.number().int().min(28).max(90),
      bgColor: hexColorSchema,
      textColor: hexColorSchema,
      showLogoSurface: z.boolean(),
    })
    .partial()
    .optional(),
  brandColours: z
    .object({
      primaryBlue: hexColorSchema,
      secondaryNavy: hexColorSchema,
      accentYellow: hexColorSchema,
      accentOrange: hexColorSchema,
      mainBg: hexColorSchema,
      sectionBg: hexColorSchema,
      textColor: hexColorSchema,
      buttonBg: hexColorSchema,
      buttonHover: hexColorSchema,
    })
    .partial()
    .optional(),
});

app.get('/api/admin/branding', requireAdmin, (_req, res) => {
  res.json({ data: cmsRepo.getBranding() });
});

app.put('/api/admin/branding', requireAdmin, async (req: AuthedRequest, res) => {
  const parsed = brandingUpdateSchema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid branding settings.' });
    return;
  }
  try {
    const updated = await cmsRepo.updateBranding(
      parsed.data as Partial<import('./src/types/cms.ts').WebsiteBranding>,
      req.admin!.email,
    );
    res.json({ data: updated, version: getContentVersion() });
  } catch (err) {
    console.error('Failed to update branding:', err);
    res.status(500).json({ error: 'Could not save branding settings to database. Previous published settings retained.' });
  }
});

// Dedicated secure branding asset upload (PNG, JPG, JPEG, WebP, safe sanitized SVG, ICO)
app.post('/api/admin/branding/upload', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  const originalName = String(b.originalName || 'logo').slice(0, 120);
  const mimeType = String(b.mimeType || '').toLowerCase();
  const base64Data = String(b.data || '').replace(/^data:[^;]+;base64,/, '');
  const slot = slugify(String(b.slot || 'logo'));
  const altText = String(b.altText || 'Finraja logo').slice(0, 200);

  const ext = ALLOWED_IMAGE_MIMES[mimeType];
  if (!ext) {
    res.status(400).json({ error: 'Allowed branding image formats: PNG, JPG, JPEG, WebP, SVG, or ICO.' });
    return;
  }

  let buffer = Buffer.from(base64Data, 'base64');
  if (buffer.length === 0 || buffer.length > 3 * 1024 * 1024) {
    res.status(400).json({ error: 'Uploaded image must be between 1 byte and 3 MB.' });
    return;
  }

  if (mimeType === 'image/svg+xml') {
    const sanitized = sanitizeSvg(buffer.toString('utf8'));
    if (!sanitized) {
      res.status(400).json({ error: 'Invalid or unsafe SVG file rejected during sanitization.' });
      return;
    }
    buffer = Buffer.from(sanitized, 'utf8');
  } else if (!validateImageSignature(buffer, mimeType)) {
    res.status(400).json({ error: 'File contents do not match the declared image type.' });
    return;
  }

  const fileName = `brand-${slot}-${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
  const targetPath = path.resolve(UPLOAD_DIR, fileName);
  if (!targetPath.startsWith(UPLOAD_DIR + path.sep)) {
    res.status(400).json({ error: 'Invalid upload destination.' });
    return;
  }
  fs.writeFileSync(targetPath, buffer);
  const record = cmsRepo.addMedia(
    {
      fileName,
      originalName,
      mimeType,
      sizeBytes: buffer.length,
      folder: 'branding',
      url: `/uploads/${fileName}`,
      altText,
    },
    req.admin!.email,
  );
  res.status(201).json({ url: record.url, media: record });
});

const homepageStatSchema = z.object({
  id: z.string().min(1).max(64),
  statKey: z.string().min(1).max(64),
  value: z.string().max(60),
  label: z.string().trim().min(1).max(80),
  description: z.string().max(220),
  icon: z.string().min(1).max(40),
  isVerified: z.boolean(),
  isEnabled: z.boolean(),
  sortOrder: z.number().int().min(0).max(99),
  updatedAt: z.string().optional().default(''),
});

app.get('/api/admin/homepage-statistics', requireAdmin, (_req, res) => {
  res.json({ data: cmsRepo.getHomepageStatistics(true) });
});

app.put('/api/admin/homepage-statistics', requireAdmin, async (req: AuthedRequest, res) => {
  const parsed = z.array(homepageStatSchema).min(1).max(12).safeParse(req.body?.items ?? req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid statistics payload.' });
    return;
  }
  const updated = await cmsRepo.updateHomepageStatistics(parsed.data, req.admin!.email);
  res.json({ data: updated, version: getContentVersion() });
});

app.put('/api/admin/homepage-statistics/:id', requireAdmin, async (req: AuthedRequest, res) => {
  const parsed = homepageStatSchema.partial().safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid statistic fields.' });
    return;
  }
  const updated = await cmsRepo.updateHomepageStatistic(String(req.params.id), parsed.data, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Statistic card not found.' });
    return;
  }
  res.json({ data: updated, version: getContentVersion() });
});

app.post('/api/admin/homepage-statistics', requireAdmin, async (req: AuthedRequest, res) => {
  const createSchema = homepageStatSchema
    .omit({ id: true, updatedAt: true })
    .partial({ statKey: true, icon: true, isVerified: true, isEnabled: true, sortOrder: true });
  const parsed = createSchema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid statistic card details.' });
    return;
  }
  const created = await cmsRepo.createHomepageStatistic(
    {
      statKey: parsed.data.statKey || parsed.data.label,
      value: parsed.data.value,
      label: parsed.data.label,
      description: parsed.data.description,
      icon: parsed.data.icon || 'Landmark',
      isVerified: parsed.data.isVerified ?? parsed.data.value.trim().length > 0,
      isEnabled: parsed.data.isEnabled ?? true,
      sortOrder: parsed.data.sortOrder ?? cmsRepo.getHomepageStatistics(true).length + 1,
    },
    req.admin!.email,
  );
  res.status(201).json({ data: created, version: getContentVersion() });
});

app.delete('/api/admin/homepage-statistics/:id', requireAdmin, async (req: AuthedRequest, res) => {
  const deleted = await cmsRepo.deleteHomepageStatistic(String(req.params.id), req.admin!.email);
  if (!deleted) {
    res.status(404).json({ error: 'Statistic card not found.' });
    return;
  }
  res.json({ ok: true, version: getContentVersion() });
});

app.put('/api/admin/homepage', requireAdmin, async (req: AuthedRequest, res) => {
  try {
    const incomingSec = req.body?.testimonialsSection;
    if (incomingSec && typeof incomingSec.ctaUrl === 'string' && incomingSec.ctaUrl.trim()) {
      const candidate = incomingSec.ctaUrl.trim();
      const isHash = candidate.startsWith('#');
      const isRelative = candidate.startsWith('/') && !candidate.startsWith('//');
      let isHttp = false;
      if (!isHash && !isRelative) {
        try {
          const parsed = new URL(candidate);
          isHttp = parsed.protocol === 'https:' || parsed.protocol === 'http:';
        } catch {
          isHttp = false;
        }
      }
      if (!isHash && !isRelative && !isHttp) {
        res.status(400).json({ error: 'CTA URL must be a section anchor (#...), internal path (/...), or http/https link.' });
        return;
      }
    }
    const updated = await cmsRepo.updateHomepage(req.body || {}, req.admin!.email);
    res.json({ data: updated, version: getContentVersion() });
  } catch (err) {
    console.error('Failed to update homepage:', err);
    res.status(500).json({ error: 'Could not save homepage content.' });
  }
});

// Menus CRUD
app.post('/api/admin/menus', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (!b.label || !b.url) {
    res.status(400).json({ error: 'Menu label and URL are required.' });
    return;
  }
  const created = cmsRepo.createMenuItem(
    {
      parentId: b.parentId || null,
      label: String(b.label).trim().slice(0, 120),
      url: String(b.url).trim().slice(0, 300),
      description: String(b.description || '').slice(0, 220),
      icon: String(b.icon || '').slice(0, 60),
      columnGroup: String(b.columnGroup || '').slice(0, 100),
      isMegaMenu: Boolean(b.isMegaMenu),
      isFeatured: Boolean(b.isFeatured),
      showDesktop: b.showDesktop !== false,
      showMobile: b.showMobile !== false,
      isEnabled: b.isEnabled !== false,
      sortOrder: Number(b.sortOrder || 99),
    },
    req.admin!.email,
  );
  res.status(201).json({ data: created });
});

app.put('/api/admin/menus/:id', requireAdmin, (req: AuthedRequest, res) => {
  const updated = cmsRepo.updateMenuItem(String(req.params.id), req.body || {}, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Menu item not found.' });
    return;
  }
  res.json({ data: updated });
});

app.delete('/api/admin/menus/:id', requireAdmin, (req: AuthedRequest, res) => {
  if (!cmsRepo.deleteMenuItem(String(req.params.id), req.admin!.email)) {
    res.status(404).json({ error: 'Menu item not found.' });
    return;
  }
  res.json({ ok: true });
});

// Pages CRUD
app.post('/api/admin/pages', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (!b.title) {
    res.status(400).json({ error: 'Page title is required.' });
    return;
  }
  const created = cmsRepo.createPage(
    {
      slug: slugify(b.slug || b.title),
      title: String(b.title).trim().slice(0, 200),
      subtitle: String(b.subtitle || ''),
      content: String(b.content || ''),
      bannerImage: String(b.bannerImage || ''),
      template: String(b.template || 'standard'),
      status: b.status === 'draft' ? 'draft' : 'published',
      seoTitle: String(b.seoTitle || b.title),
      seoDescription: String(b.seoDescription || b.subtitle || ''),
      seoKeywords: String(b.seoKeywords || ''),
      sortOrder: Number(b.sortOrder || 99),
    },
    req.admin!.email,
  );
  res.status(201).json({ data: created });
});

app.put('/api/admin/pages/:id', requireAdmin, (req: AuthedRequest, res) => {
  const updated = cmsRepo.updatePage(String(req.params.id), req.body || {}, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Page not found.' });
    return;
  }
  res.json({ data: updated });
});

app.delete('/api/admin/pages/:id', requireAdmin, (req: AuthedRequest, res) => {
  if (!cmsRepo.deletePage(String(req.params.id), req.admin!.email)) {
    res.status(404).json({ error: 'Page not found.' });
    return;
  }
  res.json({ ok: true });
});

// Service Categories CRUD & Reorder
app.get('/api/admin/service-categories', requireAdmin, (_req, res) => {
  res.json({ data: cmsRepo.getServiceCategories(true) });
});

app.post('/api/admin/service-categories', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (!b.name || !String(b.name).trim()) {
    res.status(400).json({ error: 'Category name is required.' });
    return;
  }
  const created = await cmsRepo.createServiceCategory(
    {
      slug: slugify(String(b.slug || b.name)),
      name: String(b.name).trim().slice(0, 160),
      description: String(b.description || '').trim().slice(0, 600),
      subLabel: String(b.subLabel || '').trim().slice(0, 160),
      icon: String(b.icon || 'Briefcase').trim().slice(0, 64),
      isActive: b.isActive !== false,
      sortOrder: Number.isFinite(Number(b.sortOrder)) ? Number(b.sortOrder) : 99,
    },
    req.admin!.email,
  );
  res.status(201).json({ data: created, version: getContentVersion() });
});

app.put('/api/admin/service-categories/reorder', requireAdmin, async (req: AuthedRequest, res) => {
  const orderedIds = Array.isArray(req.body?.orderedIds)
    ? req.body.orderedIds.map(String)
    : null;
  if (!orderedIds || orderedIds.length === 0) {
    res.status(400).json({ error: 'orderedIds array is required.' });
    return;
  }
  const updated = await cmsRepo.reorderServiceCategories(orderedIds, req.admin!.email);
  res.json({ data: updated, version: getContentVersion() });
});

app.put('/api/admin/service-categories/:id', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  const patch = {
    ...b,
    ...(b.slug !== undefined ? { slug: slugify(String(b.slug || b.name || 'category')) } : {}),
  };
  const updated = await cmsRepo.updateServiceCategory(String(req.params.id), patch, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Service category not found.' });
    return;
  }
  res.json({ data: updated, version: getContentVersion() });
});

app.delete('/api/admin/service-categories/:id', requireAdmin, async (req: AuthedRequest, res) => {
  if (!(await cmsRepo.deleteServiceCategory(String(req.params.id), req.admin!.email))) {
    res.status(404).json({ error: 'Service category not found.' });
    return;
  }
  res.json({ ok: true, version: getContentVersion() });
});

// Services CRUD, Reorder & Icon/Banner Upload
app.post('/api/admin/services/upload', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  const originalName = String(b.originalName || 'service-asset').slice(0, 120);
  const mimeType = String(b.mimeType || '').toLowerCase();
  const base64Data = String(b.data || '').replace(/^data:[^;]+;base64,/, '');
  const slug = slugify(String(b.slug || 'service')).slice(0, 48) || 'service';
  const kind = b.kind === 'banner' ? 'banner' : 'icon';

  const allowedMimes: Record<string, string> = {
    'image/png': '.png',
    'image/jpeg': '.jpg',
    'image/jpg': '.jpg',
    'image/webp': '.webp',
  };
  const ext = allowedMimes[mimeType];
  if (!ext) {
    res.status(400).json({ error: 'Only PNG, JPG, JPEG, or WebP images are allowed.' });
    return;
  }
  const buffer = Buffer.from(base64Data, 'base64');
  if (buffer.length === 0 || buffer.length > 4 * 1024 * 1024) {
    res.status(400).json({ error: 'Image must be between 1 byte and 4 MB.' });
    return;
  }
  if (!validateImageSignature(buffer, mimeType)) {
    res.status(400).json({ error: 'Image contents do not match the declared file type.' });
    return;
  }
  const fileName = `service-${kind}-${slug}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
  const targetPath = path.resolve(UPLOAD_DIR, fileName);
  if (!targetPath.startsWith(UPLOAD_DIR + path.sep)) {
    res.status(400).json({ error: 'Invalid upload destination.' });
    return;
  }
  fs.writeFileSync(targetPath, buffer);
  const record = cmsRepo.addMedia(
    {
      fileName,
      originalName,
      mimeType,
      sizeBytes: buffer.length,
      folder: 'services',
      url: `/uploads/${fileName}`,
      altText: String(b.altText || `${slug} service ${kind}`).slice(0, 200),
    },
    req.admin!.email,
  );
  res.status(201).json({ url: record.url, media: record });
});

app.put('/api/admin/services/reorder', requireAdmin, async (req: AuthedRequest, res) => {
  const orderedIds = Array.isArray(req.body?.orderedIds)
    ? req.body.orderedIds.map(String)
    : null;
  if (!orderedIds || orderedIds.length === 0) {
    res.status(400).json({ error: 'orderedIds array is required.' });
    return;
  }
  const updated = await cmsRepo.reorderServices(orderedIds, req.admin!.email);
  res.json({ data: updated, version: getContentVersion() });
});

function sanitizeServiceSteps(input: unknown) {
  if (!Array.isArray(input)) return [];
  return input
    .map((step) => {
      const s = step as { title?: unknown; description?: unknown };
      return {
        title: String(s?.title || '').trim().slice(0, 160),
        description: String(s?.description || '').trim().slice(0, 600),
      };
    })
    .filter((s) => s.title.length > 0);
}

function sanitizeServiceFaqs(input: unknown) {
  if (!Array.isArray(input)) return [];
  return input
    .map((faq) => {
      const f = faq as { question?: unknown; answer?: unknown };
      return {
        question: String(f?.question || '').trim().slice(0, 300),
        answer: String(f?.answer || '').trim().slice(0, 1500),
      };
    })
    .filter((f) => f.question.length > 0 && f.answer.length > 0);
}

function sanitizeStringList(input: unknown) {
  if (!Array.isArray(input)) return [];
  return input.map((v) => String(v || '').trim()).filter(Boolean);
}

function sanitizeAlign(v: unknown): 'left' | 'center' | 'right' {
  return v === 'center' || v === 'right' ? v : 'left';
}

function sanitizeBulletStyle(v: unknown): 'disc' | 'decimal' | 'roman' {
  return v === 'decimal' || v === 'roman' ? v : 'disc';
}

function sanitizeSchemeCards(input: unknown) {
  if (!Array.isArray(input)) return [];
  return input
    .map((c) => {
      const cc = (c || {}) as Record<string, unknown>;
      return {
        title: String(cc.title || '').trim().slice(0, 220),
        description: String(cc.description || '').trim().slice(0, 700),
        icon: String(cc.icon || 'CheckCircle2').trim().slice(0, 64),
        bullets: sanitizeStringList(cc.bullets),
      };
    })
    .filter((c) => c.title);
}

function sanitizeSchemeTables(input: unknown) {
  if (!Array.isArray(input)) return [];
  return input
    .map((tb) => {
      const t = (tb || {}) as Record<string, unknown>;
      const columns = Array.isArray(t.columns)
        ? t.columns
            .map((col) => {
              const c = (col || {}) as Record<string, unknown>;
              return {
                label: String(c.label || '').trim().slice(0, 140),
                align: sanitizeAlign(c.align),
              };
            })
            .filter((c) => c.label)
        : [];
      const groupHeaders = Array.isArray(t.groupHeaders)
        ? t.groupHeaders
            .map((gh) => {
              const g = (gh || {}) as Record<string, unknown>;
              const colSpan = Number(g.colSpan);
              return {
                label: String(g.label || '').trim().slice(0, 140),
                colSpan: Number.isFinite(colSpan) && colSpan >= 1 ? Math.min(12, Math.round(colSpan)) : 1,
                align: sanitizeAlign(g.align),
              };
            })
            .filter((g) => g.label)
        : [];
      const rows = Array.isArray(t.rows)
        ? t.rows
            .map((r) => {
              const rr = (r || {}) as Record<string, unknown>;
              const cells = Array.isArray(rr.cells)
                ? rr.cells.map((cell) => String(cell ?? '').trim().slice(0, 260))
                : [];
              return {
                cells,
                ...(rr.isTotal === true ? { isTotal: true } : {}),
              };
            })
            .filter((r) => r.cells.length > 0 && r.cells.some(Boolean))
        : [];
      return {
        ...(String(t.title || '').trim() ? { title: String(t.title || '').trim().slice(0, 200) } : {}),
        ...(String(t.caption || '').trim() ? { caption: String(t.caption || '').trim().slice(0, 500) } : {}),
        ...(groupHeaders.length > 0 ? { groupHeaders } : {}),
        columns,
        rows,
      };
    })
    .filter((tb) => tb.columns.length > 0);
}

function sanitizeSchemeSubsections(input: unknown) {
  if (!Array.isArray(input)) return [];
  return input
    .map((sec) => {
      const s = (sec || {}) as Record<string, unknown>;
      const cards = sanitizeSchemeCards(s.cards);
      const bullets = sanitizeStringList(s.bullets);
      const tables = sanitizeSchemeTables(s.tables);
      return {
        ...(String(s.heading || '').trim() ? { heading: String(s.heading || '').trim().slice(0, 240) } : {}),
        ...(String(s.body || '').trim() ? { body: String(s.body || '').trim().slice(0, 2500) } : {}),
        ...(bullets.length > 0 ? { bullets } : {}),
        ...(s.bulletStyle ? { bulletStyle: sanitizeBulletStyle(s.bulletStyle) } : {}),
        ...(cards.length > 0 ? { cards } : {}),
        ...(tables.length > 0 ? { tables } : {}),
      };
    })
    .filter(
      (s) =>
        s.heading ||
        s.body ||
        (s.bullets && s.bullets.length > 0) ||
        (s.cards && s.cards.length > 0) ||
        (s.tables && s.tables.length > 0),
    );
}

function sanitizeSchemeSections(input: unknown) {
  if (!Array.isArray(input)) return [];
  return input
    .map((sec, sIdx) => {
      const s = (sec || {}) as Record<string, unknown>;
      const tabsRaw = Array.isArray(s.tabs) ? s.tabs : [];
      const tabs = tabsRaw
        .map((tab, tIdx) => {
          const t = (tab || {}) as Record<string, unknown>;
          const ctaButtonUrl = String(t.ctaButtonUrl || '').trim();
          const metrics = Array.isArray(t.metrics)
            ? t.metrics
                .map((m) => {
                  const mm = (m || {}) as Record<string, unknown>;
                  return {
                    label: String(mm.label || '').trim().slice(0, 180),
                    value: String(mm.value || '').trim().slice(0, 80),
                    cap: String(mm.cap || '').trim().slice(0, 180),
                    note: String(mm.note || '').trim().slice(0, 500),
                  };
                })
                .filter((m) => m.label || m.value)
            : [];
          const steps = Array.isArray(t.steps)
            ? t.steps
                .map((st, idx) => {
                  const ss = (st || {}) as Record<string, unknown>;
                  const pct = ss.percent !== undefined && ss.percent !== '' ? Number(ss.percent) : undefined;
                  return {
                    stepLabel: String(ss.stepLabel || `Step ${idx + 1}`).trim().slice(0, 60),
                    ...(pct !== undefined && Number.isFinite(pct) ? { percent: Math.min(100, Math.max(0, pct)) } : {}),
                    title: String(ss.title || '').trim().slice(0, 160),
                    description: String(ss.description || '').trim().slice(0, 400),
                  };
                })
                .filter((st) => st.title || st.description)
            : [];
          const cards = sanitizeSchemeCards(t.cards);
          const tables = sanitizeSchemeTables(t.tables);
          const secondarySections = sanitizeSchemeSubsections(t.secondarySections);
          const leadHeading = String(t.leadHeading || '').trim().slice(0, 240);
          const metricsHeading = String(t.metricsHeading || '').trim().slice(0, 200);
          return {
            id: String(t.id || `tab-${sIdx + 1}-${tIdx + 1}`).trim().slice(0, 80),
            title: String(t.title || `Tab ${tIdx + 1}`).trim().slice(0, 140),
            isEnabled: t.isEnabled !== false,
            sortOrder: Number.isFinite(Number(t.sortOrder)) ? Number(t.sortOrder) : tIdx + 1,
            ...(leadHeading ? { leadHeading } : {}),
            intro: String(t.intro || '').trim().slice(0, 2500),
            subheading: String(t.subheading || '').trim().slice(0, 240),
            bullets: sanitizeStringList(t.bullets),
            ...(t.bulletStyle ? { bulletStyle: sanitizeBulletStyle(t.bulletStyle) } : {}),
            secondarySubheading: String(t.secondarySubheading || '').trim().slice(0, 240),
            secondaryBullets: sanitizeStringList(t.secondaryBullets),
            ...(tables.length > 0 ? { tables } : {}),
            ...(metricsHeading ? { metricsHeading } : {}),
            metrics,
            steps,
            cards,
            ...(secondarySections.length > 0 ? { secondarySections } : {}),
            note: String(t.note || '').trim().slice(0, 1000),
            ctaHeading: String(t.ctaHeading || '').trim().slice(0, 200),
            ctaDescription: String(t.ctaDescription || '').trim().slice(0, 600),
            ctaButtonLabel: String(t.ctaButtonLabel || '').trim().slice(0, 120),
            ctaButtonUrl: ctaButtonUrl && isSafeHttpOrRelativeUrl(ctaButtonUrl) ? ctaButtonUrl : '#service-enquiry',
          };
        })
        .filter((t) => t.title.length > 0);
      const image = String(s.image || '').trim();
      const statusLabel = String(s.statusLabel || '').trim().slice(0, 80);
      const adminWarning = String(s.adminWarning || '').trim().slice(0, 800);
      const tabLayout: 'horizontal' | 'vertical' = s.tabLayout === 'vertical' ? 'vertical' : 'horizontal';
      return {
        id: String(s.id || `scheme-${sIdx + 1}`).trim().slice(0, 80),
        numberLabel: String(s.numberLabel || `Scheme ${String(sIdx + 1).padStart(2, '0')}`).trim().slice(0, 60),
        title: String(s.title || '').trim().slice(0, 260),
        shortIntro: String(s.shortIntro || '').trim().slice(0, 600),
        icon: String(s.icon || 'Landmark').trim().slice(0, 64),
        image: image && isSafeProfileUrl(image) ? image : '',
        ...(statusLabel ? { statusLabel } : {}),
        ...(adminWarning ? { adminWarning } : {}),
        tabLayout,
        isEnabled: s.isEnabled !== false,
        sortOrder: Number.isFinite(Number(s.sortOrder)) ? Number(s.sortOrder) : sIdx + 1,
        tabs,
      };
    })
    .filter((s) => s.title.length > 0);
}

function sanitizeEnquirySection(input: unknown) {
  if (!input || typeof input !== 'object') return undefined;
  const e = input as Record<string, unknown>;
  const heading = String(e.heading || '').trim().slice(0, 240);
  if (!heading) return undefined;
  const buttonUrl = String(e.buttonUrl || '#service-enquiry').trim();
  return {
    heading,
    description: String(e.description || '').trim().slice(0, 800),
    buttonLabel: String(e.buttonLabel || 'Get Expert Consultation').trim().slice(0, 120),
    buttonUrl: buttonUrl && isSafeHttpOrRelativeUrl(buttonUrl) ? buttonUrl : '#service-enquiry',
  };
}

app.post('/api/admin/services', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (!b.title || !String(b.title).trim()) {
    res.status(400).json({ error: 'Service title is required.' });
    return;
  }
  const dest = String(b.destinationUrl || '').trim();
  if (dest && !isSafeHttpOrRelativeUrl(dest)) {
    res.status(400).json({ error: 'Destination URL must start with https://, http://, /, or #.' });
    return;
  }
  const ctaUrl = String(b.ctaUrl || '').trim();
  if (ctaUrl && !isSafeHttpOrRelativeUrl(ctaUrl)) {
    res.status(400).json({ error: 'CTA URL must start with https://, http://, /, or #.' });
    return;
  }
  const iconImage = String(b.iconImage || '').trim();
  if (iconImage && !isSafeProfileUrl(iconImage)) {
    res.status(400).json({ error: 'Icon image must be a relative upload path or HTTPS URL.' });
    return;
  }
  const bannerImage = String(b.bannerImage || '').trim();
  if (bannerImage && !isSafeProfileUrl(bannerImage)) {
    res.status(400).json({ error: 'Banner image must be a relative upload path or HTTPS URL.' });
    return;
  }
  const slug = slugify(String(b.slug || b.title));
  const created = await cmsRepo.createService(
    {
      categoryId: String(b.categoryId || '').trim(),
      slug,
      destinationUrl: dest || `/services/${slug}`,
      category: String(b.category || 'Subsidy & Government Incentives').trim(),
      subGroup: String(b.subGroup || '').trim().slice(0, 160),
      title: String(b.title).trim().slice(0, 200),
      pageHeading: String(b.pageHeading || '').trim().slice(0, 255),
      shortDescription: String(b.shortDescription || '').trim().slice(0, 500),
      detailedContent: String(b.detailedContent || b.overview || '').trim(),
      overview: String(b.overview || b.detailedContent || '').trim(),
      icon: String(b.icon || 'Landmark').trim().slice(0, 64),
      iconImage,
      bannerImage,
      deliverables: sanitizeStringList(b.deliverables ?? b.whatWeProvide),
      whatWeProvide: sanitizeStringList(b.whatWeProvide ?? b.deliverables),
      whoCanBenefit: sanitizeStringList(b.whoCanBenefit),
      keyBenefits: sanitizeStringList(b.keyBenefits),
      processSteps: sanitizeServiceSteps(b.processSteps),
      requiredDocuments: sanitizeStringList(b.requiredDocuments),
      faqs: sanitizeServiceFaqs(b.faqs),
      schemeSections: sanitizeSchemeSections(b.schemeSections),
      pageTags: sanitizeStringList(b.pageTags),
      enquirySection: sanitizeEnquirySection(b.enquirySection),
      ctaLabel: String(b.ctaLabel || 'Schedule Consultation').trim().slice(0, 120),
      ctaUrl: ctaUrl || '/contact',
      isFeatured: Boolean(b.isFeatured),
      needsContentReview: b.needsContentReview !== undefined ? Boolean(b.needsContentReview) : true,
      seoTitle: String(b.seoTitle || b.title).trim().slice(0, 255),
      seoDescription: String(b.seoDescription || b.shortDescription || '').trim(),
      seoKeywords: String(b.seoKeywords || '').trim().slice(0, 500),
      isActive: b.isActive !== false,
      sortOrder: Number.isFinite(Number(b.sortOrder)) ? Number(b.sortOrder) : 99,
    },
    req.admin!.email,
  );
  res.status(201).json({ data: created, version: getContentVersion() });
});

app.put('/api/admin/services/:id', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (typeof b.destinationUrl === 'string' && b.destinationUrl.trim() && !isSafeHttpOrRelativeUrl(b.destinationUrl.trim())) {
    res.status(400).json({ error: 'Destination URL must start with https://, http://, /, or #.' });
    return;
  }
  if (typeof b.ctaUrl === 'string' && b.ctaUrl.trim() && !isSafeHttpOrRelativeUrl(b.ctaUrl.trim())) {
    res.status(400).json({ error: 'CTA URL must start with https://, http://, /, or #.' });
    return;
  }
  if (typeof b.iconImage === 'string' && b.iconImage.trim() && !isSafeProfileUrl(b.iconImage.trim())) {
    res.status(400).json({ error: 'Icon image must be a relative upload path or HTTPS URL.' });
    return;
  }
  if (typeof b.bannerImage === 'string' && b.bannerImage.trim() && !isSafeProfileUrl(b.bannerImage.trim())) {
    res.status(400).json({ error: 'Banner image must be a relative upload path or HTTPS URL.' });
    return;
  }
  const patch: Record<string, unknown> = { ...b };
  if (b.slug !== undefined) patch.slug = slugify(String(b.slug || b.title || 'service'));
  if (b.deliverables !== undefined) patch.deliverables = sanitizeStringList(b.deliverables);
  if (b.whatWeProvide !== undefined) patch.whatWeProvide = sanitizeStringList(b.whatWeProvide);
  if (b.whoCanBenefit !== undefined) patch.whoCanBenefit = sanitizeStringList(b.whoCanBenefit);
  if (b.keyBenefits !== undefined) patch.keyBenefits = sanitizeStringList(b.keyBenefits);
  if (b.requiredDocuments !== undefined) patch.requiredDocuments = sanitizeStringList(b.requiredDocuments);
  if (b.processSteps !== undefined) patch.processSteps = sanitizeServiceSteps(b.processSteps);
  if (b.faqs !== undefined) patch.faqs = sanitizeServiceFaqs(b.faqs);
  if (b.schemeSections !== undefined) patch.schemeSections = sanitizeSchemeSections(b.schemeSections);
  if (b.pageTags !== undefined) patch.pageTags = sanitizeStringList(b.pageTags);
  if (b.enquirySection !== undefined) patch.enquirySection = sanitizeEnquirySection(b.enquirySection);
  if (b.overview !== undefined && b.detailedContent === undefined) {
    patch.detailedContent = String(b.overview);
  }
  const updated = await cmsRepo.updateService(String(req.params.id), patch, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Service not found.' });
    return;
  }
  res.json({ data: updated, version: getContentVersion() });
});

app.delete('/api/admin/services/:id', requireAdmin, async (req: AuthedRequest, res) => {
  if (!(await cmsRepo.deleteService(String(req.params.id), req.admin!.email))) {
    res.status(404).json({ error: 'Service not found.' });
    return;
  }
  res.json({ ok: true, version: getContentVersion() });
});

// Scheme Categories CRUD, reorder & validated image upload
app.get('/api/admin/scheme-categories', requireAdmin, (_req, res) => {
  res.json({ data: cmsRepo.getSchemeCategories(true) });
});

app.post('/api/admin/scheme-categories/upload', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  const originalName = String(b.originalName || 'category-image').slice(0, 120);
  const mimeType = String(b.mimeType || '').toLowerCase();
  const base64Data = String(b.data || '').replace(/^data:[^;]+;base64,/, '');
  const catSlug = slugify(String(b.slug || 'category'));
  const altText = String(b.altText || `${catSlug} category image`).slice(0, 200);

  const ext = ALLOWED_IMAGE_MIMES[mimeType];
  if (!ext || ext === '.ico') {
    res.status(400).json({ error: 'Allowed image formats: PNG, JPG, JPEG, WebP, or SVG.' });
    return;
  }
  let buffer = Buffer.from(base64Data, 'base64');
  if (buffer.length === 0 || buffer.length > 5 * 1024 * 1024) {
    res.status(400).json({ error: 'Image must be between 1 byte and 5 MB.' });
    return;
  }
  if (mimeType === 'image/svg+xml') {
    const sanitized = sanitizeSvg(buffer.toString('utf8'));
    if (!sanitized) {
      res.status(400).json({ error: 'Unsafe SVG rejected during sanitization.' });
      return;
    }
    buffer = Buffer.from(sanitized, 'utf8');
  } else if (!validateImageSignature(buffer, mimeType)) {
    res.status(400).json({ error: 'Image contents do not match the declared file type.' });
    return;
  }
  const fileName = `scheme-cat-${catSlug}-${Date.now()}-${crypto.randomBytes(5).toString('hex')}${ext}`;
  const targetPath = path.resolve(UPLOAD_DIR, fileName);
  if (!targetPath.startsWith(UPLOAD_DIR + path.sep)) {
    res.status(400).json({ error: 'Invalid upload destination.' });
    return;
  }
  fs.writeFileSync(targetPath, buffer);
  const record = cmsRepo.addMedia(
    {
      fileName,
      originalName,
      mimeType,
      sizeBytes: buffer.length,
      folder: 'scheme-categories',
      url: `/uploads/${fileName}`,
      altText,
    },
    req.admin!.email,
  );
  res.status(201).json({ url: record.url, media: record });
});

app.put('/api/admin/scheme-categories/reorder', requireAdmin, async (req: AuthedRequest, res) => {
  const orderedIds = Array.isArray(req.body?.orderedIds)
    ? req.body.orderedIds.map(String)
    : null;
  if (!orderedIds || orderedIds.length === 0) {
    res.status(400).json({ error: 'orderedIds array is required.' });
    return;
  }
  const updated = await cmsRepo.reorderSchemeCategories(orderedIds, req.admin!.email);
  res.json({ data: updated, version: getContentVersion() });
});

app.post('/api/admin/scheme-categories', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  const name = String(b.name || b.category_name || '').trim();
  if (!name) {
    res.status(400).json({ error: 'Category name is required.' });
    return;
  }
  const image = String(b.image || '').trim();
  if (image && !image.startsWith('/') && !image.startsWith('https://')) {
    res.status(400).json({ error: 'Image must be a relative upload/asset path or HTTPS URL.' });
    return;
  }
  const isActive = b.status ? b.status === 'active' : b.isActive !== false;
  const created = await cmsRepo.createSchemeCategory(
    {
      slug: slugify(b.slug || name),
      name: name.slice(0, 180),
      description: String(b.description || '').trim().slice(0, 500),
      highlightBenefit: String(b.highlightBenefit || '').trim().slice(0, 200),
      image,
      icon: String(b.icon || 'Briefcase').trim().slice(0, 64),
      isActive,
      status: isActive ? 'active' : 'inactive',
      sortOrder: Number.isFinite(Number(b.sortOrder ?? b.display_order))
        ? Number(b.sortOrder ?? b.display_order)
        : cmsRepo.getSchemeCategories(true).length + 1,
    },
    req.admin!.email,
  );
  res.status(201).json({ data: created, version: getContentVersion() });
});

app.put('/api/admin/scheme-categories/:id', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (b.image !== undefined && typeof b.image === 'string') {
    const img = b.image.trim();
    if (img && !img.startsWith('/') && !img.startsWith('https://')) {
      res.status(400).json({ error: 'Image must be a relative upload/asset path or HTTPS URL.' });
      return;
    }
  }
  const patch: Partial<import('./src/types/cms.ts').SchemeCategory> = {
    ...(b.name !== undefined || b.category_name !== undefined
      ? { name: String(b.name ?? b.category_name).trim().slice(0, 180) }
      : {}),
    ...(b.slug !== undefined ? { slug: slugify(String(b.slug)) } : {}),
    ...(b.description !== undefined ? { description: String(b.description).trim().slice(0, 500) } : {}),
    ...(b.highlightBenefit !== undefined
      ? { highlightBenefit: String(b.highlightBenefit).trim().slice(0, 200) }
      : {}),
    ...(b.image !== undefined ? { image: String(b.image).trim() } : {}),
    ...(b.icon !== undefined ? { icon: String(b.icon).trim().slice(0, 64) } : {}),
    ...(b.isActive !== undefined ? { isActive: Boolean(b.isActive) } : {}),
    ...(b.status === 'active' || b.status === 'inactive' ? { status: b.status } : {}),
    ...(b.sortOrder !== undefined || b.display_order !== undefined
      ? { sortOrder: Number(b.sortOrder ?? b.display_order) }
      : {}),
  };
  const updated = await cmsRepo.updateSchemeCategory(String(req.params.id), patch, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Scheme category not found.' });
    return;
  }
  res.json({ data: updated, version: getContentVersion() });
});

app.delete('/api/admin/scheme-categories/:id', requireAdmin, async (req: AuthedRequest, res) => {
  if (!(await cmsRepo.deleteSchemeCategory(String(req.params.id), req.admin!.email))) {
    res.status(404).json({ error: 'Scheme category not found.' });
    return;
  }
  res.json({ ok: true, version: getContentVersion() });
});

// Schemes CRUD
app.post('/api/admin/schemes', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (!b.title) {
    res.status(400).json({ error: 'Scheme title is required.' });
    return;
  }
  const extUrl = String(b.externalUrl || '').trim();
  if (extUrl && !extUrl.startsWith('https://') && !extUrl.startsWith('http://') && !extUrl.startsWith('/')) {
    res.status(400).json({ error: 'Destination URL must start with https://, http://, or /.' });
    return;
  }
  const iconUrl = String(b.iconUrl || '').trim();
  if (iconUrl && !iconUrl.startsWith('https://') && !iconUrl.startsWith('/')) {
    res.status(400).json({ error: 'Icon URL must be a relative upload/asset path or HTTPS URL.' });
    return;
  }
  const featuredImage = String(b.featuredImage || '').trim();
  if (featuredImage && !featuredImage.startsWith('https://') && !featuredImage.startsWith('/')) {
    res.status(400).json({ error: 'Featured image must be a relative upload/asset path or HTTPS URL.' });
    return;
  }
  const created = await cmsRepo.createScheme(
    {
      slug: slugify(b.slug || b.title),
      title: String(b.title).trim().slice(0, 240),
      level: b.level === 'State' ? 'State' : 'Central',
      categoryId: String(b.categoryId || 'cat-state'),
      sector: String(b.sector || 'Manufacturing & MSME'),
      states: Array.isArray(b.states) ? b.states.map(String) : ['All India'],
      unitSizes: Array.isArray(b.unitSizes) ? b.unitSizes.map(String) : undefined,
      summary: String(b.summary || ''),
      introduction: String(b.introduction || b.summary || ''),
      benefitHeadline: String(b.benefitHeadline || 'Refer notification'),
      maxAssistance: String(b.maxAssistance || 'As per guidelines'),
      whoCanApplyShort: String(b.whoCanApplyShort || 'Eligible enterprises'),
      validityDate: String(b.validityDate || 'Check active window'),
      benefitTiers: Array.isArray(b.benefitTiers) ? b.benefitTiers : [],
      eligibility: Array.isArray(b.eligibility) ? b.eligibility.map(String) : [],
      requiredDocuments: Array.isArray(b.requiredDocuments) ? b.requiredDocuments.map(String) : [],
      applicationSteps: Array.isArray(b.applicationSteps) ? b.applicationSteps.map(String) : [],
      faqs: Array.isArray(b.faqs)
        ? b.faqs
            .filter((f: { question?: string; answer?: string }) => f && String(f.question || '').trim())
            .map((f: { question?: string; answer?: string }) => ({
              question: String(f.question || '').trim(),
              answer: String(f.answer || '').trim(),
            }))
        : [],
      workedExample: String(b.workedExample || ''),
      officialNotificationUrl: String(b.officialNotificationUrl || ''),
      externalUrl: '',
      featuredImage,
      iconUrl,
      sortOrder: Number.isFinite(Number(b.sortOrder)) ? Number(b.sortOrder) : 100,
      showInStateDetail: b.showInStateDetail !== false,
      downloadChecklistUrl: String(b.downloadChecklistUrl || ''),
      reviewedBy: String(b.reviewedBy || 'Finraja Advisory Desk'),
      isFeatured: Boolean(b.isFeatured),
      status: b.status === 'draft' ? 'draft' : 'published',
      seoTitle: String(b.seoTitle || b.title),
      seoDescription: String(b.seoDescription || b.summary || ''),
    },
    req.admin!.email,
  );
  res.status(201).json({ data: created });
});

app.put('/api/admin/schemes/:id', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (b.externalUrl && typeof b.externalUrl === 'string') {
    const u = b.externalUrl.trim();
    if (u && !u.startsWith('https://') && !u.startsWith('http://') && !u.startsWith('/')) {
      res.status(400).json({ error: 'Destination URL must start with https://, http://, or /.' });
      return;
    }
  }
  if (b.iconUrl && typeof b.iconUrl === 'string') {
    const u = b.iconUrl.trim();
    if (u && !u.startsWith('https://') && !u.startsWith('/')) {
      res.status(400).json({ error: 'Icon URL must be a relative path or HTTPS URL.' });
      return;
    }
  }
  if (b.featuredImage && typeof b.featuredImage === 'string') {
    const u = b.featuredImage.trim();
    if (u && !u.startsWith('https://') && !u.startsWith('/')) {
      res.status(400).json({ error: 'Featured image must be a relative path or HTTPS URL.' });
      return;
    }
  }
  const patch = {
    ...b,
    slug: b.slug ? slugify(String(b.slug)) : undefined,
  };
  if (patch.slug === undefined) delete patch.slug;
  const updated = await cmsRepo.updateScheme(String(req.params.id), patch, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Scheme not found.' });
    return;
  }
  res.json({ data: updated });
});

app.delete('/api/admin/schemes/:id', requireAdmin, async (req: AuthedRequest, res) => {
  if (!(await cmsRepo.deleteScheme(String(req.params.id), req.admin!.email))) {
    res.status(404).json({ error: 'Scheme not found.' });
    return;
  }
  res.json({ ok: true });
});

// State Schemes Hero Banner update
app.put('/api/admin/state-schemes-banner', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  const bg = b.backgroundImage !== undefined ? String(b.backgroundImage).trim() : undefined;
  if (bg && !bg.startsWith('/') && !bg.startsWith('https://')) {
    res.status(400).json({ error: 'Banner background image must be a relative upload/asset path or HTTPS URL.' });
    return;
  }
  const updated = await cmsRepo.updateStateSchemesBanner(
    {
      heading: b.heading !== undefined ? String(b.heading) : undefined,
      subtitle: b.subtitle !== undefined ? String(b.subtitle) : undefined,
      backgroundImage: bg,
      imagePosition: b.imagePosition === 'top' || b.imagePosition === 'bottom' || b.imagePosition === 'center' ? b.imagePosition : undefined,
      isEnabled: b.isEnabled !== undefined ? Boolean(b.isEnabled) : undefined,
    },
    req.admin!.email,
  );
  res.json({ data: updated, version: getContentVersion() });
});

// States CRUD + secure background image upload (states & hero banner)
app.post('/api/admin/states/upload', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  const originalName = String(b.originalName || 'state-bg').slice(0, 120);
  const mimeType = String(b.mimeType || '').toLowerCase();
  const base64Data = String(b.data || '').replace(/^data:[^;]+;base64,/, '');
  const kind = String(b.kind || 'state').toLowerCase() === 'banner' ? 'banner' : 'state';
  const stateSlug = slugify(String(b.stateSlug || (kind === 'banner' ? 'hero-banner' : 'state')));
  const altText = String(b.altText || `${stateSlug} background`).slice(0, 200);

  const ext = ALLOWED_IMAGE_MIMES[mimeType];
  if (!ext || ext === '.ico') {
    res.status(400).json({ error: 'Allowed image formats: PNG, JPG, JPEG, WebP, or SVG.' });
    return;
  }
  let buffer = Buffer.from(base64Data, 'base64');
  if (buffer.length === 0 || buffer.length > 5 * 1024 * 1024) {
    res.status(400).json({ error: 'Image must be between 1 byte and 5 MB.' });
    return;
  }
  if (mimeType === 'image/svg+xml') {
    const sanitized = sanitizeSvg(buffer.toString('utf8'));
    if (!sanitized) {
      res.status(400).json({ error: 'Unsafe SVG rejected during sanitization.' });
      return;
    }
    buffer = Buffer.from(sanitized, 'utf8');
  } else if (!validateImageSignature(buffer, mimeType)) {
    res.status(400).json({ error: 'Image content does not match declared file type.' });
    return;
  }
  const prefix = kind === 'banner' ? 'state-banner' : `state-${stateSlug}`;
  const fileName = `${prefix}-${Date.now()}-${crypto.randomBytes(5).toString('hex')}${ext}`;
  const targetPath = path.resolve(UPLOAD_DIR, fileName);
  if (!targetPath.startsWith(UPLOAD_DIR + path.sep)) {
    res.status(400).json({ error: 'Invalid upload destination.' });
    return;
  }
  fs.writeFileSync(targetPath, buffer);
  const record = cmsRepo.addMedia(
    {
      fileName,
      originalName,
      mimeType,
      sizeBytes: buffer.length,
      folder: kind === 'banner' ? 'banners' : 'states',
      url: `/uploads/${fileName}`,
      altText,
    },
    req.admin!.email,
  );
  res.status(201).json({ url: record.url, media: record });
});

app.post('/api/admin/states', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (!b.name) {
    res.status(400).json({ error: 'State name is required.' });
    return;
  }
  const bg = String(b.backgroundImage || '').trim();
  if (bg && !bg.startsWith('/') && !bg.startsWith('https://')) {
    res.status(400).json({ error: 'Background image must be a relative upload/asset path or HTTPS URL.' });
    return;
  }
  const icon = String(b.iconUrl || '').trim();
  if (icon && !icon.startsWith('/') && !icon.startsWith('https://')) {
    res.status(400).json({ error: 'State icon must be a relative upload/asset path or HTTPS URL.' });
    return;
  }
  const created = await cmsRepo.createState(
    {
      slug: slugify(b.slug || b.name),
      name: String(b.name).trim(),
      shortDescription: String(b.shortDescription || ''),
      backgroundImage: bg,
      iconUrl: icon,
      policySummary: String(b.policySummary || ''),
      keyPolicies: Array.isArray(b.keyPolicies) ? b.keyPolicies.map(String) : [],
      policyItems: Array.isArray(b.policyItems) ? b.policyItems : undefined,
      sectors: Array.isArray(b.sectors) ? b.sectors.map(String) : [],
      unitSizes: Array.isArray(b.unitSizes) ? b.unitSizes.map(String) : ['Micro', 'Small', 'Medium', 'Large'],
      isPublished: b.isPublished !== false,
      sortOrder: Number(b.sortOrder || 99),
    },
    req.admin!.email,
  );
  res.status(201).json({ data: created });
});

app.put('/api/admin/states/:id', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (b.backgroundImage && typeof b.backgroundImage === 'string' && !b.backgroundImage.startsWith('/') && !b.backgroundImage.startsWith('https://')) {
    res.status(400).json({ error: 'Background image must be a relative path or HTTPS URL.' });
    return;
  }
  if (b.iconUrl && typeof b.iconUrl === 'string' && !b.iconUrl.startsWith('/') && !b.iconUrl.startsWith('https://')) {
    res.status(400).json({ error: 'State icon must be a relative path or HTTPS URL.' });
    return;
  }
  const updated = await cmsRepo.updateState(String(req.params.id), b, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'State not found.' });
    return;
  }
  res.json({ data: updated });
});

app.delete('/api/admin/states/:id', requireAdmin, async (req: AuthedRequest, res) => {
  if (!(await cmsRepo.deleteState(String(req.params.id), req.admin!.email))) {
    res.status(404).json({ error: 'State not found.' });
    return;
  }
  res.json({ ok: true });
});

// Blogs CRUD & Featured Image Upload
app.post('/api/admin/blogs/upload', requireAdmin, (req: AuthedRequest, res) => {
  const { originalName, mimeType, data, slug, altText } = req.body || {};
  if (!mimeType || !data || typeof data !== 'string') {
    res.status(400).json({ error: 'Missing image payload.' });
    return;
  }
  const allowedExt: Record<string, string> = {
    'image/png': '.png',
    'image/jpeg': '.jpg',
    'image/webp': '.webp',
    'image/svg+xml': '.svg',
  };
  const ext = allowedExt[String(mimeType)];
  if (!ext) {
    res.status(400).json({ error: 'Only PNG, JPG, WebP, or SVG images are allowed.' });
    return;
  }
  const base64 = data.includes(',') ? data.split(',')[1] : data;
  const buffer = Buffer.from(base64, 'base64');
  if (buffer.length > 5 * 1024 * 1024) {
    res.status(413).json({ error: 'Featured image must be 5 MB or smaller.' });
    return;
  }
  const safeSlug = slugify(String(slug || originalName || 'article')).slice(0, 48);
  const fileName = `blog-${safeSlug}-${Date.now()}${ext}`;
  const filePath = path.join(UPLOAD_DIR, fileName);
  fs.writeFileSync(filePath, buffer);

  const record = cmsRepo.addMedia(
    {
      fileName,
      originalName: String(originalName || fileName),
      mimeType: String(mimeType),
      sizeBytes: buffer.length,
      folder: 'blogs',
      url: `/uploads/${fileName}`,
      altText: String(altText || 'Article featured image'),
    },
    req.admin!.email,
  );
  res.status(201).json({ url: record.url, media: record });
});

app.post('/api/admin/blogs', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (!b.title) {
    res.status(400).json({ error: 'Blog title is required.' });
    return;
  }
  const featuredImage = String(b.featuredImage || '').trim();
  if (featuredImage && !featuredImage.startsWith('/') && !featuredImage.startsWith('https://')) {
    res.status(400).json({ error: 'Featured image must be a relative upload/asset path or HTTPS URL.' });
    return;
  }
  const created = await cmsRepo.createBlog(
    {
      slug: slugify(b.slug || b.title),
      title: String(b.title).trim().slice(0, 240),
      excerpt: String(b.excerpt || ''),
      featuredImage,
      content: String(b.content || ''),
      category: String(b.category || 'Central Schemes'),
      tags: Array.isArray(b.tags) ? b.tags.map(String) : [],
      author: String(b.author || 'Finraja Advisory Desk'),
      publishedAt: String(b.publishedAt || new Date().toISOString().slice(0, 10)),
      status: b.status === 'draft' ? 'draft' : 'published',
      isTicker: Boolean(b.isTicker),
      seoTitle: String(b.seoTitle || b.title),
      seoDescription: String(b.seoDescription || b.excerpt || ''),
    },
    req.admin!.email,
  );
  res.status(201).json({ data: created });
});

app.put('/api/admin/blogs/:id', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (b.featuredImage && typeof b.featuredImage === 'string' && !b.featuredImage.startsWith('/') && !b.featuredImage.startsWith('https://')) {
    res.status(400).json({ error: 'Featured image must be a relative path or HTTPS URL.' });
    return;
  }
  const updated = await cmsRepo.updateBlog(String(req.params.id), b, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Blog post not found.' });
    return;
  }
  res.json({ data: updated });
});

app.delete('/api/admin/blogs/:id', requireAdmin, async (req: AuthedRequest, res) => {
  if (!(await cmsRepo.deleteBlog(String(req.params.id), req.admin!.email))) {
    res.status(404).json({ error: 'Blog post not found.' });
    return;
  }
  res.json({ ok: true });
});

// Case Studies CRUD
app.post('/api/admin/case-studies', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (!b.title) {
    res.status(400).json({ error: 'Case study title is required.' });
    return;
  }
  const created = cmsRepo.createCaseStudy(
    {
      slug: slugify(b.slug || b.title),
      title: String(b.title).trim().slice(0, 240),
      industry: String(b.industry || ''),
      location: String(b.location || ''),
      schemeName: String(b.schemeName || ''),
      projectCost: String(b.projectCost || ''),
      sanctionedAmount: String(b.sanctionedAmount || ''),
      timelineMonths: String(b.timelineMonths || ''),
      problem: String(b.problem || ''),
      finrajaContribution: String(b.finrajaContribution || ''),
      result: String(b.result || ''),
      clientQuote: String(b.clientQuote || ''),
      clientAttribution: String(b.clientAttribution || ''),
      stageReached: String(b.stageReached || 'Sanctioned'),
      consentVerified: Boolean(b.consentVerified),
      status: b.status === 'published' && b.consentVerified ? 'published' : 'draft',
      sortOrder: Number(b.sortOrder || 99),
    },
    req.admin!.email,
  );
  res.status(201).json({ data: created });
});

app.put('/api/admin/case-studies/:id', requireAdmin, (req: AuthedRequest, res) => {
  const updated = cmsRepo.updateCaseStudy(String(req.params.id), req.body || {}, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Case study not found.' });
    return;
  }
  res.json({ data: updated });
});

app.delete('/api/admin/case-studies/:id', requireAdmin, (req: AuthedRequest, res) => {
  if (!cmsRepo.deleteCaseStudy(String(req.params.id), req.admin!.email)) {
    res.status(404).json({ error: 'Case study not found.' });
    return;
  }
  res.json({ ok: true });
});

// Testimonials CRUD & Profile Photo Upload
const isSafeProfileUrl = (val: string): boolean => {
  if (!val) return true;
  if (val.startsWith('/') && !val.startsWith('//')) return true;
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

app.post('/api/admin/testimonials/upload', requireAdmin, (req: AuthedRequest, res) => {
  const { originalName, mimeType, data, authorName } = req.body || {};
  if (!mimeType || !data || typeof data !== 'string') {
    res.status(400).json({ error: 'Missing image payload.' });
    return;
  }
  const allowedExt: Record<string, string> = {
    'image/png': '.png',
    'image/jpeg': '.jpg',
    'image/webp': '.webp',
  };
  const ext = allowedExt[String(mimeType).toLowerCase()];
  if (!ext) {
    res.status(400).json({ error: 'Only PNG, JPG, or WebP profile photos are allowed.' });
    return;
  }
  const base64 = data.includes(',') ? data.split(',')[1] : data;
  const buffer = Buffer.from(base64, 'base64');
  if (buffer.length === 0 || buffer.length > 3 * 1024 * 1024) {
    res.status(413).json({ error: 'Profile photo must be between 1 byte and 3 MB.' });
    return;
  }
  const safeBase = slugify(String(authorName || originalName || 'client')).slice(0, 48) || 'client';
  const fileName = `testimonial-${safeBase}-${Date.now()}${ext}`;
  const baseDir = path.resolve(UPLOAD_DIR);
  const resolvedPath = path.resolve(baseDir, fileName);
  if (!resolvedPath.startsWith(baseDir + path.sep)) {
    res.status(400).json({ error: 'Invalid upload path.' });
    return;
  }
  fs.writeFileSync(resolvedPath, buffer);

  const record = cmsRepo.addMedia(
    {
      fileName,
      originalName: String(originalName || fileName).slice(0, 120),
      mimeType: String(mimeType).toLowerCase(),
      sizeBytes: buffer.length,
      folder: 'testimonials',
      url: `/uploads/${fileName}`,
      altText: String(authorName || 'Client profile photo').slice(0, 160),
    },
    req.admin!.email,
  );
  res.status(201).json({ url: record.url, media: record });
});

app.post('/api/admin/testimonials', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (!b.authorName || !b.quote) {
    res.status(400).json({ error: 'Author name and quote are required.' });
    return;
  }
  const profileImage = String(b.profileImage || '').trim().slice(0, 500);
  if (!isSafeProfileUrl(profileImage)) {
    res.status(400).json({ error: 'Profile photo must be a relative path or HTTPS URL.' });
    return;
  }
  const sourceUrl = String(b.sourceUrl || '').trim().slice(0, 500);
  if (!isSafeProfileUrl(sourceUrl)) {
    res.status(400).json({ error: 'Source URL must be a relative path or HTTPS URL.' });
    return;
  }
  const created = cmsRepo.createTestimonial(
    {
      authorName: String(b.authorName).trim().slice(0, 160),
      designation: String(b.designation || '').trim().slice(0, 160),
      company: String(b.company || '').trim().slice(0, 160),
      profileImage,
      quote: String(b.quote).trim().slice(0, 1200),
      rating: Math.min(5, Math.max(1, Number(b.rating || 5))),
      sourceUrl,
      isVerified: Boolean(b.isVerified),
      isFeatured: Boolean(b.isFeatured),
      isActive: b.isActive !== false,
      sortOrder: Number.isFinite(Number(b.sortOrder)) ? Number(b.sortOrder) : 99,
    },
    req.admin!.email,
  );
  res.status(201).json({ data: created });
});

app.put('/api/admin/testimonials/:id', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  const patch: Record<string, unknown> = {};
  if (typeof b.authorName === 'string') patch.authorName = b.authorName.trim().slice(0, 160);
  if (typeof b.designation === 'string') patch.designation = b.designation.trim().slice(0, 160);
  if (typeof b.company === 'string') patch.company = b.company.trim().slice(0, 160);
  if (typeof b.quote === 'string') patch.quote = b.quote.trim().slice(0, 1200);
  if (b.rating !== undefined) patch.rating = Math.min(5, Math.max(1, Number(b.rating || 5)));
  if (typeof b.isVerified === 'boolean') patch.isVerified = b.isVerified;
  if (typeof b.isFeatured === 'boolean') patch.isFeatured = b.isFeatured;
  if (typeof b.isActive === 'boolean') patch.isActive = b.isActive;
  if (b.sortOrder !== undefined && Number.isFinite(Number(b.sortOrder))) patch.sortOrder = Number(b.sortOrder);
  if (typeof b.profileImage === 'string') {
    const profileImage = b.profileImage.trim().slice(0, 500);
    if (!isSafeProfileUrl(profileImage)) {
      res.status(400).json({ error: 'Profile photo must be a relative path or HTTPS URL.' });
      return;
    }
    patch.profileImage = profileImage;
  }
  if (typeof b.sourceUrl === 'string') {
    const sourceUrl = b.sourceUrl.trim().slice(0, 500);
    if (!isSafeProfileUrl(sourceUrl)) {
      res.status(400).json({ error: 'Source URL must be a relative path or HTTPS URL.' });
      return;
    }
    patch.sourceUrl = sourceUrl;
  }
  const updated = cmsRepo.updateTestimonial(String(req.params.id), patch, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Testimonial not found.' });
    return;
  }
  res.json({ data: updated });
});

app.delete('/api/admin/testimonials/:id', requireAdmin, (req: AuthedRequest, res) => {
  if (!cmsRepo.deleteTestimonial(String(req.params.id), req.admin!.email)) {
    res.status(404).json({ error: 'Testimonial not found.' });
    return;
  }
  res.json({ ok: true });
});

// About Us Content, Founders & Client Logos CRUD + Secure Uploads
const isSafeHttpOrRelativeUrl = (val: string): boolean => {
  if (!val) return true;
  if (/^#[a-zA-Z0-9_-]+$/.test(val)) return true;
  if (val.startsWith('/') && !val.startsWith('//')) return true;
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
};

app.put('/api/admin/about', requireAdmin, async (req: AuthedRequest, res) => {
  try {
    const updated = await cmsRepo.updateAboutContent(req.body || {}, req.admin!.email);
    res.json({ data: updated, version: getContentVersion() });
  } catch (err) {
    console.error('Failed to update about content:', err);
    res.status(500).json({ error: 'Could not save About Us content.' });
  }
});

app.post('/api/admin/about/upload', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  const originalName = String(b.originalName || 'about-image').slice(0, 120);
  const mimeType = String(b.mimeType || '').toLowerCase();
  const base64Data = String(b.data || '').replace(/^data:[^;]+;base64,/, '');
  const sectionKey = slugify(String(b.sectionKey || 'section')).slice(0, 48) || 'section';

  const allowedMimes: Record<string, string> = {
    'image/png': '.png',
    'image/jpeg': '.jpg',
    'image/jpg': '.jpg',
    'image/webp': '.webp',
  };
  const ext = allowedMimes[mimeType];
  if (!ext) {
    res.status(400).json({ error: 'Only PNG, JPG, JPEG, or WebP images are allowed.' });
    return;
  }
  const buffer = Buffer.from(base64Data, 'base64');
  if (buffer.length === 0 || buffer.length > 4 * 1024 * 1024) {
    res.status(400).json({ error: 'Image must be between 1 byte and 4 MB.' });
    return;
  }
  if (!validateImageSignature(buffer, mimeType)) {
    res.status(400).json({ error: 'Image contents do not match the declared file type.' });
    return;
  }
  const fileName = `about-${sectionKey}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
  const targetPath = path.resolve(UPLOAD_DIR, fileName);
  if (!targetPath.startsWith(UPLOAD_DIR + path.sep)) {
    res.status(400).json({ error: 'Invalid upload destination.' });
    return;
  }
  fs.writeFileSync(targetPath, buffer);
  const record = cmsRepo.addMedia(
    {
      fileName,
      originalName,
      mimeType,
      sizeBytes: buffer.length,
      folder: 'about',
      url: `/uploads/${fileName}`,
      altText: String(b.altText || `About Us ${sectionKey} image`).slice(0, 200),
    },
    req.admin!.email,
  );
  res.status(201).json({ url: record.url, media: record });
});

app.put('/api/admin/about-sections/:sectionKey', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (typeof b.image === 'string' && b.image.trim() && !isSafeProfileUrl(b.image.trim())) {
    res.status(400).json({ error: 'Section image must be a relative upload path or HTTPS URL.' });
    return;
  }
  if (typeof b.buttonUrl === 'string' && b.buttonUrl.trim() && !isSafeHttpOrRelativeUrl(b.buttonUrl.trim())) {
    res.status(400).json({ error: 'Button URL must start with https://, http://, or /.' });
    return;
  }
  if (typeof b.bgColor === 'string' && b.bgColor.trim() && !/^#[0-9a-fA-F]{6}$/.test(b.bgColor.trim())) {
    res.status(400).json({ error: 'Background color must be a valid 6-digit hex value (e.g. #0B214D).' });
    return;
  }
  const updated = await cmsRepo.updateAboutSection(String(req.params.sectionKey), b, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'About Us section not found.' });
    return;
  }
  res.json({ data: updated, version: getContentVersion() });
});

app.put('/api/admin/founders/reorder', requireAdmin, async (req: AuthedRequest, res) => {
  const orderedIds = Array.isArray(req.body?.orderedIds)
    ? req.body.orderedIds.map(String)
    : null;
  if (!orderedIds || orderedIds.length === 0) {
    res.status(400).json({ error: 'orderedIds array is required.' });
    return;
  }
  const updated = await cmsRepo.reorderFounders(orderedIds, req.admin!.email);
  res.json({ data: updated, version: getContentVersion() });
});

app.post('/api/admin/founders/upload', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  const originalName = String(b.originalName || 'founder-photo').slice(0, 120);
  const mimeType = String(b.mimeType || '').toLowerCase();
  const base64Data = String(b.data || '').replace(/^data:[^;]+;base64,/, '');
  const founderName = slugify(String(b.name || originalName || 'founder')).slice(0, 48) || 'founder';

  const allowedFounderMimes: Record<string, string> = {
    'image/png': '.png',
    'image/jpeg': '.jpg',
    'image/jpg': '.jpg',
    'image/webp': '.webp',
  };
  const ext = allowedFounderMimes[mimeType];
  if (!ext) {
    res.status(400).json({ error: 'Only PNG, JPG, JPEG, or WebP founder photographs are allowed.' });
    return;
  }
  const buffer = Buffer.from(base64Data, 'base64');
  if (buffer.length === 0 || buffer.length > 4 * 1024 * 1024) {
    res.status(400).json({ error: 'Founder photo must be between 1 byte and 4 MB.' });
    return;
  }
  if (!validateImageSignature(buffer, mimeType)) {
    res.status(400).json({ error: 'Image contents do not match the declared file type.' });
    return;
  }
  const fileName = `founder-${founderName}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
  const targetPath = path.resolve(UPLOAD_DIR, fileName);
  if (!targetPath.startsWith(UPLOAD_DIR + path.sep)) {
    res.status(400).json({ error: 'Invalid upload destination.' });
    return;
  }
  fs.writeFileSync(targetPath, buffer);
  const record = cmsRepo.addMedia(
    {
      fileName,
      originalName,
      mimeType,
      sizeBytes: buffer.length,
      folder: 'founders',
      url: `/uploads/${fileName}`,
      altText: String(b.altText || b.name || 'Founder photograph').slice(0, 200),
    },
    req.admin!.email,
  );
  res.status(201).json({ url: record.url, media: record });
});

app.put('/api/admin/founders/:id', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (typeof b.photoUrl === 'string' && !isSafeProfileUrl(b.photoUrl.trim())) {
    res.status(400).json({ error: 'Founder photo URL must be a relative upload path or HTTPS URL.' });
    return;
  }
  const updated = await cmsRepo.updateFounder(String(req.params.id), b, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Founder profile not found.' });
    return;
  }
  res.json({ data: updated, version: getContentVersion() });
});

app.get('/api/admin/client-logos', requireAdmin, (_req, res) => {
  res.json({ data: cmsRepo.getClientLogos(true) });
});

app.post('/api/admin/client-logos/upload', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  const originalName = String(b.originalName || 'client-logo').slice(0, 120);
  const mimeType = String(b.mimeType || '').toLowerCase();
  const base64Data = String(b.data || '').replace(/^data:[^;]+;base64,/, '');
  const companySlug = slugify(String(b.name || originalName || 'client')).slice(0, 48) || 'client';

  const ext = ALLOWED_IMAGE_MIMES[mimeType];
  if (!ext || ext === '.ico') {
    res.status(400).json({ error: 'Allowed client logo formats: PNG, JPG, JPEG, WebP, or SVG.' });
    return;
  }
  let buffer = Buffer.from(base64Data, 'base64');
  if (buffer.length === 0 || buffer.length > 3 * 1024 * 1024) {
    res.status(400).json({ error: 'Client logo must be between 1 byte and 3 MB.' });
    return;
  }
  if (mimeType === 'image/svg+xml') {
    const sanitized = sanitizeSvg(buffer.toString('utf8'));
    if (!sanitized) {
      res.status(400).json({ error: 'Invalid or unsafe SVG logo rejected during sanitization.' });
      return;
    }
    buffer = Buffer.from(sanitized, 'utf8');
  } else if (!validateImageSignature(buffer, mimeType)) {
    res.status(400).json({ error: 'Logo file contents do not match the declared image type.' });
    return;
  }
  const fileName = `client-${companySlug}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
  const targetPath = path.resolve(UPLOAD_DIR, fileName);
  if (!targetPath.startsWith(UPLOAD_DIR + path.sep)) {
    res.status(400).json({ error: 'Invalid upload destination.' });
    return;
  }
  fs.writeFileSync(targetPath, buffer);
  const record = cmsRepo.addMedia(
    {
      fileName,
      originalName,
      mimeType,
      sizeBytes: buffer.length,
      folder: 'clients',
      url: `/uploads/${fileName}`,
      altText: String(b.altText || b.name || 'Client logo').slice(0, 200),
    },
    req.admin!.email,
  );
  res.status(201).json({ url: record.url, media: record });
});

app.put('/api/admin/client-logos/reorder', requireAdmin, async (req: AuthedRequest, res) => {
  const orderedIds = Array.isArray(req.body?.orderedIds)
    ? req.body.orderedIds.map(String)
    : null;
  if (!orderedIds || orderedIds.length === 0) {
    res.status(400).json({ error: 'orderedIds array is required.' });
    return;
  }
  const updated = await cmsRepo.reorderClientLogos(orderedIds, req.admin!.email);
  res.json({ data: updated, version: getContentVersion() });
});

app.post('/api/admin/client-logos', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  const name = String(b.name || '').trim();
  const logoUrl = String(b.logoUrl || '').trim();
  if (!name) {
    res.status(400).json({ error: 'Client company name is required.' });
    return;
  }
  if (!logoUrl || !isSafeProfileUrl(logoUrl)) {
    res.status(400).json({ error: 'Please upload a valid client logo image or provide a relative/HTTPS logo URL.' });
    return;
  }
  const websiteUrl = String(b.websiteUrl || '').trim();
  if (websiteUrl && !isSafeHttpOrRelativeUrl(websiteUrl)) {
    res.status(400).json({ error: 'Client website URL must start with https://, http://, or /.' });
    return;
  }
  const created = await cmsRepo.createClientLogo(
    {
      name,
      logoUrl,
      websiteUrl,
      altText: String(b.altText || `${name} logo`).trim().slice(0, 255),
      isActive: b.isActive !== false,
      sortOrder: Number.isFinite(Number(b.sortOrder))
        ? Number(b.sortOrder)
        : cmsRepo.getClientLogos(true).length + 1,
    },
    req.admin!.email,
  );
  res.status(201).json({ data: created, version: getContentVersion() });
});

app.put('/api/admin/client-logos/:id', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (typeof b.logoUrl === 'string' && (!b.logoUrl.trim() || !isSafeProfileUrl(b.logoUrl.trim()))) {
    res.status(400).json({ error: 'Logo URL must be a relative upload path or HTTPS URL.' });
    return;
  }
  if (typeof b.websiteUrl === 'string' && b.websiteUrl.trim() && !isSafeHttpOrRelativeUrl(b.websiteUrl.trim())) {
    res.status(400).json({ error: 'Website URL must start with https://, http://, or /.' });
    return;
  }
  const updated = await cmsRepo.updateClientLogo(String(req.params.id), b, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Client logo not found.' });
    return;
  }
  res.json({ data: updated, version: getContentVersion() });
});

app.delete('/api/admin/client-logos/:id', requireAdmin, async (req: AuthedRequest, res) => {
  if (!(await cmsRepo.deleteClientLogo(String(req.params.id), req.admin!.email))) {
    res.status(404).json({ error: 'Client logo not found.' });
    return;
  }
  res.json({ ok: true, version: getContentVersion() });
});

// FAQs CRUD
app.post('/api/admin/faqs', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  if (!b.question || !b.answer) {
    res.status(400).json({ error: 'Question and answer are required.' });
    return;
  }
  const created = cmsRepo.createFaq(
    {
      question: String(b.question).trim(),
      answer: String(b.answer).trim(),
      category: String(b.category || 'General'),
      isActive: b.isActive !== false,
      sortOrder: Number(b.sortOrder || 99),
    },
    req.admin!.email,
  );
  res.status(201).json({ data: created });
});

app.put('/api/admin/faqs/:id', requireAdmin, (req: AuthedRequest, res) => {
  const updated = cmsRepo.updateFaq(String(req.params.id), req.body || {}, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'FAQ not found.' });
    return;
  }
  res.json({ data: updated });
});

app.delete('/api/admin/faqs/:id', requireAdmin, (req: AuthedRequest, res) => {
  if (!cmsRepo.deleteFaq(String(req.params.id), req.admin!.email)) {
    res.status(404).json({ error: 'FAQ not found.' });
    return;
  }
  res.json({ ok: true });
});

// Calculators update
app.put('/api/admin/calculators/:id', requireAdmin, (req: AuthedRequest, res) => {
  const updated = cmsRepo.updateCalculator(String(req.params.id), req.body || {}, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Calculator not found.' });
    return;
  }
  res.json({ data: updated });
});

// Enquiries management & CSV export
app.put('/api/admin/enquiries/:id', requireAdmin, async (req: AuthedRequest, res) => {
  const b = req.body || {};
  const allowedStatuses = new Set(['new', 'contacted', 'in_review', 'closed']);
  const patch: { status?: 'new' | 'contacted' | 'in_review' | 'closed'; internalNotes?: string } = {};
  if (typeof b.status === 'string' && allowedStatuses.has(b.status)) {
    patch.status = b.status as 'new' | 'contacted' | 'in_review' | 'closed';
  }
  if (typeof b.internalNotes === 'string') {
    patch.internalNotes = b.internalNotes.slice(0, 2000);
  }
  const updated = await cmsRepo.updateEnquiry(String(req.params.id), patch, req.admin!.email);
  if (!updated) {
    res.status(404).json({ error: 'Enquiry not found.' });
    return;
  }
  res.json({ data: updated });
});

app.get('/api/admin/enquiries/export', requireAdmin, (_req, res) => {
  const rows = cmsRepo.getEnquiries();
  const headers = ['ID', 'Name', 'Email', 'Phone', 'Service/Scheme', 'Industry', 'State', 'District', 'Project Cost', 'Unit Size', 'Stage', 'Status', 'Source', 'Created At', 'Message'];
  const lines = [
    headers.map(csvCell).join(','),
    ...rows.map((r) =>
      [
        r.id,
        r.fullName,
        r.email,
        r.phone,
        r.serviceOrScheme,
        r.industry,
        r.state,
        r.district,
        r.projectCost,
        r.unitSize,
        r.projectStage,
        r.status,
        r.sourcePage,
        r.createdAt,
        r.message,
      ]
        .map(csvCell)
        .join(','),
    ),
  ];
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="finraja-enquiries.csv"');
  res.send(lines.join('\n'));
});

// Newsletter subscribers management & CSV export
app.get('/api/admin/newsletter', requireAdmin, async (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.slice(0, 120) : '';
  const rows = await cmsRepo.getNewsletterSubscribers(q);
  res.json({ data: rows });
});

app.get('/api/admin/newsletter/export', requireAdmin, async (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.slice(0, 120) : '';
  const rows = await cmsRepo.getNewsletterSubscribers(q);
  const headers = ['ID', 'Email', 'Source Page', 'Status', 'Subscribed At'];
  const lines = [
    headers.map(csvCell).join(','),
    ...rows.map((r) => [r.id, r.email, r.sourcePage, r.status, r.subscribedAt].map(csvCell).join(',')),
  ];
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="finraja-newsletter-subscribers.csv"');
  res.send(lines.join('\n'));
});

app.delete('/api/admin/newsletter/:id', requireAdmin, async (req: AuthedRequest, res) => {
  const removed = await cmsRepo.deleteNewsletterSubscriber(String(req.params.id), req.admin!.email);
  if (!removed) {
    res.status(404).json({ error: 'Subscriber not found.' });
    return;
  }
  res.json({ deleted: true });
});

// Media upload (base64 JSON payload with strict MIME & 3MB limit)
app.post('/api/admin/media', requireAdmin, (req: AuthedRequest, res) => {
  const b = req.body || {};
  const originalName = String(b.originalName || 'upload').slice(0, 120);
  const mimeType = String(b.mimeType || '');
  const base64Data = String(b.data || '');
  const folder = slugify(String(b.folder || 'general'));
  const altText = String(b.altText || '').slice(0, 200);

  const ext = ALLOWED_UPLOAD_MIMES[mimeType.toLowerCase()];
  if (!ext) {
    res.status(400).json({ error: 'Only PNG, JPG, WEBP, SVG, ICO images and PDF documents are allowed.' });
    return;
  }
  let buffer = Buffer.from(base64Data.replace(/^data:[^;]+;base64,/, ''), 'base64');
  if (buffer.length === 0 || buffer.length > 3 * 1024 * 1024) {
    res.status(400).json({ error: 'File must be between 1 byte and 3 MB.' });
    return;
  }
  if (mimeType.toLowerCase() === 'image/svg+xml') {
    const sanitized = sanitizeSvg(buffer.toString('utf8'));
    if (!sanitized) {
      res.status(400).json({ error: 'Unsafe or invalid SVG rejected.' });
      return;
    }
    buffer = Buffer.from(sanitized, 'utf8');
  } else if (!validateImageSignature(buffer, mimeType.toLowerCase())) {
    res.status(400).json({ error: 'File content does not match declared MIME type.' });
    return;
  }
  const fileName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
  const targetPath = path.resolve(UPLOAD_DIR, fileName);
  if (!targetPath.startsWith(UPLOAD_DIR + path.sep)) {
    res.status(400).json({ error: 'Invalid file destination.' });
    return;
  }
  fs.writeFileSync(targetPath, buffer);
  const record = cmsRepo.addMedia(
    {
      fileName,
      originalName,
      mimeType,
      sizeBytes: buffer.length,
      folder,
      url: `/uploads/${fileName}`,
      altText,
    },
    req.admin!.email,
  );
  res.status(201).json({ data: record });
});

app.delete('/api/admin/media/:id', requireAdmin, (req: AuthedRequest, res) => {
  const removed = cmsRepo.deleteMedia(String(req.params.id), req.admin!.email);
  if (!removed) {
    res.status(404).json({ error: 'Media item not found.' });
    return;
  }
  const targetPath = path.resolve(UPLOAD_DIR, path.basename(removed.fileName));
  if (targetPath.startsWith(UPLOAD_DIR + path.sep) && fs.existsSync(targetPath)) {
    fs.unlinkSync(targetPath);
  }
  res.json({ ok: true });
});

// Unknown API routes return JSON 404
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// ---------- Vite Middleware (Dev) or Static Dist (Prod) ----------
async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  await verifyMysqlConnection();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Finraja CMS server running on http://localhost:${PORT} (storage: ${getStorageMode()})`);
  });
}

void startServer();
