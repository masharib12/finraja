import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const trademarkRegistrationSchemeSections: ServiceSchemeSection[] = [
  // -------------------------------------------------------------------------
  // MAIN SECTION: TRADEMARK REGISTRATION (9 Exact Services & Descriptions)
  // -------------------------------------------------------------------------
  {
    id: 'trademark-registration-section',
    numberLabel: 'Section 01',
    title: 'Trademark Registration',
    icon: 'ShieldCheck',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'trademark-registration-all',
        title: 'All Services',
        isEnabled: true,
        sortOrder: 1,
        cards: [
          {
            title: '1. Trademark Search and Analysis',
            icon: 'Search',
            description: 'Trademark search and analysis.',
          },
          {
            title: '2. Advice on Trademark Selection',
            icon: 'Compass',
            description: 'Advice on trademark selection.',
          },
          {
            title: '3. Preparation and Filing of Trademark Applications',
            icon: 'FileText',
            description: 'Preparation and filing of trademark applications.',
          },
          {
            title: '4. Responding to Examination Reports',
            icon: 'ClipboardCheck',
            description: 'Responding to examination reports.',
          },
          {
            title: '5. Trademark Prosecution',
            icon: 'Scale',
            description: 'Trademark prosecution.',
          },
          {
            title: '6. Trademark Renewals',
            icon: 'Clock',
            description: 'Trademark renewals.',
          },
          {
            title: '7. Trademark Oppositions and Litigation Support',
            icon: 'ShieldCheck',
            description: 'Trademark oppositions and litigation support.',
          },
          {
            title: '8. Trademark Assignment and Licensing',
            icon: 'Handshake',
            description: 'Trademark assignment and licensing.',
          },
          {
            title: '9. General Advisory and Compliance',
            icon: 'BookOpen',
            description: 'General advisory and compliance.',
          },
        ],
      },
    ],
  },
];

// Exact three supplied tags — preserved verbatim
export const trademarkRegistrationPageTags: string[] = [
  'Chhattisgarh Tourism Scheme',
  'Industrial Policy 2019-2024',
  'MSME Policy - Chhattisgarh State (2019-24)',
];

export const trademarkRegistrationEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with Trademark Registration?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for trademark search, filing, examination responses, prosecution, renewals, and compliance.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
