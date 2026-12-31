import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const femiFdiAdvisorySchemeSections: ServiceSchemeSection[] = [
  // -------------------------------------------------------------------------
  // MAIN SECTION: FEMI / FDI Advisory Compliance (7 Exact Service Headings)
  // -------------------------------------------------------------------------
  {
    id: 'femi-fdi-advisory-compliance-section',
    numberLabel: 'Section 01',
    title: 'FEMI / FDI Advisory Compliance',
    icon: 'BadgeCheck',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'femi-fdi-our-services',
        title: 'Our Services',
        isEnabled: true,
        sortOrder: 1,
        subheading: 'Our Services',
        cards: [
          {
            title: 'ADVICE ON INBOUND INVESTMENT AND INDIA ENTRY STRATEGY',
            icon: 'Compass',
          },
          {
            title: 'ADVICE ON OUTBOUND INVESTMENT',
            icon: 'Globe',
          },
          {
            title: 'ADVICE AND SUPPORT FOR STATUTORY COMPLIANCES',
            icon: 'ClipboardCheck',
          },
          {
            title: 'REPRESENTATION BEFORE AUTHORITIES AND LITIGATION SUPPORT',
            icon: 'Scale',
          },
          {
            title: 'REPRESENTATIONS AND APPROVALS FROM AUTHORITIES',
            icon: 'Landmark',
          },
          {
            title:
              'SETTING UP AND COMPLIANCE FOR LIAISON OFFICE, PROJECT OFFICE, BRANCH OFFICE, ETC IN AND OUTSIDE INDIA',
            icon: 'Building2',
          },
          {
            title: 'NRI SERVICES',
            icon: 'Users',
          },
        ],
      },
    ],
  },
];

// Exact three supplied tags — preserved verbatim
export const femiFdiAdvisoryPageTags: string[] = [
  'Chhattisgarh Tourism Scheme',
  'Industrial Policy 2019-2024',
  'MSME Policy - Chhattisgarh State (2019-24)',
];

export const femiFdiAdvisoryEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with FEMI / FDI Advisory Compliance?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for inbound and outbound investment advisory, statutory compliances, regulatory representations, office setup, and NRI services.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
