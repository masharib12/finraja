export type ContentStatus = 'draft' | 'published';

export interface SiteSettings {
  siteName: string;
  tagline: string;
  legalName: string;
  incorporatedYear: string;
  logoText: string;
  primaryColor: string;
  accentColor: string;
  phonePrimary: string;
  phoneSecondary: string;
  emailPrimary: string;
  emailSecondary: string;
  whatsappNumber: string;
  address: string;
  cityState: string;
  headerCtaLabel: string;
  headerCtaUrl: string;
  footerSummary: string;
  copyrightText: string;
  googleProfileUrl: string;
  googleRatingLabel: string;
  consultationFeeNote: string;
  seoDefaultTitle: string;
  seoDefaultDescription: string;
  socialLinks: {
    linkedin: string;
    twitter: string;
    facebook: string;
    youtube: string;
    instagram: string;
  };
}

export type PreloaderAnimation = 'rocket_launch' | 'pulse_glow' | 'bar_sweep';
export type LogoVariantChoice = 'primary' | 'light' | 'dark' | 'mobile';

export interface BrandColours {
  primaryBlue: string;
  secondaryNavy: string;
  accentYellow: string;
  accentOrange: string;
  mainBg: string;
  sectionBg: string;
  textColor: string;
  buttonBg: string;
  buttonHover: string;
}

export interface HeaderBrandingSettings {
  showLogo: boolean;
  logoVariant: LogoVariantChoice;
  logoHeight: number;
  bgColor: string;
  textColor: string;
  sticky: boolean;
}

export interface FooterBrandingSettings {
  showLogo: boolean;
  logoVariant: LogoVariantChoice;
  logoHeight: number;
  bgColor: string;
  textColor: string;
  showLogoSurface: boolean;
}

export interface WebsiteBranding {
  id: string;
  primaryLogo: string;
  lightLogo: string;
  darkLogo: string;
  mobileLogo: string;
  favicon: string;
  logoAltText: string;
  headerLogoWidth: number;
  footerLogoWidth: number;
  preloaderLogo: string;
  preloaderEnabled: boolean;
  preloaderBackground: string;
  preloaderAnimation: PreloaderAnimation;
  preloaderDuration: number;
  preloaderShowProgress: boolean;
  headerSettings: HeaderBrandingSettings;
  footerSettings: FooterBrandingSettings;
  brandColours: BrandColours;
  isActive: boolean;
  updatedAt: string;
}

export interface HomepageSectionConfig {
  id: string;
  key: string;
  label: string;
  isEnabled: boolean;
  sortOrder: number;
  heading: string;
  subheading: string;
  payload?: Record<string, unknown>;
}

export interface ProcessStageItem {
  id?: string;
  stage: string;
  title: string;
  description: string;
  timeline: string;
  icon?: string;
  sortOrder?: number;
  checklist: string[];
}

export interface ApplicationTrackerStep {
  id: string;
  label: string;
  state: 'completed' | 'active' | 'pending';
  sortOrder: number;
}

export interface ApplicationTrackerConfig {
  eyebrow: string;
  cardLabel: string;
  title: string;
  badgeLabel: string;
  progressPercent: number;
  disclaimer: string;
  steps: ApplicationTrackerStep[];
}

export interface TestimonialsSectionConfig {
  heading: string;
  description: string;
  ctaLabel: string;
  ctaUrl: string;
  showCta: boolean;
}

export interface HomepageData {
  heroEyebrow: string;
  heroTitle: string;
  heroH3Subtitle?: string;
  heroSubtitle: string;
  heroPrimaryCtaLabel: string;
  heroPrimaryCtaUrl: string;
  heroSecondaryCtaLabel: string;
  heroSecondaryCtaUrl: string;
  heroTrustPoints: string[];
  stats: Array<{ id: string; value: string; label: string; detail: string }>;
  processStages: ProcessStageItem[];
  applicationTracker?: ApplicationTrackerConfig;
  testimonialsSection?: TestimonialsSectionConfig;
  whyChooseItems: Array<{ title: string; description: string }>;
  benefitExample: {
    title: string;
    subtitle: string;
    projectCostCr: number;
    disclaimer: string;
    components: Array<{ label: string; amountCr: number; color: string; note: string }>;
  };
  sections: HomepageSectionConfig[];
}

