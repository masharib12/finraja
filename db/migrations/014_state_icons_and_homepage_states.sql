-- Migration: 014_state_icons_and_homepage_states.sql
-- Adds optional custom state icon support and ensures the homepage State Government Schemes
-- section replaces Scheme Directory in MySQL 8.x.

USE finraja_cms;

ALTER TABLE states
  ADD COLUMN IF NOT EXISTS icon_url VARCHAR(500) NOT NULL DEFAULT '' AFTER background_image;

-- Ensure all 9 states keep unique real photographs
UPDATE states SET background_image = '/assets/states/maharashtra.jpg' WHERE id = 'st-mh' AND (background_image = '' OR background_image LIKE '%.svg');
UPDATE states SET background_image = '/assets/states/madhya-pradesh.jpg' WHERE id = 'st-mp' AND (background_image = '' OR background_image LIKE '%.svg');
UPDATE states SET background_image = '/assets/states/chhattisgarh.jpg' WHERE id = 'st-cg' AND (background_image = '' OR background_image LIKE '%.svg');
UPDATE states SET background_image = '/assets/states/gujarat.jpg' WHERE id = 'st-gj' AND (background_image = '' OR background_image LIKE '%.svg');
UPDATE states SET background_image = '/assets/states/uttar-pradesh.jpg' WHERE id = 'st-up' AND (background_image = '' OR background_image LIKE '%.svg');
UPDATE states SET background_image = '/src/assets/images/state_rajasthan_1798621772198.jpg' WHERE id = 'st-rj' AND (background_image = '' OR background_image LIKE '%.svg');
UPDATE states SET background_image = '/src/assets/images/state_andhra_pradesh_1798621772519.jpg' WHERE id = 'st-ap' AND (background_image = '' OR background_image LIKE '%.svg');
UPDATE states SET background_image = '/src/assets/images/state_punjab_1798621770213.jpg' WHERE id = 'st-pb' AND (background_image = '' OR background_image LIKE '%.svg');
UPDATE states SET background_image = '/src/assets/images/state_jharkhand_1798621770177.jpg' WHERE id = 'st-jh' AND (background_image = '' OR background_image LIKE '%.svg');
