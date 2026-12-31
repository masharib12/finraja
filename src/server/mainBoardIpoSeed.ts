import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const mainBoardIpoBannerHeading =
  'Main Board IPO Services: Unlocking Growth Potential';

export const mainBoardIpoIntro =
  'Taking your company public through a main board IPO is a monumental step that opens up new avenues for capital, credibility, and expansion.\n\nOur expert team is here to guide you every step of the way, ensuring a smooth, compliant, and successful IPO process.';

export const mainBoardIpoSchemeSections: ServiceSchemeSection[] = [
  // -------------------------------------------------------------------------
  // SECTION 1: WHAT WE OFFER (All 6 Services)
  // -------------------------------------------------------------------------
  {
    id: 'main-board-ipo-what-we-offer',
    numberLabel: 'Section 01',
    title: 'What We Offer',
    shortIntro:
      'Comprehensive Main Board IPO services covering readiness assessment, regulatory compliance, auditing, advisor coordination, investor relations, and post-IPO support.',
    icon: 'Briefcase',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'mb-ipo-offer-t1',
        title: 'All 6 Services',
        isEnabled: true,
        sortOrder: 1,
        cards: [
          {
            title: '1. IPO Readiness Assessment',
            icon: 'ClipboardCheck',
            description:
              'A thorough evaluation of your company’s financial health, corporate governance, and business model to ensure you meet regulatory requirements and are fully prepared for the listing.',
          },
          {
            title: '2. Regulatory Compliance Support',
            icon: 'ShieldCheck',
            description:
              'Navigating the complex legal and regulatory landscape is crucial for a successful IPO. We ensure your company adheres to all necessary laws, including securities regulations and disclosure requirements.',
          },
          {
            title: '3. Financial Reporting and Auditing',
            icon: 'FileSpreadsheet',
            description:
              'Comprehensive assistance in preparing your financial statements and undergoing rigorous audits to meet the high standards of the main board listing.',
          },
          {
            title: '4. Underwriter and Advisor Coordination',
            icon: 'Handshake',
            description:
              'We work closely with investment banks, underwriters, and financial advisors to help you structure your IPO, ensuring the best pricing strategy and market positioning.',
          },
          {
            title: '5. Investor Relations and Marketing Strategy',
            icon: 'TrendingUp',
            description:
              'A successful IPO is not just about meeting regulatory requirements but also attracting the right investors.\n\nWe develop customized investor relations strategies, roadshows, and marketing campaigns to ensure your company is positioned for maximum visibility.',
          },
          {
            title: '6. Post-IPO Support',
            icon: 'Layers',
            description: 'Our services extend beyond the initial public offering.',
            subheading: 'We assist with:',
            bullets: [
              'Ongoing compliance.',
              'Investor relations.',
              'Capital market strategies.',
            ],
            extraBody:
              'Our objective is to ensure long-term success as a publicly traded company.',
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 2: WHY CHOOSE US? (All 3 Points)
  // -------------------------------------------------------------------------
  {
    id: 'main-board-ipo-why-choose-us',
    numberLabel: 'Section 02',
    title: 'Why Choose Us?',
    shortIntro:
      'Dedicated Main Board IPO expertise, tailored solutions, and end-to-end support from initial preparation to post-IPO growth.',
    icon: 'Award',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 2,
    tabs: [
      {
        id: 'mb-ipo-why-t1',
        title: 'Why Choose Us?',
        isEnabled: true,
        sortOrder: 1,
        cards: [
          {
            title: '1. Expertise in Main Board IPOs',
            icon: 'Landmark',
            description:
              'With years of experience in guiding companies through the public listing process, we understand the nuances of the main board markets and what it takes to succeed.',
          },
          {
            title: '2. Tailored Solutions',
            icon: 'Target',
            description:
              'We offer customized solutions based on your company’s unique needs and market position.',
          },
          {
            title: '3. End-to-End Support',
            icon: 'Sparkles',
            description:
              'From initial preparation to post-IPO growth, we provide comprehensive services that cover every stage of your public offering journey.',
          },
        ],
      },
    ],
  },
];

// Exact three supplied tags — preserved verbatim
export const mainBoardIpoPageTags: string[] = [
  'Chhattisgarh Tourism Scheme',
  'Industrial Policy 2019-2024',
  'MSME Policy - Chhattisgarh State (2019-24)',
];

export const mainBoardIpoEnquirySection: ServiceEnquirySection = {
  heading: 'Main Board IPO Services: Unlocking Growth Potential',
  description:
    'Our expert team is here to guide you every step of the way, ensuring a smooth, compliant, and successful IPO process.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
