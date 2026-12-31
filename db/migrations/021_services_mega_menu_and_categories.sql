-- Migration: 021_services_mega_menu_and_categories.sql
-- Extends service_categories and services tables for the dynamic Services Mega Menu
-- and admin-editable service detail inner pages.
-- Does NOT include State Government Schemes inside Services.

ALTER TABLE service_categories
  ADD COLUMN IF NOT EXISTS icon VARCHAR(64) DEFAULT 'Briefcase' AFTER description,
  ADD COLUMN IF NOT EXISTS is_active TINYINT(1) DEFAULT 1 AFTER icon;

ALTER TABLE services
  ADD COLUMN IF NOT EXISTS destination_url VARCHAR(500) DEFAULT '' AFTER slug,
  ADD COLUMN IF NOT EXISTS icon_image VARCHAR(500) DEFAULT '' AFTER icon,
  ADD COLUMN IF NOT EXISTS overview LONGTEXT AFTER detailed_content,
  ADD COLUMN IF NOT EXISTS what_we_provide JSON AFTER deliverables,
  ADD COLUMN IF NOT EXISTS who_can_benefit JSON AFTER what_we_provide,
  ADD COLUMN IF NOT EXISTS key_benefits JSON AFTER who_can_benefit,
  ADD COLUMN IF NOT EXISTS process_steps JSON AFTER key_benefits,
  ADD COLUMN IF NOT EXISTS required_documents JSON AFTER process_steps,
  ADD COLUMN IF NOT EXISTS faqs JSON AFTER required_documents,
  ADD COLUMN IF NOT EXISTS cta_label VARCHAR(120) DEFAULT 'Schedule Consultation' AFTER faqs,
  ADD COLUMN IF NOT EXISTS cta_url VARCHAR(500) DEFAULT '/contact' AFTER cta_label,
  ADD COLUMN IF NOT EXISTS is_featured TINYINT(1) DEFAULT 0 AFTER cta_url,
  ADD COLUMN IF NOT EXISTS seo_keywords VARCHAR(500) DEFAULT '' AFTER seo_description;

-- Seed existing Finraja consultancy service categories (idempotent)
INSERT INTO service_categories (id, slug, name, description, icon, is_active, sort_order)
VALUES
  (
    'scat-subsidy-finance',
    'subsidy-and-finance',
    'Subsidy & Finance',
    'Government incentive advisory, DPR preparation, and structured project debt syndication.',
    'Landmark',
    1,
    1
  ),
  (
    'scat-capital-markets',
    'capital-markets',
    'Capital Markets & Zones',
    'SME/Main Board IPO readiness, private equity support, and SEZ/MIHAN unit approvals.',
    'BarChart3',
    1,
    2
  ),
  (
    'scat-compliance-tax',
    'compliance-and-tax',
    'Compliance & Tax',
    'Corporate secretarial law, NCLT, FEMA/RBI compliance, Income Tax, GST, and TDS advisory.',
    'Scale',
    1,
    3
  )
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  description = VALUES(description),
  icon = VALUES(icon),
  sort_order = VALUES(sort_order);

-- Map existing services to their categories and mark featured services (idempotent)
UPDATE services
SET category_id = 'scat-subsidy-finance', is_featured = 1
WHERE slug = 'government-subsidies-and-grants' AND (category_id IS NULL OR category_id = '');

UPDATE services
SET category_id = 'scat-subsidy-finance'
WHERE slug = 'project-financing-and-debt' AND (category_id IS NULL OR category_id = '');

UPDATE services
SET category_id = 'scat-capital-markets'
WHERE slug = 'ipo-and-private-equity' AND (category_id IS NULL OR category_id = '');

UPDATE services
SET category_id = 'scat-capital-markets', is_featured = 1
WHERE slug = 'sez-and-mihan-consultancy' AND (category_id IS NULL OR category_id = '');

UPDATE services
SET category_id = 'scat-compliance-tax'
WHERE slug = 'corporate-secretarial-compliance' AND (category_id IS NULL OR category_id = '');

UPDATE services
SET category_id = 'scat-compliance-tax'
WHERE slug = 'taxation-advisory' AND (category_id IS NULL OR category_id = '');
