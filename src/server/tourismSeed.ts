import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const tourismSchemeSections: ServiceSchemeSection[] = [
  // -------------------------------------------------------------------------
  // Section 1: Maharashtra Tourism Policy 2016 — Policy Coverage & Eligible Units
  // -------------------------------------------------------------------------
  {
    id: 'tourism-policy-overview',
    numberLabel: 'Section 1',
    title: 'Maharashtra Tourism Policy 2016',
    shortIntro:
      'Eligible project sectors covered under Maharashtra Tourism Policy 2016 and the complete list of 19 eligible tourism unit categories.',
    icon: 'Compass',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'tourism-s1-t1',
        title: 'Policy Coverage & Eligible Units',
        isEnabled: true,
        sortOrder: 1,
        leadHeading: 'Policy Coverage',
        intro:
          'Maharashtra Tourism Policy 2016 ke under incentives ke liye ye projects cover kiye gaye hain:',
        cards: [
          {
            title: '1. Tourism Projects in the Private Sector',
            icon: 'Building2',
            description:
              'Eligible tourism and hospitality projects developed and operated by private sector enterprises.',
          },
          {
            title: '2. State Public Sector / Joint Sector',
            icon: 'Landmark',
            description:
              'Tourism infrastructure and project initiatives undertaken by State Public Sector or Joint Sector entities.',
          },
          {
            title: '3. Co-operative Sector',
            icon: 'Users',
            description:
              'Tourism projects promoted and operated under the Co-operative Sector framework.',
          },
        ],
        secondarySections: [
          {
            heading: 'Eligible Units',
            body: 'All 19 eligible tourism categories under Maharashtra Tourism Policy 2016:',
            bulletStyle: 'decimal',
            bullets: [
              'Hotels, Heritage Hotels, Resorts and Health Farms.',
              'Health & Wellness Spas.',
              'Units registered under Bed and Breakfast Scheme of MTDC/DoT.',
              'Motels and Wayside Amenities.',
              'Apartment Hotels / Service Apartments.',
              'Water Sports and Amusement Parks.',
              'Arts and Crafts Villages.',
              'Golf Courses.',
              'Camping, Caravanning and Tent Facilities.',
              'Aerial Ropeways.',
              'Exhibition-cum-Convention Centers.',
              'Projects approved by the Classification Committee of the State Government Tourism Department or Government of India.',
              'Development of Hill Stations – Tourism Units.',
              'Adventure Tourism Projects.',
              'Houseboats.',
              'Eco-Tourism Projects.',
              'Museums and Aquariums.',
              'Shacks.',
              'Medical Tourism Units.',
            ],
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Section 2: Classification of Tourism Units in Maharashtra
  // -------------------------------------------------------------------------
  {
    id: 'tourism-classification',
    numberLabel: 'Section 2',
    title: 'Classification of Tourism Units in Maharashtra',
    shortIntro:
      'Fiscal Incentives – Mega Project Classification and Threshold Limits based on Fixed Capital Investment (FCI) and direct employment generated.',
    icon: 'Layers',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 2,
    tabs: [
      {
        id: 'tourism-s2-t1',
        title: 'Mega Project Classification & Threshold Limits',
        isEnabled: true,
        sortOrder: 1,
        leadHeading: 'Fiscal Incentives – Mega Project Classification and Threshold Limits',
        intro:
          'Tourism units receive Mega or Ultra-Mega Project classification based on Fixed Capital Investment (FCI) and direct employment generated.',
        tables: [
          {
            title: 'Mega & Ultra Mega Project Classification Thresholds',
            columns: [
              { label: 'Project Type', align: 'left' },
              { label: 'Zone', align: 'left' },
              { label: 'Fixed Capital Investment (₹ Crore)', align: 'right' },
              { label: 'Direct Employment', align: 'right' },
              { label: 'Investment Period (Months)', align: 'right' },
            ],
            rows: [
              { cells: ['Mega Project Unit', 'A', '100', '300', '60'] },
              { cells: ['Mega Project Unit', 'B', '50', '150', '48'] },
              { cells: ['Mega Project Unit', 'C', '25', '75', '48'] },
              { cells: ['Mega Project Unit', 'STZ/STD', '15', '45', '36'] },
              { cells: ['Ultra Mega Project Unit', 'Entire State', '500', '750', '84'] },
            ],
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Section 3: Fiscal Incentives to Mega / Ultra Mega Projects
  // -------------------------------------------------------------------------
  {
    id: 'tourism-mega-incentives',
    numberLabel: 'Section 3',
    title: 'Fiscal Incentives to Mega / Ultra Mega Projects',
    shortIntro:
      'Zone-wise eligibility periods, tax exemptions, VAT reimbursement conditions, and additional fiscal incentives for Mega and Ultra Mega tourism projects.',
    icon: 'Award',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 3,
    tabs: [
      {
        id: 'tourism-s3-t1',
        title: 'Fiscal Incentives & Conditions',
        isEnabled: true,
        sortOrder: 1,
        tables: [
          {
            title: 'Main Fiscal Incentives Table',
            columns: [
              { label: 'Incentive', align: 'left' },
              { label: 'Zone A', align: 'right' },
              { label: 'Zone B', align: 'right' },
              { label: 'Zone C', align: 'right' },
              { label: 'STZ/STD', align: 'right' },
              { label: 'Ultra Mega', align: 'right' },
            ],
            rows: [
              { cells: ['Eligibility Period (Years)', '10', '10', '15', '15', '20'] },
              { cells: ['VAT Reimbursement', '50%', '75%', '100%', '100%', '100%'] },
              { cells: ['Luxury Tax Exemption', '50%', '75%', '100%', '100%', '100%'] },
              { cells: ['Entertainment Tax Exemption', '50%', '75%', '100%', '100%', '100%'] },
              { cells: ['Electricity Duty Exemption', '50%', '75%', '100%', '100%', '100%'] },
            ],
          },
        ],
        secondarySections: [
          {
            heading: 'VAT Reimbursement Conditions',
            bullets: [
              'Zone A: 50% of VAT on local sales less Input Tax Credit or zero, whichever is higher.',
              'Zone B: 75% of VAT on local sales less Input Tax Credit or zero, whichever is higher.',
              'Zone C, STZ/STD and Ultra Mega: 100% of VAT on local sales less Input Tax Credit or zero, whichever is higher.',
            ],
          },
          {
            heading: 'Additional Fiscal Incentives Table',
            tables: [
              {
                columns: [
                  { label: 'Incentive', align: 'left' },
                  { label: 'Zone A', align: 'right' },
                  { label: 'Zone B', align: 'right' },
                  { label: 'Zone C', align: 'right' },
                  { label: 'STZ/STD', align: 'right' },
                ],
                rows: [
                  { cells: ['Eligibility Period (Years)', '5', '5', '7', '7'] },
                  { cells: ['VAT Reimbursement', '50%', '75%', '100%', '100%'] },
                  { cells: ['Luxury Tax Exemption', '50%', '75%', '100%', '100%'] },
                  { cells: ['Entertainment Tax Exemption', '50%', '75%', '100%', '100%'] },
                  { cells: ['Electricity Duty Exemption', '50%', '75%', '100%', '100%'] },
                  {
                    cells: [
                      'Stamp Duty and Registration Charges Exemption',
                      '50%',
                      '75%',
                      '100%',
                      '100%',
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Section 4: Fiscal Incentives to MSME Units
  // -------------------------------------------------------------------------
  {
    id: 'tourism-msme-incentives',
    numberLabel: 'Section 4',
    title: 'Fiscal Incentives to MSME Units',
    shortIntro:
      'Eligibility periods, tax and duty exemptions, stamp duty relief, and zone-wise VAT reimbursement conditions for eligible MSME tourism units.',
    icon: 'Percent',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 4,
    tabs: [
      {
        id: 'tourism-s4-t1',
        title: 'MSME Fiscal Incentives',
        isEnabled: true,
        sortOrder: 1,
        tables: [
          {
            title: 'Fiscal Incentives to MSME Units',
            columns: [
              { label: 'Incentive', align: 'left' },
              { label: 'Zone A', align: 'right' },
              { label: 'Zone B', align: 'right' },
              { label: 'Zone C', align: 'right' },
              { label: 'STZ/STD', align: 'right' },
            ],
            rows: [
              { cells: ['Eligibility Period (Years)', '5', '5', '7', '7'] },
              { cells: ['VAT Reimbursement', '50%', '75%', '100%', '100%'] },
              { cells: ['Luxury Tax Exemption', '50%', '75%', '100%', '100%'] },
              { cells: ['Entertainment Tax Exemption', '50%', '75%', '100%', '100%'] },
              { cells: ['Electricity Duty Exemption', '50%', '75%', '100%', '100%'] },
              {
                cells: [
                  'Stamp Duty and Registration Charges Exemption',
                  '50%',
                  '75%',
                  '100%',
                  '100%',
                ],
              },
            ],
          },
        ],
        secondarySections: [
          {
            heading: 'VAT Reimbursement Conditions',
            bullets: [
              'Zone A: 50% of VAT on local sales less Input Tax Credit or zero, whichever is higher.',
              'Zone B: 75% of VAT on local sales less Input Tax Credit or zero, whichever is higher.',
              'Zone C and STZ/STD: 100% of VAT on local sales less Input Tax Credit or zero, whichever is higher.',
            ],
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Section 5: Eligible Units – Tourism Categories (11 independent items)
  // -------------------------------------------------------------------------
  {
    id: 'tourism-eligible-categories',
    numberLabel: 'Section 5',
    title: 'Eligible Units – Tourism Categories',
    shortIntro:
      'Independent tourism unit categories recognized for policy eligibility and incentive advisory under Maharashtra Tourism Policy.',
    icon: 'MapPin',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 5,
    tabs: [
      {
        id: 'tourism-s5-t1',
        title: 'Tourism Categories',
        isEnabled: true,
        sortOrder: 1,
        secondarySections: [
          {
            heading: 'Eligible Tourism Categories',
            cards: [
              { title: '1. Hotels', icon: 'Building2' },
              { title: '2. Resort', icon: 'Sun' },
              { title: '3. Health Farm', icon: 'Leaf' },
              { title: '4. Apartment Hotels', icon: 'Store' },
              { title: '5. Water Sports', icon: 'Compass' },
              { title: '6. Arts and Craft Village', icon: 'Sparkles' },
              { title: '7. Water Park', icon: 'Layers' },
              { title: '8. Ropeway', icon: 'Plane' },
              { title: '9. Heritage Hotel', icon: 'Landmark' },
              { title: '10. Amusement Park', icon: 'Award' },
              { title: '11. Motels and Wayside Amenities', icon: 'MapPin' },
            ],
          },
        ],
      },
    ],
  },
];

export const tourismPageTags: string[] = [
  'Maharashtra Tourism Policy 2016',
  'Classification of Tourism Units',
  'Mega / Ultra Mega Fiscal Incentives',
  'MSME Tourism Incentives',
  'Eligible Tourism Categories',
];

export const tourismEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with Maharashtra Tourism Policy Incentives?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for eligibility assessment, Mega/Ultra Mega or MSME classification, DPR preparation, and incentive claim advisory.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
