import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const privateEquitySchemeSections: ServiceSchemeSection[] = [
  {
    id: 'private-equity-services',
    numberLabel: 'Private Equity Service',
    title: 'Private Equity',
    icon: 'Handshake',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'pe-all-categories',
        title: 'All Categories',
        isEnabled: true,
        sortOrder: 1,
        cards: [
          {
            title: '1. Growth Capital',
            icon: 'TrendingUp',
            boldBulletLabels: true,
            bullets: [
              'Expansion Financing: Secure the capital needed to expand operations, enter new markets, or launch new products.',
              'Strategic Partnerships: Leverage our network of industry experts and partners to support your growth initiatives.',
              'Scalable Solutions: Our growth capital solutions are tailored to meet the specific needs of your business, ensuring scalable and sustainable growth.',
            ],
          },
          {
            title: '2. Buyouts and Acquisitions',
            icon: 'Building2',
            boldBulletLabels: true,
            bullets: [
              'Management Buyouts (MBOs): Facilitate management buyouts to transition ownership to your existing management team.',
              'Leveraged Buyouts (LBOs): Use leveraged buyouts to acquire other companies, utilizing a combination of equity and debt financing.',
              'Acquisition Financing: Obtain the necessary funding to acquire complementary businesses and drive inorganic growth.',
            ],
          },
          {
            title: '3. Recapitalization',
            icon: 'Scale',
            boldBulletLabels: true,
            bullets: [
              'Debt Restructuring: Refinance existing debt to improve financial stability and flexibility.',
              'Equity Recapitalization: Inject equity into your business to strengthen your balance sheet and support long-term growth.',
              'Liquidity Solutions: Provide liquidity to shareholders or facilitate partial exits for founders and early investors.',
            ],
          },
          {
            title: '4. Exit Strategies',
            icon: 'Target',
            boldBulletLabels: true,
            bullets: [
              'Initial Public Offerings (IPOs): Prepare your business for a successful IPO, guiding you through the entire process.',
              'Strategic Sales: Identify and execute strategic sales to maximize shareholder value.',
              'Secondary Sales: Facilitate secondary sales to provide liquidity to existing shareholders without disrupting business operations.',
            ],
          },
        ],
      },
    ],
  },
];

// Exact five supplied tags — preserved verbatim (including exact spacing)
export const privateEquityPageTags: string[] = [
  'Integrated Cold Chain And Value Addition Infrastructure',
  'Capital Investment subsidy scheme for construction/expansion/ modernization of cold storage and storages for Horticulture Produce.',
  'National Horticulture Mission (NHM)',
  'Agricultural and Processed Food Products Export Development Authority (APEDA)',
  'Foreign Direct Investment (FDI) In Cold Chain',
];

export const privateEquityEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with Private Equity Services?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for Growth Capital, Buyouts and Acquisitions, Recapitalization, and Exit Strategies.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
