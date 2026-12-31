-- Migration: 022_master_7_categories_22_services.sql
-- Implements the exact approved Finraja master service hierarchy:
-- 7 service categories and 22 individual consultancy services.
-- Excludes State Government Schemes (managed in their dedicated section).

ALTER TABLE service_categories
  ADD COLUMN IF NOT EXISTS sub_label VARCHAR(160) DEFAULT '' AFTER description;

ALTER TABLE services
  ADD COLUMN IF NOT EXISTS sub_group VARCHAR(160) DEFAULT '' AFTER category_id,
  ADD COLUMN IF NOT EXISTS needs_content_review TINYINT(1) DEFAULT 1 AFTER is_featured;

-- Deactivate legacy broad categories and services so zero duplicates appear
UPDATE service_categories
SET is_active = 0
WHERE id IN ('scat-subsidy-finance', 'scat-capital-markets', 'scat-compliance-tax');

UPDATE services
SET is_active = 0
WHERE id IN ('srv-1', 'srv-2', 'srv-3', 'srv-4', 'srv-5', 'srv-6')
   OR slug IN (
     'government-subsidies-and-grants',
     'project-financing-and-debt',
     'ipo-and-private-equity',
     'sez-and-mihan-consultancy',
     'corporate-secretarial-compliance',
     'taxation-advisory'
   );

-- Seed exact 7 Master Service Categories (idempotent)
INSERT INTO service_categories (id, slug, name, description, sub_label, icon, is_active, sort_order)
VALUES
  (
    'scat-subsidy-incentives',
    'subsidy-government-incentives',
    'Subsidy & Government Incentives',
    'Central Government subsidy advisory, documentation, and claim coordination across priority industrial and agri-allied sectors.',
    'Central Government Subsidy',
    'Landmark',
    1,
    1
  ),
  (
    'scat-ipo-advisory',
    'ipo-advisory',
    'IPO Advisory',
    'Pre-listing readiness, governance strengthening, restructuring, and advisory support for SME and Main Board public offerings.',
    '',
    'BarChart3',
    1,
    2
  ),
  (
    'scat-project-financing',
    'project-financing',
    'Project Financing',
    'Private equity readiness, bankable term loan & working capital syndication, and strategic investment advisory.',
    '',
    'TrendingUp',
    1,
    3
  ),
  (
    'scat-sez-consultancy',
    'sez-consultancy',
    'SEZ Consultancy',
    'Specialized unit approval, BLUT execution, and compliance support for Special Economic Zones including MIHAN Aerospace.',
    '',
    'Plane',
    1,
    4
  ),
  (
    'scat-corporate-secretarial',
    'corporate-secretarial-services',
    'Corporate Secretarial Services',
    'Company incorporation, statutory registrations, corporate governance filings, and trademark protection.',
    '',
    'Scale',
    1,
    5
  ),
  (
    'scat-rbi-forex',
    'rbi-forex-law-compliance',
    'RBI & Forex Law Compliance',
    'Cross-border entity setup, FDI filings, FEMA advisory, and ongoing Reserve Bank of India compliance reporting.',
    '',
    'Globe',
    1,
    6
  ),
  (
    'scat-taxation',
    'taxation',
    'Taxation',
    'Direct and indirect tax advisory and compliance covering TDS, GST, and Income Tax obligations.',
    '',
    'FileCheck2',
    1,
    7
  )
ON DUPLICATE KEY UPDATE
  slug = VALUES(slug),
  name = VALUES(name),
  description = VALUES(description),
  sub_label = VALUES(sub_label),
  icon = VALUES(icon),
  is_active = 1,
  sort_order = VALUES(sort_order);

