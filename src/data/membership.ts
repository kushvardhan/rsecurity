export interface Membership {
  id: string;
  slug: string;
  name: string;
  type: "Certificate" | "Award" | "Membership";
  issuer: string;
  description: string;
  image: string;
  width: number;
  height: number;
}

export type MembershipData = Membership;

export interface MembershipLogoData {
  id: string;
  caption: string;
  image: string;
}

export type MembershipLogoItem = MembershipLogoData;

export const MEMBERSHIPS: readonly Membership[] = [
  {
    id: "capsi-security-leadership",
    slug: "capsi-security-leadership",
    name: "CAPSI Security Leadership",
    type: "Certificate",
    issuer: "Central Association of Private Security Industry",
    description:
      "Recognized for executive leadership, statutory compliance, and structured governance across private security and risk management operations.",
    image: "/certificates/CAPSI Security Leadership Certificate.png",
    width: 1485,
    height: 1059,
  },
  {
    id: "iedra-excellence-in-security-service",
    slug: "iedra-excellence-in-security-service",
    name: "IEDRA Excellence in Security Service",
    type: "Award",
    issuer: "Indian Economic Development & Research Association",
    description:
      "Honored for sustained service reliability, disciplined field deployment, and high standards of enterprise security execution.",
    image: "/certificates/IEDRA Excellence in Security Service Award.png",
    width: 1149,
    height: 1369,
  },
  {
    id: "indian-economic-development-membership",
    slug: "indian-economic-development-membership",
    name: "Indian Economic Development",
    type: "Membership",
    issuer: "Indian Economic Development Association",
    description:
      "Institutional membership reflecting commitment to economic resilience, ethical labor standards, and safe industrial infrastructure.",
    image:
      "/certificates/Indian Economic Development Membership Certificate.png",
    width: 1069,
    height: 1472,
  },
  {
    id: "global-achievers-award",
    slug: "global-achievers-award",
    name: "Global Achievers Award",
    type: "Award",
    issuer: "Global Achievers Council",
    description:
      "Awarded for organizational integrity, responsive operations, and consistent performance benchmarks in protective services.",
    image: "/certificates/Global Achievers Award Certificate.png",
    width: 1069,
    height: 1472,
  },
  {
    id: "global-achievers-foundation",
    slug: "global-achievers-foundation",
    name: "Global Achievers Foundation",
    type: "Certificate",
    issuer: "Global Achievers Foundation",
    description:
      "Certified for principled business conduct, structured workforce training, and accountable institutional leadership.",
    image: "/certificates/Global Achievers Foundation Certificate.png",
    width: 1070,
    height: 1470,
  },
  {
    id: "digital-jagrukta-award",
    slug: "digital-jagrukta-award",
    name: "Digital Jagrukta Award",
    type: "Award",
    issuer: "Digital Jagrukta Initiative",
    description:
      "Commended for promoting digital awareness, modern monitoring discipline, and technology-enabled operational readiness.",
    image: "/certificates/Digital Jagrukta Award Certificate.png",
    width: 1055,
    height: 1491,
  },
  {
    id: "assocham-skilling",
    slug: "assocham-skilling",
    name: "ASSOCHAM Skilling",
    type: "Certificate",
    issuer: "The Associated Chambers of Commerce and Industry of India",
    description:
      "Recognized for advancing vocational skill development, certified guard readiness, and industry-aligned training practices.",
    image: "/certificates/Ornate ASSOCHAM Skilling Certificate.png",
    width: 1500,
    height: 1049,
  },
] as const;

export const MEMBERSHIP_LOGOS = [
  {
    id: "sss",
    caption: "SSS",
    image: "/membership/membership-marquee-logo/sss.png",
  },
  {
    id: "ssog",
    caption: "SSOG",
    image: "/membership/membership-marquee-logo/ssog.png",
  },
  {
    id: "iedra",
    caption: "IEDRA",
    image: "/membership/membership-marquee-logo/iedra.png",
  },
  {
    id: "fjcci",
    caption: "FJCCI",
    image: "/membership/membership-marquee-logo/fjcci.png",
  },
  {
    id: "capsi",
    caption: "CAPSI",
    image: "/membership/membership-marquee-logo/capsi.png",
  },
  {
    id: "asci",
    caption: "ASCI",
    image: "/membership/membership-marquee-logo/asci.png",
  },
  {
    id: "apdi",
    caption: "APDI",
    image: "/membership/membership-marquee-logo/apdi.png",
  },
] as const satisfies readonly MembershipLogoData[];