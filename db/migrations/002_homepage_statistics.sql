-- Migration: 002_homepage_statistics.sql
-- Dedicated MySQL 8.x table for Finraja 4-card statistics section

USE finraja_cms;

CREATE TABLE IF NOT EXISTS homepage_statistics (
  id VARCHAR(64) PRIMARY KEY,
  stat_key VARCHAR(64) NOT NULL UNIQUE,
  value_text VARCHAR(80) DEFAULT '',
  label VARCHAR(120) NOT NULL,
  description VARCHAR(255) NOT NULL DEFAULT '',
  icon VARCHAR(64) NOT NULL DEFAULT 'Landmark',
  is_verified TINYINT(1) NOT NULL DEFAULT 0,
  is_enabled TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_homepage_stats_order (is_enabled, is_verified, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO homepage_statistics
  (id, stat_key, value_text, label, description, icon, is_verified, is_enabled, sort_order)
VALUES
  ('hs-1', 'subsidies_sanctioned', '500+', 'Subsidies filed and sanctioned', 'Subsidies filed and sanctioned', 'Landmark', 1, 1, 1),
  ('hs-2', 'years_experience', 'Since 2016', 'Subsidy work experience', 'Subsidy work experience', 'Award', 1, 1, 2),
  ('hs-3', 'response_time', '1 day', 'Eligibility check after your first call', 'Eligibility check after your first call', 'Clock', 1, 1, 3),
  ('hs-4', 'consultation_fee', '₹1,000', '15-minute consultation, tax extra', '15-minute consultation, tax extra', 'IndianRupee', 1, 1, 4)
ON DUPLICATE KEY UPDATE
  value_text = VALUES(value_text),
  label = VALUES(label),
  description = VALUES(description),
  is_verified = VALUES(is_verified),
  is_enabled = VALUES(is_enabled),
  sort_order = VALUES(sort_order);