export interface HomepageStatistic {
  id: string;
  statKey: string;
  value: string;
  label: string;
  description: string;
  icon: string;
  isVerified: boolean;
  isEnabled: boolean;
  sortOrder: number;
  updatedAt: string;
}

export interface MenuItem {
  id: string;
  parentId: string | null;
  label: string;
  url: string;
  description: string;
  icon: string;
  columnGroup: string;
  isMegaMenu: boolean;
  isFeatured: boolean;
  showDesktop: boolean;
  showMobile: boolean;
  isEnabled: boolean;
  sortOrder: number;
}

export interface PageRecord {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  content: string;
  bannerImage: string;
  template: string;
  status: ContentStatus;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  sortOrder: number;
  updatedAt: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceSchemeMetric {
  label: string;
  value: string;
  cap?: string;
  note?: string;
  icon?: string;
}

export interface ServiceSchemeStep {
  stepLabel: string;
  percent?: number;
  title: string;
  description: string;
}

export interface ServiceSchemeCard {
  title: string;
  description?: string;
  icon?: string;
  subheading?: string;
  bullets?: string[];
  boldBulletLabels?: boolean;
  extraBody?: string;
  extraBullets?: string[];
  bulletStyle?: 'check' | 'dot';
}

export interface ServiceSchemeTableGroupHeader {
  label: string;
  colSpan: number;
  align?: 'left' | 'center' | 'right';
}

export interface ServiceSchemeTableColumn {
  label: string;
  align?: 'left' | 'center' | 'right';
}

export interface ServiceSchemeTableRow {
  cells: string[];
  isTotal?: boolean;
}

export interface ServiceSchemeTable {
  title?: string;
  caption?: string;
  highlightColumn?: number;
  groupHeaders?: ServiceSchemeTableGroupHeader[];
  columns: ServiceSchemeTableColumn[];
  rows: ServiceSchemeTableRow[];
}

export interface ServiceSchemeNumberedItem {
  number?: string;
  text: string;
  subItems?: string[];
}

export interface ServiceSchemeAccordionItem {
  id: string;
  badge?: string;
  title: string;
  intro?: string;
  items: ServiceSchemeNumberedItem[];
  closingNote?: string;
}

export interface ServiceSchemeSubsection {
  heading?: string;
  body?: string;
  accent?: 'default' | 'navy' | 'blue' | 'amber';
  bullets?: string[];
  bulletStyle?: 'disc' | 'decimal' | 'roman';
  numberedItems?: ServiceSchemeNumberedItem[];
  cards?: ServiceSchemeCard[];
  tables?: ServiceSchemeTable[];
  steps?: ServiceSchemeStep[];
  subsections?: ServiceSchemeSubsection[];
}

export interface ServiceSchemeTab {
  id: string;
  title: string;
  isEnabled: boolean;
  sortOrder: number;
  leadHeading?: string;
  intro?: string;
  subheading?: string;
  bullets?: string[];
  bulletStyle?: 'disc' | 'decimal' | 'roman';
  secondarySubheading?: string;
  secondaryBullets?: string[];
  tables?: ServiceSchemeTable[];
  metricsHeading?: string;
  metrics?: ServiceSchemeMetric[];
  steps?: ServiceSchemeStep[];
  cards?: ServiceSchemeCard[];
  accordionsEyebrow?: string;
  accordionsHeading?: string;
  accordionsDescription?: string;
  accordions?: ServiceSchemeAccordionItem[];
  accordionsDefaultOpen?: boolean;
  secondarySections?: ServiceSchemeSubsection[];
  note?: string;
  ctaHeading?: string;
  ctaDescription?: string;
  ctaButtonLabel?: string;
  ctaButtonUrl?: string;
}

export interface ServiceSchemeSection {
  id: string;
  numberLabel: string;
  title: string;
  shortIntro?: string;
  icon?: string;
  image?: string;
  statusLabel?: string;
  adminWarning?: string;
  tabLayout?: 'horizontal' | 'vertical';
  isEnabled: boolean;
  sortOrder: number;
  tabs: ServiceSchemeTab[];
}

export interface ServiceEnquirySection {
  heading: string;
  description: string;
  buttonLabel: string;
  buttonUrl?: string;
}

export interface ServiceCategoryRecord {
  id: string;
  slug: string;
  name: string;
  description: string;
  subLabel?: string;
  icon: string;
  isActive: boolean;
  sortOrder: number;
  updatedAt?: string;
}

export interface ServiceRecord {
  id: string;
  categoryId?: string;
  slug: string;
  destinationUrl?: string;
  category: string;
  subGroup?: string;
  title: string;
  pageHeading?: string;
  shortDescription: string;
  detailedContent: string;
  overview?: string;
  icon: string;
  iconImage?: string;
  bannerImage: string;
  deliverables: string[];
  whatWeProvide?: string[];
  whoCanBenefit?: string[];
  keyBenefits?: string[];
  processSteps?: ServiceProcessStep[];
  requiredDocuments?: string[];
  faqs?: ServiceFaqItem[];
  schemeSections?: ServiceSchemeSection[];
  pageTags?: string[];
  enquirySection?: ServiceEnquirySection;
  ctaLabel?: string;
  ctaUrl?: string;
  isFeatured?: boolean;
  needsContentReview?: boolean;
  seoTitle: string;
  seoDescription: string;
  seoKeywords?: string;
  isActive: boolean;
  sortOrder: number;
  updatedAt: string;
}

export interface SchemeCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  highlightBenefit: string;
  image?: string;
  icon: string;
  isActive: boolean;
  status?: 'active' | 'inactive';
  sortOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface SchemeBenefitTier {
  unitSize: string;
  benefit: string;
  maximum: string;
  period: string;
}

export interface SchemeArticleSection {
  id: string;
  heading: string;
  intro?: string;
  tableTitle?: string;
  table?: ServiceSchemeTable;
  supportingParagraph?: string;
}

export interface SchemeRelatedPostItem {
  title: string;
  date: string;
  slug?: string;
}

export interface SchemeContactCta {
  heading: string;
  prefixText?: string;
  phoneLabel: string;
  phoneHref: string;
  middleText?: string;
  linkLabel: string;
  linkUrl: string;
  suffixText?: string;
}

export interface SchemeRecord {
  id: string;
  slug: string;
  title: string;
  level: 'Central' | 'State';
  categoryId: string;
  sector: string;
  states: string[];
  unitSizes?: string[];
  summary: string;
  introduction: string;
  benefitHeadline: string;
  maxAssistance: string;
  whoCanApplyShort: string;
  validityDate: string;
  benefitTiers: SchemeBenefitTier[];
  eligibility: string[];
  requiredDocuments: string[];
  applicationSteps: string[];
  faqs?: Array<{ question: string; answer: string }>;
  workedExample: string;
  officialNotificationUrl: string;
  externalUrl?: string;
  featuredImage?: string;
  iconUrl?: string;
  sortOrder?: number;
  showInStateDetail?: boolean;
  downloadChecklistUrl: string;
  reviewedBy: string;
  authorName?: string;
  publishedDate?: string;
  publishedTime?: string;
  articleSections?: SchemeArticleSection[];
  conclusion?: {
    heading: string;
    paragraphs: string[];
    contactCta?: SchemeContactCta;
  };
  showShareAndComments?: boolean;
  relatedPosts?: SchemeRelatedPostItem[];
  isFeatured: boolean;
  status: ContentStatus;
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
}

export interface StatePolicyItem {
  id: string;
  name: string;
  description: string;
  isVisible: boolean;
  sortOrder: number;
}

export interface StateRecord {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  backgroundImage: string;
  iconUrl?: string;
  policySummary: string;
  keyPolicies: string[];
  policyItems?: StatePolicyItem[];
  sectors: string[];
  unitSizes: string[];
  publishedSchemeCount?: number;
  isPublished: boolean;
  sortOrder: number;
  updatedAt: string;
}

export interface StateSchemesBanner {
  id: string;
  heading: string;
  subtitle: string;
  backgroundImage: string;
  imagePosition: 'top' | 'center' | 'bottom';
  isEnabled: boolean;
  updatedAt: string;
}

export interface BlogRecord {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  category: string;
  tags: string[];
  author: string;
  publishedAt: string;
  status: ContentStatus;
  isTicker: boolean;
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
}

export interface CaseStudyRecord {
  id: string;
  slug: string;
  title: string;
  industry: string;
  location: string;
  schemeName: string;
  projectCost: string;
  sanctionedAmount: string;
  timelineMonths: string;
  problem: string;
  finrajaContribution: string;
  result: string;
  clientQuote: string;
  clientAttribution: string;
  stageReached: string;
  consentVerified: boolean;
  status: ContentStatus;
  sortOrder: number;
  updatedAt: string;
}

export interface TestimonialRecord {
  id: string;
  authorName: string;
  designation: string;
  company: string;
  profileImage?: string;
  quote: string;
  rating: number;
  sourceUrl: string;
  isVerified: boolean;
  isFeatured?: boolean;
  isActive: boolean;
  sortOrder: number;
  updatedAt: string;
}

export interface FaqRecord {
  id: string;
  question: string;
  answer: string;
  category: string;
  isActive: boolean;
  sortOrder: number;
  updatedAt: string;
}

export interface CalculatorParameter {
  id: string;
  key: string;
  label: string;
  value: number;
  unit: string;
  notes: string;
}

export interface CalculatorRecord {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: 'emi' | 'interest_subsidy_comparison' | 'maharashtra_interest_subsidy';
  disclaimer: string;
  isEnabled: boolean;
  sortOrder: number;
  seoTitle: string;
  seoDescription: string;
  parameters: CalculatorParameter[];
  updatedAt: string;
}

export interface EnquiryRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceOrScheme: string;
  industry: string;
  state: string;
  district: string;
  projectCost: string;
  unitSize: string;
  projectStage: string;
  message: string;
  sourcePage: string;
  status: 'new' | 'contacted' | 'in_review' | 'closed';
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  sourcePage: string;
  status: 'subscribed';
  subscribedAt: string;
}

