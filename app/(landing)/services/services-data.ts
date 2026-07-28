export interface Service {
  title: string;
  badge: string;
  description: string;
  image: string;
  imageAlt: string;
  imageLeft: boolean;
  items: string[];
}

export const services: Service[] = [
  {
    badge: "Business Registration",
    title: "Business Registration & Business Compliance",
    description:
      "Launch your business with confidence through professional registration and government compliance assistance. We simplify every step of the registration process so you can focus on growing your business.",
    image: "/services/business-registration.png",
    imageAlt: "Business Registration",
    imageLeft: true,
    items: [
      "DTI Business Name Registration",
      "SEC Company Registration",
      "BIR Registration",
      "Business Permit Processing",
      "Business Permit Renewal",
      "Government Compliance Assistance",
    ],
  },

  {
    badge: "Accounting",
    title: "Accounting & Bookkeeping Services",
    description:
      "Maintain accurate financial records through organized bookkeeping and accounting support tailored for businesses of all sizes.",
    image: "/services/accounting.png",
    imageAlt: "Accounting",
    imageLeft: false,
    items: [
      "Sales Recording",
      "Expense Recording",
      "General Ledger",
      "Income Statement",
      "Balance Sheet",
      "Financial Reports",
    ],
  },

  {
    badge: "Tax Compliance",
    title: "Tax Compliance & BIR Services",
    description:
      "Stay compliant with Philippine tax regulations through timely filing, professional preparation, and reliable advisory services.",
    image: "/services/tax-compliance.png",
    imageAlt: "Tax Compliance",
    imageLeft: true,
    items: [
      "Tax Return Preparation",
      "eBIRForms Assistance",
      "Tax Advisory",
      "Tax Compliance Monitoring",
      "BIR Registration Updates",
      "BIR Letter Assistance",
    ],
  },

  {
    badge: "HR Outsourcing",
    title: "HR Outsourcing & Employer Compliance",
    description:
      "Focus on growing your business while we handle payroll administration, government compliance, and HR documentation.",
    image: "/services/hr-outsourcing.png",
    imageAlt: "HR Outsourcing",
    imageLeft: false,
    items: [
      "Payroll Administration",
      "Employer Registration",
      "Employee Registration",
      "Government Contributions",
      "HR Documentation",
      "Administrative HR Support",
    ],
  },

  {
    badge: "Land Titling",
    title: "Land Titling & Property Documentation",
    description:
      "Professional assistance for buyers, sellers, landowners, heirs, and developers throughout every stage of property documentation.",
    image: "/services/land-title.png",
    imageAlt: "Land Titling",
    imageLeft: true,
    items: [
      "Transfer of Title",
      "Estate Settlement",
      "Tax Declaration",
      "Registry of Deeds",
      "Property Documentation",
      "eCAR Processing",
    ],
  },

  {
    badge: "Right-of-Way",
    title: "Right-of-Way & Landowner Coordination",
    description:
      "Professional coordination services for infrastructure projects, negotiations, documentation, and property acquisition.",
    image: "/services/right-of-way.png",
    imageAlt: "Right of Way",
    imageLeft: false,
    items: [
      "Landowner Negotiation",
      "Site Visits",
      "Property Meetings",
      "Title Verification",
      "Document Retrieval",
      "Progress Reporting",
    ],
  },

  {
    badge: "Tax Incentives",
    title: "Tax Incentive Registration",
    description:
      "Helping businesses access available government incentive programs through professional processing and compliance assistance.",
    image: "/services/tax-incentive.png",
    imageAlt: "Tax Incentives",
    imageLeft: true,
    items: [
      "Document Preparation",
      "Application Processing",
      "Agency Coordination",
      "Compliance Assistance",
    ],
  },

  {
    badge: "DLAR Business Hub",
    title: "DLAR Business Hub",
    description:
      "A secure cloud-based business management platform that centralizes accounting, compliance, business records, and document storage.",
    image: "/services/dlar-businesshub.png",
    imageAlt: "DLAR Business Hub",
    imageLeft: false,
    items: [
      "Business Dashboard",
      "Accounting Module",
      "Payroll Records",
      "Document Vault",
      "Business Reports",
      "Secure Cloud Storage",
    ],
  },
];
