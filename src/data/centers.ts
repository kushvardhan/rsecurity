
export interface RsCenter {
  id: string;
  code: string;
  name: string;
  shortTitle: string;
  subtitle: string;
  category: "Head Office" | "Training Center" | "Regional Desk";
  district: string;
  state: "Jharkhand" | "Odisha" | "Bihar";
  address: string;
  pincode: string;
  phones: string[];
  email: string;
  programs: string[];
  /** Percentage coordinates on the India SVG map (0–100) */
  mapX: number;
  mapY: number;
  lat: number;
  lng: number;
  mapQuery: string;
}

export const RS_CENTERS: readonly RsCenter[] = [
  {
    id: "ranchi-hq",
    code: "HQ · RNC",
    name: "Corporate Head Office — Ranchi",
    shortTitle: "Corporate Head Office — Ranchi",
    subtitle: "301, Girdhar Plaza, Harmu Bypass Road, Ranchi - 834001",
    category: "Head Office",
    district: "Ranchi",
    state: "Jharkhand",
    address: "301, Girdhar Plaza, Opp. Gaushala, Harmu Bypass Road, Ranchi",
    pincode: "834001",
    phones: ["0651-2280191", "89234012013", "89234615297"],
    email: "security.rsp@gmail.com",
    programs: [
      "Corporate Security Deployment",
      "Industrial & Mining Guarding",
      "PSARA & Client Operations",
    ],
    mapX: 60.5,
    mapY: 48.2,
    lat: 23.3629,
    lng: 85.3096,
    mapQuery: "301 Girdhar Plaza Harmu Bypass Road Ranchi 834001",
  },
  {
    id: "sgs-hehal-ranchi",
    code: "TRG · RNC",
    name: "Shridhar Gyan Sansthan — Hehal, Ranchi",
    shortTitle: "Shridhar Gyan Sansthan",
    subtitle: "Hehal, Ranchi",
    category: "Training Center",
    district: "Ranchi",
    state: "Jharkhand",
    address: "Sundar Nagar, Near ITI Ground, Hehal, Ranchi",
    pincode: "834005",
    phones: ["0651-2280191", "89234012013"],
    email: "security.rsp@gmail.com",
    programs: [
      "Unarmed Security Guard (NSDC / THSC)",
      "Customer Care Executive",
      "Sewing Machine Operator",
    ],
    mapX: 59.8,
    mapY: 47.4,
    lat: 23.3838,
    lng: 85.2869,
    mapQuery: "Sundar Nagar Near ITI Ground Hehal Ranchi 834005",
  },
  {
    id: "sgs-marda-gumla",
    code: "TRG · GML-01",
    name: "Shridhar Gyan Sansthan — Marda, Gumla",
    shortTitle: "Shridhar Gyan Sansthan",
    subtitle: "Marda, Gumla",
    category: "Training Center",
    district: "Gumla",
    state: "Jharkhand",
    address: "Village Marda, DSP Road Area, Gumla",
    pincode: "835207",
    phones: ["0651-2280191", "89234615297"],
    email: "security.rsp@gmail.com",
    programs: [
      "Security Guard (DDU-GKY / JSDMS)",
      "Customer Care Executive",
      "Sewing Machine Operator",
    ],
    mapX: 56.9,
    mapY: 49.6,
    lat: 23.0439,
    lng: 84.5416,
    mapQuery: "Marda Gumla Jharkhand 835207",
  },
  {
    id: "sgs-manjhatoli-gumla",
    code: "TRG · GML-02",
    name: "Shridhar Gyan Sansthan — Manjhatoli, Gumla",
    shortTitle: "Shridhar Gyan Sansthan",
    subtitle: "Manjhatoli, Gumla",
    category: "Training Center",
    district: "Gumla",
    state: "Jharkhand",
    address: "Manjhatoli Campus (12.5-Acre Residential Facility), Gumla",
    pincode: "835233",
    phones: ["0651-2280191", "89234012013"],
    email: "security.rsp@gmail.com",
    programs: [
      "Security Guard Training",
      "Light Motor Vehicle (LMV) Driving",
      "Customer Care & Apparel",
    ],
    mapX: 56.1,
    mapY: 50.8,
    lat: 22.9718,
    lng: 84.4272,
    mapQuery: "Manjhatoli Gumla Jharkhand 835233",
  },
  {
    id: "sgs-karra-khunti",
    code: "TRG · KHT",
    name: "Shridhar Gyan Sansthan — Karra, Khunti",
    shortTitle: "Shridhar Gyan Sansthan",
    subtitle: "Karra, Khunti",
    category: "Training Center",
    district: "Khunti",
    state: "Jharkhand",
    address: "Karra Block Skill Campus, Khunti District",
    pincode: "835209",
    phones: ["0651-2280191", "89234615297"],
    email: "security.rsp@gmail.com",
    programs: [
      "Security & Facility Operations",
      "Call Center Executive",
      "Self-Employed Tailor",
    ],
    mapX: 59.1,
    mapY: 50.1,
    lat: 23.0815,
    lng: 85.1066,
    mapQuery: "Karra Khunti Jharkhand 835209",
  },
  {
    id: "sgs-karamdihi-odisha",
    code: "TRG · ODS",
    name: "Shridhar Gyan Sansthan — Karamdihi, Odisha",
    shortTitle: "Shridhar Gyan Sansthan",
    subtitle: "Karamdihi, Sundargarh (Odisha)",
    category: "Training Center",
    district: "Sundargarh",
    state: "Odisha",
    address: "Karamdihi, Block Subdega (OSDA Approved Campus), Sundargarh",
    pincode: "770002",
    phones: ["0651-2280191", "89234012013"],
    email: "security.rsp@gmail.com",
    programs: [
      "2 & 3-Wheeler Electric Vehicle Technician",
      "Solar Lighting Assembler",
      "Counter Sales Executive",
    ],
    mapX: 55.6,
    mapY: 55.2,
    lat: 22.2564,
    lng: 84.0861,
    mapQuery: "Karamdihi Subdega Sundargarh Odisha 770002",
  },
  {
    id: "regional-desk-bihar",
    code: "OPS · BHR",
    name: "Regional Operations Desk — Patna, Bihar",
    shortTitle: "Regional Operations Desk",
    subtitle: "Patna, Bihar",
    category: "Regional Desk",
    district: "Patna",
    state: "Bihar",
    address: "Regional Coordination & Candidate Mobilization Desk, Patna",
    pincode: "800001",
    phones: ["0651-2280191", "89234615297"],
    email: "security.rsp@gmail.com",
    programs: [
      "Candidate Mobilization & Enrollment",
      "Enterprise Security Deployment",
      "Manpower & Facility Services",
    ],
    mapX: 59.8,
    mapY: 41.2,
    lat: 25.5941,
    lng: 85.1376,
    mapQuery: "Patna Bihar 800001",
  },
] as const;