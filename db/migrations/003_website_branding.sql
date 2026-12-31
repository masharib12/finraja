-- Finraja Official Logo, Brand Colours & Website Appearance Settings
-- MySQL 8.x Migration 003

CREATE TABLE IF NOT EXISTS website_branding (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  primary_logo VARCHAR(500) NOT NULL DEFAULT '',
  light_logo VARCHAR(500) NOT NULL DEFAULT '',
  dark_logo VARCHAR(500) NOT NULL DEFAULT '',
  mobile_logo VARCHAR(500) NOT NULL DEFAULT '',
  favicon VARCHAR(500) NOT NULL DEFAULT '',
  logo_alt_text VARCHAR(200) NOT NULL DEFAULT 'Finraja — Idea to Launch',
  header_logo_width INT NOT NULL DEFAULT 176,
  footer_logo_width INT NOT NULL DEFAULT 168,
  preloader_logo VARCHAR(500) NOT NULL DEFAULT '',
  preloader_enabled TINYINT(1) NOT NULL DEFAULT 1,
  preloader_background VARCHAR(20) NOT NULL DEFAULT '#FFFFFF',
  preloader_animation ENUM('rocket_launch', 'pulse_glow', 'bar_sweep') NOT NULL DEFAULT 'rocket_launch',
  preloader_duration INT NOT NULL DEFAULT 900,
  header_settings JSON NOT NULL,
  footer_settings JSON NOT NULL,
  brand_colours JSON NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed official Finraja branding extracted from Finraja_logo-2-1024x310.png
INSERT INTO website_branding (
  id,
  primary_logo,
  light_logo,
  dark_logo,
  mobile_logo,
  favicon,
  logo_alt_text,
  header_logo_width,
  footer_logo_width,
  preloader_logo,
  preloader_enabled,
  preloader_background,
  preloader_animation,
  preloader_duration,
  header_settings,
  footer_settings,
  brand_colours,
  is_active
) VALUES (
  'branding-default',
  '/assets/aistudio/Finraja_logo-2-1024x310_c35ec0be.png',
  '/assets/aistudio/Finraja_logo-2-1024x310_c35ec0be.png',
  '',
  '/assets/aistudio/Finraja_logo-2-1024x310_c35ec0be.png',
  '/assets/aistudio/Finraja_logo-2-1024x310_c35ec0be.png',
  'Finraja — Idea to Launch',
  176,
  168,
  '/assets/aistudio/Finraja_logo-2-1024x310_c35ec0be.png',
  1,
  '#FFFFFF',
  'rocket_launch',
  900,
  JSON_OBJECT(
    'showLogo', TRUE,
    'logoVariant', 'primary',
    'logoHeight', 50,
    'bgColor', '#FFFFFF',
    'textColor', '#0B214D',
    'sticky', TRUE,
    'showProgressBar', TRUE
  ),
  JSON_OBJECT(
    'showLogo', TRUE,
    'logoVariant', 'primary',
    'logoHeight', 48,
    'bgColor', '#0B214D',
    'textColor', '#E2E8F0',
    'showLogoSurface', TRUE
  ),
  JSON_OBJECT(
    'primaryBlue', '#0F98DD',
    'secondaryNavy', '#0B214D',
    'accentYellow', '#FFC906',
    'accentOrange', '#FDA608',
    'mainBg', '#FFFFFF',
    'sectionBg', '#F4F7FB',
    'textColor', '#162238',
    'buttonBg', '#0F98DD',
    'buttonHover', '#0C7FB8'
  ),
  1
)
ON DUPLICATE KEY UPDATE
  updated_at = CURRENT_TIMESTAMP;
