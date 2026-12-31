-- Migration: 015_blog_featured_images.sql
-- Adds featured_image column to existing blogs table in MySQL 8.x and populates default editorial photos
-- without overwriting admin-uploaded images.

USE finraja_cms;

ALTER TABLE blogs
  ADD COLUMN IF NOT EXISTS featured_image VARCHAR(500) NOT NULL DEFAULT '' AFTER excerpt;

UPDATE blogs
SET featured_image = '/src/assets/images/blog_apeda_packhouse_1798623163819.jpg'
WHERE id = 'blog-1' AND featured_image = '';

UPDATE blogs
SET featured_image = '/src/assets/images/blog_bkny_foodprocessing_1798623165336.jpg'
WHERE id = 'blog-2' AND featured_image = '';

UPDATE blogs
SET featured_image = '/src/assets/images/blog_magnet_fpo_1798623165883.jpg'
WHERE id = 'blog-3' AND featured_image = '';

UPDATE blogs
SET featured_image = '/src/assets/images/blog_nabard_agrisure_1798623166073.jpg'
WHERE id = 'blog-4' AND featured_image = '';

UPDATE blogs
SET featured_image = '/src/assets/images/blog_industrial_park_1798623167205.jpg'
WHERE id = 'blog-5' AND featured_image = '';

UPDATE blogs
SET featured_image = '/src/assets/images/blog_adeetie_msme_1798623167358.jpg'
WHERE id = 'blog-6' AND featured_image = '';
