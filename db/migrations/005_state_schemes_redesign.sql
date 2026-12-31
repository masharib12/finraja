-- Finraja MySQL 8 Migration: State Government Schemes Redesign
-- 1. Hero banner settings table for /state-schemes
-- 2. Normalized scheme_states join table for dynamic published scheme counts
-- 3. Update state card backdrop paths to generated photographs

CREATE TABLE IF NOT EXISTS state_schemes_banner (
  id VARCHAR(64) PRIMARY KEY,
  heading VARCHAR(255) NOT NULL,
  subtitle TEXT NOT NULL,
  background_image VARCHAR(512) NOT NULL DEFAULT '',
  image_position ENUM('top', 'center', 'bottom') NOT NULL DEFAULT 'center',
  is_enabled TINYINT(1) NOT NULL DEFAULT 1,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO state_schemes_banner (id, heading, subtitle, background_image, image_position, is_enabled)
VALUES (
  'banner-state-schemes',
  'State Government Schemes',
  'Explore state-level subsidy and incentive schemes designed to support businesses, MSMEs and industrial growth.',
  '/assets/banners/state-schemes-hero.jpg',
  'center',
  1
)
ON DUPLICATE KEY UPDATE
  background_image = COALESCE(NULLIF(background_image, ''), VALUES(background_image));

-- Junction table linking published schemes to states for relational queries & counts
CREATE TABLE IF NOT EXISTS scheme_states (
  scheme_id VARCHAR(64) NOT NULL,
  state_id VARCHAR(64) NOT NULL,
  PRIMARY KEY (scheme_id, state_id),
  INDEX idx_scheme_states_state (state_id),
  CONSTRAINT fk_scheme_states_state FOREIGN KEY (state_id) REFERENCES states(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Update generated real photographs for priority states
UPDATE states SET background_image = '/assets/states/maharashtra.jpg' WHERE id = 'st-mh';
UPDATE states SET background_image = '/assets/states/madhya-pradesh.jpg' WHERE id = 'st-mp';
UPDATE states SET background_image = '/assets/states/chhattisgarh.jpg' WHERE id = 'st-cg';
UPDATE states SET background_image = '/assets/states/gujarat.jpg' WHERE id = 'st-gj';
UPDATE states SET background_image = '/assets/states/uttar-pradesh.jpg' WHERE id = 'st-up';
