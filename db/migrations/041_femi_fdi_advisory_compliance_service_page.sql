-- Migration: 041_femi_fdi_advisory_compliance_service_page.sql
-- Populates the existing FEMA/FDI compliance service record
-- (id: srv-fema-fdi-compliance, slug: fema-fdi-compliance)
-- preserving URL '/services/fema-fdi-compliance', assigning category
-- 'Corporate Secretarial Services' (scat-corporate-secretarial),
-- navigation name 'FEMI / FDI Advisory Compliance',
-- H1 / banner heading 'FEMI / FDI ADVISORY COMPLIANCE',
-- main section 'FEMI / FDI Advisory Compliance' (7 exact service headings,
-- no invented descriptions), and exact 3 supplied tags verbatim.

UPDATE services
SET
  category_id = 'scat-corporate-secretarial',
  title = 'FEMI / FDI Advisory Compliance',
  page_heading = 'FEMI / FDI ADVISORY COMPLIANCE',
  short_description = 'FEMI / FDI Advisory Compliance Services',
  overview = '',
  detailed_content = '',
  icon = 'BadgeCheck',
  deliverables = '[]',
  what_we_provide = '[]',
  who_can_benefit = '[]',
  key_benefits = '[]',
  process_steps = '[]',
  required_documents = '[]',
  faqs = '[]',
  scheme_sections = '[{"id":"femi-fdi-advisory-compliance-section","numberLabel":"Section 01","title":"FEMI / FDI Advisory Compliance","icon":"BadgeCheck","image":"","tabLayout":"horizontal","isEnabled":true,"sortOrder":1,"tabs":[{"id":"femi-fdi-our-services","title":"Our Services","isEnabled":true,"sortOrder":1,"subheading":"Our Services","cards":[{"title":"ADVICE ON INBOUND INVESTMENT AND INDIA ENTRY STRATEGY","icon":"Compass"},{"title":"ADVICE ON OUTBOUND INVESTMENT","icon":"Globe"},{"title":"ADVICE AND SUPPORT FOR STATUTORY COMPLIANCES","icon":"ClipboardCheck"},{"title":"REPRESENTATION BEFORE AUTHORITIES AND LITIGATION SUPPORT","icon":"Scale"},{"title":"REPRESENTATIONS AND APPROVALS FROM AUTHORITIES","icon":"Landmark"},{"title":"SETTING UP AND COMPLIANCE FOR LIAISON OFFICE, PROJECT OFFICE, BRANCH OFFICE, ETC IN AND OUTSIDE INDIA","icon":"Building2"},{"title":"NRI SERVICES","icon":"Users"}]}]}]',
  page_tags = '["Chhattisgarh Tourism Scheme","Industrial Policy 2019-2024","MSME Policy - Chhattisgarh State (2019-24)"]',
  enquiry_section = '{"heading":"Need Assistance with FEMI / FDI Advisory Compliance?","description":"Register your details below to connect with Finraja Consultancy Private Limited for inbound and outbound investment advisory, statutory compliances, regulatory representations, office setup, and NRI services.","buttonLabel":"Submit","buttonUrl":"#service-enquiry"}',
  cta_label = 'Register for Consultation',
  cta_url = '#service-enquiry',
  needs_content_review = 0,
  seo_title = 'FEMI / FDI ADVISORY COMPLIANCE | Corporate Secretarial Services | Finraja',
  seo_description = 'FEMI / FDI Advisory Compliance covering inbound and outbound investment advice, statutory compliances, representation and approvals from authorities, liaison/project/branch office setup, and NRI services.',
  seo_keywords = 'FEMI / FDI Advisory Compliance, Inbound Investment, Outbound Investment, Statutory Compliances, Liaison Office, Project Office, Branch Office, NRI Services, Finraja'
WHERE id = 'srv-fema-fdi-compliance' OR slug = 'fema-fdi-compliance';
