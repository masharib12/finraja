-- Migration: 038_incorporation_service_page.sql
-- Populates the existing Incorporation Services record
-- (id: srv-incorporation, slug: incorporation) preserving URL '/services/incorporation',
-- category 'Corporate Secretarial Services', navigation name 'Incorporation Services',
-- H1 / banner heading 'INCORPORATION SERVICES',
-- Section 1 'Incorporation Services' (8 exact entity types with no invented descriptions),
-- Section 2 'Agreements & Petitions' (4 exact services including 4 regulatory authorities),
-- and exactly 3 supplied tags verbatim.

UPDATE services
SET
  title = 'Incorporation Services',
  page_heading = 'INCORPORATION SERVICES',
  short_description = 'Incorporation Services & Agreements & Petitions',
  overview = '',
  detailed_content = '',
  icon = 'Building2',
  deliverables = '[]',
  what_we_provide = '[]',
  who_can_benefit = '[]',
  key_benefits = '[]',
  process_steps = '[]',
  required_documents = '[]',
  faqs = '[]',
  scheme_sections = '[{"id":"incorporation-services-section","numberLabel":"Section 01","title":"Incorporation Services","icon":"Building2","image":"","tabLayout":"horizontal","isEnabled":true,"sortOrder":1,"tabs":[{"id":"incorporation-all-entities","title":"Entity Incorporations","isEnabled":true,"sortOrder":1,"cards":[{"title":"Public Company","icon":"Landmark"},{"title":"Private Company","icon":"Building2"},{"title":"One Person Company","icon":"Users"},{"title":"Producer Company","icon":"Sprout"},{"title":"Section 8 Company","icon":"Award"},{"title":"Registration of Partnership Firm","icon":"Handshake"},{"title":"Non-Banking Financial Company (NBFC)","icon":"Coins"},{"title":"Conversion of Partnership Firm to Private Company & Vice Versa","icon":"Layers"}]}]},{"id":"agreements-petitions-section","numberLabel":"Section 02","title":"Agreements & Petitions","icon":"Scale","image":"","tabLayout":"horizontal","isEnabled":true,"sortOrder":2,"tabs":[{"id":"agreements-petitions-all","title":"All Services","isEnabled":true,"sortOrder":1,"cards":[{"title":"1. Drafting / Vetting of Agreements","icon":"FileText","description":"Drafting / vetting of various JV Agreement, Share Subscription and Share Holders Agreements, Commercial Agreements, and Wills."},{"title":"2. Legal Representation Before Authorities","icon":"Scale","subheading":"Appearing before:","bullets":["National Company Law Tribunal (NCLT)","Ministry of Corporate Affairs (MCA)","Regional Director","Registrar of Companies (ROC)"],"bulletStyle":"dot"},{"title":"3. Legal Opinion","icon":"BookOpen","description":"Legal opinion services."},{"title":"4. Coordination with Solicitors and Advocates","icon":"Handshake","description":"Co-ordination with solicitors and advocates."}]}]}]',
  page_tags = '["Chhattisgarh Tourism Scheme","Industrial Policy 2019-2024","MSME Policy - Chhattisgarh State (2019-24)"]',
  enquiry_section = '{"heading":"Need Assistance with Incorporation Services?","description":"Register your details below to connect with Finraja Consultancy Private Limited for company incorporation, entity conversion, agreements, and petitions.","buttonLabel":"Submit","buttonUrl":"#service-enquiry"}',
  cta_label = 'Register for Consultation',
  cta_url = '#service-enquiry',
  needs_content_review = 0,
  seo_title = 'INCORPORATION SERVICES | Corporate Secretarial Services | Finraja',
  seo_description = 'Incorporation Services covering Public Company, Private Company, OPC, Producer Company, Section 8 Company, Partnership Firm, NBFC, conversions, and Agreements & Petitions.',
  seo_keywords = 'Incorporation Services, Public Company, Private Company, One Person Company, Producer Company, Section 8 Company, Partnership Firm, NBFC, Agreements and Petitions, NCLT, MCA, ROC, Finraja'
WHERE id = 'srv-incorporation' OR slug = 'incorporation';
