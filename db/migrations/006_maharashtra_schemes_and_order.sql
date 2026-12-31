-- Finraja MySQL 8 Migration: Maharashtra State Detail Section & Scheme Ordering
-- Adds external_url, icon_url, and sort_order to schemes table, updates Maharashtra policy frameworks,
-- and registers all 12 supplied Finraja Maharashtra scheme pages without duplicating existing records.

ALTER TABLE schemes
  ADD COLUMN external_url VARCHAR(512) NOT NULL DEFAULT '' AFTER official_notification_url,
  ADD COLUMN icon_url VARCHAR(512) NOT NULL DEFAULT '' AFTER external_url,
  ADD COLUMN sort_order INT NOT NULL DEFAULT 100 AFTER icon_url;

-- Update Maharashtra Key Policy Frameworks list
UPDATE states
SET key_policies = JSON_ARRAY(
  'Maharashtra Industries Investment & Services Policy (PSI)',
  'MSME Incentives & Mega Projects Policy',
  'MAGNET Subsidy',
  'Maharashtra Export Subsidy & Logistics Policy',
  'IT & ITeS Policy and Startup Policy',
  'Tourism and Agro-Tourism Policies',
  'AVGC-XR Policy and Bamboo Industry Policy'
)
WHERE id = 'st-mh';

-- Link existing Maharashtra records to their exact Finraja URLs (no duplicates)
UPDATE schemes
SET
  title = 'Maharashtra Industries Investment and Services Policy 2025',
  external_url = 'https://finraja.com/maharashtra-industries-investment-and-services-policy-2025/',
  sort_order = 6
WHERE id = 'sch-mh-psi';

UPDATE schemes
SET
  title = 'Maharashtra Export Subsidy 2023',
  external_url = 'https://finraja.com/maharashtra-export-subsidy-2023-consultancy/',
  sort_order = 9
WHERE id = 'sch-mh-export';

UPDATE schemes
SET sort_order = 13
WHERE id = 'sch-magnet';

-- Insert remaining 10 supplied Maharashtra scheme pages
INSERT INTO schemes
  (id, slug, title, level, category_id, sector, states, summary, introduction, benefit_headline, max_assistance, who_can_apply_short, validity_date, official_notification_url, external_url, sort_order, is_featured, status, seo_title, seo_description)
