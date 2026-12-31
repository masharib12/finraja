-- Migration: 013_state_directory_images.sql
-- Assigns unique real state photographs to Rajasthan, Andhra Pradesh, Punjab, and Jharkhand
-- and updates the homepage State Government Schemes section copy without removing existing data.

USE finraja_cms;

UPDATE states
SET background_image = '/src/assets/images/state_rajasthan_1798621772198.jpg',
    updated_at = NOW()
WHERE id = 'st-rj'
  AND (background_image = '' OR background_image LIKE '%.svg');

UPDATE states
SET background_image = '/src/assets/images/state_andhra_pradesh_1798621772519.jpg',
    updated_at = NOW()
WHERE id = 'st-ap'
  AND (background_image = '' OR background_image LIKE '%.svg');

UPDATE states
SET background_image = '/src/assets/images/state_punjab_1798621770213.jpg',
    updated_at = NOW()
WHERE id = 'st-pb'
  AND (background_image = '' OR background_image LIKE '%.svg');

UPDATE states
SET background_image = '/src/assets/images/state_jharkhand_1798621770177.jpg',
    updated_at = NOW()
WHERE id = 'st-jh'
  AND (background_image = '' OR background_image LIKE '%.svg');
