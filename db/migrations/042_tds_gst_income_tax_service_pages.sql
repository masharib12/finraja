-- Migration: 042_tds_gst_income_tax_service_pages.sql
-- Populates the three existing Taxation service records:
--   1. TDS (id: srv-tds, slug: tds, URL: /services/tds, 10 exact services, tags: [])
--   2. GST (id: srv-gst, slug: gst, URL: /services/gst, 14 exact services, tags: [])
--   3. Income Tax (id: srv-income-tax, slug: income-tax, URL: /services/income-tax, 19 exact services, tags: [])
-- Total: 43 exact services preserved verbatim with zero invented descriptions.

UPDATE services
SET
  title = 'TDS',
  page_heading = 'TDS',
  short_description = 'TDS / TCS Compliance and Advisory Services',
  overview = '',
  detailed_content = '',
  icon = 'Percent',
  deliverables = '[]',
  what_we_provide = '[]',
  who_can_benefit = '[]',
  key_benefits = '[]',
  process_steps = '[]',
  required_documents = '[]',
  faqs = '[]',
  scheme_sections = '[{"id":"tds-services-section","numberLabel":"Section 01","title":"TDS","icon":"Percent","image":"","tabLayout":"horizontal","isEnabled":true,"sortOrder":1,"tabs":[{"id":"tds-our-services","title":"Our Services","isEnabled":true,"sortOrder":1,"subheading":"Our Services","cards":[{"title":"1. Advice on all matters related to compliance of TDS/TCS provisions.","icon":"Compass"},{"title":"2. Obtaining Tax Deduction Account Number (TAN).","icon":"FileCheck2"},{"title":"3. Periodic review of TDS/ Withholding Tax compliance.","icon":"ClipboardCheck"},{"title":"4. Computation of monthly TDS.","icon":"Calculator"},{"title":"5. Monthly reconciliation of TDS due and deposited.","icon":"BarChart3"},{"title":"6. Monthly deposit of TDS electronically/manually.","icon":"Send"},{"title":"7. Issue of monthly/annual TDS certificates.","icon":"Award"},{"title":"8. Filing of quarterly E-TDS/Manual Returns.","icon":"FileSpreadsheet"},{"title":"9. Filing of Correction Statements.","icon":"FileText"},{"title":"10. TDS assessment.","icon":"Scale"}]}]}]',
  page_tags = '[]',
  enquiry_section = '{"heading":"Need Assistance with TDS Services?","description":"Register your details below to connect with Finraja Consultancy Private Limited for TDS/TCS compliance, TAN registration, returns, reconciliation, and assessments.","buttonLabel":"Submit","buttonUrl":"#service-enquiry"}',
  cta_label = 'Register for Consultation',
  cta_url = '#service-enquiry',
  needs_content_review = 0,
  seo_title = 'TDS | Taxation Services | Finraja',
  seo_description = 'TDS services covering TDS/TCS compliance advice, TAN registration, computation, reconciliation, deposits, certificates, E-TDS returns, corrections, and assessments.',
  seo_keywords = 'TDS, TCS, TAN, E-TDS Returns, TDS Certificates, TDS Assessment, Finraja'
WHERE id = 'srv-tds' OR slug = 'tds';

UPDATE services
SET
  title = 'GST',
  page_heading = 'GST',
  short_description = 'GST Registration, Filing, Audit and Advisory Services',
  overview = '',
  detailed_content = '',
  icon = 'Receipt',
  deliverables = '[]',
  what_we_provide = '[]',
  who_can_benefit = '[]',
  key_benefits = '[]',
  process_steps = '[]',
  required_documents = '[]',
  faqs = '[]',
  scheme_sections = '[{"id":"gst-services-section","numberLabel":"Section 01","title":"GST","icon":"Receipt","image":"","tabLayout":"horizontal","isEnabled":true,"sortOrder":1,"tabs":[{"id":"gst-our-services","title":"Our Services","isEnabled":true,"sortOrder":1,"subheading":"Our Services","cards":[{"title":"1. GST Migrations and Registrations","icon":"FileCheck2"},{"title":"2. Filing of GST Returns (Regular Dealer, Composition Dealer, ISD, Non-Resident, E-Commerce, etc)","icon":"FileSpreadsheet"},{"title":"3. GST Consultancy/Advisory on various issues of GST","icon":"Compass"},{"title":"4. Impact Analysis on Business Segments","icon":"BarChart3"},{"title":"5. GST Audits as per GST Act, 2017","icon":"ClipboardCheck"},{"title":"6. GST Implementation","icon":"Layers"},{"title":"7. Compilation of Data of Input Tax Credit","icon":"Calculator"},{"title":"8. GST Assessments","icon":"Scale"},{"title":"9. Transition from Pre-GST to GST Regime","icon":"TrendingUp"},{"title":"10. Maintenance of Records for Compliance","icon":"BookOpen"},{"title":"11. Strategic Business Planning under GST Regime","icon":"Target"},{"title":"12. Supplier/Buyer Management","icon":"Handshake"},{"title":"13. GSTN Number Verification Services","icon":"ShieldCheck"},{"title":"14. HSN Code Finder","icon":"Search"}]}]}]',
  page_tags = '[]',
  enquiry_section = '{"heading":"Need Assistance with GST Services?","description":"Register your details below to connect with Finraja Consultancy Private Limited for GST registration, returns, ITC data compilation, audits, assessments, and advisory.","buttonLabel":"Submit","buttonUrl":"#service-enquiry"}',
  cta_label = 'Register for Consultation',
  cta_url = '#service-enquiry',
  needs_content_review = 0,
  seo_title = 'GST | Taxation Services | Finraja',
  seo_description = 'GST services covering migrations, registrations, returns, consultancy, impact analysis, audits, implementation, ITC data compilation, assessments, GSTN verification, and HSN code finder.',
  seo_keywords = 'GST, GST Registration, GST Returns, GST Audit, Input Tax Credit, GSTN, HSN Code Finder, Finraja'
