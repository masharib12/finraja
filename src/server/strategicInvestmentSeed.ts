import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const strategicInvestmentSchemeSections: ServiceSchemeSection[] = [
  {
    id: 'strategic-investment-section',
    numberLabel: 'Project Financing Advisor',
    title: 'Strategic Investment',
    icon: 'Target',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'strategic-investment-overview',
        title: 'Strategic Investment Services',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'We specialize in providing strategic investment solutions that align with your long-term business objectives.\n\nOur goal is to partner with you to identify, evaluate, and execute investment opportunities that drive growth, innovation, and competitive advantage.\n\nWith our expertise and extensive network, we help you navigate the complexities of strategic investments to achieve sustainable success.',
        subheading: 'Strategic Investment Services',
        // Original numbering preserved exactly as supplied: 1, 2, 4, 5, and 6
        cards: [
          {
            title: '1. Investment Strategy Development',
            icon: 'Compass',
            boldBulletLabels: true,
            bullets: [
              'Customized Strategies\nDevelop tailored investment strategies that align with your business goals and market conditions.',
              'Market Analysis\nConduct comprehensive market analysis to identify high-potential investment opportunities.',
              'Risk Assessment\nEvaluate and mitigate risks to ensure the long-term viability of your investments.',
            ],
          },
          {
            title: '2. Capital Allocation',
            icon: 'Coins',
            boldBulletLabels: true,
            bullets: [
              'Efficient Capital Deployment\nAllocate capital effectively to maximize returns and support strategic initiatives.',
              'Portfolio Diversification\nDiversify your investment portfolio to manage risk and achieve balanced growth.',
              'Performance Monitoring\nContinuously monitor and adjust your investments to optimize performance and outcomes.',
            ],
          },
          {
            title: '4. Mergers and Acquisitions (M&A)',
            icon: 'Building2',
            boldBulletLabels: true,
            bullets: [
              'Target Identification\nIdentify and evaluate potential acquisition targets that align with your strategic objectives.',
              'Due Diligence\nConduct thorough due diligence to assess financial, operational, and strategic fit.',
              'Transaction Execution\nManage all aspects of the transaction process, from negotiation to closing, ensuring seamless execution.',
            ],
          },
          {
            title: '5. Joint Ventures and Partnerships',
            icon: 'Handshake',
            boldBulletLabels: true,
            bullets: [
              'Strategic Alliances\nForm strategic alliances and joint ventures to leverage complementary strengths and achieve mutual goals.',
              'Partnership Structuring\nStructure partnerships to ensure alignment of interests and maximize value creation.',
              'Ongoing Management\nProvide support in managing and optimizing joint ventures and partnerships for sustained success.',
            ],
          },
          {
            title: '6. Innovation and Technology Investments',
            icon: 'Zap',
            boldBulletLabels: true,
            bullets: [
              'Emerging Technologies\nInvest in emerging technologies and innovative solutions to stay ahead of the competition.',
              'R&D Investments\nSupport research and development initiatives to drive innovation and create new growth opportunities.',
              'Digital Transformation\nFacilitate digital transformation through strategic investments in technology and infrastructure.',
            ],
          },
        ],
      },
    ],
  },
];

// Exact two supplied tags — preserved verbatim
export const strategicInvestmentPageTags: string[] = [
  'Rashtriya Gokul Mission',
  'DEDS Scheme',
];

export const strategicInvestmentEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with Strategic Investment?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited regarding Strategic Investment Services.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
