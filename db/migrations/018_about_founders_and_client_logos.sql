-- Migration: 018_about_founders_and_client_logos.sql
-- Adds client_logos table for the About Us continuous horizontal carousel
-- and seeds founder profiles / about page content inside site_settings.

USE finraja_cms;

CREATE TABLE IF NOT EXISTS client_logos (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(180) NOT NULL,
  logo_url VARCHAR(500) NOT NULL,
  website_url VARCHAR(500) NOT NULL DEFAULT '',
  alt_text VARCHAR(255) NOT NULL DEFAULT '',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_client_logos_active_order (is_active, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS founder_profiles (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  designation VARCHAR(160) NOT NULL DEFAULT 'Founder Promoter',
  qualifications VARCHAR(255) NOT NULL DEFAULT '',
  biography LONGTEXT,
  expertise JSON,
  photo_url VARCHAR(500) NOT NULL DEFAULT '',
  photo_alt VARCHAR(255) NOT NULL DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO founder_profiles
  (id, name, designation, qualifications, biography, expertise, photo_url, photo_alt, sort_order, is_active)
VALUES
  (
    'founder-anand-daga',
    'CA Anand Daga',
    'Founder Promoter',
    'Fellow Member of ICAI · LL.B. · M.Com.',
    'Brings over two decades of expertise spanning project financing, government subsidies, EOU approvals, income tax, private equity, public offerings (SME and Main Board IPOs), business valuations, and legal agreement drafting.',
    JSON_ARRAY(
      'Project Financing & Debt Syndication',
      'Central & State Government Subsidies',
      'EOU Approvals & Export Structuring',
      'Income Tax & Business Valuations',
      'Private Equity & SME / Main Board IPOs',
      'Legal Agreement Drafting'
    ),
    '',
    'CA Anand Daga, Founder Promoter — Finraja Consultancy',
    1,
    1
  ),
  (
    'founder-rachana-daga',
    'CS Rachana Daga',
    'Founder Promoter',
    'Fellow Member of ICSI · B.Com.',
    'Brings over 25 years of experience in corporate legal compliance, secretarial audits, corporate restructuring, foreign collaborations, joint ventures, and National Company Law Tribunal (NCLT) matters including winding-up procedures.',
    JSON_ARRAY(
      'Corporate Legal Compliance',
      'Secretarial Audits & Governance',
      'Corporate Restructuring',
      'Foreign Collaborations & Joint Ventures',
      'NCLT Matters & Winding-Up Procedures',
      'Regulatory Representation'
    ),
    '',
    'CS Rachana Daga, Founder Promoter — Finraja Consultancy',
    2,
    1
  );
