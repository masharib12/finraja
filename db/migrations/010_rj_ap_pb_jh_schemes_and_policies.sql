-- Migration 010: Rajasthan (7 schemes), Andhra Pradesh (3 schemes), Punjab (2 schemes), Jharkhand (3 schemes)
-- Completes all 9 states with 71 total state scheme records (MH 12 + MP 11 + CG 9 + GJ 5 + UP 19 + RJ 7 + AP 3 + PB 2 + JH 3 = 71).
-- Zero external links to the old website; all routes resolve internally.

UPDATE states
SET
  policy_summary = 'Explore Rajasthan government policies and incentives covering agro-processing, industrial development, MSMEs, exports, textiles, logistics, and tourism.',
  key_policies = JSON_ARRAY(
    'Rajasthan Agro-processing Policy 2019',
    'Rajasthan Industrial Development Policy 2019',
    'Rajasthan MSME Policy 2024',
    'Rajasthan Export Promotion Policy 2024',
    'Rajasthan Textile and Apparel Policy 2025',
    'Rajasthan Logistics Policy 2025',
    'Rajasthan Tourism Policy 2024'
  ),
  policy_items = JSON_ARRAY(
    JSON_OBJECT('id', 'pol-rj-1', 'name', 'Rajasthan Agro-processing Policy 2019', 'description', '25%–50% capital subsidy, 5%–6% interest relief, agri-export freight aid, and cold-chain solar/power support.', 'isVisible', TRUE, 'sortOrder', 1),
    JSON_OBJECT('id', 'pol-rj-2', 'name', 'Rajasthan Industrial Development Policy 2019', 'description', '75% SGST reimbursement (7 yrs), 25% capital subsidy (cap ₹50L), 5%–7% interest relief, and 100% duty waivers.', 'isVisible', TRUE, 'sortOrder', 2),
    JSON_OBJECT('id', 'pol-rj-3', 'name', 'Rajasthan MSME Policy 2024', 'description', 'Valid through Mar 2029; up to 50% capital subsidy (cap ₹1.5 Cr) plus extra interest subvention on loans up to ₹50 Cr.', 'isVisible', TRUE, 'sortOrder', 3),
    JSON_OBJECT('id', 'pol-rj-4', 'name', 'Rajasthan Export Promotion Policy 2024', 'description', 'Up to 75% trade-fair MDA (cap ₹3L/yr), 50% ECGC premium reimbursement for MSMEs, and freight support.', 'isVisible', TRUE, 'sortOrder', 4),
    JSON_OBJECT('id', 'pol-rj-5', 'name', 'Rajasthan Textile and Apparel Policy 2025', 'description', 'Capital and turnover-linked incentives, private textile parks, ZLD/green manufacturing, and skill support.', 'isVisible', TRUE, 'sortOrder', 5),
    JSON_OBJECT('id', 'pol-rj-6', 'name', 'Rajasthan Logistics Policy 2025', 'description', 'Multi-modal logistics parks, warehousing, DMIC-aligned approvals, and fiscal packages.', 'isVisible', TRUE, 'sortOrder', 6),
    JSON_OBJECT('id', 'pol-rj-7', 'name', 'Rajasthan Tourism Policy 2024', 'description', 'Industry status for hospitality, domestic electricity tariffs, tax exemptions, and capital investment subsidies.', 'isVisible', TRUE, 'sortOrder', 7)
  ),
  sectors = JSON_ARRAY('Agro Processing', 'Manufacturing', 'MSME', 'Exports', 'Textile', 'Logistics', 'Tourism')
WHERE id = 'st-rj';

UPDATE states
SET
  policy_summary = 'Explore Andhra Pradesh 4.0 policy frameworks across industrial development, electronics manufacturing, and food processing for 2024–29.',
  key_policies = JSON_ARRAY(
    'Andhra Pradesh Industrial Policy 2024–29',
    'Andhra Pradesh Electronics Manufacturing Policy 4.0',
    'Food Processing Policy 4.0 – Andhra Pradesh'
  ),
  policy_items = JSON_ARRAY(
    JSON_OBJECT('id', 'pol-ap-1', 'name', 'Andhra Pradesh Industrial Policy 2024–29', 'description', 'Up to 12% capital subsidy (sub-large) + 5% diversity top-up, 100% Net SGST (5 yrs), PLI top-ups, and green aid.', 'isVisible', TRUE, 'sortOrder', 1),
    JSON_OBJECT('id', 'pol-ap-2', 'name', 'Andhra Pradesh Electronics Manufacturing Policy 4.0', 'description', 'Up to 20% EFCI capital subsidy, ₹1/unit power rebate, 100% Net SGST (5 yrs), and stamp duty waiver.', 'isVisible', TRUE, 'sortOrder', 2),
    JSON_OBJECT('id', 'pol-ap-3', 'name', 'Food Processing Policy 4.0 – Andhra Pradesh', 'description', 'Up to 35% capital subsidy for MSEs, ₹1/unit power concession (6 yrs), Net SGST relief, and FPO/SHG backing.', 'isVisible', TRUE, 'sortOrder', 3)
  ),
  sectors = JSON_ARRAY('Electronics', 'Food Processing', 'Manufacturing')
