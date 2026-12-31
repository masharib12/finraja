-- Migration 007: Internal Maharashtra scheme pages, rich content columns, and structured state policy frameworks

ALTER TABLE schemes
  ADD COLUMN IF NOT EXISTS featured_image VARCHAR(512) NOT NULL DEFAULT '' AFTER icon_url,
  ADD COLUMN IF NOT EXISTS faqs_json JSON NULL AFTER introduction,
  ADD COLUMN IF NOT EXISTS show_in_state_detail TINYINT(1) NOT NULL DEFAULT 1 AFTER sort_order;

ALTER TABLE states
  ADD COLUMN IF NOT EXISTS policy_items JSON NULL AFTER key_policies;

-- Ensure the 12 supplied Maharashtra schemes use clean internal slugs with zero external links to old finraja.com URLs
UPDATE schemes
SET
  external_url = '',
  official_notification_url = CASE
    WHEN official_notification_url LIKE '%finraja.com%' THEN ''
    ELSE official_notification_url
  END;

UPDATE schemes SET slug = 'maharashtra-it-ites-policy-2023', sort_order = 1, show_in_state_detail = 1 WHERE id = 'sch-mh-it-ites-2023';
UPDATE schemes SET slug = 'maharashtra-services-sector-incentives-2025', sort_order = 2, show_in_state_detail = 1 WHERE id = 'sch-mh-services-2025';
UPDATE schemes SET slug = 'maharashtra-mega-projects-policy-2025', sort_order = 3, show_in_state_detail = 1 WHERE id = 'sch-mh-mega-2025';
UPDATE schemes SET slug = 'maharashtra-lsi-special-lsi-incentives-2025', sort_order = 4, show_in_state_detail = 1 WHERE id = 'sch-mh-lsi-2025';
UPDATE schemes SET slug = 'msme-incentives-maharashtra-2025', sort_order = 5, show_in_state_detail = 1 WHERE id = 'sch-mh-msme-2025';
UPDATE schemes SET slug = 'maharashtra-industries-investment-and-services-policy-2025', sort_order = 6, show_in_state_detail = 1 WHERE id = 'sch-mh-psi';
UPDATE schemes SET slug = 'maharashtra-tourism-policy-2024', sort_order = 7, show_in_state_detail = 1 WHERE id = 'sch-mh-tourism-2024';
UPDATE schemes SET slug = 'maharashtra-agro-tourism-policy-2024', sort_order = 8, show_in_state_detail = 1 WHERE id = 'sch-mh-agro-tourism-2024';
UPDATE schemes SET slug = 'maharashtra-export-subsidy-2023', sort_order = 9, show_in_state_detail = 1 WHERE id = 'sch-mh-export';
UPDATE schemes SET slug = 'maharashtra-logistics-subsidy-2024', sort_order = 10, show_in_state_detail = 1 WHERE id = 'sch-mh-logistics-2024';
UPDATE schemes SET slug = 'maharashtra-industrial-subsidy-2019', sort_order = 11, show_in_state_detail = 1 WHERE id = 'sch-mh-industrial-2019';
UPDATE schemes SET slug = 'maharashtra-startup-policy-2025', sort_order = 12, show_in_state_detail = 1 WHERE id = 'sch-mh-startup-2025';

-- Keep MAGNET published on /schemes while keeping the initial Maharashtra detail overview focused on the 12 core policy pages (toggleable in Admin)
UPDATE schemes SET show_in_state_detail = 0 WHERE id = 'sch-magnet';

-- Store All-India central schemes cleanly under All India
UPDATE schemes SET states = JSON_ARRAY('All India') WHERE id IN ('sch-pmfme', 'sch-apeda', 'sch-adeetie');

-- Structured 7 Key Policy Frameworks for Maharashtra
UPDATE states
SET policy_items = JSON_ARRAY(
  JSON_OBJECT('id', 'pol-mh-1', 'name', 'Maharashtra Industries Investment & Services Policy (PSI)', 'description', 'Unified framework covering manufacturing, services, MSME, LSI, and Mega projects mapped by taluka zone classification.', 'isVisible', TRUE, 'sortOrder', 1),
  JSON_OBJECT('id', 'pol-mh-2', 'name', 'MSME Incentives & Mega Projects Policy', 'description', 'Zone-based capital subsidies, SGST refunds, interest support, and tailored packages for Mega and Ultra Mega investments.', 'isVisible', TRUE, 'sortOrder', 2),
  JSON_OBJECT('id', 'pol-mh-3', 'name', 'MAGNET Subsidy', 'description', 'Post-harvest, value-chain, and agribusiness technology grants supporting Farmer Producer Organisations (FPOs) in Maharashtra.', 'isVisible', TRUE, 'sortOrder', 3),
  JSON_OBJECT('id', 'pol-mh-4', 'name', 'Maharashtra Export Subsidy & Logistics Policy', 'description', 'Export-oriented industrial parks, supply chain incentives, warehousing, multi-modal logistics parks, and green compliance support.', 'isVisible', TRUE, 'sortOrder', 4),
  JSON_OBJECT('id', 'pol-mh-5', 'name', 'IT & ITeS Policy and Startup Policy', 'description', 'Stamp duty and electricity duty relief for IT/ITeS and data centres, emerging-tech capital support, incubation hubs, and Maha-Fund.', 'isVisible', TRUE, 'sortOrder', 5),
  JSON_OBJECT('id', 'pol-mh-6', 'name', 'Tourism and Agro-Tourism Policies', 'description', 'Capital investment incentives, SGST reimbursements, and industry-status benefits for hotels, resorts, caravan parks, and farm-stays.', 'isVisible', TRUE, 'sortOrder', 6),
  JSON_OBJECT('id', 'pol-mh-7', 'name', 'AVGC-XR Policy and Bamboo Industry Policy', 'description', 'Specialized state frameworks supporting animation, VFX, gaming, extended reality studios, and sustainable bamboo enterprises.', 'isVisible', TRUE, 'sortOrder', 7)
)
WHERE id = 'st-mh';
