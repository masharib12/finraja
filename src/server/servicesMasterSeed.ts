import type { ServiceCategoryRecord, ServiceRecord } from '../types/cms.ts';
import {
  mofpiEnquirySection,
  mofpiPageTags,
  mofpiSchemeSections,
} from './mofpiSeed.ts';
import {
  pharmaceuticalEnquirySection,
  pharmaceuticalPageTags,
  pharmaceuticalSchemeSections,
} from './pharmaceuticalSeed.ts';
import {
  textileEnquirySection,
  textilePageTags,
  textileSchemeSections,
} from './textileSeed.ts';
import {
  nabardEnquirySection,
  nabardPageTags,
  nabardSchemeSections,
} from './nabardSeed.ts';
import {
  mnreEnquirySection,
  mnrePageTags,
  mnreSchemeSections,
} from './mnreSeed.ts';
import {
  deityEnquirySection,
  deityPageTags,
  deitySchemeSections,
} from './deitySeed.ts';
import {
  tourismEnquirySection,
  tourismPageTags,
  tourismSchemeSections,
} from './tourismSeed.ts';
import {
  nhbEnquirySection,
  nhbPageTags,
  nhbSchemeSections,
} from './nhbSeed.ts';
import {
  dairyEnquirySection,
  dairyPageTags,
  dairySchemeSections,
} from './dairySeed.ts';
import {
  smeIpoEnquirySection,
  smeIpoPageTags,
  smeIpoSchemeSections,
} from './smeIpoSeed.ts';
import {
  mainBoardIpoBannerHeading,
  mainBoardIpoEnquirySection,
  mainBoardIpoIntro,
  mainBoardIpoPageTags,
  mainBoardIpoSchemeSections,
} from './mainBoardIpoSeed.ts';
import {
  privateEquityEnquirySection,
  privateEquityPageTags,
  privateEquitySchemeSections,
} from './privateEquitySeed.ts';
import {
  termLoanWorkingCapitalEnquirySection,
  termLoanWorkingCapitalPageTags,
  termLoanWorkingCapitalSchemeSections,
} from './termLoanWorkingCapitalSeed.ts';
import {
  strategicInvestmentEnquirySection,
  strategicInvestmentPageTags,
  strategicInvestmentSchemeSections,
} from './strategicInvestmentSeed.ts';
import {
  mihanAerospaceBannerHeading,
  mihanAerospaceEnquirySection,
  mihanAerospacePageTags,
  mihanAerospaceSchemeSections,
} from './mihanAerospaceSeed.ts';
import {
  incorporationEnquirySection,
  incorporationPageTags,
  incorporationSchemeSections,
} from './incorporationSeed.ts';
import {
  trademarkRegistrationEnquirySection,
  trademarkRegistrationPageTags,
  trademarkRegistrationSchemeSections,
} from './trademarkRegistrationSeed.ts';
import {
  fdiFilingEnquirySection,
  fdiFilingPageTags,
  fdiFilingSchemeSections,
} from './fdiFilingSeed.ts';
import {
  femiFdiAdvisoryEnquirySection,
  femiFdiAdvisoryPageTags,
  femiFdiAdvisorySchemeSections,
} from './femiFdiAdvisorySeed.ts';
import {
  gstEnquirySection,
  gstPageTags,
  gstSchemeSections,
  incomeTaxEnquirySection,
  incomeTaxPageTags,
  incomeTaxSchemeSections,
  tdsEnquirySection,
  tdsPageTags,
  tdsSchemeSections,
} from './taxationServicesSeed.ts';

const NOW = '2026-12-30T00:00:00.000Z';

export const masterServiceCategories: ServiceCategoryRecord[] = [
  {
    id: 'scat-subsidy-incentives',
    slug: 'subsidy-government-incentives',
    name: 'Subsidy & Government Incentives',
    description:
      'Central Government subsidy advisory, documentation, and claim coordination across priority industrial and agri-allied sectors.',
    subLabel: 'Central Government Subsidy',
    icon: 'Landmark',
    isActive: true,
    sortOrder: 1,
    updatedAt: NOW,
  },
  {
    id: 'scat-ipo-advisory',
    slug: 'ipo-advisory',
    name: 'IPO Advisory',
    description:
      'Pre-listing readiness, governance strengthening, restructuring, and advisory support for SME and Main Board public offerings.',
    icon: 'BarChart3',
    isActive: true,
    sortOrder: 2,
    updatedAt: NOW,
  },
  {
    id: 'scat-project-financing',
    slug: 'project-financing',
    name: 'Project Financing',
    description:
      'Private equity readiness, bankable term loan & working capital syndication, and strategic investment advisory.',
    icon: 'TrendingUp',
    isActive: true,
    sortOrder: 3,
    updatedAt: NOW,
  },
  {
    id: 'scat-sez-consultancy',
    slug: 'sez-consultancy',
    name: 'SEZ Consultancy',
    description:
      'Specialized unit approval, BLUT execution, and compliance support for Special Economic Zones including MIHAN Aerospace.',
    icon: 'Plane',
    isActive: true,
    sortOrder: 4,
    updatedAt: NOW,
  },
  {
    id: 'scat-corporate-secretarial',
    slug: 'corporate-secretarial-services',
    name: 'Corporate Secretarial Services',
    description:
      'Company incorporation, statutory registrations, corporate governance filings, and trademark protection.',
    icon: 'Scale',
    isActive: true,
    sortOrder: 5,
    updatedAt: NOW,
  },
  {
    id: 'scat-rbi-forex',
    slug: 'rbi-forex-law-compliance',
    name: 'RBI & Forex Law Compliance',
    description:
      'Cross-border entity setup, FDI filings, FEMA advisory, and ongoing Reserve Bank of India compliance reporting.',
    icon: 'Globe',
    isActive: true,
    sortOrder: 6,
    updatedAt: NOW,
  },
  {
    id: 'scat-taxation',
    slug: 'taxation',
    name: 'Taxation',
    description:
      'Direct and indirect tax advisory and compliance covering TDS, GST, and Income Tax obligations.',
    icon: 'FileCheck2',
    isActive: true,
    sortOrder: 7,
    updatedAt: NOW,
  },
];

