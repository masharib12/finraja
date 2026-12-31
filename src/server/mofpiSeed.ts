import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const mofpiSchemeSections: ServiceSchemeSection[] = [
  // -------------------------------------------------------------------------
  // Scheme 1: Mega Food Park Scheme of MOFPI
  // -------------------------------------------------------------------------
  {
    id: 'mofpi-scheme-1',
    numberLabel: 'Scheme 01',
    title: 'Mega Food Park Scheme of MOFPI',
    shortIntro:
      'Modern food processing infrastructure combining farm-level Minimal Food Processing Centers and central Distribution Hub facilities.',
    icon: 'Factory',
    image: '',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'mofpi-s1-t1',
        title: 'Project Components',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'The Mega Food Park Scheme aims to establish Minimal Food Processing Centers at the farm level, equipped with facilities for:',
        subheading: 'Minimal Food Processing Centers (Farm Level)',
        bullets: [
          'Weighing',
          'Sorting',
          'Grading',
          'Waxing',
          'Packing',
          'Pre-cooling',
          'Control Atmosphere (CA) / Modified Atmosphere (MA)',
          'Cold storage',
          'Normal storage',
          'Individual Quick Freezing (IQF)',
          'Mobile pre-cooling vans and reefer trucks',
        ],
        secondarySubheading: 'Distribution Hub Facilities:',
        secondaryBullets: [
          'Multi-product and multi-CA/MA chambers',
          'Cold storage',
          'Variable Humidity Chambers',
          'Packing facilities',
          'Cleaning in Process (CIP)',
          'Fog treatment',
          'IQF and blast freezing',
          'Irradiation facilities',
        ],
      },
      {
        id: 'mofpi-s1-t2',
        title: 'Financial Assistance',
        isEnabled: true,
        sortOrder: 2,
        intro: 'Grant-in-aid support provided under the Mega Food Park Scheme of MOFPI:',
        metrics: [
          {
            label: 'General Areas',
            value: '50%',
            cap: 'Maximum Rs. 50 crore per project',
            note: '50% of the eligible project cost, up to a maximum of Rs. 50 crore per project.',
          },
          {
            label: 'Difficult and Hilly Areas',
            value: '75%',
            cap: 'Maximum Rs. 50 crore per project',
            note: '75% of the eligible project cost, up to a maximum of Rs. 50 crore per project.',
          },
        ],
      },
      {
        id: 'mofpi-s1-t3',
        title: 'Release of Grant',
        isEnabled: true,
        sortOrder: 3,
        intro: 'The grant-in-aid under the scheme is released in four installments:',
        steps: [
          {
            stepLabel: 'Installment 1',
            percent: 30,
            title: 'First Installment',
            description: '30% of the total project cost.',
          },
          {
            stepLabel: 'Installment 2',
            percent: 30,
            title: 'Second Installment',
            description: '30% of the total project cost.',
          },
          {
            stepLabel: 'Installment 3',
            percent: 20,
            title: 'Third Installment',
            description: '20% of the total project cost.',
          },
          {
            stepLabel: 'Installment 4',
            percent: 20,
            title: 'Final Installment',
            description: '20% of the total project cost.',
          },
        ],
      },
      {
        id: 'mofpi-s1-t4',
        title: 'Credit-Linked Back-Ended Subsidy',
        isEnabled: true,
        sortOrder: 4,
        intro: 'Credit-linked back-ended subsidy limits applicable under the scheme:',
        metrics: [
          {
            label: 'General Areas',
            value: '40%',
            cap: 'Limited to Rs. 30.00 lakh per project',
            note: '40% of the total project cost, limited to Rs. 30.00 lakh per project.',
          },
          {
            label: 'NE Region, Hilly States, and Scheduled Areas',
            value: '50%',
            cap: 'Limited to Rs. 37.50 lakh per project',
            note: '50% of the total project cost, limited to Rs. 37.50 lakh per project.',
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Scheme 2: Creation/Expansion of Food Processing/Preservation Capacities (Unit Scheme)
  // -------------------------------------------------------------------------
  {
    id: 'mofpi-scheme-2',
    numberLabel: 'Scheme 02',
    title: 'Creation/Expansion of Food Processing/Preservation Capacities (Unit Scheme)',
    shortIntro:
      'Financial assistance for setting up new food processing units or expanding and modernizing existing processing and preservation capacities.',
    icon: 'Layers',
    image: '',
    isEnabled: true,
    sortOrder: 2,
    tabs: [
      {
        id: 'mofpi-s2-t1',
        title: 'Project Components',
        isEnabled: true,
        sortOrder: 1,
        intro: 'The eligible project components for the grant include:',
        bullets: [
          'Cost of plant and machinery',
          'Technical civil work',
          'Cost of essential utilities for the plant, such as:',
        ],
        secondarySubheading: 'Essential Plant Utilities (Capped at 25%)',
        secondaryBullets: [
          'Water pipeline',
          'DG set',
          'Boiler',
          'Solid waste treatment plant',
          'Effluent Treatment Plant (ETP)',
        ],
        note: 'These utility costs are considered part of the eligible project cost but are restricted to a maximum of 25% of the total project cost.',
      },
      {
        id: 'mofpi-s2-t2',
        title: 'Pattern of Assistance',
        isEnabled: true,
        sortOrder: 2,
        intro: 'Pattern of financial assistance under the Unit Scheme:',
        metrics: [
          {
            label: 'General Areas',
            value: '35%',
            cap: 'Maximum Rs. 5.00 crore per project',
            note: '35% of the eligible project cost, up to a maximum of Rs. 5.00 crore per project.',
          },
          {
            label: 'North East States and Difficult Areas',
            value: '50%',
            cap: 'Maximum Rs. 5.00 crore per project',
            note: '50% of the eligible project cost, up to a maximum of Rs. 5.00 crore per project.',
          },
        ],
      },
      {
        id: 'mofpi-s2-t3',
        title: 'Release of Grant',
        isEnabled: true,
        sortOrder: 3,
        intro: 'The grant is released in two installments:',
        steps: [
          {
            stepLabel: 'Installment 1',
            percent: 50,
            title: 'First Installment',
            description: '50% of the grant.',
          },
          {
            stepLabel: 'Installment 2',
            percent: 50,
            title: 'Second Installment',
            description: '50% of the grant.',
          },
        ],
      },
      {
        id: 'mofpi-s2-t4',
        title: 'Eligible Project Cost',
        isEnabled: true,
        sortOrder: 4,
        intro: 'The eligible project cost includes:',
        bullets: [
          'Cost of plant and machinery.',
          'Technical civil work, including applicable taxes (excluding ineligible items).',
        ],
        secondarySubheading: 'Included Utilities (Max 25% of Total Project Cost)',
        secondaryBullets: [
          'Water pipeline',
          'DG set',
          'Transformer',
          'Solar panels',
          'Boiler',
          'Solid waste treatment plant',
          'ETP',
        ],
        note: 'Utilities such as water pipeline, DG set, transformer, solar panels, boiler, solid waste treatment plant, and ETP are included under the eligible project cost, subject to the restriction that these costs do not exceed 25% of the total project cost.',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Scheme 3: Creation of Infrastructure for Agro-Processing Clusters
  // -------------------------------------------------------------------------
  {
    id: 'mofpi-scheme-3',
    numberLabel: 'Scheme 03',
    title: 'Creation of Infrastructure for Agro-Processing Clusters',
    shortIntro:
      'Cluster-based modern infrastructure combining core utilities and shared processing facilities for food enterprises.',
    icon: 'Warehouse',
    image: '',
    isEnabled: true,
    sortOrder: 3,
    tabs: [
      {
        id: 'mofpi-s3-t1',
        title: 'Objective',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'To create modern infrastructure for food processing units based on a cluster approach.',
      },
      {
        id: 'mofpi-s3-t2',
        title: 'Key Components',
        isEnabled: true,
        sortOrder: 2,
        intro: 'Core infrastructure and shared facility components covered under the cluster scheme:',
        cards: [
          {
            title: 'Basic Infrastructure',
            icon: 'Building2',
            description: 'Basic infrastructure such as roads, water supply, and drainage.',
            bullets: ['Roads', 'Water supply', 'Drainage'],
          },
          {
            title: 'Common Facilities',
            icon: 'Boxes',
            description:
              'Common facilities such as testing laboratories, cold storage, warehouse, packaging units, etc.',
            bullets: ['Testing laboratories', 'Cold storage', 'Warehouse', 'Packaging units, etc.'],
          },
        ],
      },
      {
        id: 'mofpi-s3-t3',
        title: 'Financial Assistance',
        isEnabled: true,
        sortOrder: 3,
        intro:
          'Up to 35% of the eligible project cost in general areas and 50% in the NE Region, Hilly States, and Scheduled Areas, subject to a maximum of Rs. 10 crore.',
        metrics: [
          {
            label: 'General Areas',
            value: 'Up to 35%',
            cap: 'Maximum Rs. 10 crore',
            note: 'Up to 35% of the eligible project cost in general areas, subject to a maximum of Rs. 10 crore.',
          },
          {
            label: 'NE Region, Hilly States, and Scheduled Areas',
            value: 'Up to 50%',
            cap: 'Maximum Rs. 10 crore',
            note: '50% of the eligible project cost in the NE Region, Hilly States, and Scheduled Areas, subject to a maximum of Rs. 10 crore.',
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Scheme 4: Creation of Forward and Backward Linkages Scheme
  // -------------------------------------------------------------------------
  {
    id: 'mofpi-scheme-4',
    numberLabel: 'Scheme 04',
    title: 'Creation of Forward and Backward Linkages Scheme',
    shortIntro:
      'Bridging gaps in the food processing supply chain across farm-gate collection, cold storage, retail preservation, and refrigerated transport.',
    icon: 'Network',
    image: '',
    isEnabled: true,
    sortOrder: 4,
    tabs: [
      {
        id: 'mofpi-s4-t1',
        title: 'Project Components',
        isEnabled: true,
        sortOrder: 1,
        intro: 'Project components are organized into backward linkage, forward linkage, and refrigerated transport:',
        cards: [
          {
            title: '1. Backward Linkage',
            icon: 'Sprout',
            bullets: [
              'Integrated Pack-house',
              'Milk Chilling Centres / Bulk Milk Coolers',
              'Pre-Cooling Units',
              'Reefer Boats',
              'Machinery and Equipment for Minimal Processing',
              'Machinery and Equipment for Packing',
            ],
          },
          {
            title: '2. Forward Linkage',
            icon: 'Snowflake',
            bullets: [
              'Frozen Storage',
              'Deep Freezers',
              'Refrigerated Display Cabinets',
              'Cold Rooms',
              'Chillers',
              'Packing and Packaging',
            ],
          },
          {
            title: '3. Transport',
            icon: 'Truck',
            bullets: ['Refrigerated / Insulated Transport', 'Reefer Vans'],
          },
        ],
      },
      {
        id: 'mofpi-s4-t2',
        title: 'Pattern of Assistance',
        isEnabled: true,
        sortOrder: 2,
        intro: 'Grant-in-aid pattern under the Creation of Forward and Backward Linkages Scheme:',
        metrics: [
          {
            label: 'General Areas',
            value: '35%',
            cap: 'Maximum Rs. 5.00 crore per project',
            note: '35% of the eligible project cost, up to a maximum of Rs. 5.00 crore per project.',
          },
          {
            label: 'North East States and Difficult Areas',
            value: '50%',
            cap: 'Maximum Rs. 5.00 crore per project',
            note: '50% of the eligible project cost, up to a maximum of Rs. 5.00 crore per project.',
          },
        ],
      },
      {
        id: 'mofpi-s4-t3',
        title: 'Release of Grant',
        isEnabled: true,
        sortOrder: 3,
        intro: 'The grant-in-aid under this scheme is released in three installments:',
        steps: [
          {
            stepLabel: 'Installment 1',
            percent: 25,
            title: 'First Installment',
            description: '25% of the grant.',
          },
          {
            stepLabel: 'Installment 2',
            percent: 40,
            title: 'Second Installment',
            description: '40% of the grant.',
          },
          {
            stepLabel: 'Installment 3',
            percent: 35,
            title: 'Third Installment',
            description: '35% of the grant.',
          },
        ],
      },
      {
        id: 'mofpi-s4-t4',
        title: 'Eligible Organizations',
        isEnabled: true,
        sortOrder: 4,
        intro: 'The following organizations and promoters are eligible to apply under this scheme:',
        bullets: [
          'Promoters of food processing units',
          'Entrepreneurs',
          'Farmer Producer Organizations (FPOs)',
          'Farmer Producer Companies (FPCs)',
          'Self Help Groups (SHGs)',
          'Joint Ventures',
          'Non-Governmental Organizations (NGOs)',
          'Public and Private Companies',
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Scheme 5: HACCP Scheme
  // -------------------------------------------------------------------------
  {
    id: 'mofpi-scheme-5',
    numberLabel: 'Scheme 05',
    title:
      'Grant-in-Aid to Food Processing Units for Implementation of Food Safety and Quality Management System (HACCP) Scheme',
    shortIntro:
      'Expenditure reimbursement support for adopting HACCP food safety and quality management standards in perishable food processing.',
    icon: 'ShieldCheck',
    image: '',
    isEnabled: true,
    sortOrder: 5,
    tabs: [
      {
        id: 'mofpi-s5-t1',
        title: 'Financial Assistance',
        isEnabled: true,
        sortOrder: 1,
        intro: 'Reimbursement assistance provided under the HACCP Scheme:',
        metrics: [
          {
            label: 'General Areas',
            value: '50%',
            cap: 'Maximum Rs. 17 lakh',
            note: '50% of the eligible project cost, subject to a maximum of Rs. 17 lakh.',
          },
          {
            label: 'NE Region and Difficult Areas',
            value: '75%',
            cap: 'Maximum Rs. 22 lakh',
            note: '75% of the eligible project cost, subject to a maximum of Rs. 22 lakh.',
          },
        ],
      },
      {
        id: 'mofpi-s5-t2',
        title: 'Eligible Organizations / Agencies',
        isEnabled: true,
        sortOrder: 2,
        intro:
          'Central / State Government Undertakings / Organizations and Private Sector firms are eligible for reimbursement of expenditure towards the implementation of the HACCP standard.',
      },
      {
        id: 'mofpi-s5-t3',
        title: 'Eligible Sectors',
        isEnabled: true,
        sortOrder: 3,
        intro: 'Units processing perishable items such as:',
        bullets: [
          'Fruits',
          'Vegetables',
          'Milk',
          'Meat',
          'Poultry',
          'Seafood',
          'Fish',
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Scheme 6: Operation Greens Scheme
  // -------------------------------------------------------------------------
  {
    id: 'mofpi-scheme-6',
    numberLabel: 'Scheme 06',
    title: 'Operation Greens Scheme',
    shortIntro:
      'Price stabilization, integrated value chain development, agri-logistics, and post-harvest infrastructure support across agricultural produce.',
    icon: 'Leaf',
    image: '',
    isEnabled: true,
    sortOrder: 6,
    tabs: [
      {
        id: 'mofpi-s6-t1',
        title: 'Project Components',
        isEnabled: true,
        sortOrder: 1,
        intro: 'Seven key components supported under the Operation Greens Scheme:',
        cards: [
          {
            title: '1. Price Stabilization Measures',
            icon: 'TrendingUp',
            description: 'MoFPI will provide 50% of the subsidy through NAFED.',
          },
          {
            title: '2. Integrated Value Chain Development Projects',
            icon: 'Network',
            description:
              'Development and integration of value chains to ensure seamless connectivity from farm to market.',
          },
          {
            title: '3. Capacity Building of FPOs and Their Consortium',
            icon: 'GraduationCap',
            description:
              'Training and development programs to enhance the capabilities of Farmer Producer Organizations (FPOs) and their consortiums.',
          },
          {
            title: '4. Quality Production',
            icon: 'BadgeCheck',
            description: 'Initiatives to ensure high-quality production standards.',
          },
          {
            title: '5. Post-Harvest Processing Facilities',
            icon: 'Package',
            description: 'Establishment of facilities for processing agricultural produce post-harvest.',
          },
          {
            title: '6. Agri-Logistics',
            icon: 'Truck',
            description:
              'Development of logistics solutions for efficient transportation and storage of agricultural products.',
          },
          {
            title: '7. Marketing / Consumption Points',
            icon: 'Store',
            description:
              'Establishment of points for marketing and consumption to enhance the reach and sale of agricultural produce.',
          },
        ],
      },
      {
        id: 'mofpi-s6-t2',
        title: 'Financial Assistance',
        isEnabled: true,
        sortOrder: 2,
        intro: 'Financial assistance available under the Operation Greens Scheme:',
        metrics: [
          {
            label: 'General Areas',
            value: '50%',
            cap: 'Maximum Rs. 50 crore per project',
            note: '50% of the eligible project cost, subject to a maximum of Rs. 50 crore per project.',
          },
          {
            label: 'FPOs',
            value: '70%',
            cap: 'Maximum Rs. 50 crore per project',
            note: '70% of the eligible project cost, subject to a maximum of Rs. 50 crore per project.',
          },
        ],
      },
      {
        id: 'mofpi-s6-t3',
        title: 'Consultancy Services',
        isEnabled: true,
        sortOrder: 3,
        ctaHeading: 'MoFPI Subsidy Consultants',
        ctaDescription:
          'Expert consultancy services are available to help navigate the scheme and maximize the benefits.',
        ctaButtonLabel: 'Get Expert Consultation',
        ctaButtonUrl: '#service-enquiry',
      },
    ],
  },
];

export const mofpiPageTags: string[] = [
  'Mega Food Park Scheme',
  'Unit Scheme',
  'Agro Processing Cluster',
  'Creation of Forward and Backward Linkage Scheme',
  'Grant-in-Aid to Food Processing Units for Implementation of Food Safety and Quality Management System (HACCP) Scheme',
  'Operation Greens Scheme',
];

export const mofpiEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with MOFPI Subsidy Schemes?',
  description:
    'Get expert guidance to understand scheme eligibility, financial assistance and the application process for your food processing project.',
  buttonLabel: 'Get Expert Consultation',
  buttonUrl: '#service-enquiry',
};
