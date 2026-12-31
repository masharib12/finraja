import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const mihanAerospaceBannerHeading =
  'MIHAN AEROSPACE MANUFACTURING IN INDIA';

export const mihanAerospaceSchemeSections: ServiceSchemeSection[] = [
  // -------------------------------------------------------------------------
  // SECTION 1: MIHAN AEROSPACE MANUFACTURING IN INDIA
  // -------------------------------------------------------------------------
  {
    id: 'mihan-section-1',
    numberLabel: 'Section 01',
    title: 'MIHAN AEROSPACE MANUFACTURING IN INDIA',
    icon: 'Plane',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'mihan-s1-t1',
        title: 'Overview',
        isEnabled: true,
        sortOrder: 1,
        intro:
          "MIHAN – Multi Model International Cargo Hub and Airport in Nagpur (Exact Centre of India) is a cargo and passenger hub development initiative by Government of India on the same lines as Singapore.\n\nIt is spread over 4053 hectares of land having SEZ and Non-SEZ zones. There is a huge opportunity in Aerospace under the Make in India initiative, especially in MRO, subcontracting, electrical, electronic, mechanical engineering and metalworking.\n\nThe global aerospace industry's MIHAN growth will be supported by market expansion in developing countries like India. The aerospace market in India is expected to grow at a rate of 10 percent as the Government of India focuses on indigenous manufacturing.\n\nThere is a huge opportunity to invest in Aerospace at MIHAN, Nagpur, where Dassault, Boeing MRO and AAR INDAMER MRO are operational, while THALES, TAL (Tata Aeronautics Ltd) and WEARE Group of France are under construction. Dassault Reliance Aeronautics Limited (DRAL) is currently manufacturing FALCON-2000, followed by Rafale in coming times.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 2: MNRE SCHEMES
  // -------------------------------------------------------------------------
  {
    id: 'mihan-section-2',
    numberLabel: 'Section 02',
    title: 'MNRE Schemes',
    icon: 'Sun',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 2,
    tabs: [
      {
        id: 'mihan-s2-t1',
        title: 'Key Highlights',
        isEnabled: true,
        sortOrder: 1,
        leadHeading: 'KEY HIGHLIGHTS ON WHY TO SET UP IN MIHAN',
        cards: [
          {
            title:
              'Ample availability of land at very reasonable rate i.e. 0.09 million euros per acre.',
            icon: 'MapPin',
          },
          {
            title:
              'Government is giving grant for common facilities of 2.3 million euros which may reduce CAPEX to extent of 40-50%.',
            icon: 'Landmark',
          },
        ],
        bullets: [
          'Negligible Cost of borrowing due to interest subsidy.',
          'Income tax exemption for 15 years, no import duty, GST, and other taxes in SEZ area.',
          'Cheap electricity fixed rate at 0.05 euro per unit.',
          'Ready India counterparts who can enter into Joint Venture.',
          'Investment, mainly of technical know-how and credentials at established entity required.',
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 3: MIHAN AEROSPACE (4 Functional Tabs)
  // -------------------------------------------------------------------------
  {
    id: 'mihan-section-3',
    numberLabel: 'Section 03',
    title: 'MIHAN Aerospace',
    shortIntro:
      'Fiscal and Non-Fiscal Incentives, Anchor Unit Eligibility, Cluster of Aerospace Manufacturing Units, and Fiscal Incentives.',
    icon: 'Building2',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 3,
    tabs: [
      {
        id: 'mihan-s3-t1',
        title: 'Fiscal and Non-Fiscal Incentives',
        isEnabled: true,
        sortOrder: 1,
        leadHeading: 'Aerospace MIHAN',
        intro:
          'Multi-product Special Economic Zone (Area of about 1340 Ha.) MIHAN Aerospace; state-of-the-art physical and social infrastructure:',
        secondarySections: [
          {
            heading: 'Physical and Social Infrastructure',
            accent: 'navy',
            bullets: [
              '2 to 6 lane roads.',
              'Dual water supply system.',
              'Sewage treatment plant.',
              'Telecom network.',
              'Street lights, T&D network etc.',
            ],
          },
          {
            heading: 'Investment, Fiscal and Non-Fiscal Incentives',
            accent: 'blue',
            bullets: [
              'Investment envisaged about Rs. 5,000 Cr (625 Million Euro) in SEZ.',
              'Economical cost of labour.',
              'Duty-free import/domestic procurement of goods for development, operation and maintenance of SEZ units.',
              'External commercial borrowing by SEZ units up to US $500 million in a year, without any maturity restriction through recognized banking channels.',
              'Single window clearance for Central and State level approvals.',
              'Exemption from other levies as extended by the State Government.',
              '100% FDI allowed.',
              'Public Utility Service (PUS) status.',
            ],
          },
        ],
      },
      {
        id: 'mihan-s3-t2',
        title: 'Anchor Units',
        isEnabled: true,
        sortOrder: 2,
        leadHeading: 'Anchor Unit Eligibility',
        intro: 'The unit will qualify as an anchor unit based on following pre-conditions:',
        bulletStyle: 'decimal',
        bullets: [
          'It should have qualified a mega or an ultra mega project.',
          'It should have confirmed order book of USD 100 million as on the date of application, from MOD or similar bodies worldwide.',
          'Up to a maximum of 10 anchor units.',
        ],
        metricsHeading: 'Key Qualification Thresholds',
        metrics: [
          {
            label: 'Confirmed Order Book',
            value: 'USD 100 Million',
            cap: 'As on date of application',
            note: 'From MOD or similar bodies worldwide.',
            icon: 'Globe',
          },
          {
            label: 'Anchor Units Limit',
            value: 'Maximum 10',
            cap: 'Anchor units permitted',
            note: 'Up to a maximum of 10 anchor units.',
            icon: 'Award',
          },
        ],
      },
      {
        id: 'mihan-s3-t3',
        title: 'Cluster Of Aerospace Manufacturing Units',
        isEnabled: true,
        sortOrder: 3,
        intro:
          'A cluster of aerospace is a group of enterprises located within an identifiable and as far as practicable, contiguous area or a value chain that goes beyond a geographical area and produces same/similar or complementary products/services, linked by common physical infrastructure facilities.',
        secondarySections: [
          {
            heading: 'Government of India Grant:',
            accent: 'amber',
            numberedItems: [
              {
                number: '•',
                text: 'Grant restricted up to Rs. 18 Cr. or 90% of the cost of Project, whichever is lower.',
              },
              {
                number: '•',
                text: 'GoI grant will be 90% for CFCs in:',
                subItems: [
                  'NE and Hill States.',
                  'Island territories.',
                  'Aspirational Districts / LWE affected Districts.',
                  'Clusters with more than 50% micro/village, women-owned, or SC/ST units.',
                ],
              },
            ],
          },
          {
            heading: 'Project Cost Components:',
            accent: 'default',
            bullets: [
              'Cost of land (subject to maximum of 25% of project cost).',
              'Building.',
              'Pre-operative expenses.',
              'Preliminary expenses.',
              'Machinery and equipment.',
              'Miscellaneous fixed assets.',
              'Support infrastructure such as water supply and electricity.',
              'Margin money for working capital.',
              'Other tangible assets.',
            ],
          },
          {
            heading: 'Adaptive Reuse & SPV Membership Requirement',
            accent: 'blue',
            body: 'Adaptive reuse of unutilized/partially utilized buildings and assets under Public and Private Sector would be encouraged under the scheme.',
          },
        ],
        note: 'Minimum 20 MSE (10 in special cases) cluster units should serve as members of the Special Purpose Vehicle (SPV).',
      },
      {
        id: 'mihan-s3-t4',
        title: 'Fiscal Incentives',
        isEnabled: true,
        sortOrder: 4,
        note: 'Separate detailed Fiscal Incentives content is not provided in this section of the supplied source. Fiscal incentive details are listed under the separate Other Incentives section below. This tab is reserved for future content updates via the Admin CMS.',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 4: OTHER INCENTIVES (4 Functional Tabs)
  // -------------------------------------------------------------------------
  {
    id: 'mihan-section-4',
    numberLabel: 'Section 04',
    title: 'Other Incentives',
    shortIntro:
      'Maharashtra Government Package Scheme of Incentives, Exemption from Electricity Duty, Power Tariff Subsidy, and Capital Subsidies to MSMEs.',
    icon: 'Coins',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 4,
    tabs: [
      {
        id: 'mihan-s4-t1',
        title: 'Package Scheme Of Incentives By Maharashtra Government',
        isEnabled: true,
        sortOrder: 1,
        cards: [
          {
            title: 'Interest Subsidy',
            icon: 'Percent',
            description:
              'The amount of interest subsidy will be calculated at the effective rate of interest, after deducting the interest subsidy receivable from any institution or under any Government of India Scheme and the penal/compound interest or 5% per annum, whichever is less.\n\nThe quantum of interest subsidy payable every year will not exceed the bills paid for electricity consumed during the relevant year.',
          },
          {
            title: 'Waiver from Stamp Duty',
            icon: 'FileCheck2',
            description:
              'New Units as well as Units undertaking Expansion/Diversification (including Mega and Ultra Mega Projects) will be exempted from payment of Stamp Duty during the Investment period.',
          },
          {
            title: 'Technology Upgradation Subsidy',
            icon: 'Zap',
            description:
              '5% subsidy on capital equipment for Technology Upgradation, subject to a maximum of Rs. 25 lakhs.',
          },
          {
            title: 'Quality Certification Subsidy',
            icon: 'BadgeCheck',
            description:
              '75% subsidy on expenses incurred on quality certification, limited to Rs. 1 lakh.',
          },
          {
            title: 'Cleaner Production Subsidy',
            icon: 'Leaf',
            description:
              '25% subsidy on capital equipment for cleaner production measures, limited to Rs. 5 lakhs.',
          },
          {
            title: 'Patent Registration Subsidy',
            icon: 'ShieldCheck',
            description: '75% subsidy on expenses incurred on patent registration:',
            bullets: [
              'Maximum Rs. 10 lakh for National patents.',
              'Maximum Rs. 20 lakh for International patents.',
            ],
          },
          {
            title: 'Incentives for Credit Rating of MSMEs',
            icon: 'BarChart3',
            description:
              '75% of the cost of carrying out Credit Rating by Small Industries Development Bank of India / Government-accredited Credit Rating Agency, limited to Rs. 40,000.',
          },
          {
            title: 'Annual Disbursement of Incentives',
            icon: 'Clock',
            description:
              'The amount of incentives to be disbursed to MSMEs and LSI Units every year will be limited to the total quantum of incentives divided by the number of years as per the applicable eligibility period.\n\nThe difference between the actual sanctioned amount and yearly disbursement limit can be carried forward for subsequent years.\n\nExample: If the unit is eligible for a total quantum of Rs. 1,000 and the EC period is 10 years, then actual incentives disbursed shall not exceed Rs. 100 (1000/10) in a given year. The difference can be carried forward for subsequent years.',
          },
        ],
      },
      {
        id: 'mihan-s4-t2',
        title: 'Exemption from Electricity Duty',
        isEnabled: true,
        sortOrder: 2,
        intro:
          'Exempted from payment of Electricity Duty during eligibility period not exceeding 15 years.',
        metrics: [
          {
            label: 'Maximum Eligibility Period',
            value: '15 Years',
            cap: 'Electricity Duty Exemption',
            note: 'Exempted from payment of Electricity Duty during eligibility period not exceeding 15 years.',
            icon: 'Zap',
          },
        ],
      },
      {
        id: 'mihan-s4-t3',
        title: 'Power Tariff Subsidy',
        isEnabled: true,
        sortOrder: 3,
        intro:
          'Eligible New Micro, Small and Medium Enterprises (MSME) will be eligible for power tariff subsidy.',
        metricsHeading: 'Power Tariff Subsidy Rates',
        metrics: [
          {
            label: 'Specified Regions',
            value: 'Rs. 1 / unit',
            cap: 'Vidarbha, Marathwada, North Maharashtra & Konkan districts',
            note: 'Rs. 1 per unit for units located in Vidarbha, Marathwada, North Maharashtra and the districts of Raigad, Ratnagiri and Sindhudurg in Konkan Region.',
            icon: 'MapPin',
          },
          {
            label: 'Other Areas of the State',
            value: 'Rs. 0.50 / unit',
            cap: 'Remaining Maharashtra regions',
            note: 'Rs. 0.50 per unit for units in other areas of the State.',
            icon: 'Zap',
          },
          {
            label: 'Applicability Period',
            value: '3 Years',
            cap: 'From commercial production',
            note: 'Applicable for 3 years from the date of commencement of commercial production, for energy consumed and paid.',
            icon: 'Clock',
          },
        ],
      },
      {
        id: 'mihan-s4-t4',
        title: 'Capital Subsidies to MSMEs',
        isEnabled: true,
        sortOrder: 4,
        subheading:
          'New MSMEs, LSI and Expansion Units will be eligible for the following incentives:',
        bullets: [
          '75% of cost of water audit, limited to Rs. 1 lakh.',
          '75% of cost of energy audit, limited to Rs. 2 lakh.',
          '50% of cost of capital equipment under measures to conserve/recycle water, limited to Rs. 5 lakh.',
          '50% of cost of capital equipment for improving energy efficiency, limited to Rs. 5 lakh.',
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 5: DRY PORT AT SINDI IN WARDHA
  // -------------------------------------------------------------------------
  {
    id: 'mihan-section-5',
    numberLabel: 'Section 05',
    title: 'Dry Port at Sindi in Wardha',
    icon: 'Truck',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 5,
    tabs: [
      {
        id: 'mihan-s5-t1',
        title: 'Infrastructure & Connectivity',
        isEnabled: true,
        sortOrder: 1,
        metricsHeading: 'Key Project Figures',
        metrics: [
          {
            label: 'Total Area',
            value: '~142 Ha',
            cap: '350 acres',
            note: 'Area approximately 142 Ha (350 acres).',
            icon: 'Map',
          },
          {
            label: 'Investment',
            value: '~Rs. 500 Cr',
            cap: '65 Mn Euro',
            note: 'Investment approximately Rs. 500 Cr (65 Mn Euro).',
            icon: 'IndianRupee',
          },
          {
            label: 'Estimated Traffic',
            value: '~30,000 TEUs',
            cap: 'By 2030',
            note: 'Estimated traffic generation around 30,000 TEUs by 2030.',
            icon: 'Truck',
          },
        ],
        subheading: 'Facilities & Connectivity Details',
        bullets: [
          'Area approximately 142 Ha (350 acres).',
          'Investment approximately Rs. 500 Cr (65 Mn Euro).',
          'Facilities for EXIM-based industries.',
          'Office of Central Drug Standard Control Organisation.',
          'Custom clearance and Container Freight Station.',
          'Warehousing, Cold Storage and Liquid Storage.',
          'Truck Terminal.',
          'Estimated traffic generation around 30,000 TEUs by 2030.',
          'Dry Port is about 30 km from MIHAN.',
          'Connected with Samruddhi Corridor, Central Railway and National Highway.',
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 6: OUR ROLE
  // -------------------------------------------------------------------------
  {
    id: 'mihan-section-6',
    numberLabel: 'Section 06',
    title: 'Our Role',
    icon: 'Handshake',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 6,
    tabs: [
      {
        id: 'mihan-s6-t1',
        title: 'Responsibilities',
        isEnabled: true,
        sortOrder: 1,
        bulletStyle: 'decimal',
        bullets: [
          'Land allotment and approval.',
          'SEZ Approval and connecting with Indian Partner for JV.',
          'Execution of joint venture agreements, technical collaboration agreements and incorporating JV company.',
          'Incorporation of Company.',
          'Business Plan Preparation.',
          'Getting all government subsidy.',
        ],
      },
    ],
  },
];

// Exact one supplied tag — preserved verbatim
export const mihanAerospacePageTags: string[] = [
  'Mihan Aerospace Manufacturing In India',
];

export const mihanAerospaceEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with MIHAN Aerospace?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for land allotment, SEZ approvals, joint ventures, company incorporation, business plan preparation, and government subsidies.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
