-- Migration 008: Madhya Pradesh state overview, 11 Key Policy Frameworks, and 11 internal published schemes (zero external old-site links)

UPDATE states
SET
  policy_summary = 'Explore Madhya Pradesh government policies, industrial incentives, MSME support, IT and ITeS incentives, renewable energy benefits, and sector-specific subsidy opportunities available to eligible businesses.',
  key_policies = JSON_ARRAY(
    'Madhya Pradesh Industrial Promotion Policy 2025',
    'Madhya Pradesh MSME Development Policy 2025',
    'MP IT & ITeS Investment Policy 2023',
    'MP Global Capability Centre (GCC) Policy 2025',
    'Madhya Pradesh ESDM Policy and Incentives',
    'Madhya Pradesh Civil Aviation Policy 2025',
    'Madhya Pradesh Renewable Energy Policy',
    'Madhya Pradesh AVGC-XR Policy 2025',
    'Madhya Pradesh Biofuel Policy and Incentives',
    'Madhya Pradesh Drone Policy and Incentives',
    'Madhya Pradesh Data Centre Incentives'
  ),
  policy_items = JSON_ARRAY(
    JSON_OBJECT('id', 'pol-mp-1', 'name', 'Madhya Pradesh Industrial Promotion Policy 2025', 'description', 'Core industrial promotion framework covering BIPA, infrastructure support, and priority manufacturing multipliers.', 'isVisible', TRUE, 'sortOrder', 1),
    JSON_OBJECT('id', 'pol-mp-2', 'name', 'Madhya Pradesh MSME Development Policy 2025', 'description', 'Capital investment subsidies, IPR/patent reimbursement, and energy audit support for manufacturing and service MSMEs.', 'isVisible', TRUE, 'sortOrder', 2),
    JSON_OBJECT('id', 'pol-mp-3', 'name', 'MP IT & ITeS Investment Policy 2023', 'description', 'Capital subsidy, EPF-linked payroll support, rental assistance, and duty exemptions for software, BPO, and KPO units.', 'isVisible', TRUE, 'sortOrder', 3),
    JSON_OBJECT('id', 'pol-mp-4', 'name', 'MP Global Capability Centre (GCC) Policy 2025', 'description', 'Employment-linked and operational setup incentives tailored for multinational GCCs, R&D, and digital centres.', 'isVisible', TRUE, 'sortOrder', 4),
    JSON_OBJECT('id', 'pol-mp-5', 'name', 'Madhya Pradesh ESDM Policy and Incentives', 'description', 'Plant-and-machinery linked incentives and land facilitation for electronics system design and manufacturing units.', 'isVisible', TRUE, 'sortOrder', 5),
    JSON_OBJECT('id', 'pol-mp-6', 'name', 'Madhya Pradesh Civil Aviation Policy 2025', 'description', 'VGF route support, ATF VAT concessions, MRO hubs, air cargo, and Flying Training Organization incentives.', 'isVisible', TRUE, 'sortOrder', 6),
    JSON_OBJECT('id', 'pol-mp-7', 'name', 'Madhya Pradesh Renewable Energy Policy', 'description', 'Electricity duty waivers, wheeling concessions, Green Hydrogen, and Pumped Hydro Storage frameworks.', 'isVisible', TRUE, 'sortOrder', 7),
    JSON_OBJECT('id', 'pol-mp-8', 'name', 'Madhya Pradesh AVGC-XR Policy 2025', 'description', 'Infrastructure and financial backing for animation, VFX, gaming, and extended reality studios.', 'isVisible', TRUE, 'sortOrder', 8),
    JSON_OBJECT('id', 'pol-mp-9', 'name', 'Madhya Pradesh Biofuel Policy and Incentives', 'description', 'Incentives for Compressed Biogas (CBG), biomass, and waste-to-energy projects across the state.', 'isVisible', TRUE, 'sortOrder', 9),
    JSON_OBJECT('id', 'pol-mp-10', 'name', 'Madhya Pradesh Drone Policy and Incentives', 'description', 'Capital subsidies, R&D grants, lease rent aid, and stamp duty waivers for drone manufacturing and testing.', 'isVisible', TRUE, 'sortOrder', 10),
    JSON_OBJECT('id', 'pol-mp-11', 'name', 'Madhya Pradesh Data Centre Incentives', 'description', 'CAPEX subsidy and power tariff rebates for anchor data centres meeting minimum GFCI and power thresholds.', 'isVisible', TRUE, 'sortOrder', 11)
  )
WHERE id = 'st-mp';

