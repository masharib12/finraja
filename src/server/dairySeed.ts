import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const dairySchemeSections: ServiceSchemeSection[] = [
  // -------------------------------------------------------------------------
  // Scheme 1: Rashtriya Gokul Mission
  // -------------------------------------------------------------------------
  {
    id: 'dairy-scheme-1',
    numberLabel: 'Scheme 01',
    title: 'Rashtriya Gokul Mission',
    shortIntro:
      'Enhancing the productivity of bovines and increasing milk production sustainably using advanced technologies.',
    icon: 'Milk',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'dairy-s1-t1',
        title: 'Objective & Funding Pattern',
        isEnabled: true,
        sortOrder: 1,
        leadHeading: 'Objective',
        intro:
          'To enhance the productivity of bovines and increase milk production sustainably using advanced technologies.',
        subheading: 'Main Objectives:',
        bulletStyle: 'decimal',
        bullets: [
          'Promote the use of high genetic merit bulls for breeding purposes.',
          "Increase artificial insemination coverage by strengthening the breeding network and delivering artificial insemination services to farmers' doorsteps.",
          'Promote the rearing and conservation of indigenous cattle and buffalo in a scientific and holistic manner.',
        ],
        secondarySubheading: 'Funding Pattern',
        secondaryBullets: [
          'All components of the scheme will be implemented on a 100% grant-in-aid basis, except for the three components listed below.',
        ],
        metricsHeading: 'Funding Pattern — Exceptions',
        metrics: [
          {
            label: '1. Accelerated Breed Improvement Programme',
            value: '₹5,000',
            cap: 'per IVF pregnancy',
            note: 'Subsidy of ₹5,000 per IVF pregnancy. Provided to participating farmers as the Government of India (GoI) share.',
          },
          {
            label: '2. Promoting Sex Sorted Semen',
            value: 'Up to 50%',
            cap: 'of the cost of sex sorted semen',
            note: 'Subsidy of up to 50% of the cost of sex sorted semen. Provided to participating farmers.',
          },
          {
            label: '3. Establishment of Breed Multiplication Farm',
            value: 'Up to 50%',
            cap: 'of the capital cost of the project',
            note: 'Subsidy of up to 50% of the capital cost of the project. Provided to entrepreneurs.',
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Scheme 2: Dairy Entrepreneurship Development Scheme (DEDS)
  // -------------------------------------------------------------------------
  {
    id: 'dairy-scheme-2',
    numberLabel: 'Scheme 02',
    title: 'Dairy Entrepreneurship Development Scheme (DEDS)',
    shortIntro:
      'A centrally sponsored scheme implemented through NABARD to promote modern dairy farms, heifer calf rearing, structural reform, and self-employment.',
    icon: 'Building2',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 2,
    tabs: [
      {
        id: 'dairy-s2-t1',
        title: 'Objective, Funding Pattern & Financial Assistance',
        isEnabled: true,
        sortOrder: 1,
        leadHeading: 'Objective',
        intro:
          'A centrally sponsored scheme implemented through NABARD. The scheme aims to:',
        bulletStyle: 'decimal',
        bullets: [
          'Promote the establishment of modern dairy farms for clean milk production.',
          'Encourage heifer calf rearing.',
          'Introduce structural changes in the unorganized dairy sector.',
          'Generate self-employment opportunities.',
        ],
        secondarySubheading: 'Eligible Beneficiaries',
        secondaryBullets: [
          'Farmers.',
          'Individual entrepreneurs.',
          'Groups from both organized and unorganized sectors.',
        ],
        cards: [
          {
            title: '1. Entrepreneur Contribution (Margin)',
            icon: 'Wallet',
            description: 'Minimum 10% of the total project outlay.',
          },
          {
            title: '2. Back-ended Capital Subsidy',
            icon: 'Percent',
            description:
              '25% for General Category and 33% for SC/ST Category, as detailed in the table below.',
          },
          {
            title: '3. Effective Bank Loan',
            icon: 'Landmark',
            description:
              'Remaining balance, with a minimum of 40% of the project outlay.',
          },
        ],
        tables: [
          {
            title: '2. Back-ended Capital Subsidy',
            columns: [
              { label: 'Beneficiary Category', align: 'left' },
              { label: 'Subsidy', align: 'right' },
            ],
            rows: [
              { cells: ['General Category', '25%'] },
              { cells: ['SC/ST Category', '33%'] },
            ],
          },
          {
            title: 'Financial Assistance / Project Components',
            columns: [
              { label: 'Component', align: 'left' },
              { label: 'Financial Assistance', align: 'left' },
            ],
            rows: [
              {
                cells: [
                  'Rearing of Heifer Calves',
                  '₹9 lakh for a unit of 20 calves',
                ],
              },
              {
                cells: ['Maximum Heifer Calves', '20 calves'],
              },
              {
                cells: [
                  'Milking Machines / Milk Testers / Bulk Milk Cooling Units (up to 5,000-litre capacity)',
                  '₹20 lakh',
                ],
              },
              {
                cells: [
                  'Dairy Processing Equipment for Manufacturing Indigenous Milk Products',
                  '₹13.20 lakh',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export const dairyPageTags: string[] = [
  'Rashtriya Gokul Mission',
  'DEDS Scheme',
];

export const dairyEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with DAHB Dairy Subsidy Schemes?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for Rashtriya Gokul Mission and Dairy Entrepreneurship Development Scheme (DEDS) advisory.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
