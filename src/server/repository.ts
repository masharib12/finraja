import crypto from 'node:crypto';
import mysql from 'mysql2/promise';
import type {
  AboutPageContent,
  AboutUsSectionRecord,
  AdminDashboardStats,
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
  StateRecord,
  StateSchemesBanner,
  TestimonialRecord,
  WebsiteBranding,
} from '../types/cms.ts';
import {
  initialAboutContent,
  initialAboutSections,
  initialAuditLogs,
  initialBlogs,
  initialBranding,
  initialCalculators,
  initialCaseStudies,
  initialClientLogos,
  initialEnquiries,
  initialFaqs,
  initialFounders,
  initialHomepage,
  initialHomepageStatistics,
  initialMedia,
  initialMenus,
  initialPages,
  initialSchemeCategories,
  initialSchemes,
  initialServiceCategories,
  initialServices,
  initialSettings,
  initialStateSchemesBanner,
  initialStates,
  initialTestimonials,
} from './seedData.ts';

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function nowIso(): string {
  return new Date().toISOString();
}

export function createId(prefix: string): string {
  return `${prefix}-${crypto.randomBytes(5).toString('hex')}`;
}

interface CmsState {
  version: number;
  settings: SiteSettings;
  branding: WebsiteBranding;
  homepage: HomepageData;
  homepageStatistics: HomepageStatistic[];
  menus: MenuItem[];
  pages: PageRecord[];
  services: ServiceRecord[];
  serviceCategories: ServiceCategoryRecord[];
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

const state: CmsState = {
  version: 1,
  settings: clone(initialSettings),
  branding: clone(initialBranding),
  homepage: clone(initialHomepage),
  homepageStatistics: clone(initialHomepageStatistics),
  menus: clone(initialMenus),
  pages: clone(initialPages),
  services: clone(initialServices),
  serviceCategories: clone(initialServiceCategories),
  schemeCategories: clone(initialSchemeCategories),
  schemes: clone(initialSchemes),
  states: clone(initialStates),
  stateSchemesBanner: clone(initialStateSchemesBanner),
  blogs: clone(initialBlogs),
  caseStudies: clone(initialCaseStudies),
  testimonials: clone(initialTestimonials),
  faqs: clone(initialFaqs),
  calculators: clone(initialCalculators),
  founders: clone(initialFounders),
  aboutContent: clone(initialAboutContent),
  aboutSections: clone(initialAboutSections),
  clientLogos: clone(initialClientLogos),
  enquiries: clone(initialEnquiries),
  newsletterSubscribers: [],
  media: clone(initialMedia),
  auditLogs: clone(initialAuditLogs),
};

const MYSQL_CONNECT_ERROR_CODES = new Set([
  'ETIMEDOUT',
  'ECONNREFUSED',
  'ECONNRESET',
  'ENOTFOUND',
  'EHOSTUNREACH',
  'EPIPE',
  'PROTOCOL_CONNECTION_LOST',
  'ETIMEOUT',
]);

// Optional MySQL 8 connection pool when MYSQL_HOST is supplied in environment variables
let mysqlPool: mysql.Pool | null = null;
let storageMode: 'mysql8' | 'runtime_memory' = 'runtime_memory';
let mysqlFallbackLogged = false;

function isMysqlConnectionError(err: unknown): boolean {
  const code = (err as { code?: string; errno?: string | number } | null)?.code;
  const errno = (err as { errno?: string | number } | null)?.errno;
  return (
    (typeof code === 'string' && MYSQL_CONNECT_ERROR_CODES.has(code)) ||
    (typeof errno === 'string' && MYSQL_CONNECT_ERROR_CODES.has(errno))
  );
}

function fallbackToRuntimeMemory(err: unknown): void {
  const code = (err as { code?: string } | null)?.code || 'CONNECTION_ERROR';
  const deadPool = mysqlPool;
  mysqlPool = null;
  storageMode = 'runtime_memory';
  if (!mysqlFallbackLogged) {
    mysqlFallbackLogged = true;
    console.warn(`MySQL unavailable (${code}); using runtime memory fallback.`);
  }
  if (deadPool) {
    void deadPool.end().catch(() => {});
  }
}

if (process.env.MYSQL_HOST && process.env.MYSQL_USER && process.env.MYSQL_DATABASE) {
  try {
    mysqlPool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      port: Number(process.env.MYSQL_PORT || 3306),
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD || '',
      database: process.env.MYSQL_DATABASE,
      waitForConnections: true,
      connectionLimit: 10,
      connectTimeout: 4000,
      namedPlaceholders: false,
    });
    storageMode = 'mysql8';
  } catch (err) {
    fallbackToRuntimeMemory(err);
  }
}

export async function verifyMysqlConnection(): Promise<'mysql8' | 'runtime_memory'> {
  if (!mysqlPool) return storageMode;
  try {
    await mysqlPool.query('SELECT 1');
    storageMode = 'mysql8';
  } catch (err) {
    fallbackToRuntimeMemory(err);
  }
  return storageMode;
}

export function getStorageMode(): 'mysql8' | 'runtime_memory' {
  return storageMode;
}

export function getContentVersion(): number {
  return state.version;
}

function bumpVersion(): void {
  state.version += 1;
}

export function addAuditLog(actorEmail: string, action: string, resource: string, resourceId: string, summary: string): void {
  const entry: AuditLogRecord = {
    id: createId('aud'),
    actorEmail,
    action,
    resource,
    resourceId,
    summary,
    createdAt: nowIso(),
  };
  state.auditLogs.unshift(entry);
  if (state.auditLogs.length > 200) {
    state.auditLogs.length = 200;
  }
  if (mysqlPool) {
    void mysqlPool
      .execute(
        'INSERT INTO audit_logs (id, actor_email, action, resource, resource_id, summary) VALUES (?, ?, ?, ?, ?, ?)',
        [entry.id, entry.actorEmail, entry.action, entry.resource, entry.resourceId, entry.summary],
      )
      .catch((err) => {
        if (isMysqlConnectionError(err)) {
          fallbackToRuntimeMemory(err);
          return;
        }
        console.error('MySQL audit log write skipped:', err);
      });
  }
}

// Helper for optional MySQL 8 mirroring using parameterized queries
async function mirrorSettingsToMysql(settings: SiteSettings): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(
    'INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)',
    ['site_settings', JSON.stringify(settings)],
  );
}

async function mirrorBrandingToMysql(branding: WebsiteBranding): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(
    `INSERT INTO website_branding (
      id, primary_logo, light_logo, dark_logo, mobile_logo, favicon,
      logo_alt_text, header_logo_width, footer_logo_width,
      preloader_logo, preloader_enabled, preloader_background,
      preloader_animation, preloader_duration,
      header_settings, footer_settings, brand_colours, is_active
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      primary_logo = VALUES(primary_logo),
      light_logo = VALUES(light_logo),
      dark_logo = VALUES(dark_logo),
      mobile_logo = VALUES(mobile_logo),
      favicon = VALUES(favicon),
      logo_alt_text = VALUES(logo_alt_text),
      header_logo_width = VALUES(header_logo_width),
      footer_logo_width = VALUES(footer_logo_width),
      preloader_logo = VALUES(preloader_logo),
      preloader_enabled = VALUES(preloader_enabled),
      preloader_background = VALUES(preloader_background),
      preloader_animation = VALUES(preloader_animation),
      preloader_duration = VALUES(preloader_duration),
      header_settings = VALUES(header_settings),
      footer_settings = VALUES(footer_settings),
      brand_colours = VALUES(brand_colours),
      is_active = VALUES(is_active)`,
    [
      branding.id,
      branding.primaryLogo,
      branding.lightLogo,
      branding.darkLogo,
      branding.mobileLogo,
      branding.favicon,
      branding.logoAltText,
      branding.headerLogoWidth,
      branding.footerLogoWidth,
      branding.preloaderLogo,
      branding.preloaderEnabled ? 1 : 0,
      branding.preloaderBackground,
      branding.preloaderAnimation,
      branding.preloaderDuration,
      JSON.stringify(branding.headerSettings),
      JSON.stringify(branding.footerSettings),
      JSON.stringify(branding.brandColours),
      branding.isActive ? 1 : 0,
    ],
  );
}

async function mirrorStateToMysql(st: StateRecord): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(
    `INSERT INTO states
      (id, slug, name, short_description, background_image, icon_url, policy_summary, key_policies, policy_items, sectors, unit_sizes, is_published, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       slug = VALUES(slug),
       name = VALUES(name),
       short_description = VALUES(short_description),
       background_image = VALUES(background_image),
       icon_url = VALUES(icon_url),
       policy_summary = VALUES(policy_summary),
       key_policies = VALUES(key_policies),
       policy_items = VALUES(policy_items),
       sectors = VALUES(sectors),
       unit_sizes = VALUES(unit_sizes),
       is_published = VALUES(is_published),
       sort_order = VALUES(sort_order)`,
    [
      st.id,
      st.slug,
      st.name,
      st.shortDescription,
      st.backgroundImage || '',
      st.iconUrl || '',
      st.policySummary,
      JSON.stringify(st.keyPolicies || []),
      JSON.stringify(st.policyItems || []),
      JSON.stringify(st.sectors || []),
      JSON.stringify(st.unitSizes || []),
      st.isPublished ? 1 : 0,
      st.sortOrder,
    ],
  );
}

async function mirrorStateSchemesBannerToMysql(banner: StateSchemesBanner): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(
    `INSERT INTO state_schemes_banner
      (id, heading, subtitle, background_image, image_position, is_enabled)
     VALUES (?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       heading = VALUES(heading),
       subtitle = VALUES(subtitle),
       background_image = VALUES(background_image),
       image_position = VALUES(image_position),
       is_enabled = VALUES(is_enabled)`,
    [
      banner.id,
      banner.heading,
      banner.subtitle,
      banner.backgroundImage || '',
      banner.imagePosition || 'center',
      banner.isEnabled ? 1 : 0,
    ],
  );
}

async function mirrorSchemeToMysql(sch: SchemeRecord): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(
    `INSERT INTO schemes
      (id, slug, title, level, category_id, sector, states, summary, introduction, faqs_json, benefit_headline, max_assistance, who_can_apply_short, validity_date, official_notification_url, external_url, icon_url, featured_image, sort_order, show_in_state_detail, is_featured, status, seo_title, seo_description, author_name, published_date, published_time, article_sections_json, conclusion_json, show_share_and_comments, related_posts_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       slug = VALUES(slug),
       title = VALUES(title),
       level = VALUES(level),
       category_id = VALUES(category_id),
       sector = VALUES(sector),
       states = VALUES(states),
       summary = VALUES(summary),
       introduction = VALUES(introduction),
       faqs_json = VALUES(faqs_json),
       benefit_headline = VALUES(benefit_headline),
       max_assistance = VALUES(max_assistance),
       who_can_apply_short = VALUES(who_can_apply_short),
       validity_date = VALUES(validity_date),
       official_notification_url = VALUES(official_notification_url),
       external_url = VALUES(external_url),
       icon_url = VALUES(icon_url),
       featured_image = VALUES(featured_image),
       sort_order = VALUES(sort_order),
       show_in_state_detail = VALUES(show_in_state_detail),
       is_featured = VALUES(is_featured),
       status = VALUES(status),
       seo_title = VALUES(seo_title),
       seo_description = VALUES(seo_description),
       author_name = VALUES(author_name),
       published_date = VALUES(published_date),
       published_time = VALUES(published_time),
       article_sections_json = VALUES(article_sections_json),
       conclusion_json = VALUES(conclusion_json),
       show_share_and_comments = VALUES(show_share_and_comments),
       related_posts_json = VALUES(related_posts_json)`,
    [
      sch.id,
      sch.slug,
      sch.title,
      sch.level,
      sch.categoryId,
      sch.sector,
      JSON.stringify(sch.states || []),
      sch.summary,
      sch.introduction,
      JSON.stringify(sch.faqs || []),
      sch.benefitHeadline,
      sch.maxAssistance,
      sch.whoCanApplyShort,
      sch.validityDate,
      sch.officialNotificationUrl || '',
      sch.externalUrl || '',
      sch.iconUrl || '',
      sch.featuredImage || '',
      sch.sortOrder ?? 100,
      sch.showInStateDetail === false ? 0 : 1,
      sch.isFeatured ? 1 : 0,
      sch.status,
      sch.seoTitle,
      sch.seoDescription,
      sch.authorName || null,
      sch.publishedDate || null,
      sch.publishedTime || null,
      sch.articleSections ? JSON.stringify(sch.articleSections) : null,
      sch.conclusion ? JSON.stringify(sch.conclusion) : null,
      sch.showShareAndComments ? 1 : 0,
      sch.relatedPosts ? JSON.stringify(sch.relatedPosts) : null,
    ],
  );
}

