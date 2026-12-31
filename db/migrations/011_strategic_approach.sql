-- Migration: 011_strategic_approach.sql
-- MySQL 8.x persistence for Finraja Homepage Strategic Approach Roadmap & Application Tracker

USE finraja_cms;

CREATE TABLE IF NOT EXISTS strategic_roadmap_stages (
  id VARCHAR(64) PRIMARY KEY,
  stage_label VARCHAR(40) NOT NULL,
  title VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  timeline VARCHAR(100) NOT NULL DEFAULT '',
  icon VARCHAR(64) NOT NULL DEFAULT 'Compass',
  checklist JSON NULL,
  sort_order INT NOT NULL DEFAULT 1,
  is_enabled TINYINT(1) NOT NULL DEFAULT 1,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_roadmap_order (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS application_tracker_config (
  id VARCHAR(64) PRIMARY KEY,
  eyebrow VARCHAR(120) NOT NULL DEFAULT 'OUR STRATEGIC APPROACH',
  card_label VARCHAR(120) NOT NULL DEFAULT 'Application File',
  title VARCHAR(200) NOT NULL DEFAULT 'PSI – Industrial Promotion Subsidy',
  badge_label VARCHAR(60) NOT NULL DEFAULT 'ILLUSTRATION',
  progress_percent INT NOT NULL DEFAULT 72,
  disclaimer TEXT NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS application_tracker_steps (
  id VARCHAR(64) PRIMARY KEY,
  tracker_id VARCHAR(64) NOT NULL,
  label VARCHAR(200) NOT NULL,
  step_state ENUM('completed', 'active', 'pending') NOT NULL DEFAULT 'pending',
  sort_order INT NOT NULL DEFAULT 1,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_tracker_steps_order (tracker_id, sort_order),
  CONSTRAINT fk_tracker_steps_config FOREIGN KEY (tracker_id) REFERENCES application_tracker_config(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO strategic_roadmap_stages (id, stage_label, title, description, timeline, icon, checklist, sort_order, is_enabled)
VALUES
  (
    'stage-01',
    'Stage 01',
    'Eligibility Mapping',
    'We analyse your unit''s location, sector, investment scale and financials, and map them against every qualifying state and central scheme.',
    'Initial review',
    'Compass',
    JSON_ARRAY('Sector & scheme mapping', 'Taluka / zone eligibility check', 'Project financing alignment'),
    1,
    1
  ),
  (
    'stage-02',
    'Stage 02',
    'Application Dossier',
    'Our team prepares error-free documentation and handles formal submissions to the relevant government departments.',
    'Documentation phase',
    'FileCheck2',
    JSON_ARRAY('DPR & bank sanction coordination', 'Portal filing & acknowledgements', 'Regulatory & statutory filings'),
    2,
    1
  ),
  (
    'stage-03',
    'Stage 03',
    'Disbursement Tracking',
    'We follow your file across departments and handle every query until the sanctioned incentive is credited to your account.',
    'Through disbursement',
    'Wallet',
    JSON_ARRAY('Query resolution & compliance', 'Sanction letter tracking', 'Disbursement claim submission'),
    3,
    1
  )
ON DUPLICATE KEY UPDATE
  stage_label = VALUES(stage_label),
  title = VALUES(title),
  description = VALUES(description),
  timeline = VALUES(timeline),
  icon = VALUES(icon),
  sort_order = VALUES(sort_order);

INSERT INTO application_tracker_config (id, eyebrow, card_label, title, badge_label, progress_percent, disclaimer)
VALUES (
  'default',
  'OUR STRATEGIC APPROACH',
  'Application File',
  'PSI – Industrial Promotion Subsidy',
  'ILLUSTRATION',
  72,
  'Visual illustration of Finraja’s workflow — not live client application data. Actual timelines vary by department and scheme.'
)
ON DUPLICATE KEY UPDATE
  eyebrow = VALUES(eyebrow),
  card_label = VALUES(card_label),
  title = VALUES(title),
  badge_label = VALUES(badge_label),
  progress_percent = VALUES(progress_percent),
  disclaimer = VALUES(disclaimer);

INSERT INTO application_tracker_steps (id, tracker_id, label, step_state, sort_order)
VALUES
  ('trk-1', 'default', 'Eligibility mapped', 'completed', 1),
  ('trk-2', 'default', 'Application dossier submitted', 'completed', 2),
  ('trk-3', 'default', 'Department queries resolved', 'completed', 3),
  ('trk-4', 'default', 'Sanction order issued', 'active', 4),
  ('trk-5', 'default', 'Incentive credited to account', 'pending', 5)
ON DUPLICATE KEY UPDATE
  label = VALUES(label),
  step_state = VALUES(step_state),
  sort_order = VALUES(sort_order);
