-- Migration: 004_state_schemes_9_states.sql
-- MySQL 8.x schema updates for State Government Schemes (exact 9 initial states)

USE finraja_cms;

ALTER TABLE states
  ADD COLUMN IF NOT EXISTS background_image VARCHAR(500) NOT NULL DEFAULT '' AFTER short_description,
  ADD COLUMN IF NOT EXISTS sectors JSON NULL AFTER key_policies,
  ADD COLUMN IF NOT EXISTS unit_sizes JSON NULL AFTER sectors;

-- Remove old Goa seed if present so initial set matches the 9 requested states
DELETE FROM states WHERE id = 'st-ga' AND slug = 'goa';

INSERT INTO states
  (id, slug, name, short_description, background_image, policy_summary, key_policies, sectors, unit_sizes, is_published, sort_order)
VALUES
  (
    'st-mh', 'maharashtra', 'Maharashtra',
    'PSI industrial incentives, Services Sector, Export Subsidy, MAGNET, Tourism, IT/ITeS, Logistics, AVGC-XR, and Bamboo policies.',
    '/assets/states/maharashtra.svg',
    'Maharashtra offers tiered capital, interest, power tariff, and SGST incentives mapped across taluka classifications, with enhanced packages for backward regions such as Vidarbha and Marathwada. Finraja covers Maharashtra from our Nagpur head office.',
    JSON_ARRAY('Maharashtra Industries Investment & Services Policy (PSI)', 'MSME Incentives & Mega Projects Policy', 'MAGNET Subsidy (FPO technology grant up to 60%)', 'Maharashtra Export Subsidy & Logistics Policy', 'IT & ITeS Policy and Startup Policy', 'Tourism, Caravan Tourism & Agro-Tourism Policies', 'AVGC-XR Policy & Bamboo Industry Policy'),
    JSON_ARRAY('Manufacturing', 'Food Processing', 'Agriculture', 'Textile', 'Logistics', 'Tourism', 'IT & ITeS'),
    JSON_ARRAY('Micro', 'Small', 'Medium', 'Large'),
    1, 1
  ),
  (
    'st-mp', 'madhya-pradesh', 'Madhya Pradesh',
    'Industrial Promotion Policy, MSME Development, Startup, Renewable Energy, Logistics, Pharma, Textile, Tourism & EV policies.',
    '/assets/states/madhya-pradesh.svg',
    'Madhya Pradesh promotes industrial investments across manufacturing, pharmaceuticals, textiles, logistics, renewable energy, electric vehicles, and tourism through structured state incentive frameworks.',
    JSON_ARRAY('Industrial Promotion Policy', 'MSME Development Policy', 'Startup & Renewable Energy Policies', 'Logistics, Pharmaceutical & Textile Policies', 'Tourism & Electric Vehicle Policies'),
    JSON_ARRAY('Manufacturing', 'Textile', 'Pharmaceuticals', 'Renewable Energy', 'Logistics', 'Tourism', 'EV'),
    JSON_ARRAY('Micro', 'Small', 'Medium', 'Large'),
    1, 2
  ),
  (
    'st-cg', 'chhattisgarh', 'Chhattisgarh',
    'Industrial Development Policy 2024–30, Logistics, Textile & Pharma packages, Startup, EV, and Tourism policies.',
    '/assets/states/chhattisgarh.svg',
    'Chhattisgarh offers sector-specific incentive packages under its Industrial Development Policy (2024–30), covering large enterprises, textiles, pharmaceuticals, logistics, startups, electric vehicles, and tourism.',
    JSON_ARRAY('Industrial Development Policy 2024–30', 'Logistics, Textile & Pharma Large Enterprise Packages', 'Startup Policy', 'Electric Vehicle (EV) & Tourism Policies'),
    JSON_ARRAY('Manufacturing', 'Textile', 'Pharmaceuticals', 'Logistics', 'Tourism', 'EV'),
    JSON_ARRAY('Micro', 'Small', 'Medium', 'Large'),
    1, 3
  ),
  (
    'st-gj', 'gujarat', 'Gujarat',
    'State industrial and MSME incentive advisory for manufacturing, textile, and export-oriented enterprises.',
    '/assets/states/gujarat.svg',
    'Advisory coverage for Gujarat state industrial and MSME subsidy schemes. Policy rates and notification checklists are maintained in the Finraja Admin CMS.',
    JSON_ARRAY('State Industrial & MSME Subsidy Frameworks', 'Sector-specific notifications maintained via CMS'),
    JSON_ARRAY('Manufacturing', 'Textile', 'Chemicals & Pharma', 'Renewable Energy', 'Food Processing'),
    JSON_ARRAY('Micro', 'Small', 'Medium', 'Large'),
    1, 4
  ),
  (
    'st-up', 'uttar-pradesh', 'Uttar Pradesh',
    'UP Tourism Subsidy, industrial investment policies, and NCR-related enterprise provisions.',
    '/assets/states/uttar-pradesh.svg',
    'Finraja tracks Uttar Pradesh industrial incentives, tourism subsidies, and NCR-region regulatory and subsidy provisions.',
    JSON_ARRAY('UP Tourism Subsidy Policy', 'Industrial & NCR-region incentive frameworks'),
    JSON_ARRAY('Manufacturing', 'Tourism', 'Food Processing', 'Agriculture', 'Electronics'),
    JSON_ARRAY('Micro', 'Small', 'Medium', 'Large'),
    1, 5
  ),
  (
    'st-rj', 'rajasthan', 'Rajasthan',
    'Rajasthan Tourism Policy, state industrial incentives, and NCR-related enterprise provisions.',
    '/assets/states/rajasthan.svg',
    'Advisory for Rajasthan state tourism policy incentives, industrial investment schemes, and NCR-zone enterprise provisions.',
    JSON_ARRAY('Rajasthan Tourism Policy', 'NCR-related industrial provisions'),
    JSON_ARRAY('Tourism', 'Manufacturing', 'Renewable Energy', 'Textile', 'Food Processing'),
    JSON_ARRAY('Micro', 'Small', 'Medium', 'Large'),
    1, 6
  ),
  (
    'st-ap', 'andhra-pradesh', 'Andhra Pradesh',
    'Advisory for Andhra Pradesh industrial, MSME, food processing, and sector-specific subsidy frameworks.',
    '/assets/states/andhra-pradesh.svg',
    'Advisory coverage for Andhra Pradesh state industrial and MSME incentive policies. Verified scheme details, eligibility criteria, and documents are maintained in the Finraja Admin CMS.',
    JSON_ARRAY('State Industrial & MSME Policy Advisory (managed via CMS)'),
    JSON_ARRAY('Manufacturing', 'Food Processing', 'Agriculture', 'Electronics', 'Renewable Energy'),
    JSON_ARRAY('Micro', 'Small', 'Medium', 'Large'),
    1, 7
  ),
  (
    'st-pb', 'punjab', 'Punjab',
    'Advisory for Punjab industrial, MSME, agro-processing, and textile enterprise subsidy frameworks.',
    '/assets/states/punjab.svg',
    'Advisory coverage for Punjab state industrial, MSME, and agro-processing incentive frameworks. Verified scheme details, eligibility criteria, and documents are maintained in the Finraja Admin CMS.',
    JSON_ARRAY('State Industrial & MSME Policy Advisory (managed via CMS)'),
    JSON_ARRAY('Manufacturing', 'Agriculture', 'Food Processing', 'Textile'),
    JSON_ARRAY('Micro', 'Small', 'Medium', 'Large'),
    1, 8
  ),
  (
    'st-jh', 'jharkhand', 'Jharkhand',
    'Advisory for Jharkhand industrial, MSME, manufacturing, and sector-specific incentive frameworks.',
    '/assets/states/jharkhand.svg',
    'Advisory coverage for Jharkhand state industrial and MSME incentive frameworks. Verified scheme details, eligibility criteria, and documents are maintained in the Finraja Admin CMS.',
    JSON_ARRAY('State Industrial & MSME Policy Advisory (managed via CMS)'),
    JSON_ARRAY('Manufacturing', 'Agriculture', 'Renewable Energy', 'Logistics'),
    JSON_ARRAY('Micro', 'Small', 'Medium', 'Large'),
    1, 9
  )
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  background_image = VALUES(background_image),
  sectors = VALUES(sectors),
  unit_sizes = VALUES(unit_sizes),
  sort_order = VALUES(sort_order),
  is_published = VALUES(is_published);
