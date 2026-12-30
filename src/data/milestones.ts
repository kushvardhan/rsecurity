export type Milestone = {
  id: string;
  year: string;
  title: string;
  text: string;
};

export const milestones: Milestone[] = [
  {
    id: "founding",
    year: "1995",
    title: "The Inception",
    text: "Founded by dedicated ex-servicemen, laying the bedrock of discipline and integrity.",
  },
  // {
  //   id: "group",
  //   year: "Expansion",
  //   title: "Three-Organisation Group",
  //   text: "Evolved into a robust three-organisation enterprise to better serve diverse security needs.",
  // },
  {
    id: "growth",
    year: "Growth",
    title: "Rapid Scaling",
    text: "Achieved 10x growth in 18 months, proudly deploying 500+ ex-servicemen.",
  },
  {
    id: "centre",
    year: "Facility",
    title: "Marda Skill Centre",
    text: "Established our flagship Marda skill center for comprehensive security training.",
  },
  {
    id: "affiliation",
    year: "Affiliation",
    title: "MEPSC & Skill India",
    text: "Partnered with MEPSC and Skill India to provide officially recognized certifications.",
  },
  {
    id: "impact",
    year: "Impact",
    title: "25,000 Trained",
    text: "Successfully trained, certified, and empowered over 25,000 youth nationwide.",
  },
];
