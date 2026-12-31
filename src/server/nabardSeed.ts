import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const nabardSchemeSections: ServiceSchemeSection[] = [
  {
    id: 'nabard-scheme-1',
    numberLabel: 'Scheme 1',
    title:
      'Agricultural Marketing Infrastructure (AMI) Sub-Scheme of Integrated Scheme for Agricultural Marketing',
    shortIntro:
      'Ensuring remunerative prices for farmers’ produce by supporting storage and marketing infrastructure up to primary processing.',
    icon: 'Wheat',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'nabard-s1-t1',
        title: 'Eligible Marketing Infrastructure under the Sub-Scheme',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'The sub-scheme aims to ensure remunerative prices for farmers’ produce by supporting activities related to storage and other marketing infrastructure up to primary processing.',
        cards: [
          {
            title: '1. Primary Processing',
            icon: 'Sprout',
            description:
              'Primary processing involves value addition to raw agricultural produce without changing its form. Eligible activities:',
            bullets: [
              'Cleaning, cutting, de-podding, de-cortication, de-husking and de-shelling.',
              'Grain cleaning, specific gravity separation and mini rice hulling.',
              'Solar/normal drying equipment, bleaching, grading and sorting.',
              'Packing/bag stitching, labeling, waxing and ripening.',
              'Chilling, pasteurization, homogenization, freezing and refrigeration.',
              'Other value-addition activities.',
            ],
          },
          {
            title: '2. Mini Oil Expeller',
            icon: 'Factory',
            bullets: [
              'Subsidy covers construction of sheds and oil expellers operated up to 7.5 Horse Power (HP).',
              'For extraction of edible vegetable oil without refining from indigenous oilseeds such as mustard seed, sesame seed, groundnut, linseed, mahua, safflower, nigerseed oil, coconut, almond and olive.',
            ],
          },
          {
            title: '3. Mini Daal Mill',
            icon: 'Package',
            bullets: [
              'Promotes direct marketing of pulses.',
              'Supports primary processing of pulses, including cleaning, grading, sorting, splitting, packaging and labeling.',
            ],
          },
        ],
      },
      {
        id: 'nabard-s1-t2',
        title: 'Pattern of Assistance',
        isEnabled: true,
        sortOrder: 2,
        subheading: 'Subsidy Coverage:',
        bullets: [
          'The subsidy is restricted to the construction of sheds and oil expellers operated up to the power of 7.5 HP.',
        ],
      },
      {
        id: 'nabard-s1-t3',
        title: 'Eligible Beneficiaries',
        isEnabled: true,
        sortOrder: 3,
        secondarySections: [
          {
            heading:
              '1. For Creation of Storage Infrastructure (Capacity 50–5000 MTs) and Non-Storage Infrastructure:',
            bullets: [
              'Individuals',
              'Group of Farmers/Growers',
              'Farmer Producer Organizations (FPOs)/Farmer Producer Companies (FPCs) registered under the respective Companies Act, Cooperative Societies Act or Societies Registration Act, with a minimum of 50 farmer members.',
              'Partnership/Proprietary Firms',
              'Companies/Corporations',
              'Non-Government Organizations (NGOs)',
              'Self Help Groups (SHGs)',
              'Cooperatives/Cooperative Marketing Federations',
              'Autonomous Bodies of the Government',
              'Local Bodies/Panchayats',
              'State Agencies, including State Government Departments and autonomous organizations/state-owned corporations such as Agricultural Produce Market Committees, Marketing Boards, State Warehousing Corporations and State Civil Supplies Corporations.',
            ],
          },
          {
            heading:
              '2. For Creation of Storage Infrastructure (Capacity 50–10,000 MTs):',
            bullets: [
              'State Agencies, including State Government Departments and autonomous organizations/state-owned corporations such as Agricultural Produce Market Committees, Marketing Boards, State Warehousing Corporations and State Civil Supplies Corporations.',
            ],
          },
          {
            heading:
              '3. For Development/Upgradation of Farmer-Consumer Markets and Rural Haats/RPMs:',
            bullets: [
              'State Government or State Government Agencies nominated by the State Government for village haats owned/managed by Panchayats.',
              'Agricultural Produce Market Committees (APMCs)/Regulated Market Committees (RMCs).',
              'Farmer Producer Organizations (FPOs)/Farmer Producer Companies (FPCs), registered under the respective Acts with a minimum of 50 farmer members.',
              'State Agencies',
              'Farmers',
              'Individuals',
              'Trustees',
            ],
          },
        ],
        note: 'These beneficiaries are eligible to apply for subsidies and assistance under various schemes to develop and upgrade storage infrastructure, marketing facilities and rural haats to enhance the efficiency of the agricultural supply chain and improve market access for farmers.',
      },
      {
        id: 'nabard-s1-t4',
        title: 'Subsidy Pattern',
        isEnabled: true,
        sortOrder: 4,
        tables: [
          {
            title: 'Subsidy Pattern',
            columns: [
              { label: 'Category', align: 'left' },
              { label: 'Rate of Subsidy (on capital cost)', align: 'right' },
              { label: '50–1000 MT in Rs./MT', align: 'right' },
              { label: 'More than 1000 MT and up to 10,000 (in Rs./MT)', align: 'right' },
              { label: 'Maximum ceiling (Rs. Lakhs)', align: 'right' },
            ],
            rows: [
              {
                cells: [
                  'North Eastern States, Sikkim, UTs of Andaman & Nicobar and Lakshadweep Islands, hilly areas',
                  '33.33%',
                  '1333.20',
                  '1333.20',
                  '133.20',
                ],
              },
              {
                cells: [
                  'In other Areas',
                  'Not specified in source',
                  'Not specified in source',
                  'Not specified in source',
                  'Not specified in source',
                ],
              },
              {
                cells: [
                  'For Registered FPOs, Panchayats, Women, Scheduled Caste (SC)/Scheduled Tribe (ST) entrepreneurs or their cooperatives/Self-help groups',
                  '33.33%',
                  '1166.55',
                  '1000.00',
                  '100.00',
                ],
              },
              {
                cells: [
                  'For all Other categories of beneficiaries',
                  '25%',
                  '875/-',
                  '750/-',
                  '75.00',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'nabard-scheme-2',
    numberLabel: 'Scheme 2',
    title: 'Dairy Entrepreneurship Development Scheme (DEDS)',
    statusLabel: 'Closed/Temporarily Closed',
    shortIntro:
      'Status: Closed/Temporarily Closed. Previously implemented through NABARD to promote modern dairy farms, heifer calf rearing, and self-employment.',
    icon: 'Milk',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 2,
    tabs: [
      {
        id: 'nabard-s2-t1',
        title: 'Eligibility',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'This scheme, implemented through NABARD, aims to promote the establishment of modern dairy farms for clean milk production, encourage heifer calf rearing, bring structural changes in the unorganized sector and generate self-employment opportunities.',
        subheading: 'Eligible beneficiaries:',
        bullets: [
          'Groups of Unorganized and Organized Sectors',
          'Self-Help Groups',
          'Dairy Cooperative Societies',
          'Milk Unions',
          'Milk Federations',
          'Farmers',
          'Individual Entrepreneurs',
          'NGOs',
          'Companies',
          'Pensioners',
        ],
        note: 'An individual can avail assistance for all components under the scheme but only once for each component. Multiple members of a family can be assisted under the scheme, provided they set up separate units with separate infrastructure at different locations, with a minimum distance of 500 meters between the boundaries of two such farms.',
      },
      {
        id: 'nabard-s2-t2',
        title: 'Funding Pattern',
        isEnabled: true,
        sortOrder: 2,
        metrics: [
          {
            label: 'Entrepreneur Contribution (Margin)',
            value: '10%',
            cap: 'Of the outlay (minimum)',
          },
          {
            label: 'Back-Ended Capital Subsidy',
            value: '25% / 33%',
            cap: 'General / SC-ST beneficiaries',
            note: '25% for general category and 33% for SC/ST beneficiaries.',
          },
          {
            label: 'Effective Bank Loan',
            value: 'Min. 40%',
            cap: 'Balance portion of the outlay',
            note: 'The balance portion, with a minimum of 40% of the outlay.',
          },
        ],
        note: 'This funding pattern aims to make the scheme accessible and affordable for a wide range of individuals and organizations, promoting dairy farming as a sustainable and profitable enterprise.',
      },
    ],
  },
];

export const nabardPageTags: string[] = [
  'AMI Scheme For Agricultural Marketing',
  'DEDS Scheme',
];

export const nabardEnquirySection: ServiceEnquirySection = {
  heading: 'NABARD Scheme Subsidy Consultancy Service',
  description:
    'Our service aims to streamline the subsidy application process, ensure compliance with scheme requirements and maximize the benefits for our clients. Reach our desk directly at office@finraja.com.',
  buttonLabel: 'Get NABARD Consultancy',
  buttonUrl: '#service-enquiry',
};
