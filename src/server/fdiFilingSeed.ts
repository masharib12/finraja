import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const fdiFilingSchemeSections: ServiceSchemeSection[] = [
  // -------------------------------------------------------------------------
  // MAIN SECTION: FDI FILING & INCORPORATION SERVICE (Exact Intro + 6 Services)
  // -------------------------------------------------------------------------
  {
    id: 'fdi-filing-incorporation-section',
    numberLabel: 'Section 01',
    title: 'FDI Filing & Incorporation Service',
    icon: 'Globe',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'fdi-filing-our-services',
        title: 'Our Services Include',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'We provide comprehensive [Foreign Direct Investment (FDI)](https://en.wikipedia.org/wiki/Foreign_direct_investment) Approval and Filing services to help businesses navigate the regulatory framework and ensure seamless compliance with local and international investment laws.',
        subheading: 'Our Services Include',
        cards: [
          {
            title: '1. FDI Consultation & Advisory',
            icon: 'Compass',
            description:
              'We offer expert consultation to guide foreign investors on the legal requirements, government policies, and strategies for successful FDI in your chosen market. Our experienced team provides clarity on sectors open to foreign investments, and assists in selecting the appropriate entry route (automatic or government approval route).',
          },
          {
            title: '2. Filing & Documentation Support',
            icon: 'FileText',
            description:
              'Preparing and filing the required documents for FDI can be complex. We assist in the preparation, review, and submission of all necessary documentation, including:',
            bullets: [
              'Foreign Investment Proposals',
              'Application Forms',
              'Incorporation Documents',
              'Regulatory Approvals',
            ],
            bulletStyle: 'dot',
          },
          {
            title: '3. Regulatory Approvals',
            icon: 'ClipboardCheck',
            description:
              'Our team works closely with government authorities to secure all mandatory regulatory approvals. Whether you require automatic route filings or government approvals for specific sectors, we ensure timely completion of the [approval process](https://finraja.com/), minimizing delays.',
          },
          {
            title: '4. Liaison with Authorities',
            icon: 'Landmark',
            description:
              'We handle communication with various regulatory bodies, including the Reserve Bank of Your Country, Ministry of Finance, and other relevant agencies. This ensures that the FDI process moves smoothly through every stage.',
          },
          {
            title: '5. Legal Compliance & Post-Filing Support',
            icon: 'Scale',
            description:
              'Ensuring ongoing compliance with FDI norms is critical. We offer post-filing support, ensuring your business continues to meet regulatory requirements such as FEMA (Foreign Exchange Management Act) regulations, corporate laws, and sectoral caps. We also assist with amendments or renewals as required.',
          },
          {
            title: '6. Due Diligence & Risk Assessment',
            icon: 'ShieldCheck',
            description:
              'We conduct thorough due diligence to assess the risks associated with your foreign investment and provide strategies to mitigate potential regulatory or financial obstacles.',
          },
        ],
      },
    ],
  },
];

// No tags supplied for this page — kept empty verbatim
export const fdiFilingPageTags: string[] = [];

export const fdiFilingEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with FDI Filing & Incorporation Service?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for FDI consultation, filing and documentation support, regulatory approvals, and ongoing compliance.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
