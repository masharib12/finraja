import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

// ===========================================================================
// 1. TDS — 10 Exact Services (No Invented Descriptions, No Tags)
// ===========================================================================
export const tdsSchemeSections: ServiceSchemeSection[] = [
  {
    id: 'tds-services-section',
    numberLabel: 'Section 01',
    title: 'TDS',
    icon: 'Percent',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'tds-our-services',
        title: 'Our Services',
        isEnabled: true,
        sortOrder: 1,
        subheading: 'Our Services',
        cards: [
          {
            title: '1. Advice on all matters related to compliance of TDS/TCS provisions.',
            icon: 'Compass',
          },
          {
            title: '2. Obtaining Tax Deduction Account Number (TAN).',
            icon: 'FileCheck2',
          },
          {
            title: '3. Periodic review of TDS/ Withholding Tax compliance.',
            icon: 'ClipboardCheck',
          },
          {
            title: '4. Computation of monthly TDS.',
            icon: 'Calculator',
          },
          {
            title: '5. Monthly reconciliation of TDS due and deposited.',
            icon: 'BarChart3',
          },
          {
            title: '6. Monthly deposit of TDS electronically/manually.',
            icon: 'Send',
          },
          {
            title: '7. Issue of monthly/annual TDS certificates.',
            icon: 'Award',
          },
          {
            title: '8. Filing of quarterly E-TDS/Manual Returns.',
            icon: 'FileSpreadsheet',
          },
          {
            title: '9. Filing of Correction Statements.',
            icon: 'FileText',
          },
          {
            title: '10. TDS assessment.',
            icon: 'Scale',
          },
        ],
      },
    ],
  },
];

export const tdsPageTags: string[] = [];

export const tdsEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with TDS Services?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for TDS/TCS compliance, TAN registration, returns, reconciliation, and assessments.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};

// ===========================================================================
// 2. GST — 14 Exact Services (No Invented Descriptions, No Tags)
// ===========================================================================
export const gstSchemeSections: ServiceSchemeSection[] = [
  {
    id: 'gst-services-section',
    numberLabel: 'Section 01',
    title: 'GST',
    icon: 'Receipt',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'gst-our-services',
        title: 'Our Services',
        isEnabled: true,
        sortOrder: 1,
        subheading: 'Our Services',
        cards: [
          {
            title: '1. GST Migrations and Registrations',
            icon: 'FileCheck2',
          },
          {
            title:
              '2. Filing of GST Returns (Regular Dealer, Composition Dealer, ISD, Non-Resident, E-Commerce, etc)',
            icon: 'FileSpreadsheet',
          },
          {
            title: '3. GST Consultancy/Advisory on various issues of GST',
            icon: 'Compass',
          },
          {
            title: '4. Impact Analysis on Business Segments',
            icon: 'BarChart3',
          },
          {
            title: '5. GST Audits as per GST Act, 2017',
            icon: 'ClipboardCheck',
          },
          {
            title: '6. GST Implementation',
            icon: 'Layers',
          },
          {
            title: '7. Compilation of Data of Input Tax Credit',
            icon: 'Calculator',
          },
          {
            title: '8. GST Assessments',
            icon: 'Scale',
          },
          {
            title: '9. Transition from Pre-GST to GST Regime',
            icon: 'TrendingUp',
          },
          {
            title: '10. Maintenance of Records for Compliance',
            icon: 'BookOpen',
          },
          {
            title: '11. Strategic Business Planning under GST Regime',
            icon: 'Target',
          },
          {
            title: '12. Supplier/Buyer Management',
            icon: 'Handshake',
          },
          {
            title: '13. GSTN Number Verification Services',
            icon: 'ShieldCheck',
          },
          {
            title: '14. HSN Code Finder',
            icon: 'Search',
          },
        ],
      },
    ],
  },
];

export const gstPageTags: string[] = [];

export const gstEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with GST Services?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for GST registration, returns, ITC data compilation, audits, assessments, and advisory.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};

// ===========================================================================
// 3. Income Tax — 19 Exact Services (No Invented Descriptions, No Tags)
// ===========================================================================
export const incomeTaxSchemeSections: ServiceSchemeSection[] = [
  {
    id: 'income-tax-services-section',
    numberLabel: 'Section 01',
    title: 'Income Tax',
    icon: 'FileSpreadsheet',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'income-tax-our-services',
        title: 'Our Services',
        isEnabled: true,
        sortOrder: 1,
        subheading: 'Our Services',
        cards: [
          {
            title: '1. Consultancy on various intricate matters pertaining to Income tax.',
            icon: 'Compass',
          },
          {
            title: '2. Effective Tax Management and Advisory Services.',
            icon: 'Briefcase',
          },
          {
            title: '3. Tax Planning for Corporates and others.',
            icon: 'Target',
          },
          {
            title: '4. Designing / restructuring salary structure to minimise tax burden.',
            icon: 'Wallet',
          },
          {
            title: '5. Obtaining Advance tax Rulings.',
            icon: 'Landmark',
          },
          {
            title: '6. Obtaining No Objection Certificates from Income Tax department.',
            icon: 'BadgeCheck',
          },
          {
            title: '7. Obtaining PAN for assessees, employees etc.',
            icon: 'Users',
          },
          {
            title: '8. Advance tax estimation and deposit.',
            icon: 'Calculator',
          },
          {
            title: '9. Assessing the liability towards deferred taxes.',
            icon: 'Coins',
          },
          {
            title:
              '10. Providing regular updates on amendments, circulars, notifications & judgments.',
            icon: 'BookOpen',
          },
          {
            title: '11. Filing Income Tax and Wealth Tax returns for all kinds of assessees.',
            icon: 'FileSpreadsheet',
          },
          {
            title: '12. Filing Income tax returns for employees of corporate clients.',
            icon: 'FileText',
          },
          {
            title:
              '13. Liaison with Income tax department for rectification, assessment, obtaining refunds etc.',
            icon: 'Handshake',
          },
          {
            title: '14. Expertise in complicated direct tax assessments.',
            icon: 'ClipboardCheck',
          },
          {
            title: '15. Filing and pleading appeals under various provisions of IT Act.',
            icon: 'Scale',
          },
          {
            title: '16. Special expertise in search, seizure and prosecution litigation.',
            icon: 'ShieldCheck',
          },
          {
            title:
              '17. Advice on future tax implications in respect of the potential acquisition.',
            icon: 'TrendingUp',
          },
          {
            title:
              '18. Opinions on the various Double Tax Avoidance Agreement related issues.',
            icon: 'Globe',
          },
          {
            title: '19. Settlement of various issues raised under FEMA.',
            icon: 'IndianRupee',
          },
        ],
      },
    ],
  },
];

export const incomeTaxPageTags: string[] = [];

export const incomeTaxEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with Income Tax Services?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for Income Tax consultancy, planning, return filings, assessments, appeals, and litigation support.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
