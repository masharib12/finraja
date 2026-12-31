import type { ServiceEnquirySection, ServiceSchemeSection } from '../types/cms.ts';

export const smeIpoSchemeSections: ServiceSchemeSection[] = [
  // -------------------------------------------------------------------------
  // SECTION 1: SME LISTING INTRODUCTION
  // -------------------------------------------------------------------------
  {
    id: 'sme-ipo-section-1',
    numberLabel: 'Section 01',
    title: 'SME Listing Introduction',
    shortIntro:
      'Overview of Indian Micro, Small and Medium Enterprises (MSMEs), 4th Census employment data, and key economic contribution statistics.',
    icon: 'BarChart3',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'sme-s1-t1',
        title: 'Introduction & Statistics',
        isEnabled: true,
        sortOrder: 1,
        intro:
          "The Indian Micro and Small-Enterprises is a Limited company incorporated under the Companies Act, 1956. In recent years, the MSME sector has consistently registered a higher growth rate than the overall industrial sector. The major advantage of the Micro, Small and Medium Enterprises (MSME) sector is its employment potential at a low capital cost.\n\nAccording to available statistics (4th Census of MSME Sector), the sector employs an estimated 59.7 million people in 26.1 million enterprises; labour intensity in the MSME sector is estimated to be nearly four times that of large enterprises.\n\nSmall and medium enterprises (SMEs), particularly in developing countries like India, are the backbone of the nation's economy.",
        metricsHeading: 'MSMEs contribute:',
        metrics: [
          {
            label: 'Gross Domestic Product',
            value: '8%',
            cap: "of the country's GDP",
            note: "8% of the country's Gross Domestic Product (GDP).",
            icon: 'TrendingUp',
          },
          {
            label: 'Manufactured Output',
            value: '45%',
            cap: 'of manufactured output',
            note: '45% of manufactured output.',
            icon: 'Factory',
          },
          {
            label: 'Exports',
            value: '40%',
            cap: 'of exports',
            note: '40% of exports.',
            icon: 'Globe',
          },
          {
            label: 'Employment',
            value: '6 Crore',
            cap: 'across 2.6 crore enterprises',
            note: 'Employment to about 6 crore people through 2.6 crore enterprises.',
            icon: 'Users',
          },
        ],
        secondarySections: [
          {
            heading: 'Growth Drivers & Potential',
            body: 'There are several factors that have contributed towards the growth of Indian SMEs. These include funding of SMEs by local and foreign investors, new technology that helps SMEs add value to their businesses, various trade directories and trade portals that facilitate trade between buyers and suppliers.\n\nWith this huge potential, backed by strong government support, Indian SMEs continue to post their growth stories. However, there is still significant untapped potential amongst Indian SMEs.',
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 2: SME IPO CONSULTANTS
  // -------------------------------------------------------------------------
  {
    id: 'sme-ipo-section-2',
    numberLabel: 'Section 02',
    title: 'SME IPO Consultants',
    shortIntro:
      'Overview of India’s two dedicated SME Exchanges — BSE SME Platform (BSE) and EMERGE Platform (NSE) — and the importance of SME Exchanges.',
    icon: 'Landmark',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 2,
    tabs: [
      {
        id: 'sme-s2-t1',
        title: 'SME Exchanges in India',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'At present, there are two SME Exchanges in India:\n\n1. BSE SME Platform (BSE)\n2. EMERGE Platform (NSE)\n\nBoth have their own eligibility norms in addition to SEBI norms for listing.',
        cards: [
          {
            title: 'A. BSE SME – BSE',
            icon: 'Building2',
            description:
              "The Prime Minister's Task Force (January 2010) recommended setting up a dedicated Stock Exchange/Platform for SMEs.\n\nSEBI also laid down regulations for the governance of the SME Platform.\n\nBombay Stock Exchange Ltd., an exchange that has helped establish the equity culture in the country, has witnessed many companies becoming large after raising funds from the capital market.\n\nBSE was keen on establishing an exchange for small and medium enterprises. After the necessary changes and amendments to its rules, bye-laws and regulations of the cash market, the BSE SME platform was set up.\n\nThe original webpage mentions approximately 18 companies listed on the BSE SME platform at that time, with more expected to list.",
          },
          {
            title: 'B. EMERGE – NSE',
            icon: 'TrendingUp',
            description:
              'EMERGE is a credible and efficient marketplace that brings together sophisticated investors and emerging corporates in India.',
            subheading: 'It offers opportunities to informed investors to invest in emerging businesses with:',
            bullets: [
              'Exciting growth plans.',
              'Innovative business models.',
              'Commitment towards good governance.',
              'Commitment towards investor interests.',
            ],
            extraBody:
              'EMERGE provides customised processes and systems to help prospective issuers become listed public companies.\n\nIt provides capital-raising opportunities to credible and fast-growing businesses with good governance standards that are not yet large enough to list on the Main Board.\n\nThe original webpage mentions approximately two to three companies listed on the EMERGE platform at that time.',
          },
        ],
        secondarySections: [
          {
            heading: 'Importance of SME Exchanges',
            accent: 'blue',
            body: "The Prime Minister's Task Force (January 2010) recommended establishing a dedicated stock exchange/platform for SMEs.\n\nSME platforms create a credible marketplace connecting sophisticated investors and emerging businesses. They provide opportunities for informed investors to invest in emerging companies with growth plans and innovative business models.\n\nBSE and NSE recognised the importance of dedicated SME exchanges and established the BSE SME and NSE EMERGE platforms.",
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 3: BENEFITS OF SME LISTING
  // -------------------------------------------------------------------------
  {
    id: 'sme-ipo-section-3',
    numberLabel: 'Section 03',
    title: 'Benefits of SME Listing',
    shortIntro:
      'All 10 key strategic, financial, governance, liquidity, and structural advantages of listing on an SME Exchange.',
    icon: 'Sparkles',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 3,
    tabs: [
      {
        id: 'sme-s3-t1',
        title: 'All 10 Benefits',
        isEnabled: true,
        sortOrder: 1,
        cards: [
          {
            title: '3.1 Future Financing for Company',
            icon: 'Wallet',
            description:
              'Getting listed on SME platforms provides SMEs with equity financing opportunities to grow their businesses.',
            subheading: 'Benefits include:',
            bullets: [
              'Raising long-term capital through equity markets.',
              'Improving access to credit from banks and financial institutions.',
              'Expanding the investor base.',
              'Creating opportunities for secondary equity financing.',
              'Facilitating private placements.',
              'Obtaining potentially more favourable lending terms.',
              'Reducing debt burden.',
              'Lowering financing costs.',
              'Improving balance sheets.',
            ],
            extraBody:
              'The continuing requirement to comply with stock market rules can also reduce ongoing information and monitoring costs for banks.',
          },
          {
            title: '3.2 Increased Visibility and Prestige',
            icon: 'Award',
            description: "Going public can enhance a company's visibility.",
            subheading: 'Benefits include:',
            bullets: [
              'Greater public awareness.',
              'Increased media coverage.',
              'Publicly available company information.',
              'Coverage by sector investment analysts.',
              'Improved business profile and credibility.',
              'A more diversified investor base.',
              'Potential increase in demand for company shares and company valuation.',
            ],
          },
          {
            title: '3.3 Venture Capital (VC)',
            icon: 'Coins',
            description:
              'A developed equity market can encourage greater venture capital participation.',
            subheading: 'Benefits include:',
            bullets: [
              'Supporting companies in the startup and venture capital stages.',
              'Helping businesses graduate to larger-scale operations.',
              'Providing an exit option to venture capital investors.',
              'Potentially reducing the lock-in period for investors.',
            ],
          },
          {
            title: '3.4 Liquidity for Shareholders',
            icon: 'TrendingUp',
            description:
              "Becoming a public company establishes a market for the company's shares.\n\nIt provides investors with an efficient and regulated mechanism to trade shares.\n\nGreater liquidity in the public market may lead to better share valuation compared with private transactions.",
          },
          {
            title: '3.5 Create Employee Incentive Mechanisms',
            icon: 'Users',
            description:
              'Employees of SME enterprises can participate in the ownership of their company and benefit from being shareholders.\n\nThis can help create stronger employee commitment towards company performance and success.',
          },
          {
            title: '3.6 Facilitate Growth through Mergers and Acquisitions',
            icon: 'Handshake',
            description:
              "A public company's shares can be used as acquisition currency to acquire target companies instead of making a direct cash offering.\n\nUsing shares for acquisitions may provide a tax-efficient and cost-effective financing method.",
          },
          {
            title: '3.7 Encourages Innovation and Entrepreneurial Spirit',
            icon: 'Sparkles',
            description:
              'The ability of early-stage companies to raise funds through capital markets allows them to grow faster.',
            subheading: 'This growth helps:',
            bullets: [
              'Accelerate the adoption of new technologies.',
              'Encourage new business ideas.',
              'Increase returns from innovation.',
              'Promote entrepreneurial activities.',
            ],
          },
          {
            title: '3.8 Efficient Risk Distribution',
            icon: 'Scale',
            description:
              'Capital markets provide SMEs with opportunities to distribute business risk among groups of investors willing to bear it.\n\nThis helps ensure that capital flows towards its most productive uses.',
          },
          {
            title: '3.9 Migration to Main Board',
            icon: 'Layers',
            description:
              'Companies listed on an SME Exchange can migrate to the Main Board of BSE, subject to shareholder approval and applicable requirements.',
          },
          {
            title: '3.10 Tax Benefits',
            icon: 'Receipt',
            description:
              'Only a Public Limited Company can be listed.\n\nTherefore, if a business is currently operating as a:',
            bullets: [
              'Private Limited Company.',
              'Propriorship Firm.',
              'Partnership Firm.',
            ],
            extraBody:
              'It must first convert into a Public Limited Company before listing.\n\nBoth BSE SME and NSE EMERGE have their own eligibility criteria in addition to SEBI listing requirements.',
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 4: ELIGIBILITY CRITERIA OF BSE SME
  // -------------------------------------------------------------------------
  {
    id: 'sme-ipo-section-4',
    numberLabel: 'Section 04',
    title: 'Eligibility Criteria of BSE SME (SME Platform) of Bombay Stock Exchange',
    shortIntro:
      'Prescribed BSE SME listing parameters and additional underwriting, certification, market-making, and compliance requirements.',
    icon: 'BadgeCheck',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 4,
    tabs: [
      {
        id: 'sme-s4-t1',
        title: 'Criteria & Additional Requirements',
        isEnabled: true,
        sortOrder: 1,
        intro: 'The webpage provides the following eligibility parameters.',
        metricsHeading: 'Key Thresholds at a Glance',
        metrics: [
          {
            label: 'Net Tangible Assets & Net Worth',
            value: '₹3 crore',
            cap: 'Minimum (latest audited results)',
            note: 'At least ₹3 crore Net Tangible Assets and ₹3 crore Net Worth (excluding revaluation reserves).',
            icon: 'IndianRupee',
          },
          {
            label: 'Alternative Net Worth',
            value: '₹5 crore',
            cap: 'If profit track record not met',
            note: 'At least ₹5 crore if the prescribed profit track record is not met.',
            icon: 'IndianRupee',
          },
          {
            label: 'Post-Issue Paid-up Capital',
            value: '₹3–25 crore',
            cap: 'Minimum ₹3 crore, maximum ₹25 crore',
            note: 'Post-issue paid-up capital should be at least ₹3 crore and should not exceed ₹25 crore.',
            icon: 'Landmark',
          },
          {
            label: 'Issue Underwriting',
            value: '100%',
            cap: 'Mandatory underwriting',
            note: 'The issue must be 100% underwritten.',
            icon: 'ShieldCheck',
          },
          {
            label: 'Merchant Banker Share',
            value: '15%',
            cap: 'Own account underwriting',
            note: 'Merchant bankers must underwrite 15% of the issue in their own account.',
            icon: 'Percent',
          },
          {
            label: 'Market Making',
            value: '3 Years',
            cap: 'Mandatory post-listing period',
            note: 'Mandatory market making for at least three years.',
            icon: 'Clock',
          },
        ],
        tables: [
          {
            title: 'BSE SME Eligibility Parameters',
            columns: [
              { label: 'Parameter', align: 'left' },
              { label: 'Listing Criteria', align: 'left' },
            ],
            rows: [
              {
                cells: [
                  'Net Tangible Assets',
                  'At least ₹3 crore as per latest audited financial results',
                ],
              },
              {
                cells: [
                  'Net Worth',
                  'At least ₹3 crore, excluding revaluation reserves, as per latest audited financial results',
                ],
              },
              {
                cells: [
                  'Track Record',
                  'Distributable profits for at least 2 out of the immediately preceding 3 financial years',
                ],
              },
              {
                cells: [
                  'Alternative Net Worth',
                  'At least ₹5 crore if the prescribed profit track record is not met',
                ],
              },
              {
                cells: [
                  'Post-Issue Paid-up Capital',
                  'At least ₹3 crore and should not exceed ₹25 crore',
                ],
              },
              {
                cells: [
                  'Lot Size',
                  'Minimum application and trading lot size of ₹1,00,000',
                ],
              },
            ],
          },
        ],
        secondarySections: [
          {
            heading: 'Additional BSE SME Requirements',
            accent: 'navy',
            subsections: [
              {
                heading: 'A. Underwriting of the Issue',
                accent: 'blue',
                bullets: [
                  'The issue must be 100% underwritten.',
                  'Merchant bankers must underwrite 15% of the issue in their own account.',
                ],
              },
              {
                heading: 'B. Certification from Practising Company Secretary',
                accent: 'default',
                body: 'A certificate from the applicant company/promoting company must state:',
                bullets: [
                  'The company has not been referred to the Board for Industrial and Financial Reconstruction (BIFR).',
                  'Companies that have exited BIFR are allowed.',
                  'There is no winding-up petition against the company that has been accepted by a court.',
                ],
              },
              {
                heading: 'C. Market Making',
                accent: 'amber',
                body: 'Mandatory market making for at least three years.',
              },
              {
                heading: 'D. Other Requirements',
                accent: 'default',
                bullets: [
                  'Companies must mandatorily have a website.',
                  'Promoters must attend an interview with the Listing Advisory Committee for listing on the BSE SME platform.',
                  'It is desirable for the company to file an additional compliance certificate from a Practising Company Secretary as per the guidance note issued by the Institute of Company Secretaries of India.',
                  'The webpage refers to the BSE circular dated 26-11-2012.',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 5: ELIGIBILITY CRITERIA OF EMERGE (NSE)
  // -------------------------------------------------------------------------
  {
    id: 'sme-ipo-section-5',
    numberLabel: 'Section 05',
    title: 'Eligibility Criteria of EMERGE (SME Platform) of National Stock Exchange',
    shortIntro:
      'NSE EMERGE eligibility norms on DRHP/RHP filing date, other listing conditions, and all four mandatory offer document disclosures.',
    icon: 'ClipboardCheck',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 5,
    tabs: [
      {
        id: 'sme-s5-t1',
        title: 'Criteria, Conditions & Disclosures',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'The following criteria should be complied with on the date of filing the Draft Red-Herring Prospectus (DRHP) with NSE and when the Red-Herring Prospectus (RHP) is filed with ROC and SEBI.',
        tables: [
          {
            title: 'NSE EMERGE Eligibility Parameters',
            columns: [
              { label: 'Parameter', align: 'left' },
              { label: 'Listing Criteria', align: 'left' },
            ],
            rows: [
              {
                cells: [
                  'Post-Issue Paid-up Capital',
                  'Face-value capital should not exceed ₹25 crore',
                ],
              },
              {
                cells: [
                  'Track Record',
                  'Company should have a track record of at least 3 years',
                ],
              },
              {
                cells: [
                  'Positive Cash Accruals',
                  'Positive cash accruals (earnings before depreciation and tax) from operations for at least 2 preceding financial years',
                ],
              },
              {
                cells: ['Net Worth', 'Must be positive'],
              },
            ],
          },
        ],
        secondarySections: [
          {
            heading: 'Other Listing Conditions',
            accent: 'blue',
            bullets: [
              'The applicant company must not have been referred to the Board for Industrial and Financial Reconstruction (BIFR).',
              'No winding-up petition should have been admitted by a court of competent jurisdiction against the applicant company.',
              'No material regulatory or disciplinary action by a Stock Exchange or Regulatory Authority during the past three years against the applicant company.',
            ],
          },
          {
            heading: 'Disclosures Required',
            accent: 'amber',
            body: 'The following matters should be disclosed in the offer document:',
            numberedItems: [
              {
                number: '1',
                text: 'Any material regulatory or disciplinary action by a stock exchange or regulatory authority during the past one year involving promoters, promoting companies, group companies or companies promoted by the promoters.',
              },
              {
                number: '2',
                text: "Defaults relating to payment of interest and/or principal to debenture, bond or fixed-deposit holders, banks and financial institutions during the past three years. An auditor's certificate must also be provided to the exchange.",
              },
              {
                number: '3',
                text: 'Litigation records of the applicant, promoters, promoting companies and group companies, including the nature and status of litigation.',
              },
              {
                number: '4',
                text: "Details of criminal cases or investigations involving directors, including the nature of alleged offences and their effect on the company's business where directors have been charge-sheeted with serious crimes such as murder, rape, forgery or economic offences.",
              },
            ],
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 6: LISTING GUIDELINES AND NORMS BY SEBI
  // -------------------------------------------------------------------------
  {
    id: 'sme-ipo-section-6',
    numberLabel: 'Section 06',
    title: 'Listing Guidelines and Norms by SEBI',
    shortIntro:
      'SEBI (Issue of Capital and Disclosure Requirements) Regulations — complete Chapter XB (Sections 106M to 106V) and other SEBI regulations.',
    icon: 'Scale',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 6,
    tabs: [
      {
        id: 'sme-s6-t1',
        title: 'Chapter XB & SEBI Regulations',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'To facilitate SME listing, SEBI made amendments to the SEBI (Issue of Capital and Disclosure Requirements) Regulations by inserting Chapter XB for the issue of specified securities by small and medium enterprises.',
        accordionsEyebrow: 'SEBI – Issue of Capital and Disclosure Requirements',
        accordionsHeading:
          'CHAPTER XB – ISSUE OF SPECIFIED SECURITIES BY SMALL AND MEDIUM ENTERPRISES',
        accordionsDescription:
          'All regulatory provisions from Section 106M through Section 106V are shown expanded for full readability and searchability. Click any section header to collapse or expand.',
        accordionsDefaultOpen: true,
        accordions: [
          {
            id: 'sebi-106m',
            badge: '106M',
            title: 'Section 106M – Applicability',
            items: [
              {
                number: '1',
                text: 'An issuer whose post-issue face-value capital does not exceed ₹10 crore shall issue its specified securities in accordance with this chapter.',
              },
              {
                number: '2',
                text: 'An issuer whose post-issue face-value capital is more than ₹10 crore and up to ₹25 crore may also issue specified securities in accordance with this chapter.',
              },
              {
                number: '3',
                text: 'Provisions of these regulations that are not specifically dealt with or excluded under this chapter shall apply, subject to the exceptions stated in the regulation.',
              },
            ],
          },
          {
            id: 'sebi-106n',
            badge: '106N',
            title: 'Section 106N – Definitions',
            intro: 'In this chapter:',
            items: [
              {
                number: '1',
                text: 'Main Board: A recognised stock exchange having nationwide trading terminals, other than an SME Exchange.',
              },
              {
                number: '2',
                text: 'Nominated Investor: A Qualified Institutional Buyer or Private Equity Fund that enters into an agreement with the merchant banker to subscribe to an issue in case of under-subscription or to receive or deliver specified securities during the market-making process.\n\nPrivate Equity Fund means a fund registered with any regulatory authority or a fund established by a person registered with any regulatory authority.',
              },
              {
                number: '3',
                text: 'SME Exchange: A trading platform of a recognised stock exchange having nationwide trading terminals and permitted by the Board to list specified securities under this chapter. It does not include the Main Board.',
              },
            ],
            closingNote:
              'All other words and expressions not defined in this chapter derive their meaning from Regulation 2.',
          },
          {
            id: 'sebi-106o',
            badge: '106O',
            title: 'Section 106O – Filing of Offer Document and Due Diligence Certificate',
            items: [
              {
                number: '1',
                text: 'An issuer making a public issue or rights issue of specified securities under this chapter is not required to file the draft offer document with the Board.',
              },
              {
                number: '2',
                text: 'The issuer must file a copy of the offer document with the Board through a merchant banker, simultaneously with filing the prospectus with the SME Exchange and Registrar of Companies or letter of offer with the SME Exchange.',
              },
              {
                number: '3',
                text: 'The Board will not issue observations on the offer document under the described provision.',
              },
              {
                number: '4',
                text: 'The merchant banker must submit a due-diligence certificate in accordance with Form A of Schedule VI, including additional confirmations under Form H of Schedule VI.',
              },
              {
                number: '5',
                text: 'The offer document must be displayed on the websites of:',
                subItems: [
                  'The Board.',
                  'The issuer.',
                  'The merchant banker.',
                  'The SME Exchange where the securities are proposed to be listed.',
                ],
              },
            ],
          },
          {
            id: 'sebi-106p',
            badge: '106P',
            title: 'Section 106P – Underwriting by Merchant Bankers and Underwriters',
            items: [
              {
                number: '1',
                text: 'The issue must be 100% underwritten.',
              },
              {
                number: '2',
                text: 'Merchant bankers must underwrite at least 15% of the issue size on their own account.',
              },
              {
                number: '3',
                text: 'The issuer, in consultation with the merchant banker, may appoint other underwriters.',
              },
              {
                number: '4',
                text: 'The merchant banker may enter into an agreement with nominated investors for subscribing to the issue in case of under-subscription.',
              },
              {
                number: '5',
                text: 'If other underwriters fail to fulfil their underwriting obligations, or nominated investors fail to subscribe to the unsubscribed portion, the merchant banker must fulfil the underwriting obligations.',
              },
              {
                number: '6',
                text: 'Other underwriters and nominated investors cannot subscribe to the issue except for fulfilling their contractual obligations.',
              },
              {
                number: '7',
                text: 'All underwriting and subscription arrangements must be disclosed in the offer document.',
              },
              {
                number: '8',
                text: 'The merchant banker must file an undertaking confirming that the issue is 100% underwritten, along with details of underwriters and nominated investors, one day before the issue opens.',
              },
            ],
          },
          {
            id: 'sebi-106q',
            badge: '106Q',
            title: 'Section 106Q – Minimum Application Value',
            items: [
              {
                number: '1',
                text: 'The issuer must specify the minimum application size in the offer document.',
              },
              {
                number: '2',
                text: 'The minimum application value must not be less than ₹1 lakh per application.',
              },
            ],
          },
          {
            id: 'sebi-106r',
            badge: '106R',
            title: 'Section 106R – Minimum Number of Allottees',
            items: [
              {
                number: '1',
                text: 'No allotment can be made under an IPO covered by this chapter if the number of prospective allottees is fewer than 50.',
              },
            ],
          },
          {
            id: 'sebi-106s',
            badge: '106S',
            title: 'Section 106S – Listing of Specified Securities',
            items: [
              {
                number: '1',
                text: 'Specified securities issued under this chapter must be listed on an SME Exchange.',
              },
              {
                number: '2',
                text: 'Where a listed issuer issues specified securities under this chapter, it must migrate securities already listed on recognised stock exchanges to the SME Exchange.',
              },
            ],
          },
          {
            id: 'sebi-106t',
            badge: '106T',
            title: 'Section 106T – Migration to SME Exchange',
            intro:
              'A listed issuer whose post-issue face-value capital is less than ₹25 crore may migrate its specified securities to an SME Exchange if:',
            items: [
              {
                number: '•',
                text: 'Shareholders approve migration through a special resolution by postal ballot.',
              },
              {
                number: '•',
                text: 'The issuer fulfils the eligibility criteria prescribed by the SME Exchange.',
              },
              {
                number: '•',
                text: 'Votes cast by shareholders other than promoters in favour of migration are at least twice the votes cast by non-promoter shareholders against the proposal.',
              },
            ],
          },
          {
            id: 'sebi-106u',
            badge: '106U',
            title: 'Section 106U – Migration to Main Board',
            items: [
              {
                number: '1',
                text: 'An issuer listed on an SME Exchange whose post-issue face-value capital is more than ₹10 crore and up to ₹25 crore may migrate to the Main Board if:',
                subItems: [
                  'Shareholders approve migration through a special resolution by postal ballot.',
                  "The issuer fulfils the Main Board's listing eligibility criteria.",
                  'Votes in favour from shareholders other than promoters are at least twice the votes against from non-promoter shareholders.',
                ],
              },
              {
                number: '2',
                text: 'Where the post-issue face-value capital is likely to exceed ₹25 crore through further issues such as rights issues, preferential issues or bonus issues, the issuer must migrate to the Main Board.',
              },
              {
                number: '3',
                text: 'Before further capital is issued:',
                subItems: [
                  'Shareholders must approve migration by special resolution.',
                  'The issuer must obtain in-principle approval from the Main Board for listing all specified securities.',
                ],
              },
            ],
          },
          {
            id: 'sebi-106v',
            badge: '106V',
            title: 'Section 106V – Market Making',
            items: [
              {
                number: '1',
                text: 'The merchant banker must ensure compulsory market making through stock brokers of the SME Exchange for at least three years from the date of listing or migration, as applicable.',
              },
              {
                number: '2',
                text: 'The merchant banker may enter into agreements with nominated investors for receiving or delivering securities during market making, subject to prior SME Exchange approval.',
              },
              {
                number: '3',
                text: 'The issuer must disclose market-making arrangements in the offer document.',
              },
              {
                number: '4',
                text: 'Securities purchased or sold during market making may be transferred to or from nominated investors.',
              },
              {
                number: '5',
                text: "The market maker's inventory on the allotment date must be at least 5% of the securities proposed to be listed on the SME Exchange.",
              },
              {
                number: '6',
                text: 'The market maker must purchase the entire shareholding of a shareholder in one lot where the value is less than the minimum contract size allowed for trading on the SME Exchange.',
              },
              {
                number: '7',
                text: 'The market maker cannot sell shares in lots smaller than the minimum contract size.',
              },
              {
                number: '8',
                text: 'The market maker cannot purchase shares from promoters, persons belonging to the promoter group or persons who acquired shares from them during the compulsory market-making period.',
              },
              {
                number: '9',
                text: 'Promoter holdings are not eligible to be offered to the market maker during the compulsory market-making period, subject to the stated exception for promoter holdings that are not locked in.',
              },
              {
                number: '10',
                text: "Subject to the agreement between the issuer and merchant banker, the merchant banker responsible for market making may be represented on the issuer's board.",
              },
            ],
          },
        ],
        secondarySections: [
          {
            heading: 'Other SEBI Regulations Mentioned',
            accent: 'navy',
            body: 'SEBI also amended or referred to the following regulations to facilitate SME IPOs:',
            bullets: [
              'SEBI (Merchant Bankers) Regulations, 1992.',
              'SEBI (Foreign Institutional Investors) Regulations, 1995.',
              'SEBI (Venture Capital Funds) Regulations, 1996.',
              'SEBI (Substantial Acquisition of Shares and Takeovers) Regulations.',
              'SEBI (Stock Brokers and Sub-Brokers) Regulations, 1992.',
            ],
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 7: A. LISTING WITH IPO
  // -------------------------------------------------------------------------
  {
    id: 'sme-ipo-section-7',
    numberLabel: 'Section 07',
    title: 'A. Listing With IPO',
    shortIntro:
      'Primary market capital-raising routes, IPO methods, and Fixed Price Method vs Book Building Method comparison table.',
    icon: 'FileSpreadsheet',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 7,
    tabs: [
      {
        id: 'sme-s7-t1',
        title: 'Fixed Price vs Book Building',
        isEnabled: true,
        sortOrder: 1,
        subheading: 'Corporates may raise capital in the primary market through:',
        bulletStyle: 'decimal',
        bullets: [
          'Initial Public Offer (IPO).',
          'Rights Issue.',
          'Private Placement.',
        ],
        secondarySections: [
          {
            heading: 'Initial Public Offer (IPO) Methods',
            accent: 'blue',
            body: 'An Initial Public Offer is the sale of securities to the public in the primary market.\n\nAn IPO can be made through:',
            bullets: [
              'Fixed Price Method.',
              'Book Building Method.',
              'Combination of both methods.',
            ],
          },
        ],
        tables: [
          {
            title: 'Fixed Price Method vs Book Building Method',
            highlightColumn: 2,
            columns: [
              { label: 'Parameter', align: 'left' },
              { label: 'Fixed Price Issues', align: 'left' },
              { label: 'Book Building Issues', align: 'left' },
            ],
            rows: [
              {
                cells: [
                  'Offer Price',
                  'Price at which securities are offered and allotted is known in advance to investors.',
                  'Issuer offers a 20% price band within which investors can bid. Final price is determined after bidding closes.',
                ],
              },
              {
                cells: [
                  'Demand',
                  'Demand is known only after the issue closes.',
                  'Demand at various prices is available in real time on the BSE website during the bidding period.',
                ],
              },
              {
                cells: [
                  'Payment',
                  '100% advance payment is required at application.',
                  'QIBs pay 10% advance; other investor categories pay 100% advance with the application.',
                ],
              },
              {
                cells: [
                  'Reservations',
                  '50% of shares are reserved for applications below ₹1 lakh; balance for higher applications.',
                  '50% of shares for QIBs, 35% for small investors and the balance for other investors.',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 8: BOOK BUILDING METHOD
  // -------------------------------------------------------------------------
  {
    id: 'sme-ipo-section-8',
    numberLabel: 'Section 08',
    title: 'Book Building Method',
    shortIntro:
      'Complete 11-step electronic price discovery and bidding process along with SEBI Chapter XI guidelines.',
    icon: 'Layers',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 8,
    tabs: [
      {
        id: 'sme-s8-t1',
        title: 'Process & Guidelines',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'Book Building is a process used by companies raising capital through public offerings, including Initial Public Offers (IPOs) and Follow-on Public Offers (FPOs), to discover price and demand.\n\nDuring the period for which the offer book remains open, bids are collected from investors at different prices within the price band specified by the issuer.\n\nThe process is directed towards both institutional and retail investors.\n\nThe issue price is determined after the bidding closes, based on the demand generated.',
        subheading: 'The Process',
        bulletStyle: 'decimal',
        bullets: [
          'The issuer planning an offer nominates lead Merchant Banker(s) as Book Runner(s).',
          'The issuer specifies the number of securities to be issued and the price band.',
          'The issuer appoints syndicate members through whom investors place orders.',
          'Syndicate members enter orders into an electronic book. This process is called bidding and is similar to an open auction.',
          'The book normally remains open for five days.',
          'Bids must be entered within the specified price band.',
          'Bidders may revise their bids before the book closes.',
          'After the book-building period closes, book runners evaluate bids based on demand at various price levels.',
          'Book runners and the issuer decide the final issue price.',
          'Generally, the number of shares is fixed. The issue size is frozen based on the final price per share.',
          'Securities are allocated to successful bidders. Other applicants receive refund orders.',
        ],
        secondarySections: [
          {
            heading: 'Guidelines for Book Building',
            accent: 'navy',
            body: 'The webpage refers to Chapter XI of the Securities and Exchange Board of India (Issue of Capital and Disclosure Requirements) Regulations, 2009.',
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 9: B. LISTING WITHOUT IPO
  // -------------------------------------------------------------------------
  {
    id: 'sme-ipo-section-9',
    numberLabel: 'Section 09',
    title: 'B. Listing Without IPO',
    shortIntro:
      'Union Budget 2013–14 policy announcement (20 February 2013), Book Building at BSE Platform, and Book Building at NSE – EMERGE with IPO market timings.',
    icon: 'Compass',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 9,
    tabs: [
      {
        id: 'sme-s9-t1',
        title: 'Budget 2013–14, BSE & NSE Systems',
        isEnabled: true,
        sortOrder: 1,
        intro:
          'The webpage discusses changes announced by the Finance Minister of India in the Union Budget 2013–14 on 20 February 2013 for Small and Medium Enterprises.\n\nThe stated objective was to help SMEs grow through a liberalised policy.',
        subheading: 'Key Points',
        bullets: [
          'The Union Budget 2013–14 proposed allowing SMEs to list on SME Exchanges without making an IPO.',
          'Finance Minister P. Chidambaram announced that norms enabling startups to list would be announced.',
          'Benefits enjoyed by companies could continue for up to three years after they grew out of the category in which they originally qualified.',
          'Only informed investors could subscribe to SME issues, with the definition of informed investors to be specified.',
          'This was expected to reduce the cost of listing for SMEs that already had informed investors.',
          'More SMEs could be encouraged to list on BSE SME and NSE EMERGE platforms.',
        ],
        secondarySections: [
          {
            heading: 'Book Building',
            accent: 'default',
            body: "Book Building is used in public offerings, including IPOs and FPOs, to discover price and demand.\n\nBids are collected from institutional and retail investors at various prices within the issuer's price band.\n\nThe issue price is determined after the bidding period closes.",
          },
          {
            heading: 'Book Building at BSE Platform',
            accent: 'navy',
            subsections: [
              {
                heading: 'The Process',
                accent: 'default',
                bulletStyle: 'decimal',
                bullets: [
                  'The issuer nominates lead Merchant Banker(s) as Book Runner(s).',
                  'The issuer specifies the number of securities and price band.',
                  'The issuer appoints syndicate members.',
                  'Syndicate members enter investor orders into an electronic book.',
                  'The book normally remains open for five days.',
                  'Bids must be within the specified price band.',
                  'Bids can be revised before the book closes.',
                  'Book runners evaluate demand at different price levels.',
                  'Book runners and the issuer decide the final price.',
                  'The issue size is frozen based on the final price per share.',
                  'Successful bidders receive securities; remaining applicants receive refund orders.',
                ],
              },
              {
                heading: 'Guidelines for Book Building',
                accent: 'blue',
                body: 'The webpage refers to Chapter XI of the SEBI (Issue of Capital and Disclosure Requirements) Regulations, 2009.',
              },
              {
                heading: "BSE's Book Building System",
                accent: 'default',
                bulletStyle: 'decimal',
                bullets: [
                  'BSE provides a book-building platform through software operating on the BSE private network.',
                  'The webpage describes the system as spanning over 350 Indian cities through more than 7,000 Trader Work Stations using leased lines, VSATs and campus LANs.',
                  'The software is operated by book runners and syndicate members for electronic, real-time bid entry throughout the bidding period.',
                  'To provide transparency, the system displays price-versus-quantity graphs on the BSE website and BSE terminals.',
                ],
              },
            ],
          },
          {
            heading: 'Book Building at NSE – EMERGE',
            accent: 'blue',
            body: 'NSE established a nationwide trading network that allows members to trade remotely from offices across India.\n\nNSE uses this infrastructure for online IPOs through the Book Building process.\n\nIt operates an automated screen-based bidding system called NEAT IPO, which allows trading members to enter bids directly from their offices through a telecommunications network.',
            subsections: [
              {
                heading: 'Advantages of the NSE system:',
                accent: 'default',
                bullets: [
                  'Nationwide bidding facility in securities.',
                  'Fair, efficient and transparent bid collection.',
                  'Uses electronic trading systems.',
                  'Costs involved in the issue are stated to be lower than a normal IPO.',
                ],
              },
              {
                heading: 'IPO Market Timings stated on the webpage:',
                accent: 'amber',
                bullets: [
                  '10:00 AM to 5:00 PM.',
                  'On the last day of an IPO, session timings may be extended on specific request by the Book Running Lead Manager.',
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // SECTION 10: DIFFERENCE BETWEEN MAIN BOARD AND SME LISTING
  // -------------------------------------------------------------------------
  {
    id: 'sme-ipo-section-10',
    numberLabel: 'Section 10',
    title: 'Difference Between Main Board and SME Listing',
    shortIntro:
      'Side-by-side comparison of BSE Main Board and BSE SME Exchange across capital, allottees, grading, underwriting, vetting, application size, timeframe, and reporting.',
    icon: 'Target',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 10,
    tabs: [
      {
        id: 'sme-s10-t1',
        title: 'Comparison Table',
        isEnabled: true,
        sortOrder: 1,
        intro: 'The page provides the following comparison table.',
        tables: [
          {
            title: 'BSE Main Board vs BSE SME Exchange',
            highlightColumn: 2,
            columns: [
              { label: 'Basis of Difference', align: 'left' },
              { label: 'BSE Main Board', align: 'left' },
              { label: 'BSE SME Exchange', align: 'left' },
            ],
            rows: [
              {
                cells: [
                  'Post-Issue Paid-up Capital',
                  'Minimum ₹10 crore',
                  'Minimum ₹3 crore and maximum ₹25 crore',
                ],
              },
              {
                cells: ['Minimum Allottees in IPO', 'Minimum 1,000', 'Minimum 100'],
              },
              {
                cells: [
                  'IPO Grading',
                  'Mandatory IPO grading',
                  'Non-mandatory IPO grading',
                ],
              },
              {
                cells: [
                  'IPO Underwriting',
                  'Non-mandatory (under 50% compulsory subscription to QIBs)',
                  'Mandatory 100% underwriting, with Merchant Banker underwriting 15%',
                ],
              },
              {
                cells: ['Track Record', 'Stringent norms', 'Relaxed norms'],
              },
              {
                cells: [
                  'Offer Document Vetting',
                  'By SEBI',
                  'By Stock Exchange',
                ],
              },
              {
                cells: ['IPO Application Size', '₹10,000 – ₹15,000', '₹1,00,000'],
              },
              {
                cells: ['IPO Timeframe', '6 months onwards', '3 to 4 months'],
              },
              {
                cells: ['Reporting Requirement', 'Quarterly', 'Half-yearly'],
              },
            ],
          },
        ],
      },
    ],
  },
];

// SECTION 11: Tags — exact five tags as supplied verbatim
export const smeIpoPageTags: string[] = [
  'Integrated Cold Chain And Value Addition Infrastructure',
  'Capital Investment subsidy scheme for construction/expansion/modernization of cold storage and storages for Horticulture Produce.',
  'National Horticulture Mission (NHM)',
  'Agricultural and Processed Food Products Export Development Authority (APEDA)',
  'Foreign Direct Investment (FDI) In Cold Chain',
];

export const smeIpoEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with SME IPO Listing?',
  description:
    "Connect with Finraja's CA and CS advisory desk for pre-IPO readiness, governance restructuring, BSE SME & NSE EMERGE eligibility review, and listing coordination.",
  buttonLabel: 'Get Expert Consultation',
  buttonUrl: '#service-enquiry',
};
