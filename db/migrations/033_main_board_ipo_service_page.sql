-- Migration: 033_main_board_ipo_service_page.sql
-- Populates the existing Main Board IPO service record (id: srv-main-board-ipo, slug: main-board-ipo)
-- preserving navigation name 'Main Board IPO', URL '/services/main-board-ipo',
-- Main Page Category 'Taxation Service', Page Title (H1) 'Taxation',
-- Main Banner Heading 'Main Board IPO Services: Unlocking Growth Potential',
-- all 6 What We Offer services, all 3 Why Choose Us points, and exactly the 3 supplied tags.

UPDATE services
SET
  sub_group = 'Taxation Service',
  title = 'Main Board IPO',
  page_heading = 'Taxation',
  short_description = 'Taking your company public through a main board IPO is a monumental step that opens up new avenues for capital, credibility, and expansion.

Our expert team is here to guide you every step of the way, ensuring a smooth, compliant, and successful IPO process.',
  overview = '',
  detailed_content = 'Main Board IPO Services: Unlocking Growth Potential',
  icon = 'Landmark',
  deliverables = '[]',
  what_we_provide = '[]',
  who_can_benefit = '[]',
  key_benefits = '[]',
  process_steps = '[]',
  required_documents = '[]',
  faqs = '[]',
  scheme_sections = '[{"id":"main-board-ipo-what-we-offer","numberLabel":"Section 01","title":"What We Offer","shortIntro":"Comprehensive Main Board IPO services covering readiness assessment, regulatory compliance, auditing, advisor coordination, investor relations, and post-IPO support.","icon":"Briefcase","image":"","tabLayout":"horizontal","isEnabled":true,"sortOrder":1,"tabs":[{"id":"mb-ipo-offer-t1","title":"All 6 Services","isEnabled":true,"sortOrder":1,"cards":[{"title":"1. IPO Readiness Assessment","icon":"ClipboardCheck","description":"A thorough evaluation of your company’s financial health, corporate governance, and business model to ensure you meet regulatory requirements and are fully prepared for the listing."},{"title":"2. Regulatory Compliance Support","icon":"ShieldCheck","description":"Navigating the complex legal and regulatory landscape is crucial for a successful IPO. We ensure your company adheres to all necessary laws, including securities regulations and disclosure requirements."},{"title":"3. Financial Reporting and Auditing","icon":"FileSpreadsheet","description":"Comprehensive assistance in preparing your financial statements and undergoing rigorous audits to meet the high standards of the main board listing."},{"title":"4. Underwriter and Advisor Coordination","icon":"Handshake","description":"We work closely with investment banks, underwriters, and financial advisors to help you structure your IPO, ensuring the best pricing strategy and market positioning."},{"title":"5. Investor Relations and Marketing Strategy","icon":"TrendingUp","description":"A successful IPO is not just about meeting regulatory requirements but also attracting the right investors.\\n\\nWe develop customized investor relations strategies, roadshows, and marketing campaigns to ensure your company is positioned for maximum visibility."},{"title":"6. Post-IPO Support","icon":"Layers","description":"Our services extend beyond the initial public offering.","subheading":"We assist with:","bullets":["Ongoing compliance.","Investor relations.","Capital market strategies."],"extraBody":"Our objective is to ensure long-term success as a publicly traded company."}]}]},{"id":"main-board-ipo-why-choose-us","numberLabel":"Section 02","title":"Why Choose Us?","shortIntro":"Dedicated Main Board IPO expertise, tailored solutions, and end-to-end support from initial preparation to post-IPO growth.","icon":"Award","image":"","tabLayout":"horizontal","isEnabled":true,"sortOrder":2,"tabs":[{"id":"mb-ipo-why-t1","title":"Why Choose Us?","isEnabled":true,"sortOrder":1,"cards":[{"title":"1. Expertise in Main Board IPOs","icon":"Landmark","description":"With years of experience in guiding companies through the public listing process, we understand the nuances of the main board markets and what it takes to succeed."},{"title":"2. Tailored Solutions","icon":"Target","description":"We offer customized solutions based on your company’s unique needs and market position."},{"title":"3. End-to-End Support","icon":"Sparkles","description":"From initial preparation to post-IPO growth, we provide comprehensive services that cover every stage of your public offering journey."}]}]}]',
  page_tags = '["Chhattisgarh Tourism Scheme","Industrial Policy 2019-2024","MSME Policy - Chhattisgarh State (2019-24)"]',
  enquiry_section = '{"heading":"Main Board IPO Services: Unlocking Growth Potential","description":"Our expert team is here to guide you every step of the way, ensuring a smooth, compliant, and successful IPO process.","buttonLabel":"Submit","buttonUrl":"#service-enquiry"}',
  cta_label = 'Register for Consultation',
  cta_url = '#service-enquiry',
  needs_content_review = 0,
  seo_title = 'Main Board IPO | Taxation | Finraja',
  seo_description = 'Main Board IPO Services: Unlocking Growth Potential. Taking your company public through a main board IPO is a monumental step that opens up new avenues for capital, credibility, and expansion.',
  seo_keywords = 'Main Board IPO, Taxation Service, Taxation, Main Board IPO Services, Unlocking Growth Potential, Finraja'
WHERE id = 'srv-main-board-ipo' OR slug = 'main-board-ipo';
