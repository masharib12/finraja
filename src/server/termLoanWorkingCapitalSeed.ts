import type {
  ServiceEnquirySection,
  ServiceSchemeCard,
  ServiceSchemeSection,
} from '../types/cms.ts';

// Single source of truth for all 12 supplied financing points — reused across
// the Loans, Term Loans, Working Capital Loans, and Benefits tabs with zero drift.
const LOAN_POINTS: ServiceSchemeCard[] = [
  {
    title: 'Purpose-Specific Financing',
    icon: 'Target',
    description:
      'Term loans provide a lump sum of capital for specific business needs such as expansion, equipment purchase, or large projects.',
  },
  {
    title: 'Flexible Terms',
    icon: 'Clock',
    description:
      'We offer flexible repayment terms that align with your business’s cash flow and financial situation.',
  },
  {
    title: 'Competitive Rates',
    icon: 'Percent',
    description:
      'Benefit from competitive interest rates that help minimize the cost of borrowing.',
  },
  {
    title: 'Fixed or Variable Rates',
    icon: 'Scale',
    description:
      'Choose between fixed or variable interest rates based on your preference and financial strategy.',
  },
  {
    title: 'Secured and Unsecured Options',
    icon: 'ShieldCheck',
    description:
      'Depending on your business’s creditworthiness and financial health, we offer both secured and unsecured term loan options.',
  },
  {
    title: 'Smooth Operations',
    icon: 'Briefcase',
    description:
      'Working capital loans provide the necessary funds to cover daily operating expenses such as payroll, rent, and inventory.',
  },
  {
    title: 'Cash Flow Management',
    icon: 'TrendingUp',
    description:
      'Improve your cash flow and ensure your business can meet its short-term obligations without interruption.',
  },
  {
    title: 'Revolving Credit Lines',
    icon: 'Layers',
    description:
      'Access revolving lines of credit that allow you to borrow, repay, and borrow again as needed, providing flexibility and peace of mind.',
  },
  {
    title: 'Quick Access to Funds',
    icon: 'Zap',
    description:
      'Our streamlined application process ensures you receive the funds you need quickly, helping you manage unexpected expenses or seasonal fluctuations.',
  },
  {
    title: 'Short-Term Financing',
    icon: 'Wallet',
    description:
      'Designed for short-term needs, these loans have shorter repayment periods and are ideal for bridging gaps in your cash flow.',
  },
  {
    title: 'Expert Guidance',
    icon: 'Users',
    description:
      'Our team of financial experts provides personalized advice and guidance to help you choose the best financing options for your business.',
  },
  {
    title: 'Tailored Solutions',
    icon: 'Sparkles',
    description:
      'We tailor our financing solutions to meet the specific needs and goals of your business, ensuring you get the right type of loan for your situation.',
  },
];

const TERM_LOAN_POINTS = LOAN_POINTS.slice(0, 5);
const WORKING_CAPITAL_POINTS = LOAN_POINTS.slice(5, 10);
const NUMBERED_BENEFIT_POINTS: ServiceSchemeCard[] = LOAN_POINTS.map((point, idx) => ({
  ...point,
  title: `${idx + 1}. ${point.title}`,
}));

export const termLoanWorkingCapitalSchemeSections: ServiceSchemeSection[] = [
  {
    id: 'project-financing-loans',
    numberLabel: 'Project Financing Advisor',
    title: 'Loans',
    icon: 'Coins',
    image: '',
    tabLayout: 'horizontal',
    isEnabled: true,
    sortOrder: 1,
    tabs: [
      {
        id: 'loans-overview-tab',
        title: 'Loans',
        isEnabled: true,
        sortOrder: 1,
        cards: LOAN_POINTS,
      },
      {
        id: 'term-loans-tab',
        title: 'Term Loans',
        isEnabled: true,
        sortOrder: 2,
        cards: TERM_LOAN_POINTS,
      },
      {
        id: 'working-capital-loans-tab',
        title: 'Working Capital Loans',
        isEnabled: true,
        sortOrder: 3,
        cards: WORKING_CAPITAL_POINTS,
      },
      {
        id: 'debt-financing-benefits-tab',
        title: 'Benefits of Our Debt Financing Services',
        isEnabled: true,
        sortOrder: 4,
        cards: NUMBERED_BENEFIT_POINTS,
      },
    ],
  },
];

export const termLoanWorkingCapitalPageTags: string[] = [];

export const termLoanWorkingCapitalEnquirySection: ServiceEnquirySection = {
  heading: 'Need Assistance with Debt Financing?',
  description:
    'Register your details below to connect with Finraja Consultancy Private Limited for Term Loans and Working Capital Loans.',
  buttonLabel: 'Submit',
  buttonUrl: '#service-enquiry',
};
