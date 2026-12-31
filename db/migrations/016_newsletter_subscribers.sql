-- Migration: 016_newsletter_subscribers.sql
-- Adds newsletter_subscribers table in MySQL 8.x with unique email constraint
-- for duplicate prevention and admin viewing/searching/CSV export.

USE finraja_cms;

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id VARCHAR(64) PRIMARY KEY,
  email VARCHAR(160) NOT NULL,
  source_page VARCHAR(120) NOT NULL DEFAULT 'footer',
  status VARCHAR(32) NOT NULL DEFAULT 'subscribed',
  subscribed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_newsletter_email (email),
  INDEX idx_newsletter_subscribed_at (subscribed_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