export interface MediaRecord {
  id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  folder: string;
  url: string;
  altText: string;
  createdAt: string;
}

export interface AuditLogRecord {
  id: string;
  actorEmail: string;
  action: string;
  resource: string;
  resourceId: string;
  summary: string;
  createdAt: string;
}

export interface FounderProfile {
  id: string;
  name: string;
  designation: string;
  qualifications: string;
  biography: string;
  expertise: string[];
  photoUrl: string;
  photoAlt: string;
  sortOrder: number;
  isActive: boolean;
  updatedAt: string;
}

export interface ClientLogoRecord {
  id: string;
  name: string;
  logoUrl: string;
  websiteUrl: string;
  altText: string;
  isActive: boolean;
  sortOrder: number;
  createdAt?: string;
  updatedAt: string;
}

export interface AboutUsSectionRecord {
  id: string;
  sectionKey: 'hero' | 'founders' | 'intro' | 'tagline' | 'clients' | 'head_office';
  heading: string;
  description: string;
  image: string;
  bgColor?: string;
  buttonText: string;
  buttonUrl: string;
  status: 'active' | 'inactive';
  updatedAt: string;
}

export interface AboutPageContent {
  introHeading: string;
  introBody: string;
  taglinePrefix: string;
  taglineHighlight: string;
  taglineDescription: string;
  clientsHeading: string;
  clientsSubheading: string;
  marqueeSpeedSeconds: number;
}

export interface AdminDashboardStats {
  totalEnquiries: number;
  newEnquiries: number;
  totalServices: number;
  totalSchemes: number;
  totalStates: number;
  totalBlogs: number;
  totalCaseStudies: number;
  totalFaqs: number;
  totalClientLogos: number;
  storageMode: 'mysql8' | 'runtime_memory';
  recentEnquiries: EnquiryRecord[];
  recentUpdates: AuditLogRecord[];
}
