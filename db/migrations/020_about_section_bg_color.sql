-- Migration: 020_about_section_bg_color.sql
-- Adds configurable bg_color column to about_us_content for Hero overlay tint
-- and Tagline section solid Finraja blue background, and seeds the corporate hero image.

ALTER TABLE about_us_content
  ADD COLUMN IF NOT EXISTS bg_color VARCHAR(32) NOT NULL DEFAULT '#0B214D' AFTER image;

UPDATE about_us_content
SET
  image = '/src/assets/images/about_us_corporate_hero_1798628788059.jpg',
  bg_color = '#0B214D'
WHERE section_key = 'hero' AND (image = '' OR image IS NULL);

UPDATE about_us_content
SET bg_color = '#0B214D'
WHERE section_key = 'tagline' AND (bg_color = '' OR bg_color IS NULL);