export const masterServices: ServiceRecord[] = [
  // =========================================================================
  // 1. Subsidy & Government Incentives — Central Government Subsidy (9)
  // =========================================================================
  {
    id: 'srv-food-processing',
    categoryId: 'scat-subsidy-incentives',
    slug: 'food-processing',
    destinationUrl: '/services/food-processing',
    category: 'Subsidy & Government Incentives',
    subGroup: 'Central Government Subsidy',
    title: 'Food Processing',
    pageHeading: 'Mofpi Consultants',
    shortDescription:
      'Advisory and filing support for eligible food processing, grading, cold-chain, and value-addition projects.',
    overview:
      'Finraja advises promoters, food processing enterprises, FPOs, and agri-infrastructure developers on Ministry of Food Processing Industries (MOFPI) schemes — from Mega Food Parks and Unit Scheme projects to Agro-Processing Clusters, Forward and Backward Linkages, HACCP implementation, and Operation Greens.',
    detailedContent:
      'Explore all six MOFPI schemes below with project components, patterns of financial assistance, grant release schedules, eligible organizations, and consultancy guidance.',
    icon: 'Wheat',
    iconImage: '',
    bannerImage: '',
    deliverables: [
      'Preliminary scheme applicability assessment for food processing units',
      'Alignment of machinery quotations, civil estimates, and project timelines',
      'Preparation and review of DPR, financial projections, and statutory annexures',
      'Online portal application filing and departmental query coordination',
      'Post-approval documentation and inspection readiness support',
    ],
    whatWeProvide: [
      'Preliminary scheme applicability assessment for food processing units',
      'Alignment of machinery quotations, civil estimates, and project timelines',
      'Preparation and review of DPR, financial projections, and statutory annexures',
      'Online portal application filing and departmental query coordination',
      'Post-approval documentation and inspection readiness support',
    ],
    whoCanBenefit: [
      'Entrepreneurs establishing new grain, spice, fruit, vegetable, or bakery processing plants',
      'Existing food businesses modernizing packaging, sorting, or preservation lines',
      'Cold-chain, warehouse, and pack-house promoters planning integrated facilities',
      'Agri-entrepreneurs and FPOs exploring value-added food manufacturing',
    ],
    keyBenefits: [
      'CA-reviewed financial structuring aligned with lender and authority expectations',
      'Reduced risk of procedural omissions prior to placing major equipment orders',
      'Coordinated tracking from initial application through verification stages',
      'Clear checklist-driven document management for promoters and technical teams',
    ],
    processSteps: [
      {
        title: 'Project Scope Review',
        description: 'Understand raw material, finished product, capacity, location, and investment outlay.',
      },
      {
        title: 'Scheme Mapping & Readiness',
        description: 'Check potentially relevant Central Government guidelines and document prerequisites.',
      },
      {
        title: 'DPR & Application Preparation',
        description: 'Compile project report, financial schedules, technical inputs, and statutory forms.',
      },
      {
        title: 'Submission & Follow-Up',
        description: 'Support online filing, respond to official clarifications, and assist with inspection readiness.',
      },
    ],
    requiredDocuments: [
      'Entity incorporation/registration records, PAN, GST, and promoter KYC',
      'Land ownership or lease agreement and proposed plant layout',
      'Plant, machinery, and utility quotations with itemized capacity details',
      'Project financing appraisal or bank sanction letter (where applicable)',
      'Prior audited financial statements (for expansion or modernization cases)',
    ],
    faqs: [
      {
        question: 'When is the right time to begin food processing subsidy advisory?',
        answer:
          'Consulting before finalizing machinery purchase orders, civil contracts, or bank sanctions helps align your project timeline with official guidelines.',
      },
      {
        question: 'Are subsidy percentages fixed or guaranteed?',
        answer:
          'No. All assistance levels, eligibility conditions, and approvals are determined solely by competent authorities under active official notifications.',
      },
    ],
    schemeSections: mofpiSchemeSections,
    pageTags: mofpiPageTags,
    enquirySection: mofpiEnquirySection,
    ctaLabel: 'Get Expert Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: true,
    needsContentReview: false,
    seoTitle: 'Mofpi Consultants | Food Processing Subsidy Advisory | Finraja',
    seoDescription:
      'Expert consultancy for MOFPI schemes: Mega Food Park, Unit Scheme, Agro-Processing Clusters, Forward & Backward Linkages, HACCP, and Operation Greens.',
    seoKeywords:
      'Mofpi Consultants, Mega Food Park Scheme, Unit Scheme, Agro Processing Cluster, Forward and Backward Linkages, HACCP Scheme, Operation Greens, Finraja',
    isActive: true,
    sortOrder: 1,
    updatedAt: NOW,
  },
  {
    id: 'srv-pharmaceuticals',
    categoryId: 'scat-subsidy-incentives',
    slug: 'pharmaceuticals',
    destinationUrl: '/services/pharmaceuticals',
    category: 'Subsidy & Government Incentives',
    subGroup: 'Central Government Subsidy',
    title: 'Pharmaceuticals',
    pageHeading: 'Pharmaceutical',
    shortDescription:
      'Advisory for Pharmaceutical and Medical Device Central Government subsidy schemes including AMD-CF, Common Facilities (CF), SPI, APICF, PTUAS, and RPTUAS.',
    overview:
      'Finraja supports pharmaceutical manufacturers, medical device cluster SPVs, MSMEs, and State-promoted implementing agencies across Central Government assistance schemes — including Assistance to Medical Device Clusters for Common Facilities (AMD-CF), Sub-Scheme: Assistance for Common Facilities (CF), and Strengthening of Pharmaceuticals Industry (SPI) covering APICF, PTUAS, and RPTUAS.',
    detailedContent:
      'Explore all three pharmaceutical and medical device scheme sections below with project components, physical and financial outlays, intended beneficiaries, incentives, turnover slabs, eligible activities, and expenditures.',
    icon: 'Pill',
    iconImage: '',
    bannerImage: '',
    deliverables: [
      'Assessment of project profile against applicable Central Government pharma schemes',
      'Financial modelling and DPR structuring for manufacturing or expansion units',
      'Alignment of capex invoicing and implementation milestones with guidelines',
      'Application filing, query resolution, and documentation audit support',
    ],
    whatWeProvide: [
      'Assessment of project profile against applicable Central Government pharma schemes',
      'Financial modelling and DPR structuring for manufacturing or expansion units',
      'Alignment of capex invoicing and implementation milestones with guidelines',
      'Application filing, query resolution, and documentation audit support',
    ],
    whoCanBenefit: [
      'Medical device manufacturing units forming SPVs (minimum 5 members) or State-promoted clusters',
      'Pharmaceutical clusters developing Common Infrastructure Facilities (CIF)',
      'Existing pharmaceutical manufacturing units with average turnover below Rs. 500 crore',
      'Pharma and medical device industry associations organizing sector events and studies',
    ],
    keyBenefits: [
      'Disciplined financial and regulatory review suited to capital-intensive pharma units',
      'Clear milestone tracking across licensing, financing, and incentive submissions',
      'Structured coordination between promoter finance teams and technical advisors',
    ],
    processSteps: [
      { title: 'Investment & Product Review', description: 'Evaluate product categories, plant location, and phased capex plan.' },
      { title: 'Policy Alignment Check', description: 'Map potential Central Government programs and compliance prerequisites.' },
      { title: 'Dossier & DPR Compilation', description: 'Prepare financial schedules, cost summaries, and certification packs.' },
      { title: 'Filing & Authority Liaison', description: 'Assist with portal submissions, clarifications, and milestone reviews.' },
    ],
    requiredDocuments: [
      'Corporate registration records, shareholding details, and promoter KYC',
      'Proposed product list, technical process summary, and plant layout',
      'Quotations for equipment, utilities, and laboratory infrastructure',
      'Relevant regulatory licenses or applications and historical financials (if existing)',
    ],
    faqs: [
      {
        question: 'Does Finraja handle pharmaceutical drug licensing itself?',
        answer:
          'Finraja focuses on financial, subsidy, taxation, and corporate compliance advisory while coordinating with your appointed technical/licensing specialists as needed.',
      },
      {
        question: 'Do eligibility rules differ between formulations and APIs?',
        answer:
          'Yes. Applicability varies by official scheme guidelines and requires project-specific verification against active notifications.',
      },
    ],
    schemeSections: pharmaceuticalSchemeSections,
    pageTags: pharmaceuticalPageTags,
    enquirySection: pharmaceuticalEnquirySection,
    ctaLabel: 'Get Expert Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'Pharmaceutical | AMD-CF, Common Facilities & SPI Subsidy Consultancy | Finraja',
    seoDescription:
      'Expert consultancy for Pharmaceutical and Medical Device schemes: AMD-CF, Sub-Scheme for Common Facilities (CF), SPI, APICF, PTUAS, and RPTUAS.',
    seoKeywords:
      'Pharmaceutical, AMD-CF Scheme, Common Facilities CF, SPI Scheme, APICF, PTUAS, RPTUAS Scheme, PMPDS Scheme, Finraja',
    isActive: true,
    sortOrder: 2,
    updatedAt: NOW,
  },
  {
    id: 'srv-textile-sector',
    categoryId: 'scat-subsidy-incentives',
    slug: 'textile-sector',
    destinationUrl: '/services/textile-sector',
    category: 'Subsidy & Government Incentives',
    subGroup: 'Central Government Subsidy',
    title: 'Textile Sector',
    pageHeading: 'Textile Schemes',
    shortDescription:
      'Advisory for Central Government textile schemes including PM MITRA Parks, Production Linked Incentive (PLI) Scheme for Textiles, NHDP, CSAPM, and Samarth.',
    overview:
      'Finraja assists textile manufacturers, apparel exporters, cluster implementing agencies, and State-level partners across Central Government textile programs — including PM Mega Integrated Textile Region and Apparel (PM MITRA) Parks, PLI Scheme for Textiles, National Handloom Development Programme (NHDP), CSAPM, and Samarth.',
    detailedContent:
      'Explore all three textile scheme sections below covering eligibility and modalities, funding patterns, Competitive Incentive Support (CIS), PLI turnover slabs, handloom components, and jute sector initiatives.',
    icon: 'Shirt',
    iconImage: '',
    bannerImage: '',
    deliverables: [
      'Review of proposed textile value-chain activity against active policy guidelines',
      'Capex and machinery specification alignment for DPR preparation',
      'Loan sanction and invoice trail verification support',
      'Portal submission assistance and periodic claim documentation',
    ],
    whatWeProvide: [
      'Review of proposed textile value-chain activity against active policy guidelines',
      'Capex and machinery specification alignment for DPR preparation',
      'Loan sanction and invoice trail verification support',
      'Portal submission assistance and periodic claim documentation',
    ],
    whoCanBenefit: [
      'State Governments and anchor investors establishing PM MITRA Parks',
      'MMF and Technical Textiles companies applying under PLI Scheme Part 1 or Part 2',
      'Handloom clusters, societies, and marketing implementing agencies under NHDP',
      'Jute Diversified Products (JDP) manufacturers applying under CSAPM',
    ],
    keyBenefits: [
      'Structured coordination between bank term loans and subsidy compliance',
      'Careful review of machinery invoicing and installation records',
      'Dedicated advisory support through inspection and verification stages',
    ],
    processSteps: [
      { title: 'Value-Chain Assessment', description: 'Review segment, machinery technology, scale, and location.' },
      { title: 'Timeline & Guideline Check', description: 'Align proposed procurement and commissioning dates with official rules.' },
      { title: 'Application & DPR Build', description: 'Compile technical specs, cost schedules, and CA certifications.' },
      { title: 'Submission & Claim Support', description: 'Coordinate filings, query replies, and verification paperwork.' },
    ],
    requiredDocuments: [
      'Business registration, PAN, GST, and Udyam/CIN documentation',
      'Detailed machinery quotations, technical specifications, and supplier details',
      'Factory land/shed documents and project implementation schedule',
      'Bank term loan sanction records and audited accounts (where applicable)',
    ],
    faqs: [
      {
        question: 'Should we check scheme guidelines before ordering textile machinery?',
        answer:
          'Yes. Some programs prescribe specific documentation, payment modes, or approval sequences prior to equipment acquisition.',
      },
      {
        question: 'Does this cover technical textiles as well as apparel units?',
        answer:
          'We evaluate applicability across multiple textile sub-sectors based on the official notifications active at the time of application.',
      },
    ],
    schemeSections: textileSchemeSections,
    pageTags: textilePageTags,
    enquirySection: textileEnquirySection,
    ctaLabel: 'Get Expert Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'Textile Schemes | PM MITRA, PLI, NHDP & Jute Sector Advisory | Finraja',
    seoDescription:
      'Consultancy for Textile Schemes: PM MITRA Parks, PLI Scheme for Textiles, National Handloom Development Programme (NHDP), CSAPM, and Samarth.',
    seoKeywords:
      'Textile Schemes, PM MITRA Parks, PLI Scheme for Textiles, NHDP Scheme, CSAPM Scheme, Samarth, Finraja',
    isActive: true,
    sortOrder: 3,
    updatedAt: NOW,
  },
  {
    id: 'srv-nabard',
    categoryId: 'scat-subsidy-incentives',
    slug: 'nabard',
    destinationUrl: '/services/nabard',
    category: 'Subsidy & Government Incentives',
    subGroup: 'Central Government Subsidy',
    title: 'NABARD',
    pageHeading: 'NABARD Consultants',
    shortDescription:
      'Advisory for NABARD-linked schemes including Agricultural Marketing Infrastructure (AMI) Sub-Scheme and Dairy Entrepreneurship Development Scheme (DEDS — Closed/Temporarily Closed).',
    overview:
      'Finraja assists farmers, FPOs/FPCs, SHGs, cooperatives, agri-entrepreneurs, and State Agencies with NABARD-linked subsidy programs — including eligible marketing infrastructure, storage, primary processing, mini oil expellers, mini daal mills, and dairy entrepreneurship guidance.',
    detailedContent:
      'Explore both NABARD scheme sections below with eligible marketing infrastructure, pattern of assistance, eligible beneficiaries, subsidy rate tables, and funding patterns. Note: Dairy Entrepreneurship Development Scheme (DEDS) is currently marked Closed/Temporarily Closed.',
    icon: 'Sprout',
    iconImage: '',
    bannerImage: '',
    deliverables: [
      'Preliminary project alignment with applicable NABARD-linked programs',
      'Preparation of bankable DPRs and financial viability schedules',
      'Coordination with lending bank branches for proposal submission',
      'Documentation checklist review and follow-up support',
    ],
    whatWeProvide: [
      'Preliminary project alignment with applicable NABARD-linked programs',
      'Preparation of bankable DPRs and financial viability schedules',
      'Coordination with lending bank branches for proposal submission',
      'Documentation checklist review and follow-up support',
    ],
    whoCanBenefit: [
      'Individuals, Farmers/Growers, FPOs/FPCs (min. 50 farmer members), and SHGs',
      'Partnership/Proprietary Firms, Companies/Corporations, and NGOs',
      'Cooperatives, Autonomous Bodies, Local Bodies/Panchayats, and State Agencies',
      'APMCs, Regulated Market Committees, and rural haat/RPM promoters',
    ],
    keyBenefits: [
      'Clear alignment between technical project design and bank appraisal norms',
      'CA-reviewed cash-flow projections suited for agri-business seasonality',
      'Organized submission pack minimizing repeated bank clarifications',
    ],
    processSteps: [
      { title: 'Eligibility & Concept Review', description: 'Assess rural project activity, location, and entity profile.' },
      { title: 'Bankable DPR Preparation', description: 'Build detailed financial projections, asset costs, and revenue assumptions.' },
      { title: 'Bank Coordination', description: 'Support submission through eligible financing institutions.' },
      { title: 'Compliance Follow-Up', description: 'Assist with post-sanction documentation and claim-stage checklists.' },
    ],
    requiredDocuments: [
      'Entity/FPO/promoter KYC and statutory registration records',
      'Agri-land ownership or lease documents and site plan',
      'Civil construction estimates and machinery/equipment quotations',
      'Existing bank statements and historical financials (if operational)',
    ],
    faqs: [
      {
        question: 'Are NABARD-linked proposals submitted directly or through banks?',
        answer:
          'Many programs are routed through commercial banks, cooperative banks, or eligible financial institutions; the exact channel depends on the specific active circular.',
      },
      {
        question: 'Can Finraja assist Farmer Producer Organizations (FPOs)?',
        answer:
          'Yes. We support FPOs with corporate compliance, project reports, and structured funding/incentive documentation.',
      },
    ],
    schemeSections: nabardSchemeSections,
    pageTags: nabardPageTags,
    enquirySection: nabardEnquirySection,
    ctaLabel: 'Get NABARD Consultancy',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'NABARD Consultants | AMI & DEDS Subsidy Advisory | Finraja',
    seoDescription:
      'Consultancy for NABARD schemes including Agricultural Marketing Infrastructure (AMI) Sub-Scheme and Dairy Entrepreneurship Development Scheme (DEDS).',
    seoKeywords:
      'NABARD Consultants, AMI Scheme For Agricultural Marketing, DEDS Scheme, NABARD subsidy consultancy, Finraja',
    isActive: true,
    sortOrder: 4,
    updatedAt: NOW,
  },
  {
    id: 'srv-renewable-energy',
    categoryId: 'scat-subsidy-incentives',
    slug: 'renewable-energy',
    destinationUrl: '/services/renewable-energy',
    category: 'Subsidy & Government Incentives',
    subGroup: 'Central Government Subsidy',
    title: 'Renewable Energy',
    pageHeading: 'MNRE Subsidy Consultants',
    shortDescription:
      'Advisory for Ministry of New and Renewable Energy (MNRE) schemes including Biogas Programme, Waste to Energy, Grid Connected Rooftop Solar, and Solar Parks & Ultra Mega Solar Power.',
    overview:
      'Finraja assists renewable energy developers, industrial units, farmers, FPOs, registered Gaushalas, and residential consumers with Ministry of New and Renewable Energy (MNRE) schemes — covering the National Bio Energy Programme (Biogas), Biomass Briquettes & Pellets (source content flagged for review), Waste to Energy, Grid Connected Rooftop Solar, and Solar Parks & Ultra Mega Solar Power Projects.',
    detailedContent:
      'Explore all five MNRE scheme sections below with project components, Central Financial Assistance (CFA) patterns, programme conditions, portal mechanisms, and consultation guidance. Note: Scheme 2 contains a source-content mismatch (CGSS startup eligibility under a biomass heading) and is flagged for review in the Admin CMS.',
    icon: 'Sun',
    iconImage: '',
    bannerImage: '',
    deliverables: [
      'Financial feasibility and project cost-benefit modelling',
      'Mapping of applicable clean-energy incentive frameworks',
      'Coordination of DPR, lender documents, and technical vendor inputs',
      'Application filing and post-commissioning compliance review',
    ],
    whatWeProvide: [
      'Financial feasibility and project cost-benefit modelling',
      'Mapping of applicable clean-energy incentive frameworks',
      'Coordination of DPR, lender documents, and technical vendor inputs',
      'Application filing and post-commissioning compliance review',
    ],
    whoCanBenefit: [
      'Manufacturing units installing captive solar or clean-energy generation',
      'Bio-energy, CBG, biomass pellet, and waste-to-energy developers',
      'Commercial establishments evaluating energy-efficiency upgrades',
      'Industrial parks integrating renewable utility infrastructure',
    ],
    keyBenefits: [
      'Realistic payback and cash-flow modelling independent of equipment vendors',
      'Structured coordination across tax depreciation, project debt, and incentives',
      'Clear statutory documentation supporting institutional lending',
    ],
    processSteps: [
      { title: 'Project & Capacity Assessment', description: 'Review energy demand, technology choice, site suitability, and investment scale.' },
      { title: 'Financial & Policy Review', description: 'Evaluate financing structure and potentially applicable incentive programs.' },
      { title: 'DPR & Submission Prep', description: 'Compile technical quotes, financial models, and required statutory forms.' },
      { title: 'Commissioning Support', description: 'Assist with final cost verification and compliance documentation.' },
    ],
    requiredDocuments: [
      'Entity documents, PAN, GST, and electricity utility bills/load profile',
      'EPC vendor quotations and technical generation estimates',
      'Land/rooftop ownership or lease agreements',
      'Board approvals and audited financial statements (for commercial units)',
    ],
    faqs: [
      {
        question: 'Does Finraja supply solar or renewable equipment?',
        answer:
          'No. We provide independent financial, taxation, project finance, and subsidy consultancy services alongside your chosen EPC vendor.',
      },
      {
        question: 'Are commercial solar subsidies guaranteed for every industry?',
        answer:
          'No. Incentive eligibility depends strictly on technology type, capacity, project category, and active official notifications.',
      },
    ],
    schemeSections: mnreSchemeSections,
    pageTags: mnrePageTags,
    enquirySection: mnreEnquirySection,
    ctaLabel: 'Get Expert Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: true,
    seoTitle: 'MNRE Subsidy Consultants | Solar, Biogas & Waste to Energy | Finraja',
    seoDescription:
      'Advisory for MNRE schemes including Biogas Programme, Waste to Energy, Grid Connected Rooftop Solar, and Solar Parks & Ultra Mega Solar Power.',
    seoKeywords:
      'MNRE Subsidy Consultants, Biogas Programme, Waste to Energy CFA, Grid Connected Rooftop Solar, Solar Parks, Finraja',
    isActive: true,
    sortOrder: 5,
    updatedAt: NOW,
  },
  {
    id: 'srv-research-development',
    categoryId: 'scat-subsidy-incentives',
    slug: 'research-development',
    destinationUrl: '/services/research-development',
    category: 'Subsidy & Government Incentives',
    subGroup: 'Central Government Subsidy',
    title: 'Research & Development',
    pageHeading: 'Subsidy For Electronics and Information Technology (DeitY)',
    shortDescription:
      'Advisory for Semiconductor Fabs in India, PLI 2.0 for IT Hardware, PLI for IT Hardware, and Electronic Manufacturing Clusters (EMC) schemes.',
    overview:
      'Finraja Consultancy Private Limited advises electronics, IT hardware, semiconductor, and ESDM enterprises on DeitY / Central Government schemes — covering Semiconductor Fabs in India, Production Linked Incentive (PLI) 2.0 for IT Hardware, PLI for IT Hardware, and Electronic Manufacturing Clusters (EMC).',
    detailedContent:
      'Explore all four Electronics and Information Technology (DeitY) schemes below across ten interactive tabs covering activity and area norms, fiscal support eligibility, applicant category thresholds, incremental investment and sales schedules, proposed incentive rates, and EMC financial assistance.',
    icon: 'Microscope',
    iconImage: '',
    bannerImage: '',
    deliverables: [
      'Review of proposed R&D scope and expenditure structure',
      'Budget preparation, cost-head mapping, and utilization schedule design',
      'Support for grant proposal financial sections and statutory annexures',
      'Ongoing R&D accounting alignment and documentation discipline',
    ],
    whatWeProvide: [
      'Review of proposed R&D scope and expenditure structure',
      'Budget preparation, cost-head mapping, and utilization schedule design',
      'Support for grant proposal financial sections and statutory annexures',
      'Ongoing R&D accounting alignment and documentation discipline',
    ],
    whoCanBenefit: [
      'Manufacturing firms establishing in-house testing or R&D centers',
      'Technology, engineering, and pharma businesses developing new products',
      'Collaborative industry-academia innovation projects',
      'Growing enterprises formalizing R&D accounting for compliance',
    ],
    keyBenefits: [
      'Segregated cost-tracking frameworks that support audit readiness',
      'Coordinated tax and financial advisory around innovation spend',
      'Clear milestone-linked financial documentation for grant reviewers',
    ],
    processSteps: [
      { title: 'R&D Scope Review', description: 'Understand innovation objectives, team structure, and capital/revenue spend.' },
      { title: 'Program Alignment', description: 'Identify potentially applicable Central Government R&D frameworks.' },
      { title: 'Financial Dossier Build', description: 'Structure budgets, milestone plans, and supporting institutional documents.' },
      { title: 'Submission & Reporting', description: 'Support portal filings and periodic utilization documentation.' },
    ],
    requiredDocuments: [
      'Company incorporation documents, audited financials, and tax registrations',
      'Technical project note, innovation milestones, and researcher profiles',
      'Equipment quotations, lab layout, and itemized R&D budget',
      'Existing intellectual property or collaboration MOUs (if applicable)',
    ],
    faqs: [
      {
        question: 'Can both capital and operating R&D expenses be tracked in one framework?',
        answer:
          'Yes. Proper ledger segregation helps maintain clear documentation for internal reviews, auditors, and any applicable grant reporting.',
      },
      {
        question: 'Are R&D tax deductions or grants automatically available?',
        answer:
          'No. Recognition, tax eligibility, and grant awards depend strictly on statutory conditions and approval by the relevant department.',
      },
    ],
    schemeSections: deitySchemeSections,
    pageTags: deityPageTags,
    enquirySection: deityEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'Subsidy For Electronics and Information Technology (DeitY) | Finraja',
    seoDescription:
      'Advisory for Semiconductor Fabs in India, PLI 2.0 for IT Hardware, PLI for IT Hardware, and Electronic Manufacturing Clusters (EMC) schemes.',
    seoKeywords:
      'Subsidy For Electronics and Information Technology, DeitY, Semiconductor Fabs in India, PLI 2.0 for IT Hardware, PLI for IT Hardware, EMC Scheme, Finraja',
    isActive: true,
    sortOrder: 6,
    updatedAt: NOW,
  },
  {
    id: 'srv-tourism',
    categoryId: 'scat-subsidy-incentives',
    slug: 'tourism',
    destinationUrl: '/services/tourism',
    category: 'Subsidy & Government Incentives',
    subGroup: 'Central Government Subsidy',
    title: 'Tourism',
    pageHeading: 'Maharashtra Tourism Policy',
    shortDescription:
      'Advisory for Maharashtra Tourism Policy 2016 covering eligible tourism units, Mega/Ultra Mega classification thresholds, fiscal incentives, and MSME benefits.',
    overview:
      'Finraja Consultancy Private Limited advises hospitality promoters, resorts, heritage properties, amusement parks, eco-tourism developers, and wellness operators under Maharashtra Tourism Policy 2016 — covering project classification thresholds, zone-wise fiscal incentives for Mega, Ultra Mega, and MSME tourism units, VAT reimbursement conditions, and tax and duty exemptions.',
    detailedContent:
      'Explore all five Maharashtra Tourism Policy sections below covering Policy Coverage and the 19 Eligible Units, Mega / Ultra Mega classification thresholds, fiscal incentives and VAT reimbursement conditions, MSME unit incentives, and the 11 independent eligible tourism categories.',
    icon: 'Compass',
    iconImage: '',
    bannerImage: '',
    deliverables: [
      'Hospitality project feasibility analysis and financial projections',
      'Assessment under Maharashtra Tourism Policy 2016 zones and project classifications',
      'DPR preparation aligned with lender and approval authority needs',
      'Statutory registration, taxation, and compliance coordination',
    ],
    whatWeProvide: [
      'Hospitality project feasibility analysis and financial projections',
      'Assessment under Maharashtra Tourism Policy 2016 zones and project classifications',
      'DPR preparation aligned with lender and approval authority needs',
      'Statutory registration, taxation, and compliance coordination',
    ],
    whoCanBenefit: [
      'Promoters developing hotels, resorts, eco-tourism, or wellness retreats',
      'Operators renovating or upgrading heritage and boutique properties',
      'Convention, banqueting, and tourism-infrastructure investors',
      'Hospitality groups expanding across emerging destinations',
    ],
    keyBenefits: [
      'Realistic occupancy and payback modelling for hospitality lenders',
      'Integrated advisory covering project finance, GST, and corporate setup',
      'Structured documentation discipline throughout construction milestones',
    ],
    processSteps: [
      { title: 'Concept & Site Review', description: 'Evaluate property location, room/facility mix, and projected investment.' },
      { title: 'Feasibility & Financial Model', description: 'Prepare multi-year revenue, occupancy, and cash-flow projections.' },
      { title: 'Incentive & Lender Prep', description: 'Align DPR with bank appraisal and applicable policy prerequisites.' },
      { title: 'Documentation Follow-Up', description: 'Assist with filing readiness and post-approval checklists.' },
    ],
    requiredDocuments: [
      'Entity records, promoter KYC, and GST/PAN registrations',
      'Land title/lease papers, building plans, and local approvals',
      'Construction cost estimates, interior BOQs, and equipment quotes',
      'Operational track record or audited financials (for existing groups)',
    ],
    faqs: [
      {
        question: 'Does Finraja prepare DPRs for new hotels and resorts?',
        answer:
          'Yes. We prepare bankable feasibility reports and financial models tailored for hospitality and tourism infrastructure projects.',
      },
      {
        question: 'Are tourism incentives uniform across all locations?',
        answer:
          'No. Eligibility varies based on location zone (Zone A, Zone B, Zone C, STZ/STD), project classification, investment size, and current official notifications.',
      },
    ],
    schemeSections: tourismSchemeSections,
    pageTags: tourismPageTags,
    enquirySection: tourismEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'Maharashtra Tourism Policy | Tourism Subsidy Advisory | Finraja',
    seoDescription:
      'Maharashtra Tourism Policy 2016 eligibility, 19 eligible units, Mega/Ultra Mega classification thresholds, fiscal incentives, MSME benefits, and advisory.',
    seoKeywords:
      'Maharashtra Tourism Policy, Maharashtra Tourism Policy 2016, Mega Project tourism incentives, MSME tourism subsidy Maharashtra, MTDC incentives, Finraja',
    isActive: true,
    sortOrder: 7,
    updatedAt: NOW,
  },
  {
    id: 'srv-horticulture-nhb',
    categoryId: 'scat-subsidy-incentives',
    slug: 'horticulture-schemes-nhb',
    destinationUrl: '/services/horticulture-schemes-nhb',
    category: 'Subsidy & Government Incentives',
    subGroup: 'Central Government Subsidy',
    title: 'Horticulture Schemes (NHB)',
    pageHeading: 'Commercial Horticulture Development',
    shortDescription:
      'Advisory for all six National Horticulture Board (NHB) schemes covering open-field horticulture, protected cover, PHM, cold storage, technology transfer, and market information.',
    overview:
      'Finraja Consultancy Private Limited advises farmers, agri-enterprises, cold storage developers, and horticulture promoters across all six National Horticulture Board (NHB) schemes — including open field and protected cover commercial horticulture, Integrated Post Harvest Management (PHM), cold storage capital investment subsidies, Technology Development and Transfer, and Market Information Service.',
    detailedContent:
      'Explore all six Commercial Horticulture Development (NHB) schemes below with eligible project components, areas, crops, subsidy percentages, maximum limits, technical scrutiny norms, event assistance tables, and market information activities.',
    icon: 'Layers',
    iconImage: '',
    bannerImage: '',
    deliverables: [
      'Preliminary project review against applicable NHB guideline categories',
      'Bankable DPR and financial viability modelling',
      'Coordination of technical cost estimates, quotations, and land records',
      'Submission tracking and inspection documentation checklist support',
    ],
    whatWeProvide: [
      'Preliminary project review against applicable NHB guideline categories',
      'Bankable DPR and financial viability modelling',
      'Coordination of technical cost estimates, quotations, and land records',
      'Submission tracking and inspection documentation checklist support',
    ],
    whoCanBenefit: [
      'Farmers and agri-enterprises building polyhouses or shade-net units',
      'Cold storage, CA store, and ripening chamber promoters',
      'Commercial nurseries and orchard development investors',
      'Integrated post-harvest pack-house and grading facility operators',
    ],
    keyBenefits: [
      'Coordinated alignment between financing banks and technical specifications',
      'Clear pre-inspection document readiness reducing delays',
      'Practical financial projections accounting for crop and storage cycles',
    ],
    processSteps: [
      { title: 'Project Profile Review', description: 'Understand crop/storage activity, acreage, location, and proposed technology.' },
      { title: 'Guideline & Bank Alignment', description: 'Review current NHB prerequisites and term-loan coordination steps.' },
      { title: 'DPR & Annexures Build', description: 'Compile technical quotes, cost schedules, and statutory documents.' },
      { title: 'Filing & Verification Support', description: 'Assist with portal documentation, queries, and inspection readiness.' },
    ],
    requiredDocuments: [
      'Promoter/entity KYC, land records (7/12 or title/lease), and site layout',
      'Detailed technical estimates for polyhouse, cold storage, or equipment',
      'Bank loan appraisal/sanction documents (where applicable)',
      'Soil/water test notes and cropping plan (for cultivation projects)',
    ],
    faqs: [
      {
        question: 'Can Finraja assist with cold storage and ripening chamber proposals?',
        answer:
          'Yes. We support DPR structuring, financing coordination, and documentation readiness for eligible post-harvest infrastructure.',
      },
      {
        question: 'Are NHB cost norms fixed permanently?',
        answer:
          'No. Cost norms, ceilings, and application rules are periodically updated by the Board and must always be checked against the latest circular.',
      },
    ],
    schemeSections: nhbSchemeSections,
    pageTags: nhbPageTags,
    enquirySection: nhbEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'Commercial Horticulture Development | Horticulture Schemes (NHB) | Finraja',
    seoDescription:
      'Complete guide to NHB schemes: open field and protected cover horticulture, PHM, cold storage subsidy, technology development & transfer, and market information service.',
    seoKeywords:
      'Commercial Horticulture Development, Horticulture Schemes NHB, NHB cold storage subsidy, protected cover polyhouse subsidy, Integrated Post Harvest Management, Finraja',
    isActive: true,
    sortOrder: 8,
    updatedAt: NOW,
  },
  {
    id: 'srv-dairy',
    categoryId: 'scat-subsidy-incentives',
    slug: 'dairy',
    destinationUrl: '/services/dairy',
    category: 'Subsidy & Government Incentives',
    subGroup: 'Central Government Subsidy',
    title: 'Dairy',
    pageHeading: 'DAHB Subsidy Consultants',
    shortDescription:
      'Advisory for Rashtriya Gokul Mission and Dairy Entrepreneurship Development Scheme (DEDS) covering objectives, eligible beneficiaries, funding patterns, and financial assistance.',
    overview:
      'Finraja Consultancy Private Limited advises dairy farmers, entrepreneurs, cooperatives, and organized/unorganized dairy groups on Central Government dairy subsidy initiatives — including the Rashtriya Gokul Mission and the Dairy Entrepreneurship Development Scheme (DEDS) implemented through NABARD.',
    detailedContent:
      'Explore both schemes below — Rashtriya Gokul Mission and Dairy Entrepreneurship Development Scheme (DEDS) — with complete objectives, eligible beneficiaries, funding patterns, subsidy percentages, and project component assistance tables.',
    icon: 'Milk',
    iconImage: '',
    bannerImage: '',
    deliverables: [
      'Financial feasibility and DPR structuring for dairy processing or farm projects',
      'Assessment under Rashtriya Gokul Mission and DEDS funding frameworks',
      'Bank sanction and working-capital sequencing guidance',
      'Application documentation review and milestone follow-up',
    ],
    whatWeProvide: [
      'Financial feasibility and DPR structuring for dairy processing or farm projects',
      'Assessment under Rashtriya Gokul Mission and DEDS funding frameworks',
      'Bank sanction and working-capital sequencing guidance',
      'Application documentation review and milestone follow-up',
    ],
    whoCanBenefit: [
      'Dairy entrepreneurs setting up chilling centers or milk processing plants',
      'Value-added dairy producers (paneer, curd, ghee, ice cream, cheese)',
      'Dairy cooperatives, FPOs, and organized commercial dairy farms',
      'Existing plants modernizing pasteurization or cold-chain capacity',
    ],
    keyBenefits: [
      'Structured financial projections incorporating procurement and cold-chain costs',
      'Integrated CA support for bank debt, GST, and subsidy compliance',
      'Clear checklists for civil, machinery, and regulatory paperwork',
    ],
    processSteps: [
      { title: 'Capacity & Concept Review', description: 'Review daily milk handling capacity, product mix, and location.' },
      { title: 'Financial & Policy Check', description: 'Map capital requirements against financing and active program frameworks.' },
      { title: 'DPR & Application Build', description: 'Prepare detailed project reports, quotations, and annexures.' },
      { title: 'Filing & Support', description: 'Coordinate submissions, lender follow-up, and verification documentation.' },
    ],
    requiredDocuments: [
      'Entity/cooperative registration, PAN, GST, and promoter KYC',
      'Land title/lease papers, building estimates, and layout drawings',
      'Quotations for processing, chilling, and utility equipment',
      'Milk procurement plan and audited financials (if existing unit)',
    ],
    faqs: [
      {
        question: 'Does Finraja support both milk processing plants and dairy infrastructure?',
        answer:
          'Yes. We advise on financial modelling, project financing, and documentation across eligible dairy processing and chilling activities.',
      },
      {
        question: 'Are subsidy amounts guaranteed for dairy projects?',
        answer:
          'No. Final approval and assistance always depend on official scheme notifications and verification by the competent authority.',
      },
    ],
    schemeSections: dairySchemeSections,
    pageTags: dairyPageTags,
    enquirySection: dairyEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'DAHB Subsidy Consultants | Dairy | Finraja',
    seoDescription:
      'Advisory for Rashtriya Gokul Mission and Dairy Entrepreneurship Development Scheme (DEDS) — objectives, beneficiaries, funding patterns, and financial assistance.',
    seoKeywords:
      'DAHB Subsidy Consultants, Rashtriya Gokul Mission, DEDS Scheme, Dairy Entrepreneurship Development Scheme, dairy subsidy consultant, Finraja',
    isActive: true,
    sortOrder: 9,
    updatedAt: NOW,
  },

  // =========================================================================
  // 2. IPO Advisory (2)
  // =========================================================================
  {
    id: 'srv-sme-ipo',
    categoryId: 'scat-ipo-advisory',
    slug: 'sme-ipo',
    destinationUrl: '/services/sme-ipo',
    category: 'IPO Advisory',
    title: 'SME IPO',
    pageHeading: 'SME IPO',
    shortDescription:
      'Complete guide to SME Listing in India covering BSE SME, NSE EMERGE, eligibility criteria, SEBI ICDR Chapter XB (Sections 106M–106V), Fixed Price vs Book Building, Listing Without IPO, and Main Board comparison.',
    overview:
      'Finraja Consultancy Private Limited advises growing Indian enterprises on SME Exchange listings across BSE SME and NSE EMERGE. Explore all sections below covering the SME listing introduction, benefits, eligibility criteria, SEBI Chapter XB guidelines (Sections 106M to 106V), IPO and non-IPO listing methods, book building systems, market timings, and Main Board vs SME Exchange comparison.',
    detailedContent:
      'Explore all 10 SME IPO sections below plus the five reference tags, followed by the registration form connected directly to our advisory desk.',
    icon: 'BarChart3',
    iconImage: '',
    bannerImage: '',
    deliverables: [
      'Comprehensive pre-IPO readiness assessment across finance and secretarial records',
      'Entity conversion, capital restructuring, and shareholding alignment',
      'Data-room coordination with merchant bankers, auditors, and legal counsel',
      'Board governance strengthening and post-listing compliance planning',
    ],
    whatWeProvide: [
      'Comprehensive pre-IPO readiness assessment across finance and secretarial records',
      'Entity conversion, capital restructuring, and shareholding alignment',
      'Data-room coordination with merchant bankers, auditors, and legal counsel',
      'Board governance strengthening and post-listing compliance planning',
    ],
    whoCanBenefit: [
      'Growing private limited companies exploring SME exchange listings',
      'Family-owned industrial and service businesses formalizing governance',
      'Mid-size enterprises seeking growth capital and institutional visibility',
    ],
    keyBenefits: [
      'Combined Chartered Accountant and Company Secretary promoter oversight',
      'Early detection of historical filing or governance gaps before diligence',
      'Structured coordination reducing execution friction with offer intermediaries',
    ],
    processSteps: [
      { title: 'Diagnostic Readiness Review', description: 'Evaluate historical records, governance structure, and listing goals.' },
      { title: 'Structuring & Cleanup', description: 'Execute required conversions, capital alignments, and secretarial updates.' },
      { title: 'Valuation & Data Room', description: 'Prepare organized financial and corporate documentation for diligence.' },
      { title: 'Offer Coordination', description: 'Support promoter teams through query responses and transition readiness.' },
    ],
    requiredDocuments: [
      'Historical audited financial statements and tax returns',
      'Incorporation records, MOA/AOA, and complete shareholding history',
      'ROC/MCA compliance records and board minutes',
      'Business overview, capacity data, and customer/vendor summaries',
    ],
    faqs: [
      {
        question: 'Does Finraja act as a SEBI-registered merchant banker?',
        answer:
          'No. Finraja provides independent CA/CS pre-IPO advisory, restructuring, and documentation coordination alongside appointed SEBI-registered intermediaries.',
      },
      {
        question: 'How early should SME IPO preparation begin?',
        answer:
          'Starting preparation well in advance gives management adequate time to strengthen governance, align financial records, and complete restructuring smoothly.',
      },
    ],
    schemeSections: smeIpoSchemeSections,
    pageTags: smeIpoPageTags,
    enquirySection: smeIpoEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: true,
    needsContentReview: false,
    seoTitle: 'SME IPO | Finraja Consultancy',
    seoDescription:
      'Complete SME IPO guide covering BSE SME, NSE EMERGE, eligibility criteria, SEBI Chapter XB (Sections 106M–106V), Fixed Price vs Book Building, Listing Without IPO, and Main Board comparison.',
    seoKeywords:
      'SME IPO, BSE SME, NSE EMERGE, SEBI Chapter XB, 106M to 106V, Book Building Method, Listing Without IPO, Main Board vs SME Listing, Finraja',
    isActive: true,
    sortOrder: 10,
    updatedAt: NOW,
  },
  {
    id: 'srv-main-board-ipo',
    categoryId: 'scat-ipo-advisory',
    slug: 'main-board-ipo',
    destinationUrl: '/services/main-board-ipo',
    category: 'IPO Advisory',
    subGroup: 'Taxation Service',
    title: 'Main Board IPO',
    pageHeading: 'Taxation',
    shortDescription: mainBoardIpoIntro,
    overview: '',
    detailedContent: mainBoardIpoBannerHeading,
    icon: 'Landmark',
    iconImage: '',
    bannerImage: '',
    deliverables: [],
    whatWeProvide: [],
    whoCanBenefit: [],
    keyBenefits: [],
    processSteps: [],
    requiredDocuments: [],
    faqs: [],
    schemeSections: mainBoardIpoSchemeSections,
    pageTags: mainBoardIpoPageTags,
    enquirySection: mainBoardIpoEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'Main Board IPO | Taxation | Finraja',
    seoDescription:
      'Main Board IPO Services: Unlocking Growth Potential. Taking your company public through a main board IPO is a monumental step that opens up new avenues for capital, credibility, and expansion.',
    seoKeywords:
      'Main Board IPO, Taxation Service, Taxation, Main Board IPO Services, Unlocking Growth Potential, Finraja',
    isActive: true,
    sortOrder: 11,
    updatedAt: NOW,
  },

  // =========================================================================
  // 3. Project Financing (3)
  // =========================================================================
  {
    id: 'srv-private-equity',
    categoryId: 'scat-project-financing',
    slug: 'private-equity',
    destinationUrl: '/services/private-equity',
    category: 'Project Financing',
    title: 'Private Equity Services',
    pageHeading: 'Private Equity Service',
    shortDescription:
      'Growth Capital, Buyouts and Acquisitions, Recapitalization, and Exit Strategies.',
    overview: '',
    detailedContent: '',
    icon: 'Handshake',
    iconImage: '',
    bannerImage: '',
    deliverables: [],
    whatWeProvide: [],
    whoCanBenefit: [],
    keyBenefits: [],
    processSteps: [],
    requiredDocuments: [],
    faqs: [],
    schemeSections: privateEquitySchemeSections,
    pageTags: privateEquityPageTags,
    enquirySection: privateEquityEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'Private Equity Service | Private Equity Services | Finraja',
    seoDescription:
      'Private Equity Service covering Growth Capital, Buyouts and Acquisitions, Recapitalization, and Exit Strategies.',
    seoKeywords:
      'Private Equity Services, Private Equity Service, Growth Capital, Buyouts and Acquisitions, Recapitalization, Exit Strategies, Finraja',
    isActive: true,
    sortOrder: 12,
    updatedAt: NOW,
  },
  {
    id: 'srv-term-loan-wc',
    categoryId: 'scat-project-financing',
    slug: 'term-loan-working-capital',
    destinationUrl: '/services/term-loan-working-capital',
    category: 'Project Financing',
    title: 'Debit – Term Loan & Working Capital',
    pageHeading: 'Project Financing Advisor',
    shortDescription:
      'Term Loans, Working Capital Loans, and Debt Financing Services.',
    overview: '',
    detailedContent: '',
    icon: 'Coins',
    iconImage: '',
    bannerImage: '',
    deliverables: [],
    whatWeProvide: [],
    whoCanBenefit: [],
    keyBenefits: [],
    processSteps: [],
    requiredDocuments: [],
    faqs: [],
    schemeSections: termLoanWorkingCapitalSchemeSections,
    pageTags: termLoanWorkingCapitalPageTags,
    enquirySection: termLoanWorkingCapitalEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'Project Financing Advisor | Debit – Term Loan & Working Capital | Finraja',
    seoDescription:
      'Project Financing Advisor — Loans, Term Loans, Working Capital Loans, and Benefits of Our Debt Financing Services.',
    seoKeywords:
      'Debit Term Loan Working Capital, Project Financing Advisor, Term Loans, Working Capital Loans, Debt Financing Services, Finraja',
    isActive: true,
    sortOrder: 13,
    updatedAt: NOW,
  },
  {
    id: 'srv-strategic-investment',
    categoryId: 'scat-project-financing',
    slug: 'strategic-investment',
    destinationUrl: '/services/strategic-investment',
    category: 'Project Financing',
    title: 'Strategic Investment Service',
    pageHeading: 'Project Financing Advisor',
    shortDescription: 'Strategic Investment Services',
    overview: '',
    detailedContent: '',
    icon: 'Target',
    iconImage: '',
    bannerImage: '',
    deliverables: [],
    whatWeProvide: [],
    whoCanBenefit: [],
    keyBenefits: [],
    processSteps: [],
    requiredDocuments: [],
    faqs: [],
    schemeSections: strategicInvestmentSchemeSections,
    pageTags: strategicInvestmentPageTags,
    enquirySection: strategicInvestmentEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'Project Financing Advisor | Strategic Investment Service | Finraja',
    seoDescription:
      'Strategic Investment solutions covering Investment Strategy Development, Capital Allocation, Mergers and Acquisitions (M&A), Joint Ventures and Partnerships, and Innovation and Technology Investments.',
    seoKeywords:
      'Strategic Investment Service, Project Financing Advisor, Investment Strategy Development, Capital Allocation, Mergers and Acquisitions, Joint Ventures, Innovation and Technology Investments, Finraja',
    isActive: true,
    sortOrder: 14,
    updatedAt: NOW,
  },

  // =========================================================================
  // 4. SEZ Consultancy (1)
  // =========================================================================
  {
    id: 'srv-mihan-aerospace',
    categoryId: 'scat-sez-consultancy',
    slug: 'mihan-aerospace',
    destinationUrl: '/services/mihan-aerospace',
    category: 'SEZ Consultancy',
    title: 'MIHAN Aerospace',
    pageHeading: 'MIHAN AEROSPACE',
    shortDescription: 'MIHAN Aerospace — Nagpur, Maharashtra',
    overview: '',
    detailedContent: mihanAerospaceBannerHeading,
    icon: 'Plane',
    iconImage: '',
    bannerImage: '',
    deliverables: [],
    whatWeProvide: [],
    whoCanBenefit: [],
    keyBenefits: [],
    processSteps: [],
    requiredDocuments: [],
    faqs: [],
    schemeSections: mihanAerospaceSchemeSections,
    pageTags: mihanAerospacePageTags,
    enquirySection: mihanAerospaceEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: true,
    needsContentReview: false,
    seoTitle: 'MIHAN AEROSPACE | Finraja',
    seoDescription:
      'MIHAN Aerospace Manufacturing in India — Fiscal and Non-Fiscal Incentives, Anchor Units, Cluster of Aerospace Manufacturing Units, Package Scheme of Incentives, Dry Port at Sindi in Wardha, and Our Role.',
    seoKeywords:
      'MIHAN Aerospace, MIHAN Aerospace Manufacturing in India, Nagpur SEZ, Anchor Units, Aerospace Cluster, Dry Port Sindi Wardha, Package Scheme of Incentives, Finraja',
    isActive: true,
    sortOrder: 15,
    updatedAt: NOW,
  },

  // =========================================================================
  // 5. Corporate Secretarial Services (2)
  // =========================================================================
  {
    id: 'srv-incorporation',
    categoryId: 'scat-corporate-secretarial',
    slug: 'incorporation',
    destinationUrl: '/services/incorporation',
    category: 'Corporate Secretarial Services',
    title: 'Incorporation Services',
    pageHeading: 'INCORPORATION SERVICES',
    shortDescription: 'Incorporation Services & Agreements & Petitions',
    overview: '',
    detailedContent: '',
    icon: 'Building2',
    iconImage: '',
    bannerImage: '',
    deliverables: [],
    whatWeProvide: [],
    whoCanBenefit: [],
    keyBenefits: [],
    processSteps: [],
    requiredDocuments: [],
    faqs: [],
    schemeSections: incorporationSchemeSections,
    pageTags: incorporationPageTags,
    enquirySection: incorporationEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'INCORPORATION SERVICES | Corporate Secretarial Services | Finraja',
    seoDescription:
      'Incorporation Services covering Public Company, Private Company, OPC, Producer Company, Section 8 Company, Partnership Firm, NBFC, conversions, and Agreements & Petitions.',
    seoKeywords:
      'Incorporation Services, Public Company, Private Company, One Person Company, Producer Company, Section 8 Company, Partnership Firm, NBFC, Agreements and Petitions, NCLT, MCA, ROC, Finraja',
    isActive: true,
    sortOrder: 16,
    updatedAt: NOW,
  },
  {
    id: 'srv-trademark-registration',
    categoryId: 'scat-corporate-secretarial',
    slug: 'trademark-registration',
    destinationUrl: '/services/trademark-registration',
    category: 'Corporate Secretarial Services',
    title: 'Trademark Registration',
    pageHeading: 'TRADEMARK REGISTRATION',
    shortDescription: 'Trademark Registration Services',
    overview: '',
    detailedContent: '',
    icon: 'ShieldCheck',
    iconImage: '',
    bannerImage: '',
    deliverables: [],
    whatWeProvide: [],
    whoCanBenefit: [],
    keyBenefits: [],
    processSteps: [],
    requiredDocuments: [],
    faqs: [],
    schemeSections: trademarkRegistrationSchemeSections,
    pageTags: trademarkRegistrationPageTags,
    enquirySection: trademarkRegistrationEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'TRADEMARK REGISTRATION | Corporate Secretarial Services | Finraja',
    seoDescription:
      'Trademark Registration covering search and analysis, selection advice, filing, examination reports, prosecution, renewals, oppositions, assignment and licensing, and general advisory and compliance.',
    seoKeywords:
      'Trademark Registration, Trademark Search, Trademark Filing, Examination Reports, Trademark Prosecution, Trademark Renewals, Trademark Oppositions, Trademark Assignment, Licensing, Finraja',
    isActive: true,
    sortOrder: 17,
    updatedAt: NOW,
  },

  // =========================================================================
  // 6. RBI & Forex Law Compliance (2)
  // =========================================================================
  {
    id: 'srv-fdi-filing-incorporation',
    categoryId: 'scat-corporate-secretarial',
    slug: 'fdi-filing-incorporation',
    destinationUrl: '/services/fdi-filing-incorporation',
    category: 'Corporate Secretarial Services',
    title: 'FDI Filing & Incorporation Service',
    pageHeading: 'FDI FILING & INCORPORATION SERVICE',
    shortDescription:
      'Comprehensive Foreign Direct Investment (FDI) Approval and Filing services.',
    overview: '',
    detailedContent: '',
    icon: 'Globe',
    iconImage: '',
    bannerImage: '',
    deliverables: [],
    whatWeProvide: [],
    whoCanBenefit: [],
    keyBenefits: [],
    processSteps: [],
    requiredDocuments: [],
    faqs: [],
    schemeSections: fdiFilingSchemeSections,
    pageTags: fdiFilingPageTags,
    enquirySection: fdiFilingEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'FDI FILING & INCORPORATION SERVICE | Corporate Secretarial Services | Finraja',
    seoDescription:
      'Foreign Direct Investment (FDI) consultation and advisory, filing and documentation support, regulatory approvals, authority liaison, legal compliance, and due diligence.',
    seoKeywords:
      'FDI Filing, Incorporation Service, Foreign Direct Investment, FDI Consultation, FEMA, Regulatory Approvals, Due Diligence, Finraja',
    isActive: true,
    sortOrder: 18,
    updatedAt: NOW,
  },
  {
    id: 'srv-fema-fdi-compliance',
    categoryId: 'scat-corporate-secretarial',
    slug: 'fema-fdi-compliance',
    destinationUrl: '/services/fema-fdi-compliance',
    category: 'Corporate Secretarial Services',
    title: 'FEMI / FDI Advisory Compliance',
    pageHeading: 'FEMI / FDI ADVISORY COMPLIANCE',
    shortDescription: 'FEMI / FDI Advisory Compliance Services',
    overview: '',
    detailedContent: '',
    icon: 'BadgeCheck',
    iconImage: '',
    bannerImage: '',
    deliverables: [],
    whatWeProvide: [],
    whoCanBenefit: [],
    keyBenefits: [],
    processSteps: [],
    requiredDocuments: [],
    faqs: [],
    schemeSections: femiFdiAdvisorySchemeSections,
    pageTags: femiFdiAdvisoryPageTags,
    enquirySection: femiFdiAdvisoryEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'FEMI / FDI ADVISORY COMPLIANCE | Corporate Secretarial Services | Finraja',
    seoDescription:
      'FEMI / FDI Advisory Compliance covering inbound and outbound investment advice, statutory compliances, representation and approvals from authorities, liaison/project/branch office setup, and NRI services.',
    seoKeywords:
      'FEMI / FDI Advisory Compliance, Inbound Investment, Outbound Investment, Statutory Compliances, Liaison Office, Project Office, Branch Office, NRI Services, Finraja',
    isActive: true,
    sortOrder: 19,
    updatedAt: NOW,
  },

  // =========================================================================
  // 7. Taxation (3)
  // =========================================================================
  {
    id: 'srv-tds',
    categoryId: 'scat-taxation',
    slug: 'tds',
    destinationUrl: '/services/tds',
    category: 'Taxation',
    title: 'TDS',
    pageHeading: 'TDS',
    shortDescription: 'TDS / TCS Compliance and Advisory Services',
    overview: '',
    detailedContent: '',
    icon: 'Percent',
    iconImage: '',
    bannerImage: '',
    deliverables: [],
    whatWeProvide: [],
    whoCanBenefit: [],
    keyBenefits: [],
    processSteps: [],
    requiredDocuments: [],
    faqs: [],
    schemeSections: tdsSchemeSections,
    pageTags: tdsPageTags,
    enquirySection: tdsEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'TDS | Taxation Services | Finraja',
    seoDescription:
      'TDS services covering TDS/TCS compliance advice, TAN registration, computation, reconciliation, deposits, certificates, E-TDS returns, corrections, and assessments.',
    seoKeywords: 'TDS, TCS, TAN, E-TDS Returns, TDS Certificates, TDS Assessment, Finraja',
    isActive: true,
    sortOrder: 20,
    updatedAt: NOW,
  },
  {
    id: 'srv-gst',
    categoryId: 'scat-taxation',
    slug: 'gst',
    destinationUrl: '/services/gst',
    category: 'Taxation',
    title: 'GST',
    pageHeading: 'GST',
    shortDescription: 'GST Registration, Filing, Audit and Advisory Services',
    overview: '',
    detailedContent: '',
    icon: 'Receipt',
    iconImage: '',
    bannerImage: '',
    deliverables: [],
    whatWeProvide: [],
    whoCanBenefit: [],
    keyBenefits: [],
    processSteps: [],
    requiredDocuments: [],
    faqs: [],
    schemeSections: gstSchemeSections,
    pageTags: gstPageTags,
    enquirySection: gstEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'GST | Taxation Services | Finraja',
    seoDescription:
      'GST services covering migrations, registrations, returns, consultancy, impact analysis, audits, implementation, ITC data compilation, assessments, GSTN verification, and HSN code finder.',
    seoKeywords: 'GST, GST Registration, GST Returns, GST Audit, Input Tax Credit, GSTN, HSN Code Finder, Finraja',
    isActive: true,
    sortOrder: 21,
    updatedAt: NOW,
  },
  {
    id: 'srv-income-tax',
    categoryId: 'scat-taxation',
    slug: 'income-tax',
    destinationUrl: '/services/income-tax',
    category: 'Taxation',
    title: 'Income Tax',
    pageHeading: 'INCOME TAX',
    shortDescription: 'Income Tax Consultancy, Planning, Filing and Litigation Services',
    overview: '',
    detailedContent: '',
    icon: 'FileSpreadsheet',
    iconImage: '',
    bannerImage: '',
    deliverables: [],
    whatWeProvide: [],
    whoCanBenefit: [],
    keyBenefits: [],
    processSteps: [],
    requiredDocuments: [],
    faqs: [],
    schemeSections: incomeTaxSchemeSections,
    pageTags: incomeTaxPageTags,
    enquirySection: incomeTaxEnquirySection,
    ctaLabel: 'Register for Consultation',
    ctaUrl: '#service-enquiry',
    isFeatured: false,
    needsContentReview: false,
    seoTitle: 'INCOME TAX | Taxation Services | Finraja',
    seoDescription:
      'Income Tax services covering consultancy, tax management, corporate tax planning, salary restructuring, PAN, advance tax, deferred taxes, returns, assessments, appeals, DTAA, and FEMA.',
    seoKeywords: 'Income Tax, Tax Planning, PAN, Advance Tax, ITR Filing, Direct Tax Assessments, Appeals, DTAA, FEMA, Finraja',
    isActive: true,
    sortOrder: 22,
    updatedAt: NOW,
  },
];
