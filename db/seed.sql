-- Finraja Consultancy Private Limited — MySQL 8.x Seed Reference
-- Run after db/migrations/001_initial_schema.sql

USE finraja_cms;

INSERT INTO roles (id, name, description) VALUES
  ('role-super-admin', 'super_admin', 'Full CMS and system administration permissions'),
  ('role-editor', 'editor', 'Manage blogs, schemes, FAQs, and case studies')
ON DUPLICATE KEY UPDATE description = VALUES(description);

INSERT INTO menus (id, location, name) VALUES
  ('menu-primary', 'header_primary', 'Primary Header Navigation')
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO states (id, slug, name, short_description, is_published, sort_order) VALUES
  ('st-mh', 'maharashtra', 'Maharashtra', 'PSI industrial incentives, Services Sector, Export Subsidy, MAGNET, Tourism, IT/ITeS, Logistics, AVGC-XR, and Bamboo policies.', 1, 1),
  ('st-mp', 'madhya-pradesh', 'Madhya Pradesh', 'Industrial Promotion Policy, MSME Development, Startup, Renewable Energy, Logistics, Pharma, Textile, Tourism & EV policies.', 1, 2),
  ('st-cg', 'chhattisgarh', 'Chhattisgarh', 'Industrial Development Policy 2024–30, Logistics, Textile & Pharma packages, Startup, EV, and Tourism policies.', 1, 3),
  ('st-gj', 'gujarat', 'Gujarat', 'State industrial and MSME incentive advisory for manufacturing and export-oriented enterprises.', 1, 4),
  ('st-up', 'uttar-pradesh', 'Uttar Pradesh', 'UP Tourism Subsidy, industrial investment policies, and NCR-related enterprise provisions.', 1, 5),
  ('st-rj', 'rajasthan', 'Rajasthan', 'Rajasthan Tourism Policy, state industrial incentives, and NCR-related enterprise provisions.', 1, 6),
  ('st-ga', 'goa', 'Goa', 'Industrial and tourism sector subsidy advisory under Goa state policies.', 1, 7)
ON DUPLICATE KEY UPDATE short_description = VALUES(short_description);

INSERT INTO scheme_categories (id, slug, name, description, highlight_benefit, icon, is_active, sort_order) VALUES
  ('cat-food', 'food-processing', 'Food Processing & Cold Chain', 'Central grants covering micro food enterprises, pack houses, cold storages, processing machinery, and agro infrastructure.', '35% PMFME · Up to 75% APEDA pack house', 'Wheat', 1, 1),
  ('cat-pli', 'pli-manufacturing', 'PLI & Strategic Manufacturing', 'Production Linked Incentive frameworks across food processing, millets, specialty steel, textiles, pharmaceuticals, and ACC batteries.', 'Performance-linked sales incentives', 'Factory', 1, 2),
  ('cat-energy', 'energy-infrastructure', 'Energy, Recycling & Industrial Parks', 'Recent central initiatives spanning energy-efficient MSME machinery, critical mineral recycling, coal gasification, and industrial park development.', '5% interest subvention under ADEETIE', 'Zap', 1, 3),
  ('cat-agri', 'agri-nabard', 'Agri-Tech, NABARD & FPO Grants', 'Institutional backing for Farmer Producer Organisations (FPOs), agri-tech startups, horticulture, dairy, and modern value-chain technology.', 'Up to 60% MAGNET · ₹25 Cr AgriSURE', 'Sprout', 1, 4),
  ('cat-state', 'state-industrial-policies', 'State Industrial & Sector Policies', 'State-level capital subsidies, interest subvention, power exemptions, export support, logistics, IT/ITeS, and tourism policies.', '7 active states covered by Finraja', 'MapPin', 1, 5)
ON DUPLICATE KEY UPDATE highlight_benefit = VALUES(highlight_benefit);

INSERT INTO site_settings (setting_key, setting_value) VALUES
  ('site_settings', JSON_OBJECT(
    'siteName', 'Finraja',
    'tagline', 'Idea to Launch',
    'legalName', 'Finraja Consultancy Private Limited',
    'incorporatedYear', '2019',
    'phonePrimary', '+91-9373114747',
    'phoneSecondary', '+91-7122461971',
    'emailPrimary', 'office@finraja.com',
    'address', 'Daga Mansion, 17/2, Tikekar Road, Dhantoli, Nagpur – 440012, Maharashtra, India'
  ))
ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value);
