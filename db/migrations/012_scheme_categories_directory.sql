-- Migration: 012_scheme_categories_directory.sql
-- Extends MySQL 8.x scheme_categories table with photograph & status fields for the dynamic Scheme Directory

USE finraja_cms;

ALTER TABLE scheme_categories
  ADD COLUMN IF NOT EXISTS image VARCHAR(500) NOT NULL DEFAULT '' AFTER description,
  ADD COLUMN IF NOT EXISTS status ENUM('active', 'inactive') NOT NULL DEFAULT 'active' AFTER is_active;

-- Sync the 8 curated Scheme Directory categories
INSERT INTO scheme_categories
  (id, slug, name, description, highlight_benefit, image, icon, is_active, status, sort_order)
VALUES
  (
    'cat-agri',
    'agriculture-farmers',
    'Agriculture & Farmers',
    'Discover government subsidies, agricultural support and farmer welfare schemes.',
    'Up to 60% MAGNET · Agri & FPO grants',
    '/src/assets/images/cat_agriculture_1798617478660.jpg',
    'Sprout',
    1,
    'active',
    1
  ),
  (
    'cat-pli',
    'business-msme',
    'Business & MSME',
    'Explore financial assistance, business incentives and MSME development schemes.',
    'Capital subsidy · Interest subvention',
    '/src/assets/images/cat_business_msme_1798617478569.jpg',
    'Factory',
    1,
    'active',
    2
  ),
  (
    'cat-edu',
    'education-scholarships',
    'Education & Scholarships',
    'Find educational grants, scholarships and student assistance programs.',
    'Fellowships · Research & tuition grants',
    '/src/assets/images/cat_education_1798617478626.jpg',
    'BookOpen',
    1,
    'active',
    3
  ),
  (
    'cat-women',
    'women-empowerment',
    'Women Empowerment',
    'Explore financial support, entrepreneurship opportunities and women welfare schemes.',
    'Additional subsidy for women entrepreneurs',
    '/src/assets/images/cat_women_empowerment_1798617478692.jpg',
    'Award',
    1,
    'active',
    4
  ),
  (
    'cat-health',
    'healthcare-medical',
    'Healthcare & Medical',
    'Discover healthcare assistance, medical benefits and public health programs.',
    'Hospital infrastructure · Health tech support',
    '/src/assets/images/cat_healthcare_1798617478842.jpg',
    'ShieldCheck',
    1,
    'active',
    5
  ),
  (
    'cat-energy',
    'renewable-energy',
    'Renewable Energy',
    'Explore solar energy subsidies, renewable energy incentives and sustainability programs.',
    '5% ADEETIE · Solar & green incentives',
    '/src/assets/images/cat_renewable_energy_1798617478483.jpg',
    'Zap',
    1,
    'active',
    6
  ),
  (
    'cat-housing',
    'housing-infrastructure',
    'Housing & Infrastructure',
    'Find housing assistance, infrastructure development and residential support schemes.',
    'Industrial parks · Urban & housing aid',
    '/assets/states/maharashtra.jpg',
    'Building2',
    1,
    'active',
    7
  ),
  (
    'cat-skills',
    'employment-skill-development',
    'Employment & Skill Development',
    'Discover employment assistance, vocational training and skill development programs.',
    'Training reimbursements · Wage incentives',
    '/assets/states/madhya-pradesh.jpg',
    'Briefcase',
    1,
    'active',
    8
  )
ON DUPLICATE KEY UPDATE
  slug = VALUES(slug),
  name = VALUES(name),
  description = VALUES(description),
  highlight_benefit = VALUES(highlight_benefit),
  image = COALESCE(NULLIF(image, ''), VALUES(image)),
  icon = VALUES(icon),
  is_active = VALUES(is_active),
  status = VALUES(status),
  sort_order = VALUES(sort_order);