WHERE id = 'srv-gst' OR slug = 'gst';

UPDATE services
SET
  title = 'Income Tax',
  page_heading = 'INCOME TAX',
  short_description = 'Income Tax Consultancy, Planning, Filing and Litigation Services',
  overview = '',
  detailed_content = '',
  icon = 'FileSpreadsheet',
  deliverables = '[]',
  what_we_provide = '[]',
  who_can_benefit = '[]',
  key_benefits = '[]',
  process_steps = '[]',
  required_documents = '[]',
  faqs = '[]',
  scheme_sections = '[{"id":"income-tax-services-section","numberLabel":"Section 01","title":"Income Tax","icon":"FileSpreadsheet","image":"","tabLayout":"horizontal","isEnabled":true,"sortOrder":1,"tabs":[{"id":"income-tax-our-services","title":"Our Services","isEnabled":true,"sortOrder":1,"subheading":"Our Services","cards":[{"title":"1. Consultancy on various intricate matters pertaining to Income tax.","icon":"Compass"},{"title":"2. Effective Tax Management and Advisory Services.","icon":"Briefcase"},{"title":"3. Tax Planning for Corporates and others.","icon":"Target"},{"title":"4. Designing / restructuring salary structure to minimise tax burden.","icon":"Wallet"},{"title":"5. Obtaining Advance tax Rulings.","icon":"Landmark"},{"title":"6. Obtaining No Objection Certificates from Income Tax department.","icon":"BadgeCheck"},{"title":"7. Obtaining PAN for assessees, employees etc.","icon":"Users"},{"title":"8. Advance tax estimation and deposit.","icon":"Calculator"},{"title":"9. Assessing the liability towards deferred taxes.","icon":"Coins"},{"title":"10. Providing regular updates on amendments, circulars, notifications & judgments.","icon":"BookOpen"},{"title":"11. Filing Income Tax and Wealth Tax returns for all kinds of assessees.","icon":"FileSpreadsheet"},{"title":"12. Filing Income tax returns for employees of corporate clients.","icon":"FileText"},{"title":"13. Liaison with Income tax department for rectification, assessment, obtaining refunds etc.","icon":"Handshake"},{"title":"14. Expertise in complicated direct tax assessments.","icon":"ClipboardCheck"},{"title":"15. Filing and pleading appeals under various provisions of IT Act.","icon":"Scale"},{"title":"16. Special expertise in search, seizure and prosecution litigation.","icon":"ShieldCheck"},{"title":"17. Advice on future tax implications in respect of the potential acquisition.","icon":"TrendingUp"},{"title":"18. Opinions on the various Double Tax Avoidance Agreement related issues.","icon":"Globe"},{"title":"19. Settlement of various issues raised under FEMA.","icon":"IndianRupee"}]}]}]',
  page_tags = '[]',
  enquiry_section = '{"heading":"Need Assistance with Income Tax Services?","description":"Register your details below to connect with Finraja Consultancy Private Limited for Income Tax consultancy, planning, return filings, assessments, appeals, and litigation support.","buttonLabel":"Submit","buttonUrl":"#service-enquiry"}',
  cta_label = 'Register for Consultation',
  cta_url = '#service-enquiry',
  needs_content_review = 0,
  seo_title = 'INCOME TAX | Taxation Services | Finraja',
  seo_description = 'Income Tax services covering consultancy, tax management, corporate tax planning, salary restructuring, PAN, advance tax, deferred taxes, returns, assessments, appeals, DTAA, and FEMA.',
  seo_keywords = 'Income Tax, Tax Planning, PAN, Advance Tax, ITR Filing, Direct Tax Assessments, Appeals, DTAA, FEMA, Finraja'
WHERE id = 'srv-income-tax' OR slug = 'income-tax';