function sortSchemes(list: SchemeRecord[]): SchemeRecord[] {
  return [...list].sort((a, b) => {
    const ao = a.sortOrder ?? 100;
    const bo = b.sortOrder ?? 100;
    if (ao !== bo) return ao - bo;
    return a.title.localeCompare(b.title);
  });
}

function computeStateSchemeCount(stateName: string): number {
  const target = stateName.trim().toLowerCase();
  return state.schemes.filter(
    (s) =>
      s.status === 'published' &&
      s.showInStateDetail !== false &&
      s.states.some((st) => st.trim().toLowerCase() === target),
  ).length;
}

function enrichState(st: StateRecord): StateRecord {
  return {
    ...clone(st),
    publishedSchemeCount: computeStateSchemeCount(st.name),
  };
}

async function mirrorHomepageStatToMysql(stat: HomepageStatistic): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(
    `INSERT INTO homepage_statistics
      (id, stat_key, value_text, label, description, icon, is_verified, is_enabled, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       value_text = VALUES(value_text),
       label = VALUES(label),
       description = VALUES(description),
       icon = VALUES(icon),
       is_verified = VALUES(is_verified),
       is_enabled = VALUES(is_enabled),
       sort_order = VALUES(sort_order)`,
    [
      stat.id,
      stat.statKey,
      stat.value,
      stat.label,
      stat.description,
      stat.icon,
      stat.isVerified ? 1 : 0,
      stat.isEnabled ? 1 : 0,
      stat.sortOrder,
    ],
  );
}

async function mirrorEnquiryToMysql(enq: EnquiryRecord): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(
    `INSERT INTO enquiries
      (id, full_name, email, phone, service_or_scheme, industry, state, district, project_cost, unit_size, project_stage, message, source_page, status, internal_notes)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE status = VALUES(status), internal_notes = VALUES(internal_notes)`,
    [
      enq.id,
      enq.fullName,
      enq.email,
      enq.phone,
      enq.serviceOrScheme,
      enq.industry,
      enq.state,
      enq.district,
      enq.projectCost,
      enq.unitSize,
      enq.projectStage,
      enq.message,
      enq.sourcePage,
      enq.status,
      enq.internalNotes,
    ],
  );
}

async function mirrorNewsletterToMysql(sub: NewsletterSubscriber): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(
    `INSERT INTO newsletter_subscribers (id, email, source_page, status)
     VALUES (?, ?, ?, ?)`,
    [sub.id, sub.email, sub.sourcePage, sub.status],
  );
}

async function deleteNewsletterFromMysql(id: string): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(`DELETE FROM newsletter_subscribers WHERE id = ?`, [id]);
}

async function fetchNewsletterFromMysql(search?: string): Promise<NewsletterSubscriber[] | null> {
  if (!mysqlPool) return null;
  const q = (search || '').trim().toLowerCase();
  const [rows] = q
    ? await mysqlPool.execute(
        `SELECT id, email, source_page, status, subscribed_at
         FROM newsletter_subscribers
         WHERE LOWER(email) LIKE ? OR LOWER(source_page) LIKE ?
         ORDER BY subscribed_at DESC`,
        [`%${q}%`, `%${q}%`],
      )
    : await mysqlPool.execute(
        `SELECT id, email, source_page, status, subscribed_at
         FROM newsletter_subscribers
         ORDER BY subscribed_at DESC`,
      );
  return (rows as Array<Record<string, unknown>>).map((r) => ({
    id: String(r.id),
    email: String(r.email),
    sourcePage: String(r.source_page || 'footer'),
    status: 'subscribed',
    subscribedAt:
      r.subscribed_at instanceof Date ? r.subscribed_at.toISOString() : String(r.subscribed_at || nowIso()),
  }));
}

async function mirrorTestimonialToMysql(item: TestimonialRecord): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(
    `INSERT INTO testimonials
      (id, author_name, designation, company, profile_image, quote, rating, source_url, is_verified, is_featured, is_active, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       author_name = VALUES(author_name),
       designation = VALUES(designation),
       company = VALUES(company),
       profile_image = VALUES(profile_image),
       quote = VALUES(quote),
       rating = VALUES(rating),
       source_url = VALUES(source_url),
       is_verified = VALUES(is_verified),
       is_featured = VALUES(is_featured),
       is_active = VALUES(is_active),
       sort_order = VALUES(sort_order)`,
    [
      item.id,
      item.authorName,
      item.designation,
      item.company,
      item.profileImage || '',
      item.quote,
      item.rating,
      item.sourceUrl,
      item.isVerified ? 1 : 0,
      item.isFeatured ? 1 : 0,
      item.isActive ? 1 : 0,
      item.sortOrder,
    ],
  );
}

async function deleteTestimonialFromMysql(id: string): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(`DELETE FROM testimonials WHERE id = ?`, [id]);
}

async function mirrorFounderToMysql(item: FounderProfile): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(
    `INSERT INTO founder_profiles
      (id, name, designation, qualifications, biography, expertise, photo_url, photo_alt, sort_order, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       name = VALUES(name),
       designation = VALUES(designation),
       qualifications = VALUES(qualifications),
       biography = VALUES(biography),
       expertise = VALUES(expertise),
       photo_url = VALUES(photo_url),
       photo_alt = VALUES(photo_alt),
       sort_order = VALUES(sort_order),
       is_active = VALUES(is_active)`,
    [
      item.id,
      item.name,
      item.designation,
      item.qualifications,
      item.biography,
      JSON.stringify(item.expertise || []),
      item.photoUrl || '',
      item.photoAlt || '',
      item.sortOrder,
      item.isActive ? 1 : 0,
    ],
  );
}

async function mirrorClientLogoToMysql(item: ClientLogoRecord): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(
    `INSERT INTO client_logos
      (id, name, logo_url, website_url, alt_text, is_active, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       name = VALUES(name),
       logo_url = VALUES(logo_url),
       website_url = VALUES(website_url),
       alt_text = VALUES(alt_text),
       is_active = VALUES(is_active),
       sort_order = VALUES(sort_order)`,
    [
      item.id,
      item.name,
      item.logoUrl,
      item.websiteUrl || '',
      item.altText || item.name,
      item.isActive ? 1 : 0,
      item.sortOrder,
    ],
  );
}

async function deleteClientLogoFromMysql(id: string): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(`DELETE FROM client_logos WHERE id = ?`, [id]);
}

async function mirrorAboutContentToMysql(content: AboutPageContent): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(
    'INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)',
    ['about_content', JSON.stringify(content)],
  );
}

async function mirrorAboutSectionToMysql(sec: AboutUsSectionRecord): Promise<void> {
  if (!mysqlPool) return;
  await mysqlPool.execute(
    `INSERT INTO about_us_content
      (id, section_key, heading, description, image, bg_color, button_text, button_url, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       heading = VALUES(heading),
       description = VALUES(description),
       image = VALUES(image),
       bg_color = VALUES(bg_color),
       button_text = VALUES(button_text),
       button_url = VALUES(button_url),
       status = VALUES(status)`,
    [sec.id, sec.sectionKey, sec.heading, sec.description, sec.image || '', sec.bgColor || '#0B214D', sec.buttonText || '', sec.buttonUrl || '', sec.status],
  );
}

