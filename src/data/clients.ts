export type ClientData = {
  name: string;
  slug: string;
  placeholder: boolean;
  logoUrl?: string;
};

export const CLIENTS_HEADING = {
  part1: "TRUSTED",
  part2: "Partners",
};

export const CLIENTS: ClientData[] = [
  { name: "Central Coalfields Limited", slug: "ccl", placeholder: false, logoUrl: "/clients/ccl.png" },
  { name: "G4S", slug: "g4s", placeholder: false, logoUrl: "/clients/Gas.png" },
  { name: "Himatsingka", slug: "himatsingka", placeholder: false, logoUrl: "/clients/himatsingka.png" },
  { name: "ICFAI", slug: "icfai", placeholder: false, logoUrl: "/clients/icfai.png" },
  { name: "IIT Bhubaneswar", slug: "iitbbs", placeholder: false, logoUrl: "/clients/IIT-bhubaneswar.png" },
  { name: "Jindal Steel & Power", slug: "jindalsteelpower", placeholder: false, logoUrl: "/clients/jindal-steel.png" },
  { name: "JSW", slug: "jsw", placeholder: false, logoUrl: "/clients/jsw.png" },
  { name: "NIFT", slug: "nift", placeholder: false, logoUrl: "/clients/nift.png" },
  { name: "OPGC", slug: "opgc", placeholder: false, logoUrl: "/clients/opgc.png" },
  { name: "SAIL", slug: "sail", placeholder: false, logoUrl: "/clients/sail.png" },
  { name: "Tata Steel", slug: "tatasteel", placeholder: false, logoUrl: "/clients/tata-steel.png" },
  { name: "Thriveni", slug: "thriveni", placeholder: false, logoUrl: "/clients/Thriveni.png" },
];
