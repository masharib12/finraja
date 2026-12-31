-- Finraja Consultancy Private Limited — MySQL 8.x Complete Relational Schema
-- Migration: 001_initial_schema.sql
-- Engine: InnoDB | Charset: utf8mb4_unicode_ci

CREATE DATABASE IF NOT EXISTS finraja_cms
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE finraja_cms;

-- 1. Roles & Permissions
CREATE TABLE IF NOT EXISTS roles (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description VARCHAR(255) DEFAULT '',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS permissions (
  id VARCHAR(64) PRIMARY KEY,
  role_id VARCHAR(64) NOT NULL,
  resource VARCHAR(100) NOT NULL,
  action VARCHAR(50) NOT NULL,
  UNIQUE KEY uq_role_resource_action (role_id, resource, action),
  CONSTRAINT fk_permissions_role FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Users & Admin Users
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(64) PRIMARY KEY,
  email VARCHAR(191) NOT NULL UNIQUE,
  full_name VARCHAR(160) NOT NULL,
  phone VARCHAR(40) DEFAULT '',
  password_hash VARCHAR(255) NOT NULL,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_users (
  id VARCHAR(64) PRIMARY KEY,
  email VARCHAR(191) NOT NULL UNIQUE,
  full_name VARCHAR(160) NOT NULL,
  role_id VARCHAR(64) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  last_login_at TIMESTAMP NULL,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_admin_role FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. SEO Metadata
CREATE TABLE IF NOT EXISTS seo_metadata (
  id VARCHAR(64) PRIMARY KEY,
  entity_type VARCHAR(64) NOT NULL,
  entity_id VARCHAR(64) NOT NULL,
  meta_title VARCHAR(255) NOT NULL,
  meta_description TEXT,
  meta_keywords VARCHAR(500) DEFAULT '',
  canonical_url VARCHAR(500) DEFAULT '',
  og_image VARCHAR(500) DEFAULT '',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_seo_entity (entity_type, entity_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Site Settings
CREATE TABLE IF NOT EXISTS site_settings (
  setting_key VARCHAR(120) PRIMARY KEY,
  setting_value JSON NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Pages & Page Sections
CREATE TABLE IF NOT EXISTS pages (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(191) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  subtitle TEXT,
  content LONGTEXT,
  banner_image VARCHAR(500) DEFAULT '',
  template VARCHAR(64) DEFAULT 'standard',
  status ENUM('draft', 'published') DEFAULT 'published',
  seo_title VARCHAR(255) DEFAULT '',
  seo_description TEXT,
  seo_keywords VARCHAR(500) DEFAULT '',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_pages_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS page_sections (
  id VARCHAR(64) PRIMARY KEY,
  page_id VARCHAR(64) NOT NULL,
  section_key VARCHAR(100) NOT NULL,
  title VARCHAR(255) DEFAULT '',
  subtitle TEXT,
  payload JSON NOT NULL,
  is_enabled TINYINT(1) DEFAULT 1,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_page_section (page_id, section_key),
  CONSTRAINT fk_section_page FOREIGN KEY (page_id) REFERENCES pages(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Navigation Menus & Mega Menus
CREATE TABLE IF NOT EXISTS menus (
  id VARCHAR(64) PRIMARY KEY,
  location VARCHAR(64) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS menu_items (
  id VARCHAR(64) PRIMARY KEY,
  menu_id VARCHAR(64) NOT NULL,
  parent_id VARCHAR(64) NULL,
  label VARCHAR(120) NOT NULL,
  url VARCHAR(500) NOT NULL,
  description VARCHAR(255) DEFAULT '',
  icon VARCHAR(64) DEFAULT '',
  column_group VARCHAR(120) DEFAULT '',
  is_mega_menu TINYINT(1) DEFAULT 0,
  is_featured TINYINT(1) DEFAULT 0,
  show_desktop TINYINT(1) DEFAULT 1,
  show_mobile TINYINT(1) DEFAULT 1,
  is_enabled TINYINT(1) DEFAULT 1,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_menu_item_menu FOREIGN KEY (menu_id) REFERENCES menus(id) ON DELETE CASCADE,
  CONSTRAINT fk_menu_item_parent FOREIGN KEY (parent_id) REFERENCES menu_items(id) ON DELETE CASCADE,
  INDEX idx_menu_items_order (menu_id, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Service Categories & Services
CREATE TABLE IF NOT EXISTS service_categories (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL,
  description TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS services (
  id VARCHAR(64) PRIMARY KEY,
  category_id VARCHAR(64) NULL,
  slug VARCHAR(191) NOT NULL UNIQUE,
  title VARCHAR(200) NOT NULL,
  short_description VARCHAR(500) DEFAULT '',
  detailed_content LONGTEXT,
  icon VARCHAR(64) DEFAULT 'Briefcase',
  banner_image VARCHAR(500) DEFAULT '',
  deliverables JSON,
  seo_title VARCHAR(255) DEFAULT '',
  seo_description TEXT,
  is_active TINYINT(1) DEFAULT 1,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_service_category FOREIGN KEY (category_id) REFERENCES service_categories(id) ON DELETE SET NULL,
  INDEX idx_services_active (is_active, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Scheme Categories, States, Districts & Government Schemes
CREATE TABLE IF NOT EXISTS scheme_categories (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(180) NOT NULL,
  description TEXT,
  highlight_benefit VARCHAR(255) DEFAULT '',
  icon VARCHAR(64) DEFAULT 'Layers',
  is_active TINYINT(1) DEFAULT 1,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS states (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL UNIQUE,
  short_description VARCHAR(500) DEFAULT '',
  policy_summary TEXT,
  banner_image VARCHAR(500) DEFAULT '',
  is_published TINYINT(1) DEFAULT 1,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS districts (
  id VARCHAR(64) PRIMARY KEY,
  state_id VARCHAR(64) NOT NULL,
  name VARCHAR(120) NOT NULL,
  taluka_category VARCHAR(32) DEFAULT 'A',
  UNIQUE KEY uq_state_district (state_id, name),
  CONSTRAINT fk_district_state FOREIGN KEY (state_id) REFERENCES states(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS schemes (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(191) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  scheme_level ENUM('Central', 'State') DEFAULT 'Central',
  category_id VARCHAR(64) NULL,
  sector VARCHAR(120) DEFAULT '',
  summary TEXT,
  introduction LONGTEXT,
  benefit_headline VARCHAR(255) DEFAULT '',
  max_assistance VARCHAR(255) DEFAULT '',
  who_can_apply_short VARCHAR(255) DEFAULT '',
  validity_date VARCHAR(120) DEFAULT '',
  benefit_tiers JSON,
  eligibility JSON,
  required_documents JSON,
  application_steps JSON,
  worked_example TEXT,
  official_notification_url VARCHAR(500) DEFAULT '',
  download_checklist_url VARCHAR(500) DEFAULT '',
  reviewed_by VARCHAR(160) DEFAULT 'CA Anand Daga, Finraja',
  is_featured TINYINT(1) DEFAULT 0,
  status ENUM('draft', 'published') DEFAULT 'published',
  seo_title VARCHAR(255) DEFAULT '',
  seo_description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_scheme_category FOREIGN KEY (category_id) REFERENCES scheme_categories(id) ON DELETE SET NULL,
  INDEX idx_schemes_level_status (scheme_level, status),
  INDEX idx_schemes_sector (sector)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS state_schemes (
  state_id VARCHAR(64) NOT NULL,
  scheme_id VARCHAR(64) NOT NULL,
  PRIMARY KEY (state_id, scheme_id),
  CONSTRAINT fk_state_schemes_state FOREIGN KEY (state_id) REFERENCES states(id) ON DELETE CASCADE,
  CONSTRAINT fk_state_schemes_scheme FOREIGN KEY (scheme_id) REFERENCES schemes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Blogs, Categories & Tags
CREATE TABLE IF NOT EXISTS blog_categories (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS blog_tags (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS blogs (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(191) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  excerpt TEXT,
  content LONGTEXT,
  category_id VARCHAR(64) NULL,
  tags JSON,
  author VARCHAR(160) DEFAULT 'Finraja Advisory Desk',
  featured_image VARCHAR(500) DEFAULT '',
  published_at DATE NULL,
  status ENUM('draft', 'published') DEFAULT 'published',
  is_ticker TINYINT(1) DEFAULT 0,
  seo_title VARCHAR(255) DEFAULT '',
  seo_description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_blog_category FOREIGN KEY (category_id) REFERENCES blog_categories(id) ON DELETE SET NULL,
  INDEX idx_blogs_status_date (status, published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Case Studies & Success Stories
CREATE TABLE IF NOT EXISTS case_studies (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(191) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  industry VARCHAR(120) DEFAULT '',
  location VARCHAR(160) DEFAULT '',
  scheme_name VARCHAR(200) DEFAULT '',
  project_cost VARCHAR(100) DEFAULT '',
  sanctioned_amount VARCHAR(100) DEFAULT '',
  timeline_months VARCHAR(60) DEFAULT '',
  problem TEXT,
  finraja_contribution TEXT,
  result TEXT,
  client_quote TEXT,
  client_attribution VARCHAR(200) DEFAULT '',
  stage_reached VARCHAR(100) DEFAULT 'Draft Template',
  consent_verified TINYINT(1) DEFAULT 0,
  status ENUM('draft', 'published') DEFAULT 'draft',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Testimonials & FAQs
CREATE TABLE IF NOT EXISTS testimonials (
  id VARCHAR(64) PRIMARY KEY,
  author_name VARCHAR(160) NOT NULL,
  designation VARCHAR(160) DEFAULT '',
  company VARCHAR(160) DEFAULT '',
  quote TEXT NOT NULL,
  rating TINYINT DEFAULT 5,
  source_url VARCHAR(500) DEFAULT '',
  is_verified TINYINT(1) DEFAULT 0,
  is_active TINYINT(1) DEFAULT 1,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS faqs (
  id VARCHAR(64) PRIMARY KEY,
  question VARCHAR(500) NOT NULL,
  answer TEXT NOT NULL,
  category VARCHAR(120) DEFAULT 'General',
  is_active TINYINT(1) DEFAULT 1,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. Calculators & Approved Parameters
CREATE TABLE IF NOT EXISTS calculators (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  calculator_type ENUM('emi', 'interest_subsidy_comparison', 'maharashtra_interest_subsidy') NOT NULL,
  disclaimer TEXT,
  is_enabled TINYINT(1) DEFAULT 1,
  sort_order INT DEFAULT 0,
  seo_title VARCHAR(255) DEFAULT '',
  seo_description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS calculator_parameters (
  id VARCHAR(64) PRIMARY KEY,
  calculator_id VARCHAR(64) NOT NULL,
  param_key VARCHAR(120) NOT NULL,
  param_label VARCHAR(200) NOT NULL,
  param_value DECIMAL(12, 4) NOT NULL,
  unit VARCHAR(40) DEFAULT '',
  notes VARCHAR(255) DEFAULT '',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_calc_param (calculator_id, param_key),
  CONSTRAINT fk_calc_param_calc FOREIGN KEY (calculator_id) REFERENCES calculators(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. Enquiries
CREATE TABLE IF NOT EXISTS enquiries (
  id VARCHAR(64) PRIMARY KEY,
  full_name VARCHAR(160) NOT NULL,
  email VARCHAR(191) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  service_or_scheme VARCHAR(200) DEFAULT '',
  industry VARCHAR(120) DEFAULT '',
  state VARCHAR(120) DEFAULT '',
  district VARCHAR(120) DEFAULT '',
  project_cost VARCHAR(120) DEFAULT '',
  unit_size VARCHAR(60) DEFAULT '',
  project_stage VARCHAR(60) DEFAULT '',
  message TEXT,
  source_page VARCHAR(160) DEFAULT 'homepage',
  status ENUM('new', 'contacted', 'in_review', 'closed') DEFAULT 'new',
  internal_notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_enquiries_status (status, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. Media Library
CREATE TABLE IF NOT EXISTS media_library (
  id VARCHAR(64) PRIMARY KEY,
  file_name VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  mime_type VARCHAR(120) NOT NULL,
  size_bytes INT NOT NULL,
  folder VARCHAR(100) DEFAULT 'general',
  url VARCHAR(500) NOT NULL,
  alt_text VARCHAR(255) DEFAULT '',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 15. Audit Logs
CREATE TABLE IF NOT EXISTS audit_logs (
  id VARCHAR(64) PRIMARY KEY,
  actor_email VARCHAR(191) NOT NULL,
  action VARCHAR(100) NOT NULL,
  resource VARCHAR(100) NOT NULL,
  resource_id VARCHAR(64) DEFAULT '',
  summary VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_audit_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