export const cmsRepo = {
  // Public bootstrap bundle for instant single-roundtrip hydration
  getBootstrap() {
    return {
      version: state.version,
      settings: clone(state.settings),
      branding: clone(state.branding),
      homepage: clone(state.homepage),
      homepageStatistics: clone(
        state.homepageStatistics
          .filter((s) => s.isEnabled && s.isVerified && s.value.trim().length > 0)
          .sort((a, b) => a.sortOrder - b.sortOrder),
      ),
      menus: clone(state.menus.filter((m) => m.isEnabled).sort((a, b) => a.sortOrder - b.sortOrder)),
      serviceCategories: clone(
        state.serviceCategories
          .filter((c) => c.isActive)
          .sort((a, b) => a.sortOrder - b.sortOrder),
      ),
      services: clone(state.services.filter((s) => s.isActive).sort((a, b) => a.sortOrder - b.sortOrder)),
      schemeCategories: clone(state.schemeCategories.filter((c) => c.isActive).sort((a, b) => a.sortOrder - b.sortOrder)),
      schemes: clone(state.schemes.filter((s) => s.status === 'published')),
      states: state.states
        .filter((s) => s.isPublished)
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map(enrichState),
      stateSchemesBanner: clone(state.stateSchemesBanner),
      blogs: clone(
        state.blogs
          .filter((b) => b.status === 'published' && b.publishedAt <= new Date().toISOString().slice(0, 10))
          .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || b.updatedAt.localeCompare(a.updatedAt)),
      ),
      caseStudies: clone(state.caseStudies.filter((c) => c.status === 'published').sort((a, b) => a.sortOrder - b.sortOrder)),
      testimonials: clone(state.testimonials.filter((t) => t.isActive && t.isVerified).sort((a, b) => a.sortOrder - b.sortOrder)),
      faqs: clone(state.faqs.filter((f) => f.isActive).sort((a, b) => a.sortOrder - b.sortOrder)),
      calculators: clone(state.calculators.filter((c) => c.isEnabled).sort((a, b) => a.sortOrder - b.sortOrder)),
      founders: clone(state.founders.filter((f) => f.isActive).sort((a, b) => a.sortOrder - b.sortOrder)),
      aboutContent: clone(state.aboutContent),
      aboutSections: clone(state.aboutSections),
      clientLogos: clone(state.clientLogos.filter((c) => c.isActive).sort((a, b) => a.sortOrder - b.sortOrder)),
    };
  },

  // Branding & Appearance
  getBranding: () => clone(state.branding),
  async updateBranding(patch: Partial<WebsiteBranding>, actor: string) {
    const previous = clone(state.branding);
    const next: WebsiteBranding = {
      ...state.branding,
      ...patch,
      id: state.branding.id || 'branding-default',
      headerSettings: {
        ...state.branding.headerSettings,
        ...(patch.headerSettings || {}),
      },
      footerSettings: {
        ...state.branding.footerSettings,
        ...(patch.footerSettings || {}),
      },
      brandColours: {
        ...state.branding.brandColours,
        ...(patch.brandColours || {}),
      },
      updatedAt: nowIso(),
    };
    state.branding = next;
    // Keep legacy SiteSettings primary/accent synced with official brand colours
    state.settings = {
      ...state.settings,
      primaryColor: next.brandColours.primaryBlue,
      accentColor: next.brandColours.accentOrange,
    };
    try {
      await mirrorBrandingToMysql(next);
      await mirrorSettingsToMysql(state.settings).catch(() => {});
    } catch (err) {
      console.error('MySQL branding mirror error (retaining last valid published state if DB write required):', err);
      if (storageMode === 'mysql8') {
        state.branding = previous;
        throw err;
      }
    }
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'website_branding', next.id, 'Updated official logo, colours, preloader & appearance settings.');
    return clone(next);
  },

  // Settings
  getSettings: () => clone(state.settings),
  async updateSettings(patch: Partial<SiteSettings>, actor: string) {
    state.settings = {
      ...state.settings,
      ...patch,
      socialLinks: patch.socialLinks
        ? { ...state.settings.socialLinks, ...patch.socialLinks }
        : state.settings.socialLinks,
    };
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'site_settings', 'site_settings', 'Updated global website settings.');
    await mirrorSettingsToMysql(state.settings).catch((e) => console.error('MySQL mirror error:', e));
    return clone(state.settings);
  },

  // Homepage
  getHomepage: () => clone(state.homepage),
  async updateHomepage(patch: Partial<HomepageData>, actor: string) {
    const nextProcessStages = Array.isArray(patch.processStages)
      ? patch.processStages
          .filter((s) => s && (String(s.stage || '').trim() || String(s.title || '').trim()))
          .map((s, idx) => ({
            id: s.id ? String(s.id).trim().slice(0, 64) : `stage-0${idx + 1}`,
            stage: String(s.stage || `Stage 0${idx + 1}`).trim().slice(0, 40),
            title: String(s.title || '').trim().slice(0, 180),
            description: String(s.description || '').trim().slice(0, 1000),
            timeline: String(s.timeline || '').trim().slice(0, 100),
            icon: String(s.icon || 'Compass').trim().slice(0, 64),
            sortOrder: Number.isFinite(Number(s.sortOrder)) ? Number(s.sortOrder) : idx + 1,
            checklist: Array.isArray(s.checklist) ? s.checklist.map(String) : [],
          }))
          .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
          .map((s, idx) => ({ ...s, sortOrder: idx + 1 }))
      : state.homepage.processStages;

    const prevTracker = state.homepage.applicationTracker;
    const incomingTracker = patch.applicationTracker;
    const nextTracker = incomingTracker
      ? {
          eyebrow: String(incomingTracker.eyebrow ?? prevTracker?.eyebrow ?? 'OUR STRATEGIC APPROACH')
            .trim()
            .slice(0, 120),
          cardLabel: String(incomingTracker.cardLabel ?? prevTracker?.cardLabel ?? 'Application File')
            .trim()
            .slice(0, 120),
          title: String(incomingTracker.title ?? prevTracker?.title ?? 'PSI – Industrial Promotion Subsidy')
            .trim()
            .slice(0, 200),
          badgeLabel: String(incomingTracker.badgeLabel ?? prevTracker?.badgeLabel ?? 'ILLUSTRATION')
            .trim()
            .slice(0, 60),
          progressPercent: Math.min(
            100,
            Math.max(0, Number.isFinite(Number(incomingTracker.progressPercent)) ? Number(incomingTracker.progressPercent) : (prevTracker?.progressPercent ?? 72)),
          ),
          disclaimer: String(incomingTracker.disclaimer ?? prevTracker?.disclaimer ?? '')
            .trim()
            .slice(0, 500),
          steps: Array.isArray(incomingTracker.steps)
            ? incomingTracker.steps
                .filter((st) => st && String(st.label || '').trim())
                .map((st, idx) => ({
                  id: st.id ? String(st.id).trim().slice(0, 64) : `trk-${idx + 1}`,
                  label: String(st.label).trim().slice(0, 200),
                  state: (st.state === 'completed' || st.state === 'active' || st.state === 'pending'
                    ? st.state
                    : 'pending') as 'completed' | 'active' | 'pending',
                  sortOrder: Number.isFinite(Number(st.sortOrder)) ? Number(st.sortOrder) : idx + 1,
                }))
                .sort((a, b) => a.sortOrder - b.sortOrder)
                .map((st, idx) => ({ ...st, sortOrder: idx + 1 }))
            : (prevTracker?.steps ?? []),
        }
      : prevTracker;

    const prevTestimonialsSec = state.homepage.testimonialsSection ?? {
      heading: 'What Our Clients Say',
      description:
        'Hear directly from businesses and entrepreneurs who have worked with Finraja for government subsidies, project financing, industrial incentives and business advisory services.',
      ctaLabel: 'Check Your Eligibility',
      ctaUrl: '/#eligibility-checker',
      showCta: true,
    };
    const incomingTestimonialsSec = patch.testimonialsSection;
    const isSafeCtaUrl = (val: string): boolean => {
      if (!val) return false;
      if (val.startsWith('#')) return true;
      if (val.startsWith('/') && !val.startsWith('//')) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
      } catch {
        return false;
      }
    };
    const nextTestimonialsSection = incomingTestimonialsSec
      ? {
          heading:
            String(incomingTestimonialsSec.heading ?? prevTestimonialsSec.heading)
              .trim()
              .slice(0, 160) || 'What Our Clients Say',
          description: String(incomingTestimonialsSec.description ?? prevTestimonialsSec.description)
            .trim()
            .slice(0, 600),
          ctaLabel:
            String(incomingTestimonialsSec.ctaLabel ?? prevTestimonialsSec.ctaLabel)
              .trim()
              .slice(0, 80) || 'Check Your Eligibility',
          ctaUrl: (() => {
            const candidate = String(incomingTestimonialsSec.ctaUrl ?? prevTestimonialsSec.ctaUrl)
              .trim()
              .slice(0, 300);
            return isSafeCtaUrl(candidate) ? candidate : '/#eligibility-checker';
          })(),
          showCta:
            typeof incomingTestimonialsSec.showCta === 'boolean'
              ? incomingTestimonialsSec.showCta
              : prevTestimonialsSec.showCta,
        }
      : prevTestimonialsSec;

    state.homepage = {
      ...state.homepage,
      ...patch,
      processStages: nextProcessStages,
      applicationTracker: nextTracker,
      testimonialsSection: nextTestimonialsSection,
    };

    if (mysqlPool) {
      try {
        await mysqlPool.execute(
          'INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)',
          ['homepage_data', JSON.stringify(state.homepage)],
        );
        await mysqlPool.execute('DELETE FROM strategic_roadmap_stages');
        for (const st of state.homepage.processStages) {
          await mysqlPool.execute(
            `INSERT INTO strategic_roadmap_stages (id, stage_label, title, description, timeline, icon, checklist, sort_order, is_enabled)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
             ON DUPLICATE KEY UPDATE
               stage_label = VALUES(stage_label),
               title = VALUES(title),
               description = VALUES(description),
               timeline = VALUES(timeline),
               icon = VALUES(icon),
               checklist = VALUES(checklist),
               sort_order = VALUES(sort_order)`,
            [
              st.id || createId('stage'),
              st.stage,
              st.title,
              st.description,
              st.timeline || '',
              st.icon || 'Compass',
              JSON.stringify(st.checklist || []),
              st.sortOrder ?? 1,
            ],
          );
        }
        if (state.homepage.applicationTracker) {
          const t = state.homepage.applicationTracker;
          await mysqlPool.execute(
            `INSERT INTO application_tracker_config (id, eyebrow, card_label, title, badge_label, progress_percent, disclaimer)
             VALUES ('default', ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
               eyebrow = VALUES(eyebrow),
               card_label = VALUES(card_label),
               title = VALUES(title),
               badge_label = VALUES(badge_label),
               progress_percent = VALUES(progress_percent),
               disclaimer = VALUES(disclaimer)`,
            [t.eyebrow, t.cardLabel, t.title, t.badgeLabel, t.progressPercent, t.disclaimer],
          );
          await mysqlPool.execute("DELETE FROM application_tracker_steps WHERE tracker_id = 'default'");
          for (const step of t.steps) {
            await mysqlPool.execute(
              `INSERT INTO application_tracker_steps (id, tracker_id, label, step_state, sort_order)
               VALUES (?, 'default', ?, ?, ?)`,
              [step.id, step.label, step.state, step.sortOrder],
            );
          }
        }
      } catch (e) {
        console.error('MySQL homepage mirror error:', e);
      }
    }

    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'homepage', 'home', 'Updated homepage content, Strategic Approach roadmap, and application tracker.');
    return clone(state.homepage);
  },

  // Homepage Statistics ("Finraja Results in Numbers")
  getHomepageStatistics: (includeAll = false) =>
    clone(
      state.homepageStatistics
        .filter((s) => includeAll || (s.isEnabled && s.isVerified && s.value.trim().length > 0))
        .sort((a, b) => a.sortOrder - b.sortOrder),
    ),
  async updateHomepageStatistics(items: HomepageStatistic[], actor: string) {
    const updated: HomepageStatistic[] = [];
    for (const incoming of items) {
      const idx = state.homepageStatistics.findIndex((s) => s.id === incoming.id);
      if (idx === -1) continue;
      const next: HomepageStatistic = {
        ...state.homepageStatistics[idx],
        value: String(incoming.value ?? '').trim().slice(0, 60),
        label: String(incoming.label ?? state.homepageStatistics[idx].label).trim().slice(0, 80),
        description: String(incoming.description ?? state.homepageStatistics[idx].description).trim().slice(0, 220),
        icon: String(incoming.icon ?? state.homepageStatistics[idx].icon).trim().slice(0, 40),
        isVerified: Boolean(incoming.isVerified) && String(incoming.value ?? '').trim().length > 0,
        isEnabled: Boolean(incoming.isEnabled),
        sortOrder: Number.isFinite(Number(incoming.sortOrder)) ? Number(incoming.sortOrder) : state.homepageStatistics[idx].sortOrder,
        updatedAt: nowIso(),
      };
      state.homepageStatistics[idx] = next;
      updated.push(next);
      await mirrorHomepageStatToMysql(next).catch((e) => console.error('MySQL homepage_statistics mirror error:', e));
    }
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'homepage_statistics', 'all', `Updated ${updated.length} homepage statistic card(s).`);
    return clone(state.homepageStatistics.sort((a, b) => a.sortOrder - b.sortOrder));
  },
  async updateHomepageStatistic(id: string, patch: Partial<HomepageStatistic>, actor: string) {
    const idx = state.homepageStatistics.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    const prev = state.homepageStatistics[idx];
    const nextValue = patch.value !== undefined ? String(patch.value).trim().slice(0, 60) : prev.value;
    const next: HomepageStatistic = {
      ...prev,
      value: nextValue,
      label: patch.label !== undefined ? String(patch.label).trim().slice(0, 80) : prev.label,
      description: patch.description !== undefined ? String(patch.description).trim().slice(0, 220) : prev.description,
      icon: patch.icon !== undefined ? String(patch.icon).trim().slice(0, 40) : prev.icon,
      isVerified: (patch.isVerified !== undefined ? Boolean(patch.isVerified) : prev.isVerified) && nextValue.length > 0,
      isEnabled: patch.isEnabled !== undefined ? Boolean(patch.isEnabled) : prev.isEnabled,
      sortOrder: patch.sortOrder !== undefined ? Number(patch.sortOrder) : prev.sortOrder,
      updatedAt: nowIso(),
    };
    state.homepageStatistics[idx] = next;
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'homepage_statistics', id, `Updated statistic "${next.label}".`);
    await mirrorHomepageStatToMysql(next).catch((e) => console.error('MySQL homepage_statistics mirror error:', e));
    return clone(next);
  },
  async createHomepageStatistic(
    input: Omit<HomepageStatistic, 'id' | 'updatedAt'>,
    actor: string,
  ) {
    const id = createId('hs');
    const cleanValue = String(input.value ?? '').trim().slice(0, 60);
    const statKey =
      String(input.statKey || input.label || id)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 48) || id;
    const item: HomepageStatistic = {
      id,
      statKey: state.homepageStatistics.some((s) => s.statKey === statKey)
        ? `${statKey}_${crypto.randomBytes(2).toString('hex')}`
        : statKey,
      value: cleanValue,
      label: String(input.label || 'Statistic').trim().slice(0, 120),
      description: String(input.description ?? '').trim().slice(0, 220),
      icon: String(input.icon || 'Landmark').trim().slice(0, 40),
      isVerified: Boolean(input.isVerified) && cleanValue.length > 0,
      isEnabled: input.isEnabled !== false,
      sortOrder: Number.isFinite(Number(input.sortOrder))
        ? Number(input.sortOrder)
        : state.homepageStatistics.length + 1,
      updatedAt: nowIso(),
    };
    state.homepageStatistics.push(item);
    bumpVersion();
    addAuditLog(actor, 'CREATE', 'homepage_statistics', item.id, `Added statistic card "${item.value || item.label}".`);
    await mirrorHomepageStatToMysql(item).catch((e) => console.error('MySQL homepage_statistics mirror error:', e));
    return clone(item);
  },
  async deleteHomepageStatistic(id: string, actor: string) {
    const existing = state.homepageStatistics.find((s) => s.id === id);
    if (!existing) return null;
    state.homepageStatistics = state.homepageStatistics
      .filter((s) => s.id !== id)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((s, idx) => ({ ...s, sortOrder: idx + 1 }));
    if (mysqlPool) {
      await mysqlPool
        .execute('DELETE FROM homepage_statistics WHERE id = ?', [id])
        .catch((e) => console.error('MySQL homepage_statistics delete error:', e));
    }
    bumpVersion();
    addAuditLog(actor, 'DELETE', 'homepage_statistics', id, `Deleted statistic card "${existing.value || existing.label}".`);
    return clone(existing);
  },

  // Menus
  getMenus: (includeDisabled = false) =>
    clone(
      state.menus
        .filter((m) => includeDisabled || m.isEnabled)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    ),
  createMenuItem(input: Omit<MenuItem, 'id'>, actor: string) {
    const item: MenuItem = { ...input, id: createId('m') };
    state.menus.push(item);
    bumpVersion();
    addAuditLog(actor, 'CREATE', 'menu_items', item.id, `Added menu item "${item.label}".`);
    return clone(item);
  },
  updateMenuItem(id: string, patch: Partial<MenuItem>, actor: string) {
    const idx = state.menus.findIndex((m) => m.id === id);
    if (idx === -1) return null;
    state.menus[idx] = { ...state.menus[idx], ...patch, id };
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'menu_items', id, `Updated menu item "${state.menus[idx].label}".`);
    return clone(state.menus[idx]);
  },
  deleteMenuItem(id: string, actor: string) {
    const existing = state.menus.find((m) => m.id === id);
    if (!existing) return false;
    state.menus = state.menus.filter((m) => m.id !== id && m.parentId !== id);
    bumpVersion();
    addAuditLog(actor, 'DELETE', 'menu_items', id, `Deleted menu item "${existing.label}".`);
    return true;
  },

  // Pages
  getPages: (includeDrafts = false) =>
    clone(state.pages.filter((p) => includeDrafts || p.status === 'published').sort((a, b) => a.sortOrder - b.sortOrder)),
  getPageBySlug: (slug: string) => {
    const found = state.pages.find((p) => p.slug === slug);
    return found ? clone(found) : null;
  },
  createPage(input: Omit<PageRecord, 'id' | 'updatedAt'>, actor: string) {
    const item: PageRecord = { ...input, id: createId('page'), updatedAt: nowIso() };
    state.pages.push(item);
    bumpVersion();
    addAuditLog(actor, 'CREATE', 'pages', item.id, `Created page "${item.title}".`);
    return clone(item);
  },
  updatePage(id: string, patch: Partial<PageRecord>, actor: string) {
    const idx = state.pages.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    state.pages[idx] = { ...state.pages[idx], ...patch, id, updatedAt: nowIso() };
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'pages', id, `Updated page "${state.pages[idx].title}".`);
    return clone(state.pages[idx]);
  },
  deletePage(id: string, actor: string) {
    const existing = state.pages.find((p) => p.id === id);
    if (!existing) return false;
    state.pages = state.pages.filter((p) => p.id !== id);
    bumpVersion();
    addAuditLog(actor, 'DELETE', 'pages', id, `Deleted page "${existing.title}".`);
    return true;
  },

  // Service Categories & Services (Mega Menu + Inner Pages)
  getServiceCategories: (includeInactive = false) =>
    clone(
      state.serviceCategories
        .filter((c) => includeInactive || c.isActive)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    ),
  async createServiceCategory(input: Omit<ServiceCategoryRecord, 'id' | 'updatedAt'>, actor: string) {
    const id = createId('scat');
    const item: ServiceCategoryRecord = {
      id,
      slug: String(input.slug || id).trim().slice(0, 120),
      name: String(input.name || 'Category').trim().slice(0, 160),
      description: String(input.description || '').trim().slice(0, 600),
      subLabel: String(input.subLabel || '').trim().slice(0, 160),
      icon: String(input.icon || 'Briefcase').trim().slice(0, 64),
      isActive: input.isActive !== false,
      sortOrder: Number.isFinite(Number(input.sortOrder))
        ? Number(input.sortOrder)
        : state.serviceCategories.length + 1,
      updatedAt: nowIso(),
    };
    state.serviceCategories.push(item);
    bumpVersion();
    addAuditLog(actor, 'CREATE', 'service_categories', item.id, `Added service category "${item.name}".`);
    if (mysqlPool) {
      await mysqlPool
        .execute(
          `INSERT INTO service_categories (id, slug, name, description, sub_label, icon, is_active, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE name=VALUES(name), description=VALUES(description), sub_label=VALUES(sub_label), icon=VALUES(icon), is_active=VALUES(is_active), sort_order=VALUES(sort_order)`,
          [item.id, item.slug, item.name, item.description, item.subLabel || '', item.icon, item.isActive ? 1 : 0, item.sortOrder],
        )
        .catch((e) => console.error('MySQL service_categories insert error:', e));
    }
    return clone(item);
  },
  async updateServiceCategory(id: string, patch: Partial<ServiceCategoryRecord>, actor: string) {
    const idx = state.serviceCategories.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    const prev = state.serviceCategories[idx];
    const next: ServiceCategoryRecord = {
      ...prev,
      ...(patch.slug !== undefined ? { slug: String(patch.slug).trim().slice(0, 120) } : {}),
      ...(patch.name !== undefined ? { name: String(patch.name).trim().slice(0, 160) } : {}),
      ...(patch.description !== undefined ? { description: String(patch.description).trim().slice(0, 600) } : {}),
      ...(patch.subLabel !== undefined ? { subLabel: String(patch.subLabel).trim().slice(0, 160) } : {}),
      ...(patch.icon !== undefined ? { icon: String(patch.icon).trim().slice(0, 64) } : {}),
      ...(patch.isActive !== undefined ? { isActive: Boolean(patch.isActive) } : {}),
      ...(patch.sortOrder !== undefined && Number.isFinite(Number(patch.sortOrder))
        ? { sortOrder: Number(patch.sortOrder) }
        : {}),
      updatedAt: nowIso(),
    };
    state.serviceCategories[idx] = next;
    // Keep category label synced on assigned services
    if (next.name !== prev.name) {
      state.services = state.services.map((s) =>
        s.categoryId === id ? { ...s, category: next.name } : s,
      );
    }
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'service_categories', id, `Updated service category "${next.name}".`);
    if (mysqlPool) {
      await mysqlPool
        .execute(
          `INSERT INTO service_categories (id, slug, name, description, sub_label, icon, is_active, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE slug=VALUES(slug), name=VALUES(name), description=VALUES(description), sub_label=VALUES(sub_label), icon=VALUES(icon), is_active=VALUES(is_active), sort_order=VALUES(sort_order)`,
          [next.id, next.slug, next.name, next.description, next.subLabel || '', next.icon, next.isActive ? 1 : 0, next.sortOrder],
        )
        .catch((e) => console.error('MySQL service_categories update error:', e));
    }
    return clone(next);
  },
  async reorderServiceCategories(orderedIds: string[], actor: string) {
    const map = new Map(state.serviceCategories.map((c) => [c.id, c]));
    let order = 1;
    const nextList: ServiceCategoryRecord[] = [];
    for (const id of orderedIds) {
      const cat = map.get(id);
      if (cat) {
        nextList.push({ ...cat, sortOrder: order++, updatedAt: nowIso() });
        map.delete(id);
      }
    }
    for (const remaining of map.values()) {
      nextList.push({ ...remaining, sortOrder: order++, updatedAt: nowIso() });
    }
    state.serviceCategories = nextList;
    bumpVersion();
    addAuditLog(actor, 'REORDER', 'service_categories', 'bulk', 'Reordered service categories.');
    if (mysqlPool) {
      for (const c of nextList) {
        await mysqlPool
          .execute('UPDATE service_categories SET sort_order = ? WHERE id = ?', [c.sortOrder, c.id])
          .catch((e) => console.error('MySQL service_categories reorder error:', e));
      }
    }
    return clone(state.serviceCategories);
  },
  async deleteServiceCategory(id: string, actor: string) {
    const existing = state.serviceCategories.find((c) => c.id === id);
    if (!existing) return false;
    state.serviceCategories = state.serviceCategories.filter((c) => c.id !== id);
    state.services = state.services.map((s) => (s.categoryId === id ? { ...s, categoryId: '' } : s));
    if (mysqlPool) {
      await mysqlPool
        .execute('DELETE FROM service_categories WHERE id = ?', [id])
        .catch((e) => console.error('MySQL service_categories delete error:', e));
    }
    bumpVersion();
    addAuditLog(actor, 'DELETE', 'service_categories', id, `Deleted service category "${existing.name}".`);
    return true;
  },

  // Services
  getServices: (includeInactive = false) =>
    clone(state.services.filter((s) => includeInactive || s.isActive).sort((a, b) => a.sortOrder - b.sortOrder)),
  async createService(input: Omit<ServiceRecord, 'id' | 'updatedAt'>, actor: string) {
    const matchedCat = input.categoryId
      ? state.serviceCategories.find((c) => c.id === input.categoryId)
      : state.serviceCategories.find((c) => c.name.toLowerCase() === String(input.category || '').toLowerCase());
    const item: ServiceRecord = {
      ...input,
      id: createId('srv'),
      categoryId: matchedCat?.id || input.categoryId || '',
      category: matchedCat?.name || input.category || 'Advisory',
      subGroup: String(input.subGroup || '').trim().slice(0, 160),
      pageHeading: String(input.pageHeading || '').trim().slice(0, 255),
      destinationUrl: input.destinationUrl?.trim() || `/services/${input.slug}`,
      schemeSections: Array.isArray(input.schemeSections) ? input.schemeSections : [],
      pageTags: Array.isArray(input.pageTags) ? input.pageTags : [],
      enquirySection: input.enquirySection,
      needsContentReview: Boolean(input.needsContentReview),
      updatedAt: nowIso(),
    };
    state.services.push(item);
    bumpVersion();
    addAuditLog(actor, 'CREATE', 'services', item.id, `Added service "${item.title}".`);
    if (mysqlPool) {
      await mysqlPool
        .execute(
          `INSERT INTO services
            (id, category_id, sub_group, slug, destination_url, title, page_heading, short_description, detailed_content, overview, icon, icon_image, banner_image, deliverables, what_we_provide, who_can_benefit, key_benefits, process_steps, required_documents, faqs, scheme_sections, page_tags, enquiry_section, cta_label, cta_url, is_featured, needs_content_review, seo_title, seo_description, seo_keywords, is_active, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE
             category_id=VALUES(category_id), sub_group=VALUES(sub_group), slug=VALUES(slug), destination_url=VALUES(destination_url), title=VALUES(title), page_heading=VALUES(page_heading), short_description=VALUES(short_description), detailed_content=VALUES(detailed_content), overview=VALUES(overview), icon=VALUES(icon), icon_image=VALUES(icon_image), banner_image=VALUES(banner_image), deliverables=VALUES(deliverables), what_we_provide=VALUES(what_we_provide), who_can_benefit=VALUES(who_can_benefit), key_benefits=VALUES(key_benefits), process_steps=VALUES(process_steps), required_documents=VALUES(required_documents), faqs=VALUES(faqs), scheme_sections=VALUES(scheme_sections), page_tags=VALUES(page_tags), enquiry_section=VALUES(enquiry_section), cta_label=VALUES(cta_label), cta_url=VALUES(cta_url), is_featured=VALUES(is_featured), needs_content_review=VALUES(needs_content_review), seo_title=VALUES(seo_title), seo_description=VALUES(seo_description), seo_keywords=VALUES(seo_keywords), is_active=VALUES(is_active), sort_order=VALUES(sort_order)`,
          [
            item.id,
            item.categoryId || null,
            item.subGroup || '',
            item.slug,
            item.destinationUrl || '',
            item.title,
            item.pageHeading || '',
            item.shortDescription || '',
            item.detailedContent || '',
            item.overview || '',
            item.icon || 'Landmark',
            item.iconImage || '',
            item.bannerImage || '',
            JSON.stringify(item.deliverables || []),
            JSON.stringify(item.whatWeProvide || []),
            JSON.stringify(item.whoCanBenefit || []),
            JSON.stringify(item.keyBenefits || []),
            JSON.stringify(item.processSteps || []),
            JSON.stringify(item.requiredDocuments || []),
            JSON.stringify(item.faqs || []),
            JSON.stringify(item.schemeSections || []),
            JSON.stringify(item.pageTags || []),
            item.enquirySection ? JSON.stringify(item.enquirySection) : null,
            item.ctaLabel || 'Schedule Consultation',
            item.ctaUrl || '/contact',
            item.isFeatured ? 1 : 0,
            item.needsContentReview ? 1 : 0,
            item.seoTitle || '',
            item.seoDescription || '',
            item.seoKeywords || '',
            item.isActive ? 1 : 0,
            item.sortOrder || 0,
          ],
        )
        .catch((e) => console.error('MySQL services insert error:', e));
    }
    return clone(item);
  },
  async updateService(id: string, patch: Partial<ServiceRecord>, actor: string) {
    const idx = state.services.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    const prev = state.services[idx];
    const nextCategoryId = patch.categoryId !== undefined ? patch.categoryId : prev.categoryId;
    const matchedCat = nextCategoryId
      ? state.serviceCategories.find((c) => c.id === nextCategoryId)
      : undefined;
    const item: ServiceRecord = {
      ...prev,
      ...patch,
      id,
      categoryId: matchedCat?.id ?? nextCategoryId ?? '',
      category: matchedCat?.name ?? (patch.category !== undefined ? String(patch.category) : prev.category),
      ...(patch.subGroup !== undefined ? { subGroup: String(patch.subGroup).trim().slice(0, 160) } : {}),
      ...(patch.pageHeading !== undefined ? { pageHeading: String(patch.pageHeading).trim().slice(0, 255) } : {}),
      ...(patch.needsContentReview !== undefined ? { needsContentReview: Boolean(patch.needsContentReview) } : {}),
      updatedAt: nowIso(),
    };
    state.services[idx] = item;
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'services', id, `Updated service "${item.title}".`);
    if (mysqlPool) {
      await mysqlPool
        .execute(
          `INSERT INTO services
            (id, category_id, sub_group, slug, destination_url, title, page_heading, short_description, detailed_content, overview, icon, icon_image, banner_image, deliverables, what_we_provide, who_can_benefit, key_benefits, process_steps, required_documents, faqs, scheme_sections, page_tags, enquiry_section, cta_label, cta_url, is_featured, needs_content_review, seo_title, seo_description, seo_keywords, is_active, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE
             category_id=VALUES(category_id), sub_group=VALUES(sub_group), slug=VALUES(slug), destination_url=VALUES(destination_url), title=VALUES(title), page_heading=VALUES(page_heading), short_description=VALUES(short_description), detailed_content=VALUES(detailed_content), overview=VALUES(overview), icon=VALUES(icon), icon_image=VALUES(icon_image), banner_image=VALUES(banner_image), deliverables=VALUES(deliverables), what_we_provide=VALUES(what_we_provide), who_can_benefit=VALUES(who_can_benefit), key_benefits=VALUES(key_benefits), process_steps=VALUES(process_steps), required_documents=VALUES(required_documents), faqs=VALUES(faqs), scheme_sections=VALUES(scheme_sections), page_tags=VALUES(page_tags), enquiry_section=VALUES(enquiry_section), cta_label=VALUES(cta_label), cta_url=VALUES(cta_url), is_featured=VALUES(is_featured), needs_content_review=VALUES(needs_content_review), seo_title=VALUES(seo_title), seo_description=VALUES(seo_description), seo_keywords=VALUES(seo_keywords), is_active=VALUES(is_active), sort_order=VALUES(sort_order)`,
          [
            item.id,
            item.categoryId || null,
            item.subGroup || '',
            item.slug,
            item.destinationUrl || '',
            item.title,
            item.pageHeading || '',
            item.shortDescription || '',
            item.detailedContent || '',
            item.overview || '',
            item.icon || 'Landmark',
            item.iconImage || '',
            item.bannerImage || '',
            JSON.stringify(item.deliverables || []),
            JSON.stringify(item.whatWeProvide || []),
            JSON.stringify(item.whoCanBenefit || []),
            JSON.stringify(item.keyBenefits || []),
            JSON.stringify(item.processSteps || []),
            JSON.stringify(item.requiredDocuments || []),
            JSON.stringify(item.faqs || []),
            JSON.stringify(item.schemeSections || []),
            JSON.stringify(item.pageTags || []),
            item.enquirySection ? JSON.stringify(item.enquirySection) : null,
            item.ctaLabel || 'Schedule Consultation',
            item.ctaUrl || '/contact',
            item.isFeatured ? 1 : 0,
            item.needsContentReview ? 1 : 0,
            item.seoTitle || '',
            item.seoDescription || '',
            item.seoKeywords || '',
            item.isActive ? 1 : 0,
            item.sortOrder || 0,
          ],
        )
        .catch((e) => console.error('MySQL services update error:', e));
    }
    return clone(item);
  },
  async reorderServices(orderedIds: string[], actor: string) {
    const map = new Map(state.services.map((s) => [s.id, s]));
    let order = 1;
    const nextList: ServiceRecord[] = [];
    for (const id of orderedIds) {
      const srv = map.get(id);
      if (srv) {
        nextList.push({ ...srv, sortOrder: order++, updatedAt: nowIso() });
        map.delete(id);
      }
    }
    for (const remaining of map.values()) {
      nextList.push({ ...remaining, sortOrder: order++, updatedAt: nowIso() });
    }
    state.services = nextList;
    bumpVersion();
    addAuditLog(actor, 'REORDER', 'services', 'bulk', 'Reordered consultancy services.');
    if (mysqlPool) {
      for (const s of nextList) {
        await mysqlPool
          .execute('UPDATE services SET sort_order = ? WHERE id = ?', [s.sortOrder, s.id])
          .catch((e) => console.error('MySQL services reorder error:', e));
      }
    }
    return clone(state.services);
  },
  async deleteService(id: string, actor: string) {
    const existing = state.services.find((s) => s.id === id);
    if (!existing) return false;
    state.services = state.services.filter((s) => s.id !== id);
    if (mysqlPool) {
      await mysqlPool
        .execute('DELETE FROM services WHERE id = ?', [id])
        .catch((e) => console.error('MySQL services delete error:', e));
    }
    bumpVersion();
    addAuditLog(actor, 'DELETE', 'services', id, `Deleted service "${existing.title}".`);
    return true;
  },

  // Scheme Categories
  getSchemeCategories: (includeInactive = false) =>
    clone(
      state.schemeCategories
        .filter((c) => includeInactive || (c.isActive && c.status !== 'inactive'))
        .sort((a, b) => a.sortOrder - b.sortOrder),
    ),
  async createSchemeCategory(input: Omit<SchemeCategory, 'id'>, actor: string) {
    const now = nowIso();
    const isActive = input.status ? input.status === 'active' : input.isActive !== false;
    const item: SchemeCategory = {
      ...input,
      id: createId('cat'),
      image: String(input.image || '').trim(),
      icon: String(input.icon || 'Briefcase').trim(),
      isActive,
      status: isActive ? 'active' : 'inactive',
      sortOrder: Number.isFinite(Number(input.sortOrder))
        ? Number(input.sortOrder)
        : state.schemeCategories.length + 1,
      createdAt: now,
      updatedAt: now,
    };
    state.schemeCategories.push(item);
    if (mysqlPool) {
      await mysqlPool
        .execute(
          `INSERT INTO scheme_categories
            (id, slug, name, description, highlight_benefit, image, icon, is_active, status, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            item.id,
            item.slug,
            item.name,
            item.description,
            item.highlightBenefit || '',
            item.image || '',
            item.icon || 'Briefcase',
            item.isActive ? 1 : 0,
            item.status || 'active',
            item.sortOrder,
          ],
        )
        .catch((e) => console.error('MySQL scheme_categories insert error:', e));
    }
    bumpVersion();
    addAuditLog(actor, 'CREATE', 'scheme_categories', item.id, `Added scheme category "${item.name}".`);
    return clone(item);
  },
  async updateSchemeCategory(id: string, patch: Partial<SchemeCategory>, actor: string) {
    const idx = state.schemeCategories.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    const prev = state.schemeCategories[idx];
    const nextIsActive =
      patch.status !== undefined
        ? patch.status === 'active'
        : patch.isActive !== undefined
          ? Boolean(patch.isActive)
          : prev.isActive;
    const next: SchemeCategory = {
      ...prev,
      ...patch,
      id,
      image: patch.image !== undefined ? String(patch.image).trim() : prev.image || '',
      isActive: nextIsActive,
      status: nextIsActive ? 'active' : 'inactive',
      sortOrder:
        patch.sortOrder !== undefined && Number.isFinite(Number(patch.sortOrder))
          ? Number(patch.sortOrder)
          : prev.sortOrder,
      updatedAt: nowIso(),
    };
    state.schemeCategories[idx] = next;
    if (mysqlPool) {
      await mysqlPool
        .execute(
          `UPDATE scheme_categories
           SET slug = ?, name = ?, description = ?, highlight_benefit = ?, image = ?, icon = ?, is_active = ?, status = ?, sort_order = ?
           WHERE id = ?`,
          [
            next.slug,
            next.name,
            next.description,
            next.highlightBenefit || '',
            next.image || '',
            next.icon || 'Briefcase',
            next.isActive ? 1 : 0,
            next.status || 'active',
            next.sortOrder,
            id,
          ],
        )
        .catch((e) => console.error('MySQL scheme_categories update error:', e));
    }
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'scheme_categories', id, `Updated scheme category "${next.name}".`);
    return clone(next);
  },
  async reorderSchemeCategories(orderedIds: string[], actor: string) {
    const map = new Map(state.schemeCategories.map((c) => [c.id, c]));
    let order = 1;
    const nextList: SchemeCategory[] = [];
    for (const id of orderedIds) {
      const found = map.get(id);
      if (found) {
        nextList.push({ ...found, sortOrder: order++, updatedAt: nowIso() });
        map.delete(id);
      }
    }
    for (const remaining of map.values()) {
      nextList.push({ ...remaining, sortOrder: order++, updatedAt: nowIso() });
    }
    state.schemeCategories = nextList;
    if (mysqlPool) {
      for (const item of nextList) {
        await mysqlPool
          .execute('UPDATE scheme_categories SET sort_order = ? WHERE id = ?', [item.sortOrder, item.id])
          .catch((e) => console.error('MySQL scheme_categories reorder error:', e));
      }
    }
    bumpVersion();
    addAuditLog(actor, 'REORDER', 'scheme_categories', 'all', 'Reordered Scheme Directory categories.');
    return clone(state.schemeCategories);
  },
  async deleteSchemeCategory(id: string, actor: string) {
    const existing = state.schemeCategories.find((c) => c.id === id);
    if (!existing) return false;
    state.schemeCategories = state.schemeCategories
      .filter((c) => c.id !== id)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((c, idx) => ({ ...c, sortOrder: idx + 1 }));
    if (mysqlPool) {
      await mysqlPool
        .execute('DELETE FROM scheme_categories WHERE id = ?', [id])
        .catch((e) => console.error('MySQL scheme_categories delete error:', e));
    }
    bumpVersion();
    addAuditLog(actor, 'DELETE', 'scheme_categories', id, `Deleted scheme category "${existing.name}".`);
    return true;
  },

  // Schemes
  getSchemes: (includeDrafts = false) =>
    clone(sortSchemes(state.schemes.filter((s) => includeDrafts || s.status === 'published'))),
  getSchemeBySlug: (slug: string) => {
    const found = state.schemes.find((s) => s.slug === slug);
    return found ? clone(found) : null;
  },
  async createScheme(input: Omit<SchemeRecord, 'id' | 'updatedAt'>, actor: string) {
    const item: SchemeRecord = {
      ...input,
      sortOrder: input.sortOrder ?? state.schemes.length + 1,
      id: createId('sch'),
      updatedAt: nowIso(),
    };
    state.schemes.push(item);
    bumpVersion();
    addAuditLog(actor, 'CREATE', 'schemes', item.id, `Added scheme "${item.title}".`);
    await mirrorSchemeToMysql(item).catch((e) => console.error('MySQL schemes mirror error:', e));
    return clone(item);
  },
  async updateScheme(id: string, patch: Partial<SchemeRecord>, actor: string) {
    const idx = state.schemes.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    const next: SchemeRecord = { ...state.schemes[idx], ...patch, id, updatedAt: nowIso() };
    state.schemes[idx] = next;
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'schemes', id, `Updated scheme "${next.title}".`);
    await mirrorSchemeToMysql(next).catch((e) => console.error('MySQL schemes mirror error:', e));
    return clone(next);
  },
  async deleteScheme(id: string, actor: string) {
    const existing = state.schemes.find((s) => s.id === id);
    if (!existing) return false;
    state.schemes = state.schemes.filter((s) => s.id !== id);
    if (mysqlPool) {
      await mysqlPool
        .execute('DELETE FROM schemes WHERE id = ?', [id])
        .catch((e) => console.error('MySQL schemes delete error:', e));
    }
    bumpVersion();
    addAuditLog(actor, 'DELETE', 'schemes', id, `Deleted scheme "${existing.title}".`);
    return true;
  },

  // State Schemes Hero Banner
  getStateSchemesBanner: () => clone(state.stateSchemesBanner),
  async updateStateSchemesBanner(patch: Partial<StateSchemesBanner>, actor: string) {
    const pos = patch.imagePosition;
    const validPos: 'top' | 'center' | 'bottom' =
      pos === 'top' || pos === 'bottom' || pos === 'center' ? pos : state.stateSchemesBanner.imagePosition;
    const next: StateSchemesBanner = {
      ...state.stateSchemesBanner,
      heading: patch.heading !== undefined ? String(patch.heading).trim() : state.stateSchemesBanner.heading,
      subtitle: patch.subtitle !== undefined ? String(patch.subtitle).trim() : state.stateSchemesBanner.subtitle,
      backgroundImage:
        patch.backgroundImage !== undefined
          ? String(patch.backgroundImage).trim()
          : state.stateSchemesBanner.backgroundImage,
      imagePosition: validPos,
      isEnabled: patch.isEnabled !== undefined ? Boolean(patch.isEnabled) : state.stateSchemesBanner.isEnabled,
      id: 'banner-state-schemes',
      updatedAt: nowIso(),
    };
    state.stateSchemesBanner = next;
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'state_schemes_banner', next.id, 'Updated State Government Schemes hero banner.');
    await mirrorStateSchemesBannerToMysql(next).catch((e) => console.error('MySQL banner mirror error:', e));
    return clone(next);
  },

  // States
  getStates: (includeUnpublished = false) =>
    state.states
      .filter((s) => includeUnpublished || s.isPublished)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map(enrichState),
  getStateBySlug: (slug: string) => {
    const found = state.states.find((s) => s.slug === slug);
    return found ? enrichState(found) : null;
  },
  async createState(input: Omit<StateRecord, 'id' | 'updatedAt'>, actor: string) {
    const policyItems = Array.isArray(input.policyItems)
      ? input.policyItems
          .filter((p) => p && String(p.name || '').trim().length > 0)
          .map((p, i) => ({
            id: p.id || createId('pol'),
            name: String(p.name).trim(),
            description: String(p.description || '').trim(),
            isVisible: p.isVisible !== false,
            sortOrder: Number.isFinite(Number(p.sortOrder)) ? Number(p.sortOrder) : i + 1,
          }))
          .sort((a, b) => a.sortOrder - b.sortOrder)
      : (input.keyPolicies || [])
          .filter((k) => String(k || '').trim().length > 0)
          .map((name, i) => ({
            id: createId('pol'),
            name: String(name).trim(),
            description: '',
            isVisible: true,
            sortOrder: i + 1,
          }));
    const item: StateRecord = {
      ...input,
      backgroundImage: input.backgroundImage || '',
      iconUrl: input.iconUrl || '',
      policyItems,
      keyPolicies: policyItems.filter((p) => p.isVisible).map((p) => p.name),
      sectors: Array.isArray(input.sectors) ? input.sectors : [],
      unitSizes: Array.isArray(input.unitSizes) ? input.unitSizes : ['Micro', 'Small', 'Medium', 'Large'],
      id: createId('st'),
      updatedAt: nowIso(),
    };
    state.states.push(item);
    bumpVersion();
    addAuditLog(actor, 'CREATE', 'states', item.id, `Added state "${item.name}".`);
    await mirrorStateToMysql(item).catch((e) => console.error('MySQL states mirror error:', e));
    return enrichState(item);
  },
  async updateState(id: string, patch: Partial<StateRecord>, actor: string) {
    const idx = state.states.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    const prev = state.states[idx];
    let nextPolicyItems = prev.policyItems;
    let nextKeyPolicies = prev.keyPolicies;

    if (patch.policyItems !== undefined && Array.isArray(patch.policyItems)) {
      nextPolicyItems = patch.policyItems
        .filter((p) => p && String(p.name || '').trim().length > 0)
        .map((p, i) => ({
          id: p.id || createId('pol'),
          name: String(p.name).trim(),
          description: String(p.description || '').trim(),
          isVisible: p.isVisible !== false,
          sortOrder: Number.isFinite(Number(p.sortOrder)) ? Number(p.sortOrder) : i + 1,
        }))
        .sort((a, b) => a.sortOrder - b.sortOrder);
      nextKeyPolicies = nextPolicyItems.filter((p) => p.isVisible).map((p) => p.name);
    } else if (patch.keyPolicies !== undefined && Array.isArray(patch.keyPolicies)) {
      nextKeyPolicies = patch.keyPolicies.map(String).filter((s) => s.trim().length > 0);
      nextPolicyItems = nextKeyPolicies.map((name, i) => ({
        id: prev.policyItems?.[i]?.id || createId('pol'),
        name,
        description: prev.policyItems?.[i]?.description || '',
        isVisible: true,
        sortOrder: i + 1,
      }));
    }

    const next: StateRecord = {
      ...prev,
      ...patch,
      id,
      backgroundImage: patch.backgroundImage !== undefined ? String(patch.backgroundImage) : prev.backgroundImage,
      iconUrl: patch.iconUrl !== undefined ? String(patch.iconUrl) : prev.iconUrl || '',
      sectors: patch.sectors !== undefined ? (Array.isArray(patch.sectors) ? patch.sectors.map(String) : prev.sectors) : prev.sectors,
      unitSizes: patch.unitSizes !== undefined ? (Array.isArray(patch.unitSizes) ? patch.unitSizes.map(String) : prev.unitSizes) : prev.unitSizes,
      keyPolicies: nextKeyPolicies,
      policyItems: nextPolicyItems,
      updatedAt: nowIso(),
    };
    state.states[idx] = next;
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'states', id, `Updated state "${next.name}".`);
    await mirrorStateToMysql(next).catch((e) => console.error('MySQL states mirror error:', e));
    return enrichState(next);
  },
  async deleteState(id: string, actor: string) {
    const existing = state.states.find((s) => s.id === id);
    if (!existing) return false;
    state.states = state.states
      .filter((s) => s.id !== id)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((s, i) => ({ ...s, sortOrder: i + 1 }));
    if (mysqlPool) {
      await mysqlPool
        .execute('DELETE FROM states WHERE id = ?', [id])
        .catch((e) => console.error('MySQL states delete error:', e));
    }
    bumpVersion();
    addAuditLog(actor, 'DELETE', 'states', id, `Deleted state "${existing.name}".`);
    return true;
  },

  // Blogs
  getBlogs: (includeDrafts = false, limit?: number) => {
    const today = new Date().toISOString().slice(0, 10);
    const items = state.blogs
      .filter((b) => includeDrafts || (b.status === 'published' && b.publishedAt <= today))
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || b.updatedAt.localeCompare(a.updatedAt));
    return clone(limit && limit > 0 ? items.slice(0, limit) : items);
  },
  getBlogBySlug: (slug: string) => {
    const found = state.blogs.find((b) => b.slug === slug);
    return found ? clone(found) : null;
  },
  async createBlog(input: Omit<BlogRecord, 'id' | 'updatedAt'>, actor: string) {
    const item: BlogRecord = {
      ...input,
      featuredImage: input.featuredImage || '',
      id: createId('blog'),
      updatedAt: nowIso(),
    };
    state.blogs.unshift(item);
    bumpVersion();
    addAuditLog(actor, 'CREATE', 'blogs', item.id, `Added blog "${item.title}".`);
    if (mysqlPool) {
      await mysqlPool
        .execute(
          `INSERT INTO blogs
            (id, slug, title, excerpt, featured_image, content, category, tags, author, published_at, status, is_ticker, seo_title, seo_description)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE
             slug = VALUES(slug),
             title = VALUES(title),
             excerpt = VALUES(excerpt),
             featured_image = VALUES(featured_image),
             content = VALUES(content),
             category = VALUES(category),
             tags = VALUES(tags),
             author = VALUES(author),
             published_at = VALUES(published_at),
             status = VALUES(status),
             is_ticker = VALUES(is_ticker),
             seo_title = VALUES(seo_title),
             seo_description = VALUES(seo_description)`,
          [
            item.id,
            item.slug,
            item.title,
            item.excerpt,
            item.featuredImage || '',
            item.content,
            item.category,
            JSON.stringify(item.tags || []),
            item.author,
            item.publishedAt,
            item.status,
            item.isTicker ? 1 : 0,
            item.seoTitle,
            item.seoDescription,
          ],
        )
        .catch((e) => console.error('MySQL blogs mirror error:', e));
    }
    return clone(item);
  },
  async updateBlog(id: string, patch: Partial<BlogRecord>, actor: string) {
    const idx = state.blogs.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    const next: BlogRecord = {
      ...state.blogs[idx],
      ...patch,
      id,
      featuredImage:
        patch.featuredImage !== undefined
          ? String(patch.featuredImage)
          : state.blogs[idx].featuredImage || '',
      updatedAt: nowIso(),
    };
    state.blogs[idx] = next;
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'blogs', id, `Updated blog "${next.title}".`);
    if (mysqlPool) {
      await mysqlPool
        .execute(
          `INSERT INTO blogs
            (id, slug, title, excerpt, featured_image, content, category, tags, author, published_at, status, is_ticker, seo_title, seo_description)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE
             slug = VALUES(slug),
             title = VALUES(title),
             excerpt = VALUES(excerpt),
             featured_image = VALUES(featured_image),
             content = VALUES(content),
             category = VALUES(category),
             tags = VALUES(tags),
             author = VALUES(author),
             published_at = VALUES(published_at),
             status = VALUES(status),
             is_ticker = VALUES(is_ticker),
             seo_title = VALUES(seo_title),
             seo_description = VALUES(seo_description)`,
          [
            next.id,
            next.slug,
            next.title,
            next.excerpt,
            next.featuredImage || '',
            next.content,
            next.category,
            JSON.stringify(next.tags || []),
            next.author,
            next.publishedAt,
            next.status,
            next.isTicker ? 1 : 0,
            next.seoTitle,
            next.seoDescription,
          ],
        )
        .catch((e) => console.error('MySQL blogs mirror error:', e));
    }
    return clone(next);
  },
  async deleteBlog(id: string, actor: string) {
    const existing = state.blogs.find((b) => b.id === id);
    if (!existing) return false;
    state.blogs = state.blogs.filter((b) => b.id !== id);
    if (mysqlPool) {
      await mysqlPool
        .execute('DELETE FROM blogs WHERE id = ?', [id])
        .catch((e) => console.error('MySQL blogs delete error:', e));
    }
    bumpVersion();
    addAuditLog(actor, 'DELETE', 'blogs', id, `Deleted blog "${existing.title}".`);
    return true;
  },

  // Case Studies
  getCaseStudies: (includeDrafts = false) =>
    clone(state.caseStudies.filter((c) => includeDrafts || c.status === 'published').sort((a, b) => a.sortOrder - b.sortOrder)),
  createCaseStudy(input: Omit<CaseStudyRecord, 'id' | 'updatedAt'>, actor: string) {
    const item: CaseStudyRecord = { ...input, id: createId('cs'), updatedAt: nowIso() };
    state.caseStudies.push(item);
    bumpVersion();
    addAuditLog(actor, 'CREATE', 'case_studies', item.id, `Added case study "${item.title}".`);
    return clone(item);
  },
  updateCaseStudy(id: string, patch: Partial<CaseStudyRecord>, actor: string) {
    const idx = state.caseStudies.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    state.caseStudies[idx] = { ...state.caseStudies[idx], ...patch, id, updatedAt: nowIso() };
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'case_studies', id, `Updated case study "${state.caseStudies[idx].title}".`);
    return clone(state.caseStudies[idx]);
  },
  deleteCaseStudy(id: string, actor: string) {
    const existing = state.caseStudies.find((c) => c.id === id);
    if (!existing) return false;
    state.caseStudies = state.caseStudies.filter((c) => c.id !== id);
    bumpVersion();
    addAuditLog(actor, 'DELETE', 'case_studies', id, `Deleted case study "${existing.title}".`);
    return true;
  },

  // Testimonials
  getTestimonials: (includeAll = false) =>
    clone(
      state.testimonials
        .filter((t) => includeAll || (t.isActive && t.isVerified))
        .sort((a, b) => {
          const orderDiff = (a.sortOrder ?? 99) - (b.sortOrder ?? 99);
          if (orderDiff !== 0) return orderDiff;
          return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
        }),
    ),
  createTestimonial(input: Omit<TestimonialRecord, 'id' | 'updatedAt'>, actor: string) {
    const item: TestimonialRecord = {
      ...input,
      profileImage: input.profileImage || '',
      isFeatured: Boolean(input.isFeatured),
      id: createId('tst'),
      updatedAt: nowIso(),
    };
    state.testimonials.push(item);
    bumpVersion();
    addAuditLog(actor, 'CREATE', 'testimonials', item.id, `Added testimonial from "${item.authorName}".`);
    void mirrorTestimonialToMysql(item).catch((e) => console.error('MySQL testimonial mirror error:', e));
    return clone(item);
  },
  updateTestimonial(id: string, patch: Partial<TestimonialRecord>, actor: string) {
    const idx = state.testimonials.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    state.testimonials[idx] = { ...state.testimonials[idx], ...patch, id, updatedAt: nowIso() };
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'testimonials', id, `Updated testimonial "${state.testimonials[idx].authorName}".`);
    void mirrorTestimonialToMysql(state.testimonials[idx]).catch((e) => console.error('MySQL testimonial mirror error:', e));
    return clone(state.testimonials[idx]);
  },
  deleteTestimonial(id: string, actor: string) {
    const existing = state.testimonials.find((t) => t.id === id);
    if (!existing) return false;
    state.testimonials = state.testimonials.filter((t) => t.id !== id);
    bumpVersion();
    addAuditLog(actor, 'DELETE', 'testimonials', id, `Deleted testimonial "${existing.authorName}".`);
    void deleteTestimonialFromMysql(id).catch((e) => console.error('MySQL testimonial delete error:', e));
    return true;
  },

  // FAQs
  getFaqs: (includeInactive = false) =>
    clone(state.faqs.filter((f) => includeInactive || f.isActive).sort((a, b) => a.sortOrder - b.sortOrder)),
  createFaq(input: Omit<FaqRecord, 'id' | 'updatedAt'>, actor: string) {
    const item: FaqRecord = { ...input, id: createId('faq'), updatedAt: nowIso() };
    state.faqs.push(item);
    bumpVersion();
    addAuditLog(actor, 'CREATE', 'faqs', item.id, `Added FAQ "${item.question.slice(0, 60)}".`);
    return clone(item);
  },
  updateFaq(id: string, patch: Partial<FaqRecord>, actor: string) {
    const idx = state.faqs.findIndex((f) => f.id === id);
    if (idx === -1) return null;
    state.faqs[idx] = { ...state.faqs[idx], ...patch, id, updatedAt: nowIso() };
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'faqs', id, `Updated FAQ "${state.faqs[idx].question.slice(0, 60)}".`);
    return clone(state.faqs[idx]);
  },
  deleteFaq(id: string, actor: string) {
    const existing = state.faqs.find((f) => f.id === id);
    if (!existing) return false;
    state.faqs = state.faqs.filter((f) => f.id !== id);
    bumpVersion();
    addAuditLog(actor, 'DELETE', 'faqs', id, `Deleted FAQ "${existing.question.slice(0, 60)}".`);
    return true;
  },

  // Calculators
  getCalculators: (includeDisabled = false) =>
    clone(state.calculators.filter((c) => includeDisabled || c.isEnabled).sort((a, b) => a.sortOrder - b.sortOrder)),
  updateCalculator(id: string, patch: Partial<CalculatorRecord>, actor: string) {
    const idx = state.calculators.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    state.calculators[idx] = { ...state.calculators[idx], ...patch, id, updatedAt: nowIso() };
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'calculators', id, `Updated calculator "${state.calculators[idx].title}".`);
    return clone(state.calculators[idx]);
  },

  // Enquiries
  getEnquiries: () => clone(state.enquiries),
  async createEnquiry(input: Omit<EnquiryRecord, 'id' | 'status' | 'internalNotes' | 'createdAt' | 'updatedAt'>) {
    const item: EnquiryRecord = {
      ...input,
      id: createId('enq'),
      status: 'new',
      internalNotes: '',
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };
    state.enquiries.unshift(item);
    addAuditLog('public_form', 'CREATE', 'enquiries', item.id, `New enquiry from ${item.fullName} (${item.sourcePage}).`);
    await mirrorEnquiryToMysql(item).catch((e) => {
      if (isMysqlConnectionError(e)) {
        fallbackToRuntimeMemory(e);
        return;
      }
      console.error('MySQL mirror error:', e);
    });
    return clone(item);
  },
  async updateEnquiry(id: string, patch: Partial<Pick<EnquiryRecord, 'status' | 'internalNotes'>>, actor: string) {
    const idx = state.enquiries.findIndex((e) => e.id === id);
    if (idx === -1) return null;
    state.enquiries[idx] = { ...state.enquiries[idx], ...patch, updatedAt: nowIso() };
    addAuditLog(actor, 'UPDATE', 'enquiries', id, `Updated enquiry ${id} status to ${state.enquiries[idx].status}.`);
    await mirrorEnquiryToMysql(state.enquiries[idx]).catch((e) => {
      if (isMysqlConnectionError(e)) {
        fallbackToRuntimeMemory(e);
        return;
      }
      console.error('MySQL mirror error:', e);
    });
    return clone(state.enquiries[idx]);
  },

  // Newsletter Subscribers
  async getNewsletterSubscribers(search?: string): Promise<NewsletterSubscriber[]> {
    try {
      const fromMysql = await fetchNewsletterFromMysql(search);
      if (fromMysql) return fromMysql;
    } catch (err) {
      if (isMysqlConnectionError(err)) {
        fallbackToRuntimeMemory(err);
      } else {
        console.error('MySQL newsletter read fallback:', err);
      }
    }
    const q = (search || '').trim().toLowerCase();
    const list = q
      ? state.newsletterSubscribers.filter(
          (s) => s.email.toLowerCase().includes(q) || s.sourcePage.toLowerCase().includes(q),
        )
      : state.newsletterSubscribers;
    return clone(list);
  },
  async createNewsletterSubscriber(
    emailInput: string,
    sourcePage = 'footer',
  ): Promise<{ duplicate: boolean; subscriber?: NewsletterSubscriber }> {
    const normalizedEmail = emailInput.trim().toLowerCase();
    const existingMem = state.newsletterSubscribers.some(
      (s) => s.email.toLowerCase() === normalizedEmail,
    );
    if (existingMem) {
      return { duplicate: true };
    }

    const item: NewsletterSubscriber = {
      id: createId('nws'),
      email: normalizedEmail,
      sourcePage: sourcePage.trim().slice(0, 120) || 'footer',
      status: 'subscribed',
      subscribedAt: nowIso(),
    };

    if (mysqlPool) {
      try {
        await mirrorNewsletterToMysql(item);
      } catch (err: unknown) {
        const mysqlErr = err as { code?: string };
        if (mysqlErr?.code === 'ER_DUP_ENTRY') {
          return { duplicate: true };
        }
        if (isMysqlConnectionError(err)) {
          fallbackToRuntimeMemory(err);
        } else {
          console.error('MySQL newsletter mirror error (falling back to runtime memory):', err);
        }
      }
    }

    state.newsletterSubscribers.unshift(item);
    addAuditLog('public_form', 'CREATE', 'newsletter_subscribers', item.id, `Newsletter signup: ${item.email} (${item.sourcePage}).`);
    return { duplicate: false, subscriber: clone(item) };
  },
  async deleteNewsletterSubscriber(id: string, actor: string): Promise<boolean> {
    const existing = state.newsletterSubscribers.find((s) => s.id === id);
    if (mysqlPool) {
      await deleteNewsletterFromMysql(id).catch((e) => {
        if (isMysqlConnectionError(e)) {
          fallbackToRuntimeMemory(e);
          return;
        }
        console.error('MySQL newsletter delete error:', e);
      });
    }
    if (!existing) {
      // Also allow deleting rows that exist solely in MySQL
      addAuditLog(actor, 'DELETE', 'newsletter_subscribers', id, `Removed newsletter subscriber ${id}.`);
      return Boolean(mysqlPool);
    }
    state.newsletterSubscribers = state.newsletterSubscribers.filter((s) => s.id !== id);
    addAuditLog(actor, 'DELETE', 'newsletter_subscribers', id, `Removed newsletter subscriber ${existing.email}.`);
    return true;
  },

  // Media Library
  getMedia: () => clone(state.media),
  addMedia(record: Omit<MediaRecord, 'id' | 'createdAt'>, actor: string) {
    const item: MediaRecord = { ...record, id: createId('med'), createdAt: nowIso() };
    state.media.unshift(item);
    addAuditLog(actor, 'UPLOAD', 'media_library', item.id, `Uploaded media "${item.originalName}".`);
    return clone(item);
  },
  deleteMedia(id: string, actor: string) {
    const existing = state.media.find((m) => m.id === id);
    if (!existing) return null;
    state.media = state.media.filter((m) => m.id !== id);
    addAuditLog(actor, 'DELETE', 'media_library', id, `Deleted media "${existing.originalName}".`);
    return clone(existing);
  },

  // About Page Content & Founders
  getAboutContent: () => clone(state.aboutContent),
  async updateAboutContent(patch: Partial<AboutPageContent>, actor: string) {
    const next: AboutPageContent = {
      ...state.aboutContent,
      ...(patch.introHeading !== undefined ? { introHeading: String(patch.introHeading).trim().slice(0, 160) } : {}),
      ...(patch.introBody !== undefined ? { introBody: String(patch.introBody).trim().slice(0, 3000) } : {}),
      ...(patch.taglinePrefix !== undefined ? { taglinePrefix: String(patch.taglinePrefix).trim().slice(0, 80) } : {}),
      ...(patch.taglineHighlight !== undefined ? { taglineHighlight: String(patch.taglineHighlight).trim().slice(0, 120) } : {}),
      ...(patch.taglineDescription !== undefined ? { taglineDescription: String(patch.taglineDescription).trim().slice(0, 800) } : {}),
      ...(patch.clientsHeading !== undefined ? { clientsHeading: String(patch.clientsHeading).trim().slice(0, 120) } : {}),
      ...(patch.clientsSubheading !== undefined ? { clientsSubheading: String(patch.clientsSubheading).trim().slice(0, 400) } : {}),
      ...(patch.marqueeSpeedSeconds !== undefined && Number.isFinite(Number(patch.marqueeSpeedSeconds))
        ? { marqueeSpeedSeconds: Math.min(90, Math.max(12, Math.round(Number(patch.marqueeSpeedSeconds)))) }
        : {}),
    };
    state.aboutContent = next;
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'about_content', 'about', 'Updated About Us introduction, tagline, and clients carousel settings.');
    await mirrorAboutContentToMysql(next).catch((e) => console.error('MySQL about_content mirror error:', e));
    return clone(next);
  },

  getAboutSections: (includeInactive = false) =>
    clone(
      includeInactive
        ? state.aboutSections
        : state.aboutSections.filter((s) => s.status === 'active'),
    ),
  async updateAboutSection(
    sectionKey: string,
    patch: Partial<AboutUsSectionRecord>,
    actor: string,
  ) {
    const idx = state.aboutSections.findIndex((s) => s.sectionKey === sectionKey);
    if (idx === -1) return null;
    const prev = state.aboutSections[idx];
    const rawBg = patch.bgColor !== undefined ? String(patch.bgColor).trim().slice(0, 32) : undefined;
    const validBg = rawBg === undefined ? undefined : /^#[0-9a-fA-F]{6}$/.test(rawBg) ? rawBg.toUpperCase() : '';
    const next: AboutUsSectionRecord = {
      ...prev,
      ...(patch.heading !== undefined ? { heading: String(patch.heading).trim().slice(0, 255) } : {}),
      ...(patch.description !== undefined ? { description: String(patch.description).trim().slice(0, 3000) } : {}),
      ...(patch.image !== undefined ? { image: String(patch.image).trim().slice(0, 500) } : {}),
      ...(validBg !== undefined ? { bgColor: validBg } : {}),
      ...(patch.buttonText !== undefined ? { buttonText: String(patch.buttonText).trim().slice(0, 120) } : {}),
      ...(patch.buttonUrl !== undefined ? { buttonUrl: String(patch.buttonUrl).trim().slice(0, 500) } : {}),
      ...(patch.status === 'active' || patch.status === 'inactive' ? { status: patch.status } : {}),
      updatedAt: nowIso(),
    };
    state.aboutSections[idx] = next;
    // Keep legacy aboutContent in sync for intro/tagline/clients
    if (next.sectionKey === 'intro') {
      state.aboutContent = {
        ...state.aboutContent,
        introHeading: next.heading,
        introBody: next.description,
      };
    } else if (next.sectionKey === 'clients') {
      state.aboutContent = {
        ...state.aboutContent,
        clientsHeading: next.heading,
        clientsSubheading: next.description,
      };
    } else if (next.sectionKey === 'tagline') {
      const parts = next.heading.split(/\s*[–—-]\s*/);
      state.aboutContent = {
        ...state.aboutContent,
        taglinePrefix: parts[0] || 'Our Tagline',
        taglineHighlight: parts.slice(1).join(' – ') || 'IDEA TO LAUNCH',
        taglineDescription: next.description,
      };
    }
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'about_us_content', next.id, `Updated About Us "${next.sectionKey}" section.`);
    await mirrorAboutSectionToMysql(next).catch((e) => console.error('MySQL about_us_content mirror error:', e));
    return clone(next);
  },

  getFounders: (includeInactive = false) =>
    clone(
      state.founders
        .filter((f) => includeInactive || f.isActive)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    ),
  async reorderFounders(orderedIds: string[], actor: string) {
    const map = new Map(state.founders.map((f) => [f.id, f]));
    let order = 1;
    const nextList: FounderProfile[] = [];
    for (const id of orderedIds) {
      const found = map.get(id);
      if (found) {
        nextList.push({ ...found, sortOrder: order++, updatedAt: nowIso() });
        map.delete(id);
      }
    }
    for (const remaining of map.values()) {
      nextList.push({ ...remaining, sortOrder: order++, updatedAt: nowIso() });
    }
    state.founders = nextList;
    if (mysqlPool) {
      for (const item of nextList) {
        await mysqlPool
          .execute('UPDATE founder_profiles SET sort_order = ? WHERE id = ?', [item.sortOrder, item.id])
          .catch((e) => console.error('MySQL founder_profiles reorder error:', e));
      }
    }
    bumpVersion();
    addAuditLog(actor, 'REORDER', 'founder_profiles', 'all', 'Reordered founder profiles display order.');
    return clone(state.founders);
  },
  async updateFounder(id: string, patch: Partial<FounderProfile>, actor: string) {
    const idx = state.founders.findIndex((f) => f.id === id);
    if (idx === -1) return null;
    const prev = state.founders[idx];
    const next: FounderProfile = {
      ...prev,
      ...(patch.name !== undefined ? { name: String(patch.name).trim().slice(0, 160) } : {}),
      ...(patch.designation !== undefined ? { designation: String(patch.designation).trim().slice(0, 160) } : {}),
      ...(patch.qualifications !== undefined ? { qualifications: String(patch.qualifications).trim().slice(0, 255) } : {}),
      ...(patch.biography !== undefined ? { biography: String(patch.biography).trim().slice(0, 2500) } : {}),
      ...(Array.isArray(patch.expertise)
        ? { expertise: patch.expertise.map((e) => String(e).trim()).filter(Boolean).slice(0, 12) }
        : {}),
      ...(patch.photoUrl !== undefined ? { photoUrl: String(patch.photoUrl).trim().slice(0, 500) } : {}),
      ...(patch.photoAlt !== undefined ? { photoAlt: String(patch.photoAlt).trim().slice(0, 255) } : {}),
      ...(patch.sortOrder !== undefined && Number.isFinite(Number(patch.sortOrder))
        ? { sortOrder: Number(patch.sortOrder) }
        : {}),
      ...(typeof patch.isActive === 'boolean' ? { isActive: patch.isActive } : {}),
      id,
      updatedAt: nowIso(),
    };
    state.founders[idx] = next;
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'founder_profiles', id, `Updated founder profile "${next.name}".`);
    await mirrorFounderToMysql(next).catch((e) => console.error('MySQL founder_profiles mirror error:', e));
    return clone(next);
  },

  // Client Logos (Our Clients continuous carousel)
  getClientLogos: (includeInactive = false) =>
    clone(
      state.clientLogos
        .filter((c) => includeInactive || c.isActive)
        .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name)),
    ),
  async createClientLogo(
    input: Omit<ClientLogoRecord, 'id' | 'createdAt' | 'updatedAt'>,
    actor: string,
  ) {
    const now = nowIso();
    const item: ClientLogoRecord = {
      ...input,
      id: createId('cli'),
      name: String(input.name || '').trim().slice(0, 180),
      logoUrl: String(input.logoUrl || '').trim().slice(0, 500),
      websiteUrl: String(input.websiteUrl || '').trim().slice(0, 500),
      altText: String(input.altText || input.name || 'Client logo').trim().slice(0, 255),
      isActive: input.isActive !== false,
      sortOrder: Number.isFinite(Number(input.sortOrder))
        ? Number(input.sortOrder)
        : state.clientLogos.length + 1,
      createdAt: now,
      updatedAt: now,
    };
    state.clientLogos.push(item);
    bumpVersion();
    addAuditLog(actor, 'CREATE', 'client_logos', item.id, `Added client logo "${item.name}".`);
    await mirrorClientLogoToMysql(item).catch((e) => console.error('MySQL client_logos insert error:', e));
    return clone(item);
  },
  async updateClientLogo(id: string, patch: Partial<ClientLogoRecord>, actor: string) {
    const idx = state.clientLogos.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    const prev = state.clientLogos[idx];
    const next: ClientLogoRecord = {
      ...prev,
      ...(patch.name !== undefined ? { name: String(patch.name).trim().slice(0, 180) } : {}),
      ...(patch.logoUrl !== undefined ? { logoUrl: String(patch.logoUrl).trim().slice(0, 500) } : {}),
      ...(patch.websiteUrl !== undefined ? { websiteUrl: String(patch.websiteUrl).trim().slice(0, 500) } : {}),
      ...(patch.altText !== undefined ? { altText: String(patch.altText).trim().slice(0, 255) } : {}),
      ...(typeof patch.isActive === 'boolean' ? { isActive: patch.isActive } : {}),
      ...(patch.sortOrder !== undefined && Number.isFinite(Number(patch.sortOrder))
        ? { sortOrder: Number(patch.sortOrder) }
        : {}),
      id,
      updatedAt: nowIso(),
    };
    state.clientLogos[idx] = next;
    bumpVersion();
    addAuditLog(actor, 'UPDATE', 'client_logos', id, `Updated client logo "${next.name}".`);
    await mirrorClientLogoToMysql(next).catch((e) => console.error('MySQL client_logos update error:', e));
    return clone(next);
  },
  async reorderClientLogos(orderedIds: string[], actor: string) {
    const map = new Map(state.clientLogos.map((c) => [c.id, c]));
    let order = 1;
    const nextList: ClientLogoRecord[] = [];
    for (const id of orderedIds) {
      const found = map.get(id);
      if (found) {
        nextList.push({ ...found, sortOrder: order++, updatedAt: nowIso() });
        map.delete(id);
      }
    }
    for (const remaining of map.values()) {
      nextList.push({ ...remaining, sortOrder: order++, updatedAt: nowIso() });
    }
    state.clientLogos = nextList;
    if (mysqlPool) {
      for (const item of nextList) {
        await mysqlPool
          .execute('UPDATE client_logos SET sort_order = ? WHERE id = ?', [item.sortOrder, item.id])
          .catch((e) => console.error('MySQL client_logos reorder error:', e));
      }
    }
    bumpVersion();
    addAuditLog(actor, 'REORDER', 'client_logos', 'all', 'Reordered client logos carousel display order.');
    return clone(state.clientLogos);
  },
  async deleteClientLogo(id: string, actor: string) {
    const existing = state.clientLogos.find((c) => c.id === id);
    if (!existing) return false;
    state.clientLogos = state.clientLogos
      .filter((c) => c.id !== id)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((c, idx) => ({ ...c, sortOrder: idx + 1 }));
    bumpVersion();
    addAuditLog(actor, 'DELETE', 'client_logos', id, `Deleted client logo "${existing.name}".`);
    await deleteClientLogoFromMysql(id).catch((e) => console.error('MySQL client_logos delete error:', e));
    return true;
  },

  // Dashboard
  getDashboardStats(): AdminDashboardStats {
    return {
      totalEnquiries: state.enquiries.length,
      newEnquiries: state.enquiries.filter((e) => e.status === 'new').length,
      totalServices: state.services.length,
      totalSchemes: state.schemes.length,
      totalStates: state.states.length,
      totalBlogs: state.blogs.length,
      totalCaseStudies: state.caseStudies.length,
      totalFaqs: state.faqs.length,
      totalClientLogos: state.clientLogos.length,
      storageMode,
      recentEnquiries: clone(state.enquiries.slice(0, 6)),
      recentUpdates: clone(state.auditLogs.slice(0, 10)),
    };
  },

  getAuditLogs: () => clone(state.auditLogs.slice(0, 60)),
};
