-- Migration: 036_strategic_investment_service_page.sql
-- Populates the existing Strategic Investment Service record
-- (id: srv-strategic-investment, slug: strategic-investment) preserving URL '/services/strategic-investment',
-- navigation name 'Strategic Investment Service', H1 'Project Financing Advisor',
-- section heading 'Strategic Investment', all 3 intro paragraphs,
-- all 5 categories with exact original numbering (1, 2, 4, 5, 6),
-- all 15 individual offerings verbatim, and exactly the 2 supplied tags.

UPDATE services
SET
  title = 'Strategic Investment Service',
  page_heading = 'Project Financing Advisor',
  short_description = 'Strategic Investment Services',
  overview = '',
  detailed_content = '',
  icon = 'Target',
  deliverables = '[]',
  what_we_provide = '[]',
  who_can_benefit = '[]',
  key_benefits = '[]',
  process_steps = '[]',
  required_documents = '[]',
  faqs = '[]',
  scheme_sections = '[{"id":"strategic-investment-section","numberLabel":"Project Financing Advisor","title":"Strategic Investment","icon":"Target","image":"","tabLayout":"horizontal","isEnabled":true,"sortOrder":1,"tabs":[{"id":"strategic-investment-overview","title":"Strategic Investment Services","isEnabled":true,"sortOrder":1,"intro":"We specialize in providing strategic investment solutions that align with your long-term business objectives.\\n\\nOur goal is to partner with you to identify, evaluate, and execute investment opportunities that drive growth, innovation, and competitive advantage.\\n\\nWith our expertise and extensive network, we help you navigate the complexities of strategic investments to achieve sustainable success.","subheading":"Strategic Investment Services","cards":[{"title":"1. Investment Strategy Development","icon":"Compass","boldBulletLabels":true,"bullets":["Customized Strategies\\nDevelop tailored investment strategies that align with your business goals and market conditions.","Market Analysis\\nConduct comprehensive market analysis to identify high-potential investment opportunities.","Risk Assessment\\nEvaluate and mitigate risks to ensure the long-term viability of your investments."]},{"title":"2. Capital Allocation","icon":"Coins","boldBulletLabels":true,"bullets":["Efficient Capital Deployment\\nAllocate capital effectively to maximize returns and support strategic initiatives.","Portfolio Diversification\\nDiversify your investment portfolio to manage risk and achieve balanced growth.","Performance Monitoring\\nContinuously monitor and adjust your investments to optimize performance and outcomes."]},{"title":"4. Mergers and Acquisitions (M&A)","icon":"Building2","boldBulletLabels":true,"bullets":["Target Identification\\nIdentify and evaluate potential acquisition targets that align with your strategic objectives.","Due Diligence\\nConduct thorough due diligence to assess financial, operational, and strategic fit.","Transaction Execution\\nManage all aspects of the transaction process, from negotiation to closing, ensuring seamless execution."]},{"title":"5. Joint Ventures and Partnerships","icon":"Handshake","boldBulletLabels":true,"bullets":["Strategic Alliances\\nForm strategic alliances and joint ventures to leverage complementary strengths and achieve mutual goals.","Partnership Structuring\\nStructure partnerships to ensure alignment of interests and maximize value creation.","Ongoing Management\\nProvide support in managing and optimizing joint ventures and partnerships for sustained success."]},{"title":"6. Innovation and Technology Investments","icon":"Zap","boldBulletLabels":true,"bullets":["Emerging Technologies\\nInvest in emerging technologies and innovative solutions to stay ahead of the competition.","R&D Investments\\nSupport research and development initiatives to drive innovation and create new growth opportunities.","Digital Transformation\\nFacilitate digital transformation through strategic investments in technology and infrastructure."]}]}]}]',
  page_tags = '["Rashtriya Gokul Mission","DEDS Scheme"]',
  enquiry_section = '{"heading":"Need Assistance with Strategic Investment?","description":"Register your details below to connect with Finraja Consultancy Private Limited regarding Strategic Investment Services.","buttonLabel":"Submit","buttonUrl":"#service-enquiry"}',
  cta_label = 'Register for Consultation',
  cta_url = '#service-enquiry',
  needs_content_review = 0,
  seo_title = 'Project Financing Advisor | Strategic Investment Service | Finraja',
  seo_description = 'Strategic Investment solutions covering Investment Strategy Development, Capital Allocation, Mergers and Acquisitions (M&A), Joint Ventures and Partnerships, and Innovation and Technology Investments.',
  seo_keywords = 'Strategic Investment Service, Project Financing Advisor, Investment Strategy Development, Capital Allocation, Mergers and Acquisitions, Joint Ventures, Innovation and Technology Investments, Finraja'
WHERE id = 'srv-strategic-investment' OR slug = 'strategic-investment';