-- Seed exact 22 Individual Master Services (idempotent)
INSERT INTO services (
  id, category_id, sub_group, slug, destination_url, title,
  short_description, icon, is_featured, needs_content_review,
  seo_title, is_active, sort_order
)
VALUES
  -- 1. Subsidy & Government Incentives — Central Government Subsidy (9)
  ('srv-food-processing', 'scat-subsidy-incentives', 'Central Government Subsidy', 'food-processing', '/services/food-processing', 'Food Processing', 'Advisory and filing support for eligible food processing, grading, cold-chain, and value-addition projects.', 'Wheat', 1, 1, 'Food Processing Subsidy Advisory | Finraja', 1, 1),
  ('srv-pharmaceuticals', 'scat-subsidy-incentives', 'Central Government Subsidy', 'pharmaceuticals', '/services/pharmaceuticals', 'Pharmaceuticals', 'Consultancy for pharmaceutical manufacturing, formulation, and allied facility incentive assessments.', 'FlaskConical', 0, 1, 'Pharmaceuticals Subsidy Advisory | Finraja', 1, 2),
  ('srv-textile-sector', 'scat-subsidy-incentives', 'Central Government Subsidy', 'textile-sector', '/services/textile-sector', 'Textile Sector', 'Project structuring and subsidy advisory for spinning, weaving, processing, apparel, and technical textile units.', 'Shirt', 0, 1, 'Textile Sector Subsidy Advisory | Finraja', 1, 3),
  ('srv-nabard', 'scat-subsidy-incentives', 'Central Government Subsidy', 'nabard', '/services/nabard', 'NABARD', 'Advisory on documentation, DPR preparation, and subsidy coordination for eligible NABARD-linked projects.', 'Sprout', 0, 1, 'NABARD Subsidy Advisory | Finraja', 1, 4),
  ('srv-renewable-energy', 'scat-subsidy-incentives', 'Central Government Subsidy', 'renewable-energy', '/services/renewable-energy', 'Renewable Energy', 'Subsidy assessment and project advisory for eligible solar, bioenergy, and clean energy installations.', 'Sun', 0, 1, 'Renewable Energy Subsidy Advisory | Finraja', 1, 5),
  ('srv-research-development', 'scat-subsidy-incentives', 'Central Government Subsidy', 'research-development', '/services/research-development', 'Research & Development', 'Support for industrial R&D, testing, prototyping, and innovation incentive applications and documentation.', 'Microscope', 0, 1, 'Research & Development Subsidy Advisory | Finraja', 1, 6),
  ('srv-tourism', 'scat-subsidy-incentives', 'Central Government Subsidy', 'tourism', '/services/tourism', 'Tourism', 'Advisory for hospitality, eco-tourism, wellness, and tourism infrastructure incentive documentation.', 'Compass', 0, 1, 'Tourism Subsidy Advisory | Finraja', 1, 7),
  ('srv-horticulture-nhb', 'scat-subsidy-incentives', 'Central Government Subsidy', 'horticulture-schemes-nhb', '/services/horticulture-schemes-nhb', 'Horticulture Schemes (NHB)', 'Consultancy support for eligible horticulture, protected cultivation, grading, and pack-house projects.', 'Sprout', 0, 1, 'Horticulture Schemes (NHB) Advisory | Finraja', 1, 8),
  ('srv-dairy', 'scat-subsidy-incentives', 'Central Government Subsidy', 'dairy', '/services/dairy', 'Dairy', 'Project report and subsidy advisory for dairy processing, chilling, bulk milk cooling, and allied units.', 'Milk', 0, 1, 'Dairy Subsidy Advisory | Finraja', 1, 9),

  -- 2. IPO Advisory (2)
  ('srv-sme-ipo', 'scat-ipo-advisory', '', 'sme-ipo', '/services/sme-ipo', 'SME IPO', 'Pre-IPO readiness, governance strengthening, restructuring, and coordination for SME platform listings.', 'TrendingUp', 0, 1, 'SME IPO Advisory | Finraja', 1, 10),
  ('srv-main-board-ipo', 'scat-ipo-advisory', '', 'main-board-ipo', '/services/main-board-ipo', 'Main Board IPO', 'Strategic financial, secretarial, and compliance readiness support for Main Board public offerings.', 'BarChart3', 0, 1, 'Main Board IPO Advisory | Finraja', 1, 11),

  -- 3. Project Financing (3)
  ('srv-private-equity', 'scat-project-financing', '', 'private-equity', '/services/private-equity', 'Private Equity Services', 'Capital structuring, financial modelling, valuation support, and investor readiness for private equity raises.', 'Handshake', 0, 1, 'Private Equity Services | Finraja', 1, 12),
  ('srv-term-loan-wc', 'scat-project-financing', '', 'term-loan-working-capital', '/services/term-loan-working-capital', 'Term Loan & Working Capital', 'Bankable DPRs, CMA data, and debt syndication for project term loans and working capital facilities.', 'Coins', 0, 1, 'Term Loan & Working Capital Advisory | Finraja', 1, 13),
  ('srv-strategic-investment', 'scat-project-financing', '', 'strategic-investment', '/services/strategic-investment', 'Strategic Investment Services', 'Transaction structuring, financial diligence coordination, and advisory for strategic capital partnerships.', 'Briefcase', 0, 1, 'Strategic Investment Services | Finraja', 1, 14),

  -- 4. SEZ Consultancy (1)
  ('srv-mihan-aerospace', 'scat-sez-consultancy', '', 'mihan-aerospace', '/services/mihan-aerospace', 'MIHAN Aerospace', 'Specialized SEZ unit approval, BLUT execution, and ongoing compliance consultancy for MIHAN Aerospace units.', 'Plane', 1, 1, 'MIHAN Aerospace SEZ Consultancy | Finraja', 1, 15),

  -- 5. Corporate Secretarial Services (2)
  ('srv-incorporation', 'scat-corporate-secretarial', '', 'incorporation', '/services/incorporation', 'Incorporation Services', 'End-to-end entity incorporation and statutory registrations tailored for startups, MSMEs, and group companies.', 'Building2', 0, 1, 'Incorporation Services | Finraja', 1, 16),
  ('srv-trademark-registration', 'scat-corporate-secretarial', '', 'trademark-registration', '/services/trademark-registration', 'Trademark Registration', 'Brand name and logo search coordination, trademark application filing, and prosecution support.', 'ShieldCheck', 0, 1, 'Trademark Registration Services | Finraja', 1, 17),

  -- 6. RBI & Forex Law Compliance (2)
  ('srv-fdi-filing-incorporation', 'scat-rbi-forex', '', 'fdi-filing-incorporation', '/services/fdi-filing-incorporation', 'FDI Filing & Incorporation', 'Foreign-owned entity incorporation, capital inflow documentation, and timely RBI FDI reporting support.', 'Globe', 0, 1, 'FDI Filing & Incorporation | Finraja', 1, 18),
  ('srv-fema-fdi-compliance', 'scat-rbi-forex', '', 'fema-fdi-compliance', '/services/fema-fdi-compliance', 'FEMA / FDI Advisory & Compliance', 'Ongoing FEMA advisory, cross-border transaction review, and statutory RBI compliance filings.', 'Scale', 0, 1, 'FEMA / FDI Advisory & Compliance | Finraja', 1, 19),

  -- 7. Taxation (3)
  ('srv-tds', 'scat-taxation', '', 'tds', '/services/tds', 'TDS', 'TDS/TCS applicability review, quarterly return preparation, reconciliation, and compliance support.', 'Percent', 0, 1, 'TDS Compliance & Advisory | Finraja', 1, 20),
  ('srv-gst', 'scat-taxation', '', 'gst', '/services/gst', 'GST', 'GST registration, periodic filing, input tax credit reconciliation, and compliance advisory.', 'Receipt', 0, 1, 'GST Compliance & Advisory | Finraja', 1, 21),
  ('srv-income-tax', 'scat-taxation', '', 'income-tax', '/services/income-tax', 'Income Tax', 'Direct tax planning, return preparation, tax audit coordination, and assessment response support.', 'FileSpreadsheet', 0, 1, 'Income Tax Advisory & Compliance | Finraja', 1, 22)
ON DUPLICATE KEY UPDATE
  category_id = VALUES(category_id),
  sub_group = VALUES(sub_group),
  slug = VALUES(slug),
  destination_url = VALUES(destination_url),
  title = VALUES(title),
  short_description = VALUES(short_description),
  icon = VALUES(icon),
  is_featured = VALUES(is_featured),
  needs_content_review = VALUES(needs_content_review),
  seo_title = VALUES(seo_title),
  is_active = 1,
  sort_order = VALUES(sort_order);

-- Full rich inner-page fields (overview, process_steps, required_documents, faqs, etc.)
-- are synced automatically by the application repository and editable in Admin CMS.
