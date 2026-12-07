// data/accords.ts
export interface AffiliationItem {
  id: string;
  code: string;
  name: string;
  tag?: string;
}

export interface PartnerItem {
  id: string;
  code: string;
  name: string;
  role: string;
}

export interface CredentialRecord {
  id: string;
  title: string;
  authority: string;
  category: "Certificate" | "Award" | "Membership";
  referenceNo?: string;
  summary: string;
}

export const AFFILIATIONS: AffiliationItem[] = [
  {
    id: "nsdc",
    code: "NSDC",
    name: "National Skill Development Council",
    tag: "Skill Ecosystem",
  },
  {
    id: "dwssc",
    code: "DWSSC",
    name: "Domestic Workers Skill Sector Council",
  },
  {
    id: "sssdc",
    code: "SSSDC",
    name: "Security Sector Skill Development Council",
  },
  {
    id: "amhssc",
    code: "AMHSSC",
    name: "Apparel Made-Ups & Home Furnishing Sector Skill Council",
  },
  {
    id: "asdc",
    code: "ASDC",
    name: "Automotive Skills Development Council",
  },
  {
    id: "thsc",
    code: "THSC",
    name: "Tourism and Hospitality Sector Skill Council",
  },
  {
    id: "asci",
    code: "ASCI",
    name: "Agriculture Skill Council of India",
  },
  {
    id: "mepsc",
    code: "MEPSC",
    name: "Management & Entrepreneurship and Professional Skills Council",
  },
  {
    id: "nasscom",
    code: "NASSCOM",
    name: "National Association of Software and Services Companies",
  },
  {
    id: "it-ites",
    code: "IT-ITES",
    name: "Information Technology and IT Enabled Services",
  },
  {
    id: "tssc",
    code: "TSSC",
    name: "Telecom Sector Skill Council",
  },
];

export const STRATEGIC_PARTNERS: PartnerItem[] = [
  {
    id: "jsdms",
    code: "JSDMS",
    name: "Jharkhand Skill Development Mission Society",
    role: "State Mission Partner",
  },
  {
    id: "pmkvy",
    code: "PMKVY",
    name: "Pradhan Mantri Kaushal Vikas Yojana",
    role: "National Skill Mission",
  },
  {
    id: "osda",
    code: "OSDA",
    name: "Odisha Skill Development Authority",
    role: "State Mission Partner",
  },
  {
    id: "bsdm",
    code: "BSDM",
    name: "Bihar Skill Development Mission",
    role: "State Mission Partner",
  },
];