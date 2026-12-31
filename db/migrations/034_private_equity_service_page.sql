-- Migration: 034_private_equity_service_page.sql
-- Populates the existing Private Equity Services record (id: srv-private-equity, slug: private-equity)
-- preserving navigation name 'Private Equity Services', URL '/services/private-equity',
-- H1 pageHeading 'Private Equity Service', section heading 'Private Equity',
-- all 4 categories with 3 bold-labeled offerings each, and exactly the 5 supplied tags.

UPDATE services
SET
  title = 'Private Equity Services',
  page_heading = 'Private Equity Service',
  short_description = 'Growth Capital, Buyouts and Acquisitions, Recapitalization, and Exit Strategies.',
  overview = '',
  detailed_content = '',
  icon = 'Handshake',
  deliverables = '[]',
  what_we_provide = '[]',
  who_can_benefit = '[]',
  key_benefits = '[]',
  process_steps = '[]',
  required_documents = '[]',
  faqs = '[]',
  scheme_sections = '[{"id":"private-equity-services","numberLabel":"Private Equity Service","title":"Private Equity","icon":"Handshake","image":"","tabLayout":"horizontal","isEnabled":true,"sortOrder":1,"tabs":[{"id":"pe-all-categories","title":"All Categories","isEnabled":true,"sortOrder":1,"cards":[{"title":"1. Growth Capital","icon":"TrendingUp","boldBulletLabels":true,"bullets":["Expansion Financing: Secure the capital needed to expand operations, enter new markets, or launch new products.","Strategic Partnerships: Leverage our network of industry experts and partners to support your growth initiatives.","Scalable Solutions: Our growth capital solutions are tailored to meet the specific needs of your business, ensuring scalable and sustainable growth."]},{"title":"2. Buyouts and Acquisitions","icon":"Building2","boldBulletLabels":true,"bullets":["Management Buyouts (MBOs): Facilitate management buyouts to transition ownership to your existing management team.","Leveraged Buyouts (LBOs): Use leveraged buyouts to acquire other companies, utilizing a combination of equity and debt financing.","Acquisition Financing: Obtain the necessary funding to acquire complementary businesses and drive inorganic growth."]},{"title":"3. Recapitalization","icon":"Scale","boldBulletLabels":true,"bullets":["Debt Restructuring: Refinance existing debt to improve financial stability and flexibility.","Equity Recapitalization: Inject equity into your business to strengthen your balance sheet and support long-term growth.","Liquidity Solutions: Provide liquidity to shareholders or facilitate partial exits for founders and early investors."]},{"title":"4. Exit Strategies","icon":"Target","boldBulletLabels":true,"bullets":["Initial Public Offerings (IPOs): Prepare your business for a successful IPO, guiding you through the entire process.","Strategic Sales: Identify and execute strategic sales to maximize shareholder value.","Secondary Sales: Facilitate secondary sales to provide liquidity to existing shareholders without disrupting business operations."]}]}]}]',
  page_tags = '["Integrated Cold Chain And Value Addition Infrastructure","Capital Investment subsidy scheme for construction/expansion/ modernization of cold storage and storages for Horticulture Produce.","National Horticulture Mission (NHM)","Agricultural and Processed Food Products Export Development Authority (APEDA)","Foreign Direct Investment (FDI) In Cold Chain"]',
  enquiry_section = '{"heading":"Need Assistance with Private Equity Services?","description":"Register your details below to connect with Finraja Consultancy Private Limited for Growth Capital, Buyouts and Acquisitions, Recapitalization, and Exit Strategies.","buttonLabel":"Submit","buttonUrl":"#service-enquiry"}',
  cta_label = 'Register for Consultation',
  cta_url = '#service-enquiry',
  needs_content_review = 0,
  seo_title = 'Private Equity Service | Private Equity Services | Finraja',
  seo_description = 'Private Equity Service covering Growth Capital, Buyouts and Acquisitions, Recapitalization, and Exit Strategies.',
  seo_keywords = 'Private Equity Services, Private Equity Service, Growth Capital, Buyouts and Acquisitions, Recapitalization, Exit Strategies, Finraja'
WHERE id = 'srv-private-equity' OR slug = 'private-equity';
