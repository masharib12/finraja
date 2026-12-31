-- Migration: 040_fdi_filing_incorporation_service_page.sql
-- Populates the existing FDI Filing & Incorporation service record
-- (id: srv-fdi-filing-incorporation, slug: fdi-filing-incorporation)
-- preserving URL '/services/fdi-filing-incorporation', assigning category
-- 'Corporate Secretarial Services' (scat-corporate-secretarial),
-- navigation name 'FDI Filing & Incorporation Service',
-- H1 / banner heading 'FDI FILING & INCORPORATION SERVICE',
-- exact introduction with Wikipedia FDI reference link,
-- all 6 services verbatim (with 4 nested documentation bullets under #2,
-- approval process link to https://finraja.com/ under #3,
-- and 'Reserve Bank of Your Country' preserved under #4),
-- and empty tags [].

UPDATE services
SET
  category_id = 'scat-corporate-secretarial',
  title = 'FDI Filing & Incorporation Service',
  page_heading = 'FDI FILING & INCORPORATION SERVICE',
  short_description = 'Comprehensive Foreign Direct Investment (FDI) Approval and Filing services.',
  overview = '',
  detailed_content = '',
  icon = 'Globe',
  deliverables = '[]',
  what_we_provide = '[]',
  who_can_benefit = '[]',
  key_benefits = '[]',
  process_steps = '[]',
  required_documents = '[]',
  faqs = '[]',
  scheme_sections = '[{"id":"fdi-filing-incorporation-section","numberLabel":"Section 01","title":"FDI Filing & Incorporation Service","icon":"Globe","image":"","tabLayout":"horizontal","isEnabled":true,"sortOrder":1,"tabs":[{"id":"fdi-filing-our-services","title":"Our Services Include","isEnabled":true,"sortOrder":1,"intro":"We provide comprehensive [Foreign Direct Investment (FDI)](https://en.wikipedia.org/wiki/Foreign_direct_investment) Approval and Filing services to help businesses navigate the regulatory framework and ensure seamless compliance with local and international investment laws.","subheading":"Our Services Include","cards":[{"title":"1. FDI Consultation & Advisory","icon":"Compass","description":"We offer expert consultation to guide foreign investors on the legal requirements, government policies, and strategies for successful FDI in your chosen market. Our experienced team provides clarity on sectors open to foreign investments, and assists in selecting the appropriate entry route (automatic or government approval route)."},{"title":"2. Filing & Documentation Support","icon":"FileText","description":"Preparing and filing the required documents for FDI can be complex. We assist in the preparation, review, and submission of all necessary documentation, including:","bullets":["Foreign Investment Proposals","Application Forms","Incorporation Documents","Regulatory Approvals"],"bulletStyle":"dot"},{"title":"3. Regulatory Approvals","icon":"ClipboardCheck","description":"Our team works closely with government authorities to secure all mandatory regulatory approvals. Whether you require automatic route filings or government approvals for specific sectors, we ensure timely completion of the [approval process](https://finraja.com/), minimizing delays."},{"title":"4. Liaison with Authorities","icon":"Landmark","description":"We handle communication with various regulatory bodies, including the Reserve Bank of Your Country, Ministry of Finance, and other relevant agencies. This ensures that the FDI process moves smoothly through every stage."},{"title":"5. Legal Compliance & Post-Filing Support","icon":"Scale","description":"Ensuring ongoing compliance with FDI norms is critical. We offer post-filing support, ensuring your business continues to meet regulatory requirements such as FEMA (Foreign Exchange Management Act) regulations, corporate laws, and sectoral caps. We also assist with amendments or renewals as required."},{"title":"6. Due Diligence & Risk Assessment","icon":"ShieldCheck","description":"We conduct thorough due diligence to assess the risks associated with your foreign investment and provide strategies to mitigate potential regulatory or financial obstacles."}]}]}]',
  page_tags = '[]',
  enquiry_section = '{"heading":"Need Assistance with FDI Filing & Incorporation Service?","description":"Register your details below to connect with Finraja Consultancy Private Limited for FDI consultation, filing and documentation support, regulatory approvals, and ongoing compliance.","buttonLabel":"Submit","buttonUrl":"#service-enquiry"}',
  cta_label = 'Register for Consultation',
  cta_url = '#service-enquiry',
  needs_content_review = 0,
  seo_title = 'FDI FILING & INCORPORATION SERVICE | Corporate Secretarial Services | Finraja',
  seo_description = 'Foreign Direct Investment (FDI) consultation and advisory, filing and documentation support, regulatory approvals, authority liaison, legal compliance, and due diligence.',
  seo_keywords = 'FDI Filing, Incorporation Service, Foreign Direct Investment, FDI Consultation, FEMA, Regulatory Approvals, Due Diligence, Finraja'
WHERE id = 'srv-fdi-filing-incorporation' OR slug = 'fdi-filing-incorporation';