VALUES
  ('sch-mh-it-ites-2023', 'maharashtra-it-ites-policy-2023-incentives-subsidy', 'Maharashtra IT & ITeS Policy 2023: Incentives & Subsidy', 'State', 'cat-state', 'IT & ITeS', JSON_ARRAY('Maharashtra'), 'Incentive advisory for IT parks, software, and ITeS units under Maharashtra IT & ITeS Policy 2023.', 'Maharashtra IT & ITeS Policy 2023 outlines state-level incentives for qualifying IT, software, data center, and ITeS enterprises.', 'Policy incentives', 'As per notified policy guidelines', 'IT & ITeS units in Maharashtra', '2023 policy framework', 'https://finraja.com/maharashtra-it-ites-policy-2023-incentives-subsidy/', 'https://finraja.com/maharashtra-it-ites-policy-2023-incentives-subsidy/', 1, 1, 'published', 'Maharashtra IT & ITeS Policy 2023 | Finraja', 'Incentives and subsidy advisory under Maharashtra IT & ITeS Policy 2023.'),
  ('sch-mh-services-2025', 'maharashtra-services-sector-incentives-2025', 'Maharashtra Services Sector Incentives 2025', 'State', 'cat-state', 'Services', JSON_ARRAY('Maharashtra'), 'Subsidy and incentive guidance for eligible service sector enterprises in Maharashtra.', 'Advisory coverage for notified service sector businesses qualifying under Maharashtra Services Sector Incentives 2025.', 'Service sector incentives', 'As per notified policy guidelines', 'Eligible service units in MH', '2025 policy framework', 'https://finraja.com/maharashtra-services-sector-incentives-2025/', 'https://finraja.com/maharashtra-services-sector-incentives-2025/', 2, 1, 'published', 'Maharashtra Services Sector Incentives 2025 | Finraja', 'Guide to Maharashtra Services Sector Incentives 2025.'),
  ('sch-mh-mega-2025', 'maharashtra-mega-projects-policy-2025-incentives', 'Maharashtra Mega Projects Policy 2025', 'State', 'cat-state', 'Manufacturing', JSON_ARRAY('Maharashtra'), 'Customized incentive advisory for mega and ultra-mega industrial investments in Maharashtra.', 'Support for structuring Eligibility Certificate proposals under Maharashtra Mega Projects Policy 2025.', 'Mega project package', 'Subject to Cabinet / policy sanction', 'Large-scale investors in MH', '2025 policy framework', 'https://finraja.com/maharashtra-mega-projects-policy-2025-incentives/', 'https://finraja.com/maharashtra-mega-projects-policy-2025-incentives/', 3, 1, 'published', 'Maharashtra Mega Projects Policy 2025 | Finraja', 'Incentive advisory for mega industrial projects in Maharashtra.'),
  ('sch-mh-lsi-2025', 'maharashtra-lsi-special-lsi-incentives-miips-2025-subsidy', 'Maharashtra LSI & Special LSI Incentives', 'State', 'cat-state', 'Manufacturing', JSON_ARRAY('Maharashtra'), 'Large Scale Industry (LSI) and Special LSI incentive pathways under MIIPS 2025.', 'Advisory for Large Scale Industry and Special LSI projects under Maharashtra industrial policy guidelines.', 'LSI & Special LSI perks', 'Linked to FCI & taluka zone', 'LSI units in Maharashtra', '2025 policy framework', 'https://finraja.com/maharashtra-lsi-special-lsi-incentives-miips-2025-subsidy/', 'https://finraja.com/maharashtra-lsi-special-lsi-incentives-miips-2025-subsidy/', 4, 0, 'published', 'Maharashtra LSI & Special LSI Incentives | Finraja', 'LSI and Special LSI subsidy support under MIIPS 2025.'),
  ('sch-mh-msme-2025', 'msme-incentives-maharashtra-2025-subsidy', 'MSME Incentives Maharashtra 2025', 'State', 'cat-state', 'Manufacturing & MSME', JSON_ARRAY('Maharashtra'), 'Capital, interest, power, and tax incentive mapping for Micro, Small, and Medium Enterprises in Maharashtra.', 'Structured eligibility review for new and expanding MSMEs under Maharashtra 2025 incentive guidelines.', 'MSME subsidy support', 'Linked to zone & enterprise scale', 'Micro, Small & Medium units in MH', '2025 policy framework', 'https://finraja.com/msme-incentives-maharashtra-2025-subsidy/', 'https://finraja.com/msme-incentives-maharashtra-2025-subsidy/', 5, 1, 'published', 'MSME Incentives Maharashtra 2025 | Finraja', 'Subsidy advisory for MSMEs in Maharashtra.'),
  ('sch-mh-tourism-2024', 'maharashtra-tourism-policy-2024-subsidy-consultancy', 'Maharashtra Tourism Policy 2024', 'State', 'cat-state', 'Tourism', JSON_ARRAY('Maharashtra'), 'Consultancy for eligible hotels, resorts, and tourism infrastructure under Maharashtra Tourism Policy 2024.', 'Guidance on eligibility, registration, and incentive claims under Maharashtra Tourism Policy 2024.', 'Tourism incentives', 'As per notified policy guidelines', 'Eligible tourism units in MH', '2024 policy framework', 'https://finraja.com/maharashtra-tourism-policy-2024-subsidy-consultancy/', 'https://finraja.com/maharashtra-tourism-policy-2024-subsidy-consultancy/', 7, 0, 'published', 'Maharashtra Tourism Policy 2024 | Finraja', 'Subsidy consultancy for Maharashtra Tourism Policy 2024.'),
  ('sch-mh-agro-tourism-2024', 'maharashtra-agro-tourism-policy-2024', 'Maharashtra Agro Tourism Policy 2024', 'State', 'cat-state', 'Tourism & Agriculture', JSON_ARRAY('Maharashtra'), 'Subsidy advisory for rural farm-stays and agro-tourism ventures across Maharashtra.', 'Advisory covering registration and applicable incentives under Maharashtra Agro Tourism Policy 2024.', 'Agro-tourism support', 'As per notified policy guidelines', 'Eligible agro-tourism operators', '2024 policy framework', 'https://finraja.com/maharashtra-agro-tourism-policy-2024/', 'https://finraja.com/maharashtra-agro-tourism-policy-2024/', 8, 0, 'published', 'Maharashtra Agro Tourism Policy 2024 | Finraja', 'Guidance on Maharashtra Agro Tourism Policy 2024.'),
  ('sch-mh-logistics-2024', 'maharashtra-logistics-subsidy-2024-consultancy', 'Maharashtra Logistics Subsidy 2024', 'State', 'cat-state', 'Logistics', JSON_ARRAY('Maharashtra'), 'Incentive advisory for warehousing, cold chain, and logistics parks under Maharashtra Logistics Policy 2024.', 'Eligibility mapping and filing support for logistics infrastructure projects under Maharashtra Logistics Subsidy 2024.', 'Logistics incentives', 'As per notified policy guidelines', 'Warehousing & logistics parks in MH', '2024 policy framework', 'https://finraja.com/maharashtra-logistics-subsidy-2024-consultancy/', 'https://finraja.com/maharashtra-logistics-subsidy-2024-consultancy/', 10, 0, 'published', 'Maharashtra Logistics Subsidy 2024 | Finraja', 'Consultancy for Maharashtra Logistics Subsidy 2024.'),
  ('sch-mh-industrial-2019', 'maharashtra-industrial-subsidy-2019-consultancy', 'Maharashtra Industrial Subsidy 2019', 'State', 'cat-state', 'Manufacturing', JSON_ARRAY('Maharashtra'), 'Claim documentation and compliance support for legacy PSI 2019 industrial units in Maharashtra.', 'Ongoing advisory and claim filing guidance for units registered under Maharashtra Industrial Subsidy 2019 (PSI 2019).', 'PSI 2019 incentives', 'As per issued Eligibility Certificate', 'PSI 2019 registered units in MH', '2019 policy framework', 'https://finraja.com/maharashtra-industrial-subsidy-2019-consultancy/', 'https://finraja.com/maharashtra-industrial-subsidy-2019-consultancy/', 11, 0, 'published', 'Maharashtra Industrial Subsidy 2019 | Finraja', 'PSI 2019 consultancy for Maharashtra industrial units.'),
  ('sch-mh-startup-2025', 'subsidy-maharashtra-startup-policy-2025', 'Maharashtra Startup Policy 2025', 'State', 'cat-state', 'Startups & Innovation', JSON_ARRAY('Maharashtra'), 'Support for eligible early-stage ventures evaluating Maharashtra Startup Policy 2025 incentives.', 'Guidance on eligibility, recognition, and policy benefits under Maharashtra Startup Policy 2025.', 'Startup incentives', 'As per notified policy guidelines', 'Recognised startups in MH', '2025 policy framework', 'https://finraja.com/subsidy-maharashtra-startup-policy-2025/', 'https://finraja.com/subsidy-maharashtra-startup-policy-2025/', 12, 0, 'published', 'Maharashtra Startup Policy 2025 | Finraja', 'Advisory on Maharashtra Startup Policy 2025.')
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  external_url = VALUES(external_url),
  sort_order = VALUES(sort_order),
  status = VALUES(status);
