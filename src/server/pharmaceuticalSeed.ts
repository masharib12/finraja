import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const pharmaceuticalSchemeSections: ServiceSchemeSection[] = [
  {
    id: 'pharma-scheme-1',
    numberLabel: 'Scheme 1',
    title: 'Assistance to Medical Device Clusters for Common Facilities (AMD-CF)',
    shortIntro:
      'Strengthening medical device clusters through shared infrastructure and dedicated testing laboratories.',
    icon: 'Stethoscope',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'pharma-s1-t1',
        title: 'Project Components',
        isEnabled: true,
        sortOrder: 1,
        subheading: 'Components of the Scheme',
        cards: [
          {
            title: '1. Assistance for Common Facilities (CF)',
            icon: 'Building2',
            description:
              'To strengthen the medical device clusters’ capacity for their sustained growth by creating Common Infrastructure Facilities.',
          },
          {
            title: '2. Assistance for Testing Facilities (TF)',
            icon: 'Microscope',
            description:
              'To strengthen availability of more Medical Device Testing Laboratories in order to boost manufacturing of quality medical devices.',
          },
        ],
      },
      {
        id: 'pharma-s1-t2',
        title: 'Physical and Financial Outlay',
        isEnabled: true,
        sortOrder: 2,
        tables: [
          {
            title: 'Physical and Financial Outlay',
            caption: 'Financial values are in Rs. in crore.',
            groupHeaders: [
              { label: 'Financial Year', colSpan: 1, align: 'left' },
              { label: 'Physical Outlay', colSpan: 2, align: 'center' },
              { label: 'Financial Outlay (Rs. in crore)', colSpan: 3, align: 'center' },
            ],
            columns: [
              { label: 'Financial Year', align: 'left' },
              { label: 'Common Facilities', align: 'right' },
              { label: 'Testing Labs', align: 'right' },
              { label: 'Common Facilities', align: 'right' },
              { label: 'Testing Labs', align: 'right' },
              { label: 'Total Grant-in-Aid', align: 'right' },
            ],
            rows: [
              { cells: ['2023-24', '4', '6', '48', '18', '66'] },
              { cells: ['2024-25', '8', '6', '128', '30', '158'] },
              { cells: ['2025-26', '0', '0', '64', '12', '76'] },
              { cells: ['Total', '12', '12', '240', '60', '300'], isTotal: true },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'pharma-scheme-2',
    numberLabel: 'Scheme 2',
    title: 'Sub-Scheme: Assistance for Common Facilities (CF)',
    shortIntro:
      'Support for eligible Special Purpose Vehicles (SPVs) and State Government-promoted medical device clusters to build Common Infrastructure Facilities.',
    icon: 'Building2',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 2,
    tabs: [
      {
        id: 'pharma-s2-t1',
        title: 'Intended Beneficiaries',
        isEnabled: true,
        sortOrder: 1,
        bulletStyle: 'decimal',
        bullets: [
          'Medical Devices manufacturing units in a cluster who have come together to form a Special Purpose Vehicle (SPV) to execute the project of developing common facility. There shall be a minimum of 5 Medical Device manufacturing units as members of SPV.',
          'Medical Devices clusters promoted by the State Governments: Such a Project Implementing Agency shall be legal entity under the Indian law with foresight of the State Governments. Such a cluster may be exempted from the requirement of formation of SPV and will be deemed to be an SPV for the purpose of this Scheme, provided separate accounts are maintained for the funds to be used for the projects assisted under AMD-CF and an Executive Committee (EC) is set up for implementation of the project.',
        ],
      },
      {
        id: 'pharma-s2-t2',
        title: 'Incentive under the Scheme',
        isEnabled: true,
        sortOrder: 2,
        intro:
          'For Common Infrastructure Facilities (CIF) for the Medical Device (MD) clusters, the limit of support will be 70% of the approved project cost or Rs. 20 crore, whichever is less, as per the approval of SSC.\n\nIn the case of Himalayan States and States in the North East Region, the grant-in-aid would be Rs. 20 Crore per Cluster or 90% of the project cost of the CIF, whichever is less.',
        metrics: [
          {
            label: 'Other Eligible Regions',
            value: '70%',
            cap: 'Capped at Rs. 20 crore',
            note: '70% of approved project cost, capped at Rs. 20 crore.',
          },
          {
            label: 'Himalayan States and North East Region',
            value: '90%',
            cap: 'Capped at Rs. 20 crore per cluster',
            note: '90% of CIF project cost, capped at Rs. 20 crore per cluster.',
          },
        ],
      },
    ],
  },
  {
    id: 'pharma-scheme-3',
    numberLabel: 'Scheme 3',
    title: 'Strengthening of Pharmaceuticals Industry (SPI)',
    shortIntro: 'Components of the Scheme: The Scheme shall have 3 components / sub-schemes.',
    icon: 'Pill',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 3,
    tabs: [
      {
        id: 'pharma-s3-t1',
        title: 'SPI Sub scheme 1',
        isEnabled: true,
        sortOrder: 1,
        leadHeading: 'Assistance to Pharmaceutical Industry for Common Facilities (APICF)',
        intro:
          'To strengthen the existing pharmaceutical clusters’ capacity for their sustained growth by creating common facilities.',
        metricsHeading: 'Incentive under the scheme',
        metrics: [
          {
            label: 'Other Eligible Regions',
            value: '70%',
            cap: 'Or Rs 20 cr., whichever is less',
            note: 'The limit of incentive will be 70% of the approved project cost or Rs 20 cr., whichever is less, as per approval of SSC.',
          },
          {
            label: 'Himalayan States and States in the North East Region',
            value: '90%',
            cap: 'Or Rs. 20 Crore per Cluster, whichever is less',
            note: 'In the case of Himalayan States and States in the North East Region, the grant-in-aid would be Rs. 20 Crore per Cluster or 90% of the project cost of the Common Infrastructure Facilities (CIF), whichever is less.',
          },
        ],
        secondarySections: [
          {
            heading: 'II. Pharmaceutical Technology Upgradation Assistance Scheme (PTUAS)',
            body: 'To facilitate Micro, Small and Medium Pharma Enterprises (MSMEs) of proven track record to meet national and international regulatory standards.',
          },
        ],
      },
      {
        id: 'pharma-s3-t2',
        title: 'SPI Sub scheme 2',
        isEnabled: true,
        sortOrder: 2,
        leadHeading: 'Revamped Pharmaceutical Technology Upgradation Assistance Scheme (RPTUAS)',
        secondarySubheading: 'Eligibility',
        secondaryBullets: [
          'Existing Pharmaceutical manufacturing units having average turnover less than Rs. 500 crore over the last 3 years.',
        ],
        tables: [
          {
            title: 'Incentive under the scheme',
            caption:
              'Pharmaceutical units with the following average turnover criteria over the last three years will be eligible for incentives, subject to a maximum of Rs. 1.00 crore:',
            columns: [
              { label: 'Average Turnover over the Last Three Years', align: 'left' },
              { label: 'Incentive', align: 'left' },
            ],
            rows: [
              {
                cells: [
                  'Rs. 1.00 crore to less than Rs. 50.00 crore',
                  '20% of investment in eligible activities',
                ],
              },
              {
                cells: [
                  'Rs. 50.00 crore to less than Rs. 250.00 crore',
                  '15% of investment in eligible activities',
                ],
              },
              {
                cells: [
                  'Rs. 250.00 crore to less than Rs. 500.00 crore',
                  '10% of investment in eligible activities',
                ],
              },
            ],
          },
        ],
        metrics: [
          {
            label: 'Maximum Incentive under RPTUAS',
            value: 'Rs. 1.00 crore',
            cap: 'Based on 3-year average turnover slab',
            note: 'Pharmaceutical units with average turnover less than Rs. 500 crore over the last three years are eligible for incentives, subject to a maximum of Rs. 1.00 crore.',
          },
        ],
        secondarySections: [
          {
            heading: 'Eligible Activities',
            body: 'Investments made for upgradation after January 1, 2024, will be eligible for subsidy calculation.\n\nFor imported machinery, the cost of machinery as investment will include import duty, shipping charges, customs charges, and GST.\n\nFor domestically purchased machinery, GST will be included in the investment cost.',
          },
          {
            heading: 'Eligible Expenditures for Subsidy Calculation',
            body: 'Only the following expenditures will be considered for subsidy calculation for Pharma units:',
            cards: [
              { title: 'Utilities (HVAC, Water, Steam)', icon: 'Wind' },
              { title: 'Clean Room Facility', icon: 'Sparkles' },
              { title: 'Testing Lab, Stability Chamber', icon: 'FlaskConical' },
              { title: 'Effluent Treatment/Waste Management', icon: 'Recycle' },
              { title: 'Consultation/Certification Expenses', icon: 'FileCheck2' },
              {
                title: 'Any other item recommended by the Technical Committee',
                icon: 'ClipboardCheck',
              },
            ],
          },
        ],
      },
      {
        id: 'pharma-s3-t3',
        title: 'SPI Sub scheme 3',
        isEnabled: true,
        sortOrder: 3,
        subheading: 'Eligible Activities',
        bulletStyle: 'roman',
        bullets: [
          'Preparation of study reports on topics of importance for Indian Pharmaceutical and Medical Device industry.',
          'Support to Pharma and Medical Devices organizations to organize seminars, conferences, conventions, workshop and exhibitions (all such sessions individually referred to herein as the “Event”).',
          'Non-financial Logo support for Pharma and Medical Devices events.',
          'Creation of Database of pharmaceutical and medical device sector.',
          'Organizing Mega events like annual India Pharma and Medical Devices meet and participating in other national or international events.',
        ],
      },
    ],
  },
];

export const pharmaceuticalPageTags: string[] = [
  'AMD-CF Scheme',
  'Sub-Scheme: Assistance for Common Facilities (CF)',
  'SPI Scheme',
  'SPI Sub scheme 1: (APICF) scheme',
  'RPTUAS Scheme',
  'PMPDS Scheme',
];

export const pharmaceuticalEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with Pharmaceutical Subsidy Schemes?',
  description:
    'Get expert guidance for pharmaceutical manufacturing incentives, medical device cluster development, common infrastructure facilities and technology upgradation assistance.',
  buttonLabel: 'Get Expert Consultation',
  buttonUrl: '#service-enquiry',
};