WHERE id = 'st-ap';

UPDATE states
SET
  policy_summary = 'Explore Punjab government incentives for startups, innovation-led ventures, and logistics infrastructure development.',
  key_policies = JSON_ARRAY(
    'Punjab Startup Policy 2025',
    'Punjab Logistics Subsidy 2023'
  ),
  policy_items = JSON_ARRAY(
    JSON_OBJECT('id', 'pol-pb-1', 'name', 'Punjab Startup Policy 2025', 'description', 'Startup Punjab 2.0: 8% annual interest subsidy (cap ₹5L/yr for 5 yrs), seed grants, and public procurement waivers.', 'isVisible', TRUE, 'sortOrder', 1),
    JSON_OBJECT('id', 'pol-pb-2', 'name', 'Punjab Logistics Subsidy 2023', 'description', '100% SGST reimbursement for 10 yrs (15 yrs anchor) capped at 125%–200% of FCI.', 'isVisible', TRUE, 'sortOrder', 2)
  ),
  sectors = JSON_ARRAY('Startups', 'Logistics')
WHERE id = 'st-pb';

UPDATE states
SET
  policy_summary = 'Explore Jharkhand government subsidies supporting exports, food processing, ODOP enterprises, and MSME growth.',
  key_policies = JSON_ARRAY(
    'Jharkhand Export Subsidy 2023',
    'Jharkhand Food Processing Subsidy 2024',
    'Jharkhand MSME Subsidy 2023'
  ),
  policy_items = JSON_ARRAY(
    JSON_OBJECT('id', 'pol-jh-1', 'name', 'Jharkhand Export Subsidy 2023', 'description', 'Freight support, loans, trade-fair aid, and certification relief for EOUs, export houses, and FPOs.', 'isVisible', TRUE, 'sortOrder', 1),
    JSON_OBJECT('id', 'pol-jh-2', 'name', 'Jharkhand Food Processing Subsidy 2024', 'description', '35%–75% capital subsidy, interest and transport aid, plus extra 5% ODOP-linked CPIS support.', 'isVisible', TRUE, 'sortOrder', 2),
    JSON_OBJECT('id', 'pol-jh-3', 'name', 'Jharkhand MSME Subsidy 2023', 'description', 'Financial backing and state industrial policy incentives for micro, small, and medium enterprises.', 'isVisible', TRUE, 'sortOrder', 3)
  ),
  sectors = JSON_ARRAY('Exports', 'Food Processing', 'MSME')
WHERE id = 'st-jh';

INSERT INTO schemes (
  id, slug, title, level, category_id, sector, states, summary, introduction,
  benefit_headline, max_assistance, who_can_apply_short, validity_date,
  official_notification_url, external_url, icon_url, featured_image, sort_order,
  show_in_state_detail, is_featured, status, seo_title, seo_description
) VALUES
  -- Rajasthan (7)
  ('sch-rj-agro-2019', 'rajasthan-agro-processing-policy-2019', 'Rajasthan Agro-processing Policy 2019', 'State', 'cat-state', 'Agro Processing', JSON_ARRAY('Rajasthan'), '25%–50% capital subsidy, 5%–6% term-loan interest relief, air/sea export freight support, solar aid, and seasonal-industry cold chain status.', 'Rajasthan Agro-processing, Agri-business & Agri-export Promotion Policy 2019 transforms rural Rajasthan into a global agribusiness and value-addition hub.', '25%–50% capital + 5%–6% interest', 'Freight, solar & cold-chain aid', 'Agro processors, FPOs & exporters', '2019 policy framework', '', '', '', '', 1, 1, 1, 'published', 'Rajasthan Agro-processing Policy 2019 | Finraja', '25%-50% capital subsidy, 5%-6% interest relief, export freight, solar, and power concessions in Rajasthan.'),
  ('sch-rj-industrial-2019', 'rajasthan-industrial-development-policy-2019', 'Rajasthan Industrial Development Policy 2019', 'State', 'cat-state', 'Manufacturing', JSON_ARRAY('Rajasthan'), '75% SGST reimbursement (7 yrs), 25% capital subsidy (cap ₹50 Lakh thrust sectors), 5%–7% interest relief, and 100% duty waivers.', 'Creates an inclusive, sustainable industrial ecosystem in Rajasthan with multi-year SGST, capital, interest, employment, and statutory tax incentives.', '75% SGST + 25% capex (₹50L)', '7 yrs SGST / 100% duty waivers', 'Manufacturing & thrust-sector units', '2019 policy framework', '', '', '', '', 2, 1, 1, 'published', 'Rajasthan Industrial Development Policy 2019 | Finraja', '75% SGST reimbursement, 25% capital subsidy up to ₹50 lakh, 5%-7% interest relief, and 100% duty exemptions in Rajasthan.'),
  ('sch-rj-msme-2024', 'rajasthan-msme-policy-2024', 'Rajasthan MSME Policy 2024', 'State', 'cat-state', 'MSME', JSON_ARRAY('Rajasthan'), 'Valid through Mar 2029; up to 50% capital subsidy (cap ₹1.5 Cr) for agro/food & alternative plastics plus extra interest subvention (loans up to ₹50 Cr).', 'Stimulates MSME entrepreneurship and financial inclusion across Rajasthan with strong backing for women, SC/ST entrepreneurs, and FPOs.', 'Up to 50% capex (cap ₹1.5 Cr)', 'Loans up to ₹50 Cr eligible', 'MSMEs, women, SC/ST & FPOs', 'Valid up to Mar 2029', '', '', '', '', 3, 1, 1, 'published', 'Rajasthan MSME Policy 2024 | Finraja', 'Up to 50% capital subsidy (₹1.5 Cr cap) and extra interest subvention on loans up to ₹50 Cr under Rajasthan MSME Policy 2024.'),
  ('sch-rj-export-2024', 'rajasthan-export-promotion-policy-2024', 'Rajasthan Export Promotion Policy 2024', 'State', 'cat-state', 'Exports', JSON_ARRAY('Rajasthan'), 'Up to 75% trade-fair MDA (cap ₹3 Lakh/yr), 50% ECGC premium reimbursement for MSMEs, and integrated freight/logistics support.', 'Targets ₹1.5 lakh crore state export volume, covering manufacturer, merchant, and service exporters across Rajasthan.', 'Up to 75% MDA + 50% ECGC', '₹3 Lakh/yr trade-fair cap', 'Manufacturer, merchant & service exporters', '2024 policy framework', '', '', '', '', 4, 1, 0, 'published', 'Rajasthan Export Promotion Policy 2024 | Finraja', 'Up to 75% MDA (₹3 lakh/yr), 50% ECGC premium reimbursement, and freight support under Rajasthan Export Promotion Policy 2024.'),
  ('sch-rj-textile-2025', 'rajasthan-textile-apparel-policy-2025', 'Rajasthan Textile and Apparel Policy 2025', 'State', 'cat-state', 'Textile', JSON_ARRAY('Rajasthan'), 'Tier-based capital and turnover-linked incentives, private textile parks, ZLD/green manufacturing, and skill development backing.', 'Builds on Rajasthan’s Jaipur handloom and Bhilwara synthetic legacy while modernizing technical textiles and eco-friendly apparel production.', 'Capital, turnover & ZLD support', 'Targets ₹10,000 Cr+ investments', 'Textile, apparel & park developers', '2025 policy framework', '', '', '', '', 5, 1, 1, 'published', 'Rajasthan Textile and Apparel Policy 2025 | Finraja', 'Tier-based capital subsidies, turnover incentives, ZLD support, and private textile parks in Rajasthan.'),
  ('sch-rj-logistics-2025', 'rajasthan-logistics-policy-2025', 'Rajasthan Logistics Policy 2025', 'State', 'cat-state', 'Logistics', JSON_ARRAY('Rajasthan'), 'DMIC-aligned fast-track approvals, multi-modal logistics parks, warehousing, and specialized fiscal packages to cut transit costs.', 'Streamlines supply-chain efficiency, warehousing, and cargo infrastructure aligned with the Delhi-Mumbai Industrial Corridor (DMIC).', 'MMLP & warehousing fiscal aid', 'Per notified 2025 policy', 'Logistics parks & warehouses', '2025 policy framework', '', '', '', '', 6, 1, 0, 'published', 'Rajasthan Logistics Policy 2025 | Finraja', 'Fast-track approvals, MMLPs, warehousing, and DMIC-aligned fiscal incentives under Rajasthan Logistics Policy 2025.'),
  ('sch-rj-tourism-2024', 'rajasthan-tourism-policy-2024', 'Rajasthan Tourism Policy 2024', 'State', 'cat-state', 'Tourism', JSON_ARRAY('Rajasthan'), 'Industry status for hospitality, domestic electricity tariffs, tax exemptions, and capital investment subsidies across heritage and rural zones.', 'Expands private investment in hospitality, heritage preservation, convention centres, adventure, rural, and film tourism in Rajasthan.', 'Industry status & capital aid', 'Domestic tariff & tax waivers', 'Hotels, heritage & tourism units', '2024 policy framework', '', '', '', '', 7, 1, 0, 'published', 'Rajasthan Tourism Policy 2024 | Finraja', 'Industry status, domestic power tariffs, tax exemptions, and capital subsidies under Rajasthan Tourism Policy 2024.'),

  -- Andhra Pradesh (3)
  ('sch-ap-electronics-4', 'andhra-pradesh-electronics-manufacturing-policy-4-0', 'Andhra Pradesh Electronics Manufacturing Policy 4.0', 'State', 'cat-state', 'Electronics', JSON_ARRAY('Andhra Pradesh'), 'Up to 20% EFCI capital subsidy (plus value-addition top-ups), ₹1/unit power rebate, 100% Net SGST (5 yrs), and stamp duty waiver.', 'End-to-end electronics ecosystem covering semiconductor/display fabs, electronic components, and value-chain integration for 2024–29.', 'Up to 20% EFCI + ₹1/unit power', '100% Net SGST (5 yrs) + stamp waiver', 'Electronics, component & fab units', '2024–29 policy period', '', '', '', '', 1, 1, 1, 'published', 'Andhra Pradesh Electronics Manufacturing Policy 4.0 | Finraja', 'Up to 20% EFCI capital subsidy, ₹1/unit power rebate, 100% Net SGST for 5 years, and stamp duty waivers in Andhra Pradesh.'),
  ('sch-ap-food-processing-4', 'andhra-pradesh-food-processing-policy-4-0', 'Food Processing Policy 4.0 – Andhra Pradesh', 'State', 'cat-state', 'Food Processing', JSON_ARRAY('Andhra Pradesh'), 'Up to 35% capital subsidy for MSEs, ₹1/unit power concession (6 yrs), Net SGST relief, and FPO/SHG/women/SC-ST support.', 'Stimulates agri-value chains, rural micro-enterprises, modernization, waste-processing plants, testing labs, and cold chains across Andhra Pradesh.', 'Up to 35% capex + ₹1/unit power', '6 yrs power concession & Net SGST', 'MSEs, FPOs, SHGs & cold chains', '2024–29 policy period', '', '', '', '', 2, 1, 1, 'published', 'Food Processing Policy 4.0 – Andhra Pradesh | Finraja', 'Up to 35% capital subsidy, ₹1/unit power concession for 6 years, Net SGST relief, and FPO/SHG support in Andhra Pradesh.'),
  ('sch-ap-industrial-2024-29', 'andhra-pradesh-industrial-policy-2024-29', 'Andhra Pradesh Industrial Policy 2024–29', 'State', 'cat-state', 'Manufacturing', JSON_ARRAY('Andhra Pradesh'), 'Up to 12% FCI capital subsidy (sub-large) + 5% diversity top-up, 100% Net SGST (5 yrs), PLI top-ups, and green/decarbonization aid.', 'Drives resilient, green industrial growth leveraging AP’s ports, coastline, and VCIC/CBIC corridors across chemicals, pharma, textiles, EVs, and metals.', '12%–17% FCI + 100% Net SGST', 'Sub-Large ₹50–500 Cr & Mega tiers', 'Sub-large, large, mega & ultra mega', '2024–29 policy period', '', '', '', '', 3, 1, 1, 'published', 'Andhra Pradesh Industrial Policy 2024–29 | Finraja', 'Up to 12% FCI subsidy (+5% diversity top-up), 100% Net SGST for 5 years, and PLI top-ups in Andhra Pradesh.'),

  -- Punjab (2)
  ('sch-pb-startup-2025', 'punjab-startup-policy-2025', 'Punjab Startup Policy 2025', 'State', 'cat-state', 'Startups', JSON_ARRAY('Punjab'), '8% annual interest subsidy (cap ₹5 Lakh/yr for 5 yrs), seed grants (₹5L–₹10L tranches), and public procurement exemptions.', 'Operates under Startup Punjab Ecosystem 2.0 backing AI, Big Data, IoT, AR/VR, Agri-Tech, IT/ITeS, Healthcare, Biotech, and Food Processing.', '8% interest (₹5L/yr) + seed grant', '5 yrs interest / ₹5L–₹10L grants', 'Tech, women-led & sector startups', '2025 policy framework', '', '', '', '', 1, 1, 1, 'published', 'Punjab Startup Policy 2025 | Finraja', '8% annual interest subsidy up to ₹5 lakh/yr for 5 years, seed grants, and procurement waivers under Punjab Startup Policy 2025.'),
  ('sch-pb-logistics-2023', 'punjab-logistics-subsidy-2023', 'Punjab Logistics Subsidy 2023', 'State', 'cat-state', 'Logistics', JSON_ARRAY('Punjab'), '100% SGST reimbursement on intra-state sales for 10 years (15 yrs anchor units), capped at 125%–200% of FCI.', 'Lowers supply-chain bottlenecks by transforming Punjab’s industrial logistics and warehousing infrastructure.', '100% SGST for 10–15 years', '125% FCI (200% anchor units)', 'Logistics & anchor units in Punjab', '2023 policy framework', '', '', '', '', 2, 1, 1, 'published', 'Punjab Logistics Subsidy 2023 | Finraja', '100% intra-state SGST reimbursement for 10-15 years capped at 125%-200% of FCI under Punjab Logistics Subsidy 2023.'),

  -- Jharkhand (3)
  ('sch-jh-export-2023', 'jharkhand-export-subsidy-2023', 'Jharkhand Export Subsidy 2023', 'State', 'cat-state', 'Exports', JSON_ARRAY('Jharkhand'), 'Freight cost support, financial loans, trade-fair participation, and product certification relief for units exporting over 50% of output.', 'Notified on July 28, 2023 to grow Jharkhand’s export share to 5% by 2028, targeting landlocked logistics competitiveness for EOUs, export houses, and FPOs.', 'Freight, fair & certification aid', 'Per notified 2023 Export Policy', 'EOUs, export houses & FPOs (>50%)', 'Notified Jul 2023 (to 2028)', '', '', '', '', 1, 1, 1, 'published', 'Jharkhand Export Subsidy 2023 | Finraja', 'Freight support, loans, trade-fair aid, and product certification under Jharkhand Export Policy 2023.'),
  ('sch-jh-food-processing-2024', 'jharkhand-food-processing-subsidy-2024', 'Jharkhand Food Processing Subsidy 2024', 'State', 'cat-state', 'Food Processing', JSON_ARRAY('Jharkhand'), '35%–75% capital subsidy, interest and transport/logistics support, plus extra 5% ODOP-linked CPIS support.', 'Supports food processing units and value-addition enterprises across Jharkhand, adding extra incentives for One District One Product (ODOP) projects.', '35%–75% capex + 5% ODOP', 'Interest & transport relief', 'Food processors & ODOP units', '2024 policy framework', '', '', '', '', 2, 1, 1, 'published', 'Jharkhand Food Processing Subsidy 2024 | Finraja', '35%-75% capital subsidy, interest, transport aid, and 5% extra ODOP-linked CPIS in Jharkhand.'),
  ('sch-jh-msme-2023', 'jharkhand-msme-subsidy-2023', 'Jharkhand MSME Subsidy 2023', 'State', 'cat-state', 'MSME', JSON_ARRAY('Jharkhand'), 'Core state industrial financial support framework for micro, small, and medium enterprises in Jharkhand. Detailed slabs pending admin review.', 'Jharkhand MSME Subsidy 2023 provides foundational backing for micro, small, and medium businesses across the state. Detailed percentage slabs, ceilings, and deadlines are marked pending admin review against the latest official notification.', 'Pending admin review', 'Pending admin review', 'MSMEs operating in Jharkhand', '2023 policy framework', '', '', '', '', 3, 1, 0, 'published', 'Jharkhand MSME Subsidy 2023 | Finraja', 'Overview of Jharkhand MSME Subsidy 2023 financial support framework for micro, small, and medium enterprises.')
ON DUPLICATE KEY UPDATE
  slug = VALUES(slug),
  title = VALUES(title),
  sector = VALUES(sector),
  states = VALUES(states),
  summary = VALUES(summary),
  introduction = VALUES(introduction),
  benefit_headline = VALUES(benefit_headline),
  max_assistance = VALUES(max_assistance),
  who_can_apply_short = VALUES(who_can_apply_short),
  validity_date = VALUES(validity_date),
  external_url = '',
  official_notification_url = '',
  sort_order = VALUES(sort_order),
  show_in_state_detail = 1,
  status = 'published',
  seo_title = VALUES(seo_title),
  seo_description = VALUES(seo_description);
