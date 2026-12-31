import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const textileSchemeSections: ServiceSchemeSection[] = [
  {
    id: 'textile-scheme-1',
    numberLabel: 'Scheme 1',
    title: 'PM Mega Integrated Textile Region and Apparel (PM MITRA) Parks Scheme',
    shortIntro:
      'Integrated large-scale textile parks established through State Government proposals with dedicated Competitive Incentive Support (CIS) and infrastructure.',
    icon: 'Factory',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'textile-s1-t1',
        title: 'Eligibility',
        isEnabled: true,
        sortOrder: 1,
        leadHeading: 'Eligibility & Modalities',
        bullets: [
          'PM MITRA Parks will be established based on proposals from State Governments.',
          'State Governments must have a contiguous and encumbrance-free land parcel of at least 1000 acres.',
        ],
        secondarySections: [
          {
            heading: 'Selection Process:',
            bulletStyle: 'decimal',
            bullets: [
              'Stage 1: Selection of sites offered by State Governments through a Challenge Method.',
              'Stage 2: Development of the Park.',
            ],
          },
        ],
      },
      {
        id: 'textile-s1-t2',
        title: 'Funding & Release',
        isEnabled: true,
        sortOrder: 2,
        subheading: 'National Handloom Expo (NHE)',
        bullets: [
          'Venue: Metropolitan and big cities.',
          'Stall allocation: 40% reserved for the host region.',
          '60% for other regions, including North East as a separate region.',
          'Representation: Handloom products from at least 10 States and UTs.',
        ],
        tables: [
          {
            title: 'Funding Pattern (Amount in Rs. lakh)',
            columns: [
              { label: 'Type of assistance', align: 'left' },
              { label: 'Amount', align: 'right' },
            ],
            rows: [
              { cells: ['Stall rent / infrastructure', '15.00'] },
              { cells: ['Electricity charges', '3.00'] },
              { cells: ['TA/DA + Freight charges to participants', 'Max up to 12.16'] },
              { cells: ['Publicity expenses', '5.50'] },
              { cells: ['Backup services', '4.00'] },
              { cells: ['Administrative expenses', '2.00'] },
              { cells: ['Theme pavilion', '1.75'] },
              { cells: ['Display at Theme Pavilion', '0.28'] },
              { cells: ['Content', '43.69'] },
              { cells: ['Implementation fee to IA (max. 3% of Project cost)', 'Max up to 1.31'] },
              { cells: ['Grand total', '45.00'], isTotal: true },
            ],
          },
        ],
      },
      {
        id: 'textile-s1-t3',
        title: 'Competitive Incentive Support (CIS)',
        isEnabled: true,
        sortOrder: 3,
        intro:
          'To incentivize early establishment of manufacturing units in PM MITRA Park, ₹300 Crore per park is allocated.\n\nIncentives are provided up to 3% of the total sales turnover for units in the PM MITRA Park.',
        secondarySubheading: 'Availability',
        secondaryBullets: [
          'Fund limited and available on a first-come, first-served basis.',
          'Not available to companies availing benefits under the Production Linked Incentive (PLI) Scheme for Textiles.',
        ],
        metricsHeading: 'CIS Support Overview',
        metrics: [
          {
            label: 'Park Allocation',
            value: '₹300 Crore',
            cap: 'Per PM MITRA Park',
            note: 'Allocated to incentivize early establishment of manufacturing units in PM MITRA Park.',
          },
          {
            label: 'Sales Turnover Incentive',
            value: 'Up to 3%',
            cap: 'Of total sales turnover',
            note: 'For units established in the PM MITRA Park.',
          },
        ],
        secondarySections: [
          {
            heading: 'Incentive Caps',
            cards: [
              {
                title: 'Anchor Investor Companies (₹300 Crore or more)',
                icon: 'Building2',
                description: '₹10 Crore per annum, maximum ₹30 Crore.',
              },
              {
                title: 'Investor Companies (₹100–300 Crore)',
                icon: 'Factory',
                description: '₹5 Crore per annum, maximum ₹15 Crore.',
              },
              {
                title: 'Other Investor & Tenant Companies (100+ Persons)',
                icon: 'Users',
                description: '₹1 Crore per annum, maximum ₹3 Crore.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'textile-scheme-2',
    numberLabel: 'Scheme 2',
    title: 'Production Linked Incentive (PLI) Scheme for Textiles',
    shortIntro:
      'Promoting Man-Made Fiber (MMF) and Technical Textiles segments with 5-year production-linked incentives.',
    icon: 'TrendingUp',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 2,
    tabs: [
      {
        id: 'textile-s2-t1',
        title: 'Production Linked Incentive',
        isEnabled: true,
        sortOrder: 1,
        leadHeading: 'Purpose',
        intro: 'Promoting MMF (Man-Made Fiber) and Technical Textiles segments.',
        subheading: 'Duration of the Scheme',
        bullets: [
          'The scheme is operational from 24th September 2021 (Date of Notification) to 31st March 2030.',
          'Incentives are payable for a period of 5 years only.',
        ],
        cards: [
          {
            title: 'Scheme Part 1',
            icon: 'Award',
            bullets: [
              'Eligibility: Any person or entity (Company/Firm/LLP/Trust) willing to create a separate manufacturing company under the Companies Act 2013.',
              'Investment Requirement: Minimum ₹300 Crore, excluding land and administrative building cost, to manufacture Notified Products.',
              'Turnover Requirement: Achieve a minimum turnover of ₹600 Crore by manufacturing and selling the Notified Products by the first Performance Year.',
            ],
          },
          {
            title: 'Scheme Part 2',
            icon: 'Layers',
            bullets: [
              'Eligibility: Any person or entity (Company/Firm/LLP/Trust) willing to create a separate manufacturing company under the Companies Act 2013.',
              'Investment Requirement: Minimum ₹100 Crore, excluding land and administrative building cost, to manufacture Notified Products.',
              'Turnover Requirement: Achieve a minimum turnover of ₹200 Crore by manufacturing and selling the Notified Products by the first Performance Year.',
            ],
          },
        ],
      },
      {
        id: 'textile-s2-t2',
        title: 'Incremental Turnover and Incentive Rate',
        isEnabled: true,
        sortOrder: 2,
        tables: [
          {
            title: 'Incremental Turnover and Incentive Rate',
            columns: [
              { label: 'Gestation Period', align: 'left' },
              { label: 'Performance Year', align: 'left' },
              { label: 'Incentives Claim Year', align: 'left' },
              { label: 'Scheme Part 1 – Minimum Prescribed Turnover', align: 'right' },
              { label: 'Scheme Part 1 – Rate of Incentive', align: 'right' },
              { label: 'Scheme Part 2 – Minimum Prescribed Turnover', align: 'right' },
              { label: 'Scheme Part 2 – Rate of Incentive', align: 'right' },
            ],
            rows: [
              { cells: ['FY 2022–2023', '—', '—', '—', '—', '—', '—'] },
              { cells: ['FY 2023–2024', '—', '—', '—', '—', '—', '—'] },
              { cells: ['Year 1', 'FY 2024–2025', 'FY 2025–2026', '600 Cr', '15%', '200 Cr', '11%'] },
              { cells: ['Year 2', 'FY 2025–2026', 'FY 2026–2027', '740 Cr', '14%', '150 Cr', '10%'] },
              { cells: ['Year 3', 'FY 2026–2027', 'FY 2027–2028', '937.5 Cr', '13%', '312.5 Cr', '9%'] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'textile-scheme-3',
    numberLabel: 'Scheme 3',
    title: 'National Handloom Development Programme (NHDP)',
    shortIntro:
      'Integrated handloom development, cluster assistance, marketing expos, and allied jute and textile sector capacity-building programs.',
    icon: 'Shirt',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 3,
    tabs: [
      {
        id: 'textile-s3-t1',
        title: 'NHDP (2021–22 to 2025–26)',
        isEnabled: true,
        sortOrder: 1,
        leadHeading: 'National Handloom Development Programme (NHDP) (2021–22 to 2025–26)',
        subheading: 'Components',
        cards: [
          { title: 'A. Cluster Development Programme (CDP)', icon: 'Network' },
          { title: 'B. Handloom Marketing Assistance (HMA)', icon: 'Store' },
          { title: 'C. Infrastructure & Special Projects', icon: 'Building2' },
          { title: 'D. Mega Handloom Cluster', icon: 'Layers' },
          { title: 'E. Concessional Credit / Weavers’ MUDRA Loan', icon: 'Coins' },
          { title: 'F. Handloom Weavers’ Welfare', icon: 'ShieldCheck' },
        ],
        secondarySubheading: 'G. Miscellaneous Components',
        secondaryBullets: [
          'Research & Development projects.',
          'Handloom Census.',
          'Publicity, Advertisement, Monitoring, Training & Evaluation of Scheme.',
          'Education of weavers/their wards through NIOS/IGNOU.',
          'Project Monitoring Cell.',
          'Handloom Helpline Centre.',
          'Earlier committed liabilities of NHDP, HWCWS, CHCDS, NERTPS etc.',
          'Any other component.',
        ],
      },
      {
        id: 'textile-s3-t2',
        title: 'Financial Assistance',
        isEnabled: true,
        sortOrder: 2,
        leadHeading: 'A. Cluster Development Programme (CDP)',
        subheading: 'Quantum of Financial Assistance and Duration',
        bullets: [
          'Assistance: Need-based, depending on cluster requirements.',
          'Factors: Technical, financial, managerial capacity, maturity level and past track record.',
          'Maximum GoI financial assistance: ₹2.00 crore per cluster.',
        ],
        secondarySubheading: 'B. Handloom Marketing Assistance (HMA) — Components of HMA',
        secondaryBullets: [
          '1. Domestic Marketing Promotion.',
          '2. Handloom Export Promotion.',
          '3. Setting up of Urban Haats.',
          '4. Marketing Incentive (MI).',
        ],
        tables: [
          {
            title:
              'Funding Pattern, Participation, Period for Expos/Events, Craft Melas & Virtual Expos',
            columns: [
              { label: 'Nomenclature', align: 'left' },
              { label: 'Participants', align: 'right' },
              { label: 'Period (in Days)', align: 'right' },
              { label: 'Funding (Rs. in Lakh)', align: 'right' },
            ],
            rows: [
              { cells: ['NHE', '80', '14', '45'] },
              { cells: ['SHE', '60', '14', '30'] },
              { cells: ['DHE', '25', '5–7', '6'] },
              { cells: ['Crafts Melas', '—', '—', '15'] },
            ],
          },
        ],
        metricsHeading: 'CDP Maximum Assistance',
        metrics: [
          {
            label: 'Cluster Development Programme (CDP)',
            value: '₹2.00 crore',
            cap: 'Maximum GoI financial assistance per cluster',
            note: 'Need-based depending on cluster requirements, technical, financial, managerial capacity, maturity level and past track record.',
          },
        ],
      },
      {
        id: 'textile-s3-t3',
        title: 'Detailed Component-wise Financial Assistance',
        isEnabled: true,
        sortOrder: 3,
        leadHeading: 'Detailed Component-wise Financial Assistance',
        intro:
          'This section stores the detailed component-wise NHDP financial assistance schedule, descriptions, figures, and funding conditions. No substitute figures have been added.',
        note: 'To display the full original component-wise table, paste or upload the source HTML table content in Admin → Services & Mega Menu → Textile Sector → Scheme 3.',
      },
      {
        id: 'textile-s3-t4',
        title: 'Jute Sector Schemes',
        isEnabled: true,
        sortOrder: 4,
        cards: [
          {
            title: '1. Capital Subsidy for Acquisition of Plant and Machinery (CSAPM)',
            icon: 'Factory',
            bullets: [
              'Objective: To provide financial assistance for the acquisition of machinery required for manufacturing Jute Diversified Products (JDPs).',
              'Implementation: Approved by the Ministry of Textiles, Government of India.',
              'Implemented through the National Jute Board (NJB) under the National Jute Development Program (NJDP) during the 15th Finance Commission (2021–26).',
              'Benefits: 30% subsidy on the purchase of JDP manufacturing machinery.',
              'Maximum assistance per beneficiary unit is Rs. 1.5 crore for the entire duration of the scheme.',
              'Eligibility: Beneficiaries must fulfill the criteria outlined in the scheme guidelines.',
              'Assistance is subject to the availability of funds.',
            ],
          },
          {
            title: '2. Samarth – Scheme for Capacity Building in Textile Sector',
            icon: 'GraduationCap',
            bullets: [
              'Objective: To provide demand-driven, placement-oriented skilling programs compliant with the National Skills Qualifications Framework (NSQF).',
              'To support industry efforts in job creation within the organized textile and related sectors, excluding spinning and weaving.',
              'To promote skill development and upgradation in traditional sectors such as handlooms, handicrafts, sericulture and jute.',
              'To enable sustainable livelihood through wage or self-employment across the country.',
              'Funding: The scheme is funded under the Common Norms of the Ministry of Skill Development and Entrepreneurship (MSDE).',
              'The projected outlay for the training programs is Rs. 1300 crore.',
              'Funding covers specific cost heads as agreed upon by the Ministry.',
            ],
          },
        ],
        metricsHeading: 'Key Jute & Skilling Outlays',
        metrics: [
          {
            label: 'CSAPM Machinery Subsidy',
            value: '30%',
            cap: 'Maximum Rs. 1.5 crore per beneficiary unit',
            note: 'On purchase of JDP manufacturing machinery under NJDP during the 15th Finance Commission (2021–26).',
          },
          {
            label: 'Samarth Scheme Outlay',
            value: 'Rs. 1300 crore',
            cap: 'Funded under MSDE Common Norms',
            note: 'Projected outlay for demand-driven, placement-oriented skilling programs across textile and related sectors.',
          },
        ],
        note: 'Together, these initiatives reflect broader efforts to enhance the productivity, competitiveness and sustainability of the jute and textile sectors through modernization, value addition and skill development.',
      },
    ],
  },
];

export const textilePageTags: string[] = [
  '(PM MITRA) PARKS Scheme',
  '(PLI) Scheme for Textiles',
  'NHDP Scheme',
  'CSAPM Scheme',
  'Samarth – Scheme for Capacity Building in Textile Sector',
];

export const textileEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with Textile Schemes?',
  description:
    'Get expert guidance for PM MITRA Parks, PLI Scheme for Textiles, NHDP, CSAPM, and Samarth — covering eligibility assessment, DPR preparation, financial structuring and compliance.',
  buttonLabel: 'Get Expert Consultation',
  buttonUrl: '#service-enquiry',
};
