-- Migration: 019_about_us_content_and_clients_seed.sql
-- Adds about_us_content table for per-section dynamic About Us management,
-- ensures client_logos & founder_profiles include exact CRM columns,
-- and seeds all 8 supplied Finraja client logos (idempotent INSERT IGNORE).

USE finraja_cms;

CREATE TABLE IF NOT EXISTS about_us_content (
  id VARCHAR(64) PRIMARY KEY,
  section_key VARCHAR(80) NOT NULL UNIQUE,
  heading VARCHAR(255) NOT NULL DEFAULT '',
  description LONGTEXT,
  image VARCHAR(500) NOT NULL DEFAULT '',
  button_text VARCHAR(120) NOT NULL DEFAULT '',
  button_url VARCHAR(500) NOT NULL DEFAULT '',
  status ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO about_us_content
  (id, section_key, heading, description, image, button_text, button_url, status)
VALUES
  (
    'absec-hero',
    'hero',
    'Integrated business, subsidy, and corporate advisory since 2019.',
    'Integrated business, financial, taxation, corporate legal, and government subsidy consultancy powered by Chartered Accountants and Company Secretaries. Guiding enterprises from Idea to Launch.',
    '',
    'Schedule Consultation',
    '/contact',
    'active'
  ),
  (
    'absec-founders',
    'founders',
    'Guided by experienced Chartered Accountants & Company Secretaries',
    'Founders & Leadership',
    '',
    '',
    '',
    'active'
  ),
  (
    'absec-intro',
    'intro',
    'About Finraja',
    'Finraja Consultancy Private Limited (incorporated February 2019, powered by CA Anand Daga and Company) operates under the motto "Idea to Launch". From initial sector selection and project report preparation to government subsidy structuring, bank debt syndication, SEZ approvals, taxation, and corporate secretarial compliance, our multidisciplinary team supports entrepreneurs and established enterprises across India.',
    '',
    'Explore Services',
    '/services',
    'active'
  ),
  (
    'absec-tagline',
    'tagline',
    'Our Tagline – IDEA TO LAUNCH',
    'Guided by Chartered Accountants and Company Secretaries in Nagpur, we walk alongside industrial promoters and MSMEs from concept and eligibility mapping through sanction, compliance, and disbursement.',
    '',
    'Check Eligibility',
    '/#eligibility-checker',
    'active'
  ),
  (
    'absec-clients',
    'clients',
    'Our Clients',
    'Trusted by manufacturing units, food processors, infrastructure consultancies, educational groups, and growing enterprises across India.',
    '',
    '',
    '',
    'active'
  ),
  (
    'absec-office',
    'head_office',
    'Head Office',
    'Daga Mansion, 17/2, Tikekar Road, Dhantoli, Nagpur – 440012, Maharashtra, India',
    '',
    'Schedule Consultation',
    '/contact',
    'active'
  );

-- Seed the 8 supplied client logos extracted from the reference sheet
INSERT IGNORE INTO client_logos
  (id, name, logo_url, website_url, alt_text, is_active, sort_order)
VALUES
  ('cli-raisoni-group', 'Raisoni Group', '/assets/clients/raisoni-group.png', '', 'Raisoni Group — a vision beyond', 1, 1),
  ('cli-farmico', 'Farmico Commodities Pvt. Ltd.', '/assets/clients/farmico-commodities.png', '', 'Farmico Commodities Pvt. Ltd. logo', 1, 2),
  ('cli-dra-consultants', 'DRA Consultants Ltd.', '/assets/clients/dra-consultants.png', '', 'DRA Consultants Ltd. — Urban Water Efficiency', 1, 3),
  ('cli-suruchi-nagpur', 'Suruchi Nagpur', '/assets/clients/suruchi-nagpur.png', '', 'Suruchi Nagpur logo', 1, 4),
  ('cli-sagacious-ip', 'Sagacious IP', '/assets/clients/sagacious-ip.png', '', 'Sagacious IP logo', 1, 5),
  ('cli-ramsons-group', 'Ramsons Group', '/assets/clients/ramsons-group.png', '', 'Ramsons Group logo', 1, 6),
  ('cli-mks-group', 'MKS Group', '/assets/clients/mks-group.png', '', 'MKS Group logo', 1, 7),
  ('cli-nakodas', 'Nakodas', '/assets/clients/nakodas.png', '', 'Nakodas logo', 1, 8);
