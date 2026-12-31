import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const incorporationSchemeSections: ServiceSchemeSection[] = [
  // -------------------------------------------------------------------------
  // SECTION 1: INCORPORATION SERVICES (8 Exact Items, No Invented Descriptions)
  // -------------------------------------------------------------------------
  {
    id: 'incorporation-services-section',
    numberLabel: 'Section 01',
    title: 'Incorporation Services',
    icon: 'Building2',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'incorporation-all-entities',
        title: 'Entity Incorporations',
        isEnabled: true,
        sortOrder: 1,
        cards: [
          { title: 'Public Company', icon: 'Landmark' },
          { title: 'Private Company', icon: 'Building2' },
          { title: 'One Person Company', icon: 'Users' },
          { title: 'Producer Company', icon: 'Sprout' },
          { title: 'Section 8 Company', icon: 'Award' },
          { title: 'Registration of Partnership Firm', icon: 'Handshake' },
          { title: 'Non-Banking Financial Company (NBFC)', icon: 'Coins' },
          {
            title: 'Conversion of Partnership Firm to Private Company & Vice Versa',
            icon: 'Layers',
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 2: AGREEMENTS & PETITIONS (4 Exact Services)
  // -------------------------------------------------------------------------
  {
    id: 'agreements-petitions-section',
    numberLabel: 'Section 02',
    title: 'Agreements & Petitions',
    icon: 'Scale',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 2,
    tabs: [
      {
        id: 'agreements-petitions-all',
        title: 'All Services',
        isEnabled: true,
        sortOrder: 1,
        cards: [
          {
            title: '1. Drafting / Vetting of Agreements',
            icon: 'FileText',
            description:
              'Drafting / vetting of various JV Agreement, Share Subscription and Share Holders Agreements, Commercial Agreements, and Wills.',
          },
          {
            title: '2. Legal Representation Before Authorities',
            icon: 'Scale',
            subheading: 'Appearing before:',
            bullets: [
              'National Company Law Tribunal (NCLT)',
              'Ministry of Corporate Affairs (MCA)',
              'Regional Director',
              'Registrar of Companies (ROC)',
            ],
            bulletStyle: 'dot',
          },
          {
            title: '3. Legal Opinion',
            icon: 'BookOpen',
            description: 'Legal opinion services.',
          },
          {
            title: '4. Coordination with Solicitors and Advocates',
            icon: 'Handshake',
            description: 'Co-ordination with solicitors and advocates.',
          },
        ],
      },
    ],
  },
];

// Exact three supplied tags — preserved verbatim
export const incorporationPageTags: string[] = [
  'Chhattisgarh Tourism Scheme',
  'Industrial Policy 2019-2024',
  'MSME Policy - Chhattisgarh State (2019-24)',
];

export const incorporationEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with Incorporation Services?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for company incorporation, entity conversion, agreements, and petitions.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
