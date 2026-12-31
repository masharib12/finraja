import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const mnreSchemeSections: ServiceSchemeSection[] = [
  {
    id: 'mnre-scheme-1',
    numberLabel: 'Scheme 1',
    title: 'BIOGAS PROGRAMME',
    shortIntro:
      'National Bio Energy Programme — Setting up of biogas plants for clean cooking fuel, lighting, thermal and small power needs.',
    icon: 'Leaf',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'mnre-s1-t1',
        title: 'Project Components',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'Setting up of biogas plants for clean cooking fuel, lighting, meeting thermal and small power needs of users which results in GHG reduction, improved sanitation, women empowerment and creation of rural employment.',
        secondarySections: [
          {
            heading: 'Organic enriched Bio-manure:',
            body: 'The digested slurry from biogas plants, a rich source of manure, shall benefit farmers in supplementing / reducing of use of chemical fertilizers.',
          },
        ],
      },
      {
        id: 'mnre-s1-t2',
        title: 'Central Financial Assistance (CFA)',
        isEnabled: true,
        sortOrder: 2,
        intro:
          'The details of Central Financial Assistance (CFA) for different components under this programme is as follows:',
        metricsHeading: 'CFA Highlights',
        metrics: [
          {
            label: 'Small biogas plants',
            value: 'Rs. 9,800 – Rs. 70,400',
            cap: 'Plant capacity: 1–25 cubic meter/day',
            note: 'Per plant based on the size of the plant in cubic meter.',
          },
          {
            label: 'Power generation',
            value: 'Rs. 35,000 – Rs. 45,000',
            cap: 'Per kilowatt (25–2500 cubic meter/day)',
            note: 'Power generation applications under the programme.',
          },
          {
            label: 'Thermal applications',
            value: 'Rs. 17,500 – Rs. 22,500',
            cap: 'Per kilowatt equivalent (25–2500 cubic meter/day)',
            note: 'Thermal application components under the programme.',
          },
        ],
        cards: [
          {
            title: 'Small biogas plants',
            icon: 'Leaf',
            bullets: [
              'Plant capacity: 1–25 cubic meter/day.',
              'CFA: Rs. 9,800 to Rs. 70,400 per plant based on the size of the plant in cubic meter.',
            ],
          },
          {
            title: 'Power generation and thermal application',
            icon: 'Zap',
            bullets: [
              'Plant capacity: 25–2500 cubic meter/day.',
              'Power generation: Rs. 35,000 to Rs. 45,000 per kilowatt.',
              'Thermal applications: Rs. 17,500 to Rs. 22,500 per kilowatt equivalent.',
              'Eligible CFA would be 20% higher than Standard CFA for NER, Island, Registered Gaushalas and SC/ST beneficiaries.',
            ],
          },
        ],
        note: 'Eligible CFA would be 20% higher than Standard CFA for NER, Island, Registered Gaushalas and SC/ST beneficiaries.',
      },
    ],
  },
  {
    id: 'mnre-scheme-2',
    numberLabel: 'Scheme 2',
    title: 'To Support Manufacturing Of Briquettes & Pellet & Promotion Of Biomass',
    shortIntro:
      'Preserved source content pending administrator review in the CMS.',
    icon: 'Factory',
    image: '',
    adminWarning:
      'Source-content mismatch: The heading refers to biomass briquettes and pellets, but the supplied Eligibility content refers to the Credit Guarantee Scheme for Startups (CGSS) and startups. Content has been preserved verbatim and flagged here for administrator review and correction.',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 2,
    tabs: [
      {
        id: 'mnre-s2-t1',
        title: 'Eligibility',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'The broad objective of CGSS is to provide guarantee up to a specified limit against credit instruments extended by Member Institutions (MIs) to finance eligible Startups. This scheme would help provide the much-needed collateral-free debt funding to Startups.',
        secondarySections: [
          {
            heading: 'Eligible borrower',
            body: 'The eligibility criteria for an entity to borrow under the Credit Guarantee Scheme for Startups shall be as follows, wherein an entity should be:',
            bulletStyle: 'decimal',
            bullets: [
              'Startup as recognized by DPIIT as per Gazette Notifications issued from time to time.',
              'Startups that have reached a stage of stable revenue stream, as assessed from audited monthly statements over a 12-month period, amenable to debt financing.',
              'Startup not in default to any lending/investing institution and not classified as Non-Performing Asset as per RBI guidelines.',
              'Startup whose eligibility is certified by the member institution for the purpose of guarantee cover.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mnre-scheme-3',
    numberLabel: 'Scheme 3',
    title: 'Programme On Energy From Urban, Industrial, Agricultural Waste/Residues',
    shortIntro:
      'Supporting Waste to Energy projects for generation of Biogas, BioCNG, Power, producer or syngas from urban, industrial and agricultural wastes/residues.',
    icon: 'Recycle',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 3,
    tabs: [
      {
        id: 'mnre-s3-t1',
        title: 'Energy Projects',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'The objective of the programme is to support the setting up of Waste to Energy projects for generation of Biogas / BioCNG / Power / producer or syngas from urban, industrial and agricultural wastes/residues.\n\nThe programme provides Central Financial Assistance (CFA) to project developers and service charges to implementing/inspection agencies in respect of successful commissioning of Waste to Energy plants for generation of Biogas, Bio-CNG/enriched Biogas/Compressed Biogas, Power/generation of producer or syngas.',
        metricsHeading: 'Financial Assistance',
        metrics: [
          {
            label: 'BioCNG / Enriched Biogas / Compressed Bio Gas',
            value: 'Up to Rs. 10.0 Cr',
            cap: 'Per 4800 kg/day: Rs. 4.0 Cr (New) · Rs. 3.0 Cr (Existing)',
            note: 'Rs. 4.0 Cr per 4800 kg/day for BioCNG generation from a new biogas plant. Rs. 3.0 Cr per 4800 kg/day for BioCNG generation from an existing biogas plant. Maximum CFA: Rs. 10.0 Cr per project for both cases.',
          },
          {
            label: 'Power based on Biogas',
            value: 'Up to Rs. 5.0 Cr',
            cap: 'Rs. 0.75 Cr/MW (New) · Rs. 0.5 Cr/MW (Existing)',
            note: 'Rs. 0.75 Cr/MW for power generation from a new biogas plant. Rs. 0.5 Cr/MW for power generation from an existing biogas plant. Maximum CFA: Rs. 5.0 Cr per project for both cases.',
          },
          {
            label: 'Power based on bio and agro-industrial waste',
            value: 'Rs. 0.4 Cr/MW',
            cap: 'Maximum CFA: Rs. 5.0 Cr per project',
            note: 'Rs. 0.4 Cr/MW, excluding MSW through incineration process. Maximum CFA: Rs. 5.0 Cr per project.',
          },
          {
            label: 'Biomass Gasifier',
            value: 'Up to Rs. 15,000/kWe',
            cap: 'Rs. 2 lakh per 300 kWth (thermal)',
            note: 'Rs. 2,500 per kWe with dual fuel engines for electrical application. Rs. 15,000 per kWe with 100% gas engines for electrical application. Rs. 2 lakh per 300 kWth for thermal applications.',
          },
        ],
        secondarySections: [
          {
            heading: 'Additional Programme Conditions',
            bullets: [
              'Eligible CFA would be 20% higher for plants set up in Special Category States/UTs (NE Region, Sikkim, Himachal Pradesh, Uttarakhand, Jammu & Kashmir, Ladakh, Lakshadweep and Andaman & Nicobar Islands), and Biomethanation plants set up in registered Gaushala/Shelter.',
              'Service charge @1% of total CFA (minimum Rs. 50,000) would be provided for both Implementing Agency and Inspection Agency.',
              'Application to be accepted through online portal only.',
              'Projects with loan from Bank/FI and self-financed projects are considered.',
              'Recommendation of Project Appraisal Committee (PAC) will be mandatory only for self-financed projects.',
              'SCADA System/remote monitoring system has been mandated for WTE projects except in the case of Biomass Gasifiers.',
              'The amount of CFA to be disbursed for WTE projects will be calculated based on the performance of the projects.',
              'Provision of providing advance CFA for bank-financed BioCNG projects under SATAT Initiative has been included.',
              'IREDA has been designated as the Implementing Agency.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mnre-scheme-4',
    numberLabel: 'Scheme 4',
    title: 'Grid Connected Rooftop Solar Program',
    shortIntro:
      'Achieving a cumulative installed capacity of 40,000 MW from Grid Connected Rooftop Solar (RTS) projects.',
    icon: 'Sun',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 4,
    tabs: [
      {
        id: 'mnre-s4-t1',
        title: 'Central Financial Assistance',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'To achieve a cumulative installed capacity of 40,000 MW from Grid Connected Rooftop Solar (RTS) projects.\n\nCentral Financial Assistance (CFA)/Subsidy is provided to residential electricity consumers under Component-A and incentives are provided to DISCOMs under Component-B of this programme.\n\nHow to avail CFA: To avail CFA, a residential consumer has to apply for installation of Grid Connected Rooftop Solar (GCRTS) through either of the following two mechanisms:',
        cards: [
          {
            title: 'Mechanism 1: National Portal for Rooftop Solar',
            icon: 'Globe',
            bullets: [
              'Applicable through the National Portal for Rooftop Solar.',
              "Applicable CFA will be transferred directly to the consumer's account after successful installation by empanelled vendors and verification by State DISCOMs.",
            ],
          },
          {
            title: 'Mechanism 2: State DISCOMs Portal',
            icon: 'Building2',
            bullets: [
              'Applicable through the State DISCOMs portal.',
              'The consumer has to pay only the balance amount after deducting the subsidy/CFA to the bank account of an empanelled vendor after successful installation and verification by State DISCOMs.',
            ],
          },
        ],
        metricsHeading: 'Programme Components',
        metrics: [
          {
            label: 'Component A',
            value: '4 GW',
            cap: 'CFA to Residential Sector',
            note: 'Component A: CFA to Residential Sector — 4 GW.',
          },
          {
            label: 'Component B',
            value: '18 GW',
            cap: 'Incentives to DISCOMs',
            note: 'Component B: Incentives to DISCOMs — for initial 18 GW capacity.',
          },
        ],
      },
    ],
  },
  {
    id: 'mnre-scheme-5',
    numberLabel: 'Scheme 5',
    title: 'Development Of Solar Parks & Ultra Mega Solar Power',
    shortIntro:
      'Structured development of Solar Parks and Ultra Mega Solar Power Projects with shared infrastructure and grid connectivity.',
    icon: 'Zap',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 5,
    tabs: [
      {
        id: 'mnre-s5-t1',
        title: 'Solar Power Projects',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'Solar power projects can be set up anywhere in the country. However, solar power projects developed in a scattered manner lead to higher project cost per MW and higher transmission losses.',
        subheading: 'Individual projects of smaller capacity incur significant expenses in:',
        bullets: [
          'Site development.',
          'Drawing separate transmission lines to the nearest substation.',
          'Procuring water.',
          'Creating other necessary infrastructure.',
        ],
        note: 'It also takes longer for project developers to acquire land, get all types of clearances and permissions, which ultimately delays the project.',
      },
      {
        id: 'mnre-s5-t2',
        title: 'CFA Pattern',
        isEnabled: true,
        sortOrder: 2,
        intro: 'Under the scheme, the Ministry provides:',
        bullets: [
          'Central Financial Assistance of up to Rs. 25 lakh per solar park for preparation of Detailed Project Report (DPR).',
          'CFA of up to Rs. 20.00 lakh per MW or 30% of the project cost, including Grid-connectivity cost, whichever is lower, is also provided on achieving the milestones prescribed in the scheme.',
        ],
        metricsHeading: 'Financial Assistance Limits',
        metrics: [
          {
            label: 'Detailed Project Report (DPR)',
            value: 'Up to Rs. 25 lakh',
            cap: 'Per solar park',
            note: 'Central Financial Assistance of up to Rs. 25 lakh per solar park for preparation of Detailed Project Report (DPR).',
          },
          {
            label: 'Solar Park & Grid Connectivity',
            value: 'Up to Rs. 20.00 lakh/MW',
            cap: 'Or 30% of project cost, whichever is lower',
            note: 'Including Grid-connectivity cost, provided on achieving the milestones prescribed in the scheme.',
          },
        ],
      },
    ],
  },
];

export const mnrePageTags: string[] = [
  'National Bio Energy Programme',
  'Biogas Programme',
  'Biomass Briquettes & Pellets',
  'Waste to Energy Programme',
  'Grid Connected Rooftop Solar',
  'Solar Parks & Ultra Mega Solar Power',
];

export const mnreEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with MNRE Subsidy Schemes?',
  description:
    'Get expert guidance on Biogas, Waste to Energy, Grid Connected Rooftop Solar, and Solar Parks & Ultra Mega Solar Power subsidy schemes, DPR preparation, and compliance.',
  buttonLabel: 'Get Expert Consultation',
  buttonUrl: '#service-enquiry',
};
