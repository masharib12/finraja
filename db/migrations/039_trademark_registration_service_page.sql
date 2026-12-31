-- Migration: 039_trademark_registration_service_page.sql
-- Populates the existing Trademark Registration service record
-- (id: srv-trademark-registration, slug: trademark-registration) preserving URL '/services/trademark-registration',
-- category 'Corporate Secretarial Services', navigation name 'Trademark Registration',
-- H1 / banner heading 'TRADEMARK REGISTRATION',
-- main section 'Trademark Registration' (all 9 exact services and descriptions),
-- and exactly 3 supplied tags verbatim.

UPDATE services
SET
  title = 'Trademark Registration',
  page_heading = 'TRADEMARK REGISTRATION',
  short_description = 'Trademark Registration Services',
  overview = '',
  detailed_content = '',
  icon = 'ShieldCheck',
  deliverables = '[]',
  what_we_provide = '[]',
  who_can_benefit = '[]',
  key_benefits = '[]',
  process_steps = '[]',
  required_documents = '[]',
  faqs = '[]',
  scheme_sections = '[{"id":"trademark-registration-section","numberLabel":"Section 01","title":"Trademark Registration","icon":"ShieldCheck","image":"","tabLayout":"horizontal","isEnabled":true,"sortOrder":1,"tabs":[{"id":"trademark-registration-all","title":"All Services","isEnabled":true,"sortOrder":1,"cards":[{"title":"1. Trademark Search and Analysis","icon":"Search","description":"Trademark search and analysis."},{"title":"2. Advice on Trademark Selection","icon":"Compass","description":"Advice on trademark selection."},{"title":"3. Preparation and Filing of Trademark Applications","icon":"FileText","description":"Preparation and filing of trademark applications."},{"title":"4. Responding to Examination Reports","icon":"ClipboardCheck","description":"Responding to examination reports."},{"title":"5. Trademark Prosecution","icon":"Scale","description":"Trademark prosecution."},{"title":"6. Trademark Renewals","icon":"Clock","description":"Trademark renewals."},{"title":"7. Trademark Oppositions and Litigation Support","icon":"ShieldCheck","description":"Trademark oppositions and litigation support."},{"title":"8. Trademark Assignment and Licensing","icon":"Handshake","description":"Trademark assignment and licensing."},{"title":"9. General Advisory and Compliance","icon":"BookOpen","description":"General advisory and compliance."}]}]}]',
  page_tags = '["Chhattisgarh Tourism Scheme","Industrial Policy 2019-2024","MSME Policy - Chhattisgarh State (2019-24)"]',
  enquiry_section = '{"heading":"Need Assistance with Trademark Registration?","description":"Register your details below to connect with Finraja Consultancy Private Limited for trademark search, filing, examination responses, prosecution, renewals, and compliance.","buttonLabel":"Submit","buttonUrl":"#service-enquiry"}',
  cta_label = 'Register for Consultation',
  cta_url = '#service-enquiry',
  needs_content_review = 0,
  seo_title = 'TRADEMARK REGISTRATION | Corporate Secretarial Services | Finraja',
  seo_description = 'Trademark Registration covering search and analysis, selection advice, filing, examination reports, prosecution, renewals, oppositions, assignment and licensing, and general advisory and compliance.',
  seo_keywords = 'Trademark Registration, Trademark Search, Trademark Filing, Examination Reports, Trademark Prosecution, Trademark Renewals, Trademark Oppositions, Trademark Assignment, Licensing, Finraja'
WHERE id = 'srv-trademark-registration' OR slug = 'trademark-registration';
