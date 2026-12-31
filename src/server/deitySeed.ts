import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const deitySchemeSections: ServiceSchemeSection[] = [
  {
    id: 'deity-scheme-1',
    numberLabel: 'Scheme 1',
    title: 'For setting up of Semiconductor Fabs in India',
    shortIntro:
      'Fiscal support norms for setting up Semiconductor Fabs, including eligible capital expenditure on facilities, R&D, and Transfer of Technology (ToT) agreements.',
    icon: 'Layers',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'deity-s1-t1',
        title: 'Activity and Area Norms',
        isEnabled: true,
        sortOrder: 1,
        cards: [
          {
            title:
              'A. Capital Expenditure / Investment incurred on Building, Plant, Machinery, Clean Rooms, Equipment and Associated Utilities',
            icon: 'Building2',
            description: 'This includes expenditure on:',
            bullets: [
              'Building, plant and machinery.',
              'Clean rooms and equipment.',
              'Associated utilities.',
              'Used, second-hand or refurbished equipment.',
              'Tools, dies, moulds, jigs and fixtures.',
              'Parts, accessories, components and spares.',
            ],
          },
          {
            title:
              'B. Capital Expenditure / Investment incurred on Research and Development (R&D)',
            icon: 'Microscope',
            description:
              'This includes expenditure on in-house and captive R&D, such as:',
            bullets: [
              'Test and measuring instruments.',
              'Purchase of design tools.',
              'Software costs and licence fees.',
              'Technology expenditure.',
              'IPR, patents and copyrights for R&D purposes.',
            ],
          },
          {
            title:
              'C. Capital Expenditure / Investment related to Transfer of Technology (ToT) Agreements',
            icon: 'Handshake',
            description:
              'This includes the cost of technology purchased for manufacturing goods covered under the scheme.',
            bullets: [
              'Any cost associated with ToT or licensing of the process between JV partners will not be considered as part of ToT cost.',
            ],
          },
        ],
      },
      {
        id: 'deity-s1-t2',
        title: 'Eligibility for Fiscal Support',
        isEnabled: true,
        sortOrder: 2,
        subheading: 'The scheme is applicable to:',
        bullets: [
          'Investments in new units.',
          'Expansion of capacity.',
          'Modernisation of existing units.',
          'Diversification of existing units.',
        ],
        note: 'The minimum investment thresholds are the same for new units and existing units undertaking expansion, modernisation or diversification.',
      },
    ],
  },
  {
    id: 'deity-scheme-2',
    numberLabel: 'Scheme 2',
    title:
      'The Operation of Production Linked Incentive Scheme - 2.0 for IT Hardware',
    shortIntro:
      'Six-year eligibility threshold criteria, eligible investments, and incremental sales rules for Global, Hybrid, and Domestic IT Hardware applicants.',
    icon: 'Zap',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 2,
    tabs: [
      {
        id: 'deity-s2-t1',
        title: 'Eligibility Threshold Criteria',
        isEnabled: true,
        sortOrder: 1,
        secondarySections: [
          {
            heading: 'A. Global Companies',
            body: 'Eligible products:',
            bullets: [
              'Laptops (invoice value of INR 30,000 and above).',
              'Tablets (invoice value of INR 15,000 and above).',
              'All-in-One PCs.',
              'Servers.',
              'Ultra Small Form Factor (USFF).',
            ],
            tables: [
              {
                title: 'Incremental Investment',
                caption: 'Minimum incremental investment: INR 500 Crore over 6 years, cumulative minimum.',
                columns: [
                  { label: 'Year', align: 'left' },
                  { label: 'Incremental Investment', align: 'right' },
                ],
                rows: [
                  { cells: ['Year 1', 'INR 50 Crore'] },
                  { cells: ['Year 2', 'INR 150 Crore'] },
                  { cells: ['Year 3', 'INR 250 Crore'] },
                  { cells: ['Year 4', 'INR 350 Crore'] },
                  { cells: ['Year 5', 'INR 450 Crore'] },
                  { cells: ['Year 6', 'INR 500 Crore'], isTotal: true },
                ],
              },
              {
                title: 'Incremental Sales of Manufactured Goods over Base Year',
                columns: [
                  { label: 'Year', align: 'left' },
                  { label: 'Incremental Sales', align: 'right' },
                ],
                rows: [
                  { cells: ['Year 1', 'INR 1,000 Crore'] },
                  { cells: ['Year 2', 'INR 2,500 Crore'] },
                  { cells: ['Year 3', 'INR 5,000 Crore'] },
                  { cells: ['Year 4', 'INR 10,000 Crore'] },
                  { cells: ['Year 5', 'INR 12,000 Crore'] },
                  { cells: ['Year 6', 'INR 15,000 Crore'], isTotal: true },
                ],
              },
            ],
          },
          {
            heading: 'B. Hybrid (Global/Domestic) Companies',
            body: 'Eligible products:',
            bullets: [
              'Laptops (invoice value of INR 30,000 and above).',
              'Tablets (invoice value of INR 15,000 and above).',
              'All-in-One PCs.',
              'Servers.',
              'Ultra Small Form Factor (USFF).',
            ],
            tables: [
              {
                title: 'Incremental Investment',
                caption: 'Minimum incremental investment: INR 250 Crore over 6 years, cumulative minimum.',
                columns: [
                  { label: 'Year', align: 'left' },
                  { label: 'Incremental Investment', align: 'right' },
                ],
                rows: [
                  { cells: ['Year 1', 'INR 25 Crore'] },
                  { cells: ['Year 2', 'INR 75 Crore'] },
                  { cells: ['Year 3', 'INR 125 Crore'] },
                  { cells: ['Year 4', 'INR 175 Crore'] },
                  { cells: ['Year 5', 'INR 225 Crore'] },
                  { cells: ['Year 6', 'INR 250 Crore'], isTotal: true },
                ],
              },
              {
                title: 'Incremental Sales of Manufactured Goods over Base Year',
                columns: [
                  { label: 'Year', align: 'left' },
                  { label: 'Incremental Sales', align: 'right' },
                ],
                rows: [
                  { cells: ['Year 1', 'INR 500 Crore'] },
                  { cells: ['Year 2', 'INR 1,250 Crore'] },
                  { cells: ['Year 3', 'INR 2,500 Crore'] },
                  { cells: ['Year 4', 'INR 5,000 Crore'] },
                  { cells: ['Year 5', 'INR 6,000 Crore'] },
                  { cells: ['Year 6', 'INR 7,500 Crore'], isTotal: true },
                ],
              },
            ],
          },
          {
            heading: 'C. Domestic Companies',
            body: 'Eligible products:',
            bullets: [
              'Laptops.',
              'Tablets.',
              'All-in-One PCs.',
              'Servers.',
              'Ultra Small Form Factor (USFF).',
            ],
            tables: [
              {
                title: 'Incremental Investment',
                caption: 'Minimum incremental investment: INR 20 Crore over 6 years, cumulative minimum.',
                columns: [
                  { label: 'Year', align: 'left' },
                  { label: 'Incremental Investment', align: 'right' },
                ],
                rows: [
                  { cells: ['Year 1', 'INR 4 Crore'] },
                  { cells: ['Year 2', 'INR 8 Crore'] },
                  { cells: ['Year 3', 'INR 12 Crore'] },
                  { cells: ['Year 4', 'INR 15 Crore'] },
                  { cells: ['Year 5', 'INR 18 Crore'] },
                  { cells: ['Year 6', 'INR 20 Crore'], isTotal: true },
                ],
              },
              {
                title: 'Incremental Sales of Manufactured Goods over Base Year',
                columns: [
                  { label: 'Year', align: 'left' },
                  { label: 'Incremental Sales', align: 'right' },
                ],
                rows: [
                  { cells: ['Year 1', 'INR 50 Crore'] },
                  { cells: ['Year 2', 'INR 100 Crore'] },
                  { cells: ['Year 3', 'INR 200 Crore'] },
                  { cells: ['Year 4', 'INR 300 Crore'] },
                  { cells: ['Year 5', 'INR 400 Crore'] },
                  { cells: ['Year 6', 'INR 500 Crore'], isTotal: true },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'deity-s2-t2',
        title: 'Investment',
        isEnabled: true,
        sortOrder: 2,
        subheading: 'The following expenditures are included:',
        bulletStyle: 'decimal',
        bullets: [
          'Expenditure incurred on Plant, Machinery, Equipment and Associated Utilities.',
          'Expenditure incurred on Research and Development (R&D).',
          'Expenditure related to Transfer of Technology (ToT) Agreements.',
          'Expenditure incurred on Land and Building.',
        ],
      },
      {
        id: 'deity-s2-t3',
        title: 'Incremental Sales',
        isEnabled: true,
        sortOrder: 3,
        intro:
          'For determining the eligibility of an applicant with respect to Net Incremental Sales for any year, the net sales of Target Segment goods manufactured in India for that year over the Base Year shall be considered, irrespective of Invoice Value.',
      },
    ],
  },
  {
    id: 'deity-scheme-3',
    numberLabel: 'Scheme 3',
    title: 'Production Linked Incentive Scheme (PLI) for IT Hardware',
    shortIntro:
      'Qualification thresholds, eligible investment heads, proposed incentive rates, and four-year targets for IT Hardware and Domestic Companies.',
    icon: 'BarChart3',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 3,
    tabs: [
      {
        id: 'deity-s3-t1',
        title: 'Qualification and Eligibility',
        isEnabled: true,
        sortOrder: 1,
        cards: [
          {
            title: 'A. IT Hardware Companies',
            icon: 'Globe',
            description:
              'Consolidated Global Manufacturing Revenue of the applicant, including its Group Companies, in the base year should be:',
            bullets: [
              'Greater than INR 5,000 Crore for the target segment; or',
              'Greater than INR 10,000 Crore for electronics hardware products, sub-assemblies or components.',
            ],
          },
          {
            title: 'B. Domestic Companies',
            icon: 'Building2',
            description:
              'Consolidated Global Manufacturing Revenue of the applicant, including its Group Companies, in the base year should be:',
            bullets: [
              'Greater than INR 10 Crore for the target segment; or',
              'Greater than INR 20 Crore for electronics hardware products, sub-assemblies or components.',
            ],
          },
        ],
      },
      {
        id: 'deity-s3-t2',
        title: 'Investment',
        isEnabled: true,
        sortOrder: 2,
        subheading: 'The following expenditures are included:',
        bulletStyle: 'decimal',
        bullets: [
          'Expenditure incurred on Plant, Machinery, Equipment and Associated Utilities.',
          'Expenditure incurred on Research and Development (R&D).',
          'Expenditure related to Transfer of Technology (ToT) Agreements.',
          'Expenditure incurred on Land and Building.',
        ],
      },
      {
        id: 'deity-s3-t3',
        title: 'Eligibility Threshold Criteria',
        isEnabled: true,
        sortOrder: 3,
        secondarySections: [
          {
            heading: 'A. IT Hardware Companies',
            body: 'Eligible products:',
            bullets: [
              'Laptops (invoice value of INR 30,000 and above).',
              'Tablets (invoice value of INR 15,000 and above).',
              'All-in-One PCs.',
              'Servers.',
            ],
            tables: [
              {
                title: 'Proposed Incentive Rate',
                caption:
                  'Shared incentive-rate schedule displayed across both IT Hardware Companies and Domestic Companies in the original notification.',
                columns: [
                  { label: 'Year', align: 'left' },
                  { label: 'Incentive Rate', align: 'right' },
                ],
                rows: [
                  { cells: ['Year 1', '4%'] },
                  { cells: ['Year 2', '3%'] },
                  { cells: ['Year 3', '2%'] },
                  { cells: ['Year 4', '2% / 1%'] },
                ],
              },
              {
                title: 'Incremental Investment after 31.03.2021',
                caption: 'Minimum cumulative investment: INR 500 Crore over 4 years.',
                columns: [
                  { label: 'Year', align: 'left' },
                  { label: 'Incremental Investment', align: 'right' },
                ],
                rows: [
                  { cells: ['Year 1', 'INR 50 Crore'] },
                  { cells: ['Year 2', 'INR 150 Crore'] },
                  { cells: ['Year 3', 'INR 300 Crore'] },
                  { cells: ['Year 4', 'INR 500 Crore'], isTotal: true },
                ],
              },
              {
                title: 'Incremental Sales of Manufactured Goods over Base Year',
                columns: [
                  { label: 'Year', align: 'left' },
                  { label: 'Incremental Sales', align: 'right' },
                ],
                rows: [
                  { cells: ['Year 1', 'INR 1,000 Crore'] },
                  { cells: ['Year 2', 'INR 2,500 Crore'] },
                  { cells: ['Year 3', 'INR 5,000 Crore'] },
                  { cells: ['Year 4', 'INR 10,000 Crore'], isTotal: true },
                ],
              },
            ],
          },
          {
            heading: 'B. Domestic Companies',
            body: 'Eligible products:',
            bullets: [
              'Laptops.',
              'Tablets.',
              'All-in-One PCs.',
              'Servers.',
            ],
            tables: [
              {
                title: 'Incremental Investment after 31.03.2021',
                caption: 'Minimum cumulative investment: INR 20 Crore over 4 years.',
                columns: [
                  { label: 'Year', align: 'left' },
                  { label: 'Incremental Investment', align: 'right' },
                ],
                rows: [
                  { cells: ['Year 1', 'INR 4 Crore'] },
                  { cells: ['Year 2', 'INR 8 Crore'] },
                  { cells: ['Year 3', 'INR 14 Crore'] },
                  { cells: ['Year 4', 'INR 20 Crore'], isTotal: true },
                ],
              },
              {
                title: 'Incremental Sales of Manufactured Goods over Base Year',
                columns: [
                  { label: 'Year', align: 'left' },
                  { label: 'Incremental Sales', align: 'right' },
                ],
                rows: [
                  { cells: ['Year 1', 'INR 50 Crore'] },
                  { cells: ['Year 2', 'INR 100 Crore'] },
                  { cells: ['Year 3', 'INR 200 Crore'] },
                  { cells: ['Year 4', 'INR 300 Crore'], isTotal: true },
                ],
              },
            ],
          },
        ],
        note: 'Important: The original webpage displays the incentive-rate cell as a shared cell for both categories (Year 1: 4%, Year 2: 3%, Year 3: 2%, Year 4: 2% / 1%). No separate incentive rate is specified for Domestic Companies.',
      },
    ],
  },
  {
    id: 'deity-scheme-4',
    numberLabel: 'Scheme 4',
    title: 'Electronic Manufacturing Clusters (EMC)',
    shortIntro:
      'Support for developing world-class infrastructure to attract investments in the Electronics Systems Design and Manufacturing (ESDM) sector.',
    icon: 'Factory',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 4,
    tabs: [
      {
        id: 'deity-s4-t1',
        title: 'Activity and Area Norms',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'This scheme aims to provide support for the development of world-class infrastructure to attract investments in the Electronics Systems Design and Manufacturing (ESDM) sector.',
      },
      {
        id: 'deity-s4-t2',
        title: 'Financial Assistances',
        isEnabled: true,
        sortOrder: 2,
        metricsHeading: 'Financial Assistance Limits',
        metrics: [
          {
            label: 'A. Greenfield EMC',
            value: '50%',
            cap: 'Max Rs. 50 Crore for every 100 acres of land',
            note: 'Financial assistance: 50% of the project cost. Maximum assistance: Rs. 50 Crore for every 100 acres of land.',
          },
          {
            label: 'B. Brownfield EMC',
            value: '75%',
            cap: 'Max Rs. 50 Crore per project',
            note: 'Financial assistance: 75% of the project cost. Maximum assistance: Rs. 50 Crore per project.',
          },
        ],
      },
    ],
  },
];

export const deityPageTags: string[] = [
  'For setting up of Semiconductor Fabs in India',
  'PLI 2.0 for IT Hardware',
  'PLI for IT Hardware',
  'EMC Scheme',
];

export const deityTagLinks: Record<string, string> = {
  'For setting up of Semiconductor Fabs in India': '#deity-scheme-1',
  'PLI 2.0 for IT Hardware': '#deity-scheme-2',
  'PLI for IT Hardware': '#deity-scheme-3',
  'EMC Scheme': '#deity-scheme-4',
};

export const deityEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with Electronics & IT (DeitY) Subsidy Schemes?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for Semiconductor Fabs, PLI 2.0 for IT Hardware, PLI for IT Hardware, and EMC Scheme advisory.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