-- Insert / update all 11 Madhya Pradesh published schemes with internal routes only
INSERT INTO schemes (
  id, slug, title, level, category_id, sector, states, summary, introduction,
  benefit_headline, max_assistance, who_can_apply_short, validity_date,
  official_notification_url, external_url, icon_url, featured_image, sort_order,
  show_in_state_detail, is_featured, status, seo_title, seo_description
) VALUES
  ('sch-mp-civil-aviation-2025', 'mp-civil-aviation-policy-2025', 'Madhya Pradesh Civil Aviation Policy 2025', 'State', 'cat-state', 'Aviation & Logistics', JSON_ARRAY('Madhya Pradesh'), 'VGF route support, ATF VAT concessions (4% / 1%), capital support, and land leases for MRO, air cargo, and FTO units.', 'Madhya Pradesh Civil Aviation Policy 2025 positions the state as an emerging aviation hub covering regional connectivity, aerotropolis development, MRO facilities, air cargo hubs, and Flying Training Organizations (FTOs).', 'ATF VAT 4%/1% & VGF', 'Aligned with state industrial norms', 'Airlines, MRO, cargo & FTO units', '2025 policy framework', '', '', '', '', 1, 1, 1, 'published', 'Madhya Pradesh Civil Aviation Policy 2025 | Finraja', 'Viability Gap Funding, ATF VAT concessions, MRO and FTO incentives under MP Civil Aviation Policy 2025.'),
  ('sch-mp-data-center', 'mp-data-center-incentives', 'Data Center Incentives in Madhya Pradesh', 'State', 'cat-state', 'Data Centres & IT', JSON_ARRAY('Madhya Pradesh'), '25% CAPEX subsidy (up to ₹125 Cr) for anchor data centres plus ₹2/unit power tariff rebate over 5 years.', 'Madhya Pradesh supports large-scale digital infrastructure with CAPEX subsidies for anchor data centres meeting ₹500 Cr minimum GFCI and direct power tariff rebates for the first 5 qualifying units.', '25% CAPEX + ₹2/unit rebate', 'Up to ₹125 Cr (5 equal instalments)', 'Anchor & qualifying data centres', 'Active state framework', '', '', '', '', 2, 1, 1, 'published', 'Data Center Incentives in Madhya Pradesh | Finraja', '25% CAPEX subsidy up to ₹125 crore and power tariff rebates for data centres in Madhya Pradesh.'),
  ('sch-mp-esdm', 'mp-esdm-incentives', 'ESDM Incentives Madhya Pradesh', 'State', 'cat-state', 'Electronics & ESDM', JSON_ARRAY('Madhya Pradesh'), 'Plant-and-machinery linked incentives, capital support, and dedicated industrial land allotments for electronics manufacturing.', 'Madhya Pradesh ESDM incentives aim to lower capital expenditure and operational bottlenecks for electronics system design, manufacturing, and semiconductor-adjacent units.', 'Machinery-linked capital aid', 'As per notified ESDM policy', 'ESDM & electronics units in MP', 'Active state framework', '', '', '', '', 3, 1, 0, 'published', 'ESDM Incentives Madhya Pradesh | Finraja', 'Capital and machinery-linked incentives for electronics manufacturing units in Madhya Pradesh.'),
  ('sch-mp-it-ites-2023', 'mp-it-ites-investment-policy-2023', 'MP IT ITeS Investment Policy 2023', 'State', 'cat-state', 'IT & ITeS', JSON_ARRAY('Madhya Pradesh'), 'Up to 30% capital subsidy (cap ₹30 Cr), EPF-linked payroll support, rental aid, and 100% electricity duty exemption.', 'MP IT ITeS Investment Policy 2023 supports software companies, BPOs, KPOs, and ITeS units with capital subsidies, payroll assistance, rental support, and stamp/electricity duty relief.', 'Up to 30% capital subsidy', 'Up to ₹30 Cr per unit', 'IT, software, BPO & KPO units', '2023 policy framework', '', '', '', '', 4, 1, 1, 'published', 'MP IT ITeS Investment Policy 2023 | Finraja', 'Up to 30% capital subsidy, payroll assistance, rental support, and duty waivers under MP IT ITeS Policy 2023.'),
  ('sch-mp-gcc-2025', 'mp-gcc-policy-2025', 'MP GCC Policy 2025', 'State', 'cat-state', 'IT & GCC', JSON_ARRAY('Madhya Pradesh'), 'Employment-linked incentives, operational cost assistance, and setup subsidies for multinational Global Capability Centres.', 'Tailored for multinational corporations establishing Global Capability Centres (GCCs) for digital services, R&D, finance, and global operations in Madhya Pradesh.', 'Employment & opex incentives', 'As per notified GCC policy', 'Multinational & enterprise GCCs', '2025 policy framework', '', '', '', '', 5, 1, 1, 'published', 'MP GCC Policy 2025 | Finraja', 'Employment-linked and operational cost incentives for Global Capability Centres in Madhya Pradesh.'),
  ('sch-mp-msme-2025', 'mp-msme-development-policy-2025', 'MP MSME Development Policy Scheme 2025', 'State', 'cat-state', 'Manufacturing & MSME', JSON_ARRAY('Madhya Pradesh'), 'Up to 40% capital subsidy (50% priority sectors), 100% patent reimbursement (₹10 Lakh), and 50% energy audit support.', 'MP MSME Development Policy 2025 strengthens manufacturing and service MSMEs through capital investment subsidies, IPR/patent reimbursement, and energy audit assistance.', 'Up to 40%–50% capital subsidy', '₹10 Lakh IPR + 50% energy audit', 'Manufacturing & service MSMEs', '2025 policy framework', '', '', '', '', 6, 1, 1, 'published', 'MP MSME Development Policy Scheme 2025 | Finraja', 'Up to 40%-50% capital subsidy, patent reimbursement, and energy audit grants for MSMEs in Madhya Pradesh.'),
  ('sch-mp-biofuel-2025', 'mp-biofuel-subsidy-2025', 'Madhya Pradesh Biofuel Subsidy 2025', 'State', 'cat-state', 'Renewable Energy & Biofuel', JSON_ARRAY('Madhya Pradesh'), 'Financial assistance and structural incentives for Compressed Biogas (CBG), biomass, and waste-to-energy projects.', 'Focused on Compressed Biogas (CBG), biomass, and green waste-to-energy projects positioning Madhya Pradesh as a biofuel hub.', 'Biofuel & CBG incentives', 'As per notified biofuel policy', 'CBG, biomass & green energy units', '2025 policy framework', '', '', '', '', 7, 1, 0, 'published', 'Madhya Pradesh Biofuel Subsidy 2025 | Finraja', 'Incentives and structural support for CBG, biomass, and biofuel projects in Madhya Pradesh.'),
  ('sch-mp-drone-2025', 'mp-drone-subsidy-2025', 'Madhya Pradesh Drone Subsidy 2025', 'State', 'cat-state', 'Drones & Aerospace', JSON_ARRAY('Madhya Pradesh'), 'Capital subsidies, lease rent support, R&D grants, and stamp duty waivers for drone manufacturing and testing facilities.', 'Supports drone manufacturing, component production, R&D, testing facilities, and drone-tech operations across Madhya Pradesh.', 'Capital, R&D & lease support', 'As per notified drone policy', 'Drone manufacturers & R&D units', '2025 policy framework', '', '', '', '', 8, 1, 0, 'published', 'Madhya Pradesh Drone Subsidy 2025 | Finraja', 'Capital subsidies, R&D grants, lease support, and stamp duty waivers under MP Drone Policy 2025.'),
  ('sch-mp-avgc-xr-2025', 'mp-avgc-xr-policy-2025', 'Madhya Pradesh AVGC XR Policy 2025', 'State', 'cat-state', 'AVGC-XR & Media', JSON_ARRAY('Madhya Pradesh'), 'Financial and infrastructure incentives for animation, visual effects, gaming, and extended reality studios in MP.', 'Targets Animation, Visual Effects, Gaming, and Extended Reality (AVGC-XR) studios and digital media ventures establishing operations in Madhya Pradesh.', 'AVGC-XR studio incentives', 'As per notified AVGC-XR policy', 'AVGC-XR, gaming & VFX studios', '2025 policy framework', '', '', '', '', 9, 1, 0, 'published', 'Madhya Pradesh AVGC XR Policy 2025 | Finraja', 'Financial and infrastructure incentives for animation, VFX, gaming, and XR studios in Madhya Pradesh.'),
  ('sch-mp-ipp-2025', 'mp-industrial-promotion-policy-2025', 'Madhya Pradesh Industrial Promotion Policy 2025', 'State', 'cat-state', 'Manufacturing', JSON_ARRAY('Madhya Pradesh'), 'BIPA, infrastructure aid, and FDI/labour-intensive multipliers across EV, defence, pharma, textiles, and food processing.', 'Flagship industrial framework detailing Eligible Fixed Capital Investment (EFCI), Basic Investment Promotion Assistance (BIPA), infrastructure development support, and multipliers for FDI and labour-intensive manufacturing.', 'BIPA + FDI/labour multipliers', 'Linked to approved EFCI', 'Priority manufacturing units in MP', '2025 policy framework', '', '', '', '', 10, 1, 1, 'published', 'Madhya Pradesh Industrial Promotion Policy 2025 | Finraja', 'BIPA, EFCI rules, infrastructure assistance, and sector multipliers under MP Industrial Promotion Policy 2025.'),
  ('sch-mp-renewable-energy', 'mp-renewable-energy-policy', 'Madhya Pradesh Renewable Energy Policy', 'State', 'cat-state', 'Renewable Energy', JSON_ARRAY('Madhya Pradesh'), '10-year electricity duty exemption, 50% wheeling waiver, plus Green Hydrogen and Pumped Hydro Storage frameworks.', 'Drives renewable energy generation, equipment manufacturing, Green Hydrogen, and Pumped Hydro Storage with electricity duty exemptions and wheeling charge waivers.', '10-yr duty & 50% wheeling waiver', 'Per notified RE policy norms', 'RE developers, GH2 & PHS units', '2025 policy framework', '', '', '', '', 11, 1, 0, 'published', 'Madhya Pradesh Renewable Energy Policy | Finraja', 'Electricity duty exemption, wheeling charge waivers, Green Hydrogen, and PHS support in Madhya Pradesh.')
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
