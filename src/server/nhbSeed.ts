import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const nhbSchemeSections: ServiceSchemeSection[] = [
  // -------------------------------------------------------------------------
  // Scheme 1: Commercial Horticulture Development in Open Field Conditions on Project Mode
  // -------------------------------------------------------------------------
  {
    id: 'nhb-scheme-1',
    numberLabel: 'Scheme 01',
    title: 'Commercial Horticulture Development in Open Field Conditions on Project Mode',
    shortIntro:
      'Integrated commercial horticulture development projects in open field conditions implemented by the National Horticulture Board (NHB) through a project-based approach.',
    icon: 'Sprout',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'nhb-s1-t1',
        title: 'Scheme Details & Financial Assistance',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'The National Horticulture Board (NHB) will implement integrated commercial horticulture development projects in open field conditions through a project-based approach.',
        subheading: 'Eligible project components:',
        bullets: [
          'Planting material.',
          'Plantation.',
          'Irrigation.',
          'Fertigation.',
          'Mechanization.',
          'Precision farming.',
          'Good Agricultural Practices (GAP).',
        ],
        secondarySubheading: 'Eligible Project Area:',
        secondaryBullets: [
          'General areas: More than 2.00 hectares (5 acres).',
          'North Eastern Region: More than 1 acre.',
        ],
        metricsHeading: 'Financial Assistance / Subsidy',
        metrics: [
          {
            label: 'General Areas',
            value: '40%',
            cap: 'Maximum subsidy: ₹30 lakh per project',
            note: 'Subsidy: 40% of total project cost. Maximum subsidy: ₹30 lakh per project. Subsidy Type: Credit-linked, back-ended subsidy.',
          },
          {
            label: 'NE Region, Hilly States and Scheduled Areas',
            value: '50%',
            cap: 'Maximum subsidy: ₹37.50 lakh per project',
            note: 'Subsidy: 50% of total project cost. Maximum subsidy: ₹37.50 lakh per project. Subsidy Type: Credit-linked, back-ended subsidy.',
          },
        ],
        note: 'Subsidy Type: Credit-linked, back-ended subsidy.',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Scheme 2: Commercial Horticulture Development in Protected Cover on Project Mode
  // -------------------------------------------------------------------------
  {
    id: 'nhb-scheme-2',
    numberLabel: 'Scheme 02',
    title: 'Commercial Horticulture Development in Protected Cover on Project Mode',
    shortIntro:
      'NHB support for protected cultivation projects including greenhouses, shade net houses, plastic mulching, plastic tunnels, and anti-bird/hail nets.',
    icon: 'Sun',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 2,
    tabs: [
      {
        id: 'nhb-s2-t1',
        title: 'Scheme Details, Crops & Subsidy',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'NHB supports commercial horticulture development projects under protected cover on a project mode.',
        subheading: 'Eligible project components:',
        bullets: [
          'Planting material.',
          'Plantation.',
          'Irrigation.',
          'Fertigation.',
          'Mechanization.',
        ],
        secondarySubheading: 'Eligible Project Area:',
        secondaryBullets: [
          'General areas: More than 2,500 square metres.',
          'North Eastern Region: More than 1,000 square metres.',
        ],
        cards: [
          {
            title: 'Construction of Greenhouses',
            icon: 'Building2',
          },
          {
            title: 'Shade Net Houses',
            icon: 'Layers',
          },
          {
            title: 'Plastic Mulching',
            icon: 'Leaf',
          },
          {
            title: 'Plastic Tunnels',
            icon: 'Sprout',
          },
          {
            title: 'Anti-bird / Hail Nets',
            icon: 'ShieldCheck',
          },
        ],
        metricsHeading: 'Financial Assistance',
        metrics: [
          {
            label: 'Protected Cover Subsidy',
            value: '50%',
            cap: 'Maximum Subsidy: ₹56 lakh per project',
            note: 'Subsidy: 50% of total project cost. Maximum Subsidy: ₹56 lakh per project. Subsidy Type: Credit-linked, back-ended subsidy.',
          },
        ],
        secondarySections: [
          {
            heading: 'Eligible Crops — Flowers',
            bullets: [
              'Anthurium',
              'Orchids',
              'Rose',
              'Lilium',
              'Chrysanthemum',
              'Carnation',
              'Gerbera',
            ],
          },
          {
            heading: 'Eligible Crops — Vegetables',
            bullets: ['Capsicum', 'Cucumber', 'Tomato'],
          },
          {
            heading: 'Admissible Cost Norms Covered by Subsidy',
            body: 'The subsidy covers admissible cost norms for:',
            bullets: [
              'Greenhouses.',
              'Shade Net Houses.',
              'Plastic Tunnels.',
              'Anti-bird / Hail Nets.',
              'Planting material.',
            ],
          },
        ],
        note: 'Subsidy Type: Credit-linked, back-ended subsidy.',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Scheme 3: Integrated Post Harvest Management Projects
  // -------------------------------------------------------------------------
  {
    id: 'nhb-scheme-3',
    numberLabel: 'Scheme 03',
    title: 'Integrated Post Harvest Management Projects',
    shortIntro:
      'Support for Integrated Post Harvest Management (PHM) projects as well as component mode and standalone PHM infrastructure.',
    icon: 'Package',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 3,
    tabs: [
      {
        id: 'nhb-s3-t1',
        title: 'Scheme Details & Financial Assistance',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'The National Horticulture Board supports Integrated Post Harvest Management (PHM) projects.',
        subheading: 'Eligible project components:',
        bullets: [
          'Pack Houses.',
          'Ripening Chambers.',
          'Reefer Vans.',
          'Retail Outlets.',
          'Pre-cooling Units.',
          'Primary Processing.',
        ],
        metricsHeading: 'Financial Assistance',
        metrics: [
          {
            label: 'General Areas',
            value: '35%',
            cap: 'Maximum subsidy: ₹50.75 lakh',
            note: 'Subsidy: 35% of total project cost. Maximum subsidy: ₹50.75 lakh.',
          },
          {
            label: 'NE / Hilly / Scheduled Areas',
            value: '50%',
            cap: 'Maximum subsidy: ₹72.50 lakh',
            note: 'Subsidy: 50% of total project cost. Maximum subsidy: ₹72.50 lakh.',
          },
        ],
        secondarySections: [
          {
            heading: 'Eligible Crops for Primary Processing',
            bulletStyle: 'decimal',
            bullets: [
              'Fruits',
              'Vegetables',
              'Flowers',
              'Aromatic Plants',
              'Cashew',
            ],
          },
        ],
        note: 'NHB also supports projects in component mode and standalone projects of PHM components.',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Scheme 4: Capital Investment Subsidy Scheme for Cold Storage
  // -------------------------------------------------------------------------
  {
    id: 'nhb-scheme-4',
    numberLabel: 'Scheme 04',
    title:
      'Capital Investment Subsidy Scheme for Construction / Expansion / Modernization of Cold Storage and Storage for Horticulture Produce',
    shortIntro:
      'Capital investment subsidy for energy-efficient Multi-Chamber Cold Storage units and Controlled Atmosphere (CA) Stores for horticulture produce.',
    icon: 'Snowflake',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 4,
    tabs: [
      {
        id: 'nhb-s4-t1',
        title: 'Scheme Details & Subsidy Rate',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'Assistance for setting up new Cold Storage infrastructure will be available only to Multi-Chamber Cold Storage units featuring energy-efficient technologies.',
        subheading: 'Eligible Features',
        bullets: [
          'Thermal insulation.',
          'Humidity control.',
          'Advanced cooling systems.',
          'Automation.',
        ],
        secondarySubheading: 'Eligible Storage Capacity',
        secondaryBullets: [
          'General areas: Above 5,000 MT up to 10,000 MT.',
          'North Eastern States: Projects with capacity of 1,000 MT or above are also eligible.',
        ],
        metricsHeading: 'Subsidy Rate',
        metrics: [
          {
            label: 'General Areas',
            value: '35%',
            cap: '35% of capital cost',
            note: 'Subsidy: 35% of capital cost.',
          },
          {
            label: 'NE / Hilly / Scheduled Areas',
            value: '50%',
            cap: '50% of capital cost',
            note: 'Subsidy: 50% of capital cost.',
          },
        ],
        secondarySections: [
          {
            heading: 'Technical Standards & Scrutiny',
            bullets: [
              'These units must meet specifications and standards approved by the Ministry.',
              'All projects will undergo technical scrutiny by NHB-empanelled technical appraisal agencies.',
            ],
          },
          {
            heading: 'Controlled Atmosphere (CA) Stores',
            body: 'Assistance is available for projects related to temperate fruit crops located in production areas where relevant protocols are available.',
          },
        ],
        note: 'Storage Capacity Calculation: For subsidy calculation, 3.4 cubic metres (120 cubic feet) of chamber volume is considered equivalent to 1 MT storage capacity.',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Scheme 5: Technology Development and Transfer Scheme
  // -------------------------------------------------------------------------
  {
    id: 'nhb-scheme-5',
    numberLabel: 'Scheme 05',
    title: 'Technology Development and Transfer Scheme',
    shortIntro:
      'Ten individual activities covering nurseries, technology acquisition, demonstration machinery, transport solutions, horti-fairs, exposure visits, seminars, and nursery accreditation.',
    icon: 'Microscope',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 5,
    tabs: [
      {
        id: 'nhb-s5-t1',
        title: '10 Activities & Summary of Assistance',
        isEnabled: true,
        sortOrder: 1,
        secondarySections: [
          {
            heading: '1. Setting up of Block / Mother Plant and Root Stock Nursery',
            bullets: [
              'Area: Above 4 hectares.',
              'Project-based assistance.',
              '100% assistance only through Government agencies / Public Sector.',
              '₹100 lakh per hectare for effective nursery area, including virus indexing, tissue culture lab, etc.',
            ],
          },
          {
            heading: '2. Acquisition of Technologies',
            bullets: [
              'Includes import of planting material from other countries for evaluation and mass multiplication.',
              'Purpose: Increase production and productivity of horticulture crops.',
              'Assistance: ₹50 lakh per project.',
              '100% assistance through Government agencies / PSUs only.',
            ],
          },
          {
            heading:
              '3. Import / Procurement of Machines and Tools for Horticulture for Demonstration Purpose',
            bullets: [
              'Assistance: ₹50 lakh per machine.',
              '100% of total cost.',
              'Only through Government agencies / Public Sector.',
            ],
          },
          {
            heading: '4. Development and Transfer of Technology',
            body: 'Included as an official scheme component under the Technology Development and Transfer Scheme.',
          },
          {
            heading: '5. Long Distance Transport Solution',
            bullets: ['Project-based assistance.', 'Up to ₹2,000 lakh.'],
          },
          {
            heading: '6. Product Promotion and Market Development Services – Horti-fairs',
            bullets: ['Assistance: ₹25 lakh.', '100% of cost by Central Nodal Agency.'],
          },
          {
            heading: '7. Exposure Visit of Farmers (Outside State)',
            bullets: [
              'Project-based assistance as per actual cost.',
              '100% of the cost.',
            ],
          },
          {
            heading: '8. Visit Abroad for Government Officers',
            bullets: [
              '₹6 lakh per participant.',
              '100% of air / rail travel and course fee.',
            ],
          },
          {
            heading:
              '9. Organization / Participation in Seminars / Symposia / Workshops for Development of Horticulture',
            tables: [
              {
                title: 'Financial assistance for events:',
                columns: [
                  { label: 'Event Type', align: 'left' },
                  { label: 'Maximum Assistance', align: 'right' },
                ],
                rows: [
                  { cells: ['International (3–5 days)', '₹10 lakh'] },
                  { cells: ['National', '₹5 lakh'] },
                  { cells: ['State Level', '₹3 lakh'] },
                  { cells: ['District Level', '₹0.50 lakh'] },
                ],
              },
              {
                title: 'Short Duration Seminars (1–2 days):',
                columns: [
                  { label: 'Event Type', align: 'left' },
                  { label: 'Assistance', align: 'right' },
                ],
                rows: [
                  { cells: ['State Level', '₹1 lakh per event'] },
                  { cells: ['National Level', '₹2 lakh per event'] },
                  { cells: ['International (within India)', '₹3 lakh per event'] },
                ],
              },
            ],
          },
          {
            heading: '10. Accreditation and Rating of Fruit Plant Nurseries',
            bullets: [
              'Assistance: ₹1 lakh per nursery.',
              'By Central Nodal Agency (NHB).',
            ],
          },
          {
            heading: 'Additional Summary of Assistance',
            tables: [
              {
                columns: [
                  { label: 'Component', align: 'left' },
                  { label: 'Assistance', align: 'right' },
                ],
                rows: [
                  {
                    cells: ['Block / Mother Plant and Root Stock Nursery', '₹100 lakh/ha'],
                  },
                  {
                    cells: ['Acquisition of Technologies', '₹50 lakh/project'],
                  },
                  {
                    cells: ['Import / Procurement of Machines and Tools', '₹50 lakh/machine'],
                  },
                  {
                    cells: ['Long Distance Transport Solution', '₹2,000 lakh'],
                  },
                  {
                    cells: ['Product Promotion and Market Development', '₹25 lakh'],
                  },
                  {
                    cells: ['Visit Abroad for Government Officers', '₹6 lakh/participant'],
                  },
                  {
                    cells: ['Nursery Accreditation and Rating', '₹1 lakh/nursery'],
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
  // Scheme 6: Market Information Service for Horticulture Crops
  // -------------------------------------------------------------------------
  {
    id: 'nhb-scheme-6',
    numberLabel: 'Scheme 06',
    title: 'Market Information Service for Horticulture Crops',
    shortIntro:
      'Seven activities covering price information generation, market analysis, communication networks, farmers’ advisory, databases, dissemination, and IT technology sharing.',
    icon: 'BarChart3',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 6,
    tabs: [
      {
        id: 'nhb-s6-t1',
        title: '7 Activities & Financial Assistance',
        isEnabled: true,
        sortOrder: 1,
        metricsHeading: 'Financial Assistance',
        metrics: [
          {
            label: 'Financial Assistance',
            value: 'Actual Cost',
            cap: 'Project-based assistance',
            note: 'Project-based assistance according to the actual cost of the project.',
          },
        ],
        secondarySections: [
          {
            heading: '1. Information Generation on Wholesale and Retail Prices',
            bullets: [
              'Collect wholesale prices, arrivals and trends for important fruits, vegetables and flowers across various markets.',
              'Increase the number of selected markets for retail price data collection.',
            ],
          },
          {
            heading: '2. Market Analysis',
            bullets: [
              'Analyse trends of arrivals and prices.',
              'Analyse related factors for selected fruits and vegetables.',
              'Monitor stock in storage and crop status.',
              'Generate Market Intelligence Reports.',
            ],
          },
          {
            heading: '3. Nationwide Communication Network',
            bullets: [
              'Establish a communication network for speedy collection and dissemination of market information.',
              'Ensure efficient and timely utilisation of collected data.',
            ],
          },
          {
            heading: "4. Farmers' Advisory",
            bullets: [
              'Prepare advisory reports for farmers using collected statistics.',
              'Issue advisories to help farmers optimise returns.',
            ],
          },
          {
            heading: '5. Horticulture Database Collection and Strengthening',
            bullets: [
              'Collect and compile horticulture data.',
              'Strengthen the existing Crop Estimation Survey – Fruits & Vegetables (CES-F&V) system.',
            ],
          },
          {
            heading: '6. Information Dissemination',
            body: 'Disseminate information through:',
            bullets: [
              'Publicity.',
              'Advertisements.',
              'Films.',
              'Printed literature.',
            ],
          },
          {
            heading: '7. Technology Development and Sharing',
            bullets: [
              'Develop technology packages in electronic form.',
              'Share packages through Information Technology (IT) platforms.',
            ],
          },
        ],
      },
    ],
  },
];

export const nhbPageTags: string[] = [
  'Commercial Horticulture Development in open field conditions on project mode',
  'Commercial Horticulture Development in protected cover on project mode',
  'Integrated Post Harvest Management projects',
  'Capital Investment subsidy scheme for construction / expansion / modernization of cold storage and storage for Horticulture Produce',
  'Technology Development and Transfer Scheme',
  'Market Information Service for Horticulture Crops',
];

export const nhbEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with Commercial Horticulture Development (NHB)?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for open-field, protected cover, PHM, cold storage, and NHB subsidy advisory.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
