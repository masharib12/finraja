-- Migration: 017_testimonials_profile_and_featured.sql
-- Adds profile_image and is_featured columns to existing testimonials table in MySQL 8.x
-- for the homepage Client Testimonials vertical carousel and Admin CMS controls.

USE finraja_cms;

ALTER TABLE testimonials
  ADD COLUMN IF NOT EXISTS profile_image VARCHAR(500) NOT NULL DEFAULT '' AFTER company,
  ADD COLUMN IF NOT EXISTS is_featured TINYINT(1) NOT NULL DEFAULT 0 AFTER is_verified;
