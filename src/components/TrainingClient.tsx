"use client";

import React, { useState } from "react";
import { Plus, Minus, MapPin } from "lucide-react";

type Centre = {
  no: string;
  name: string;
  location: string;
  address: string;
  area?: string;
  affiliation: string;
  description: string;
  image: string;
  alt: string;
};

type TrainingClientProps = {
  serviceTitle: string;
};

const CENTRES: Centre[] = [
  {
    no: "01",
    name: "Shridhar Gyan Sansthan",
    location: "Hehal, Ranchi · Jharkhand",
    address: "Sundar Nagar, Near ITI Ground, Hehal, Ranchi – 834005.",
    affiliation:
      "SSSDC, a unit of NSDC, Ministry of Skill Development and Entrepreneurship (MSDE), and approved by CAPSI.",
    description:
      "A well-equipped training centre in Ranchi combining classroom instruction with practical modern-day security training.",
    image: "/centers/hehal.png",
    alt: "Shridhar Gyan Sansthan training campus at Ranchi",
  },
  {
    no: "02",
    name: "Shridhar Gyan Sansthan",
    location: "Marda, Gumla · Jharkhand",
    address: "Village – Marda, P.O. Nawagarh, P.S. Raidih, Gumla – 835207.",
    area: "15,000 sq. ft.",
    affiliation:
      "Security Sector Skill Development Council (SSSDC), a unit of NSDC under the Ministry of Skill Development and Entrepreneurship (MSDE).",
    description:
      "A large, well-equipped Multi Skill Development Training Centre dedicated to the skilling of security personnel.",
    image: "/centers/marda.png",
    alt: "Shridhar Gyan Sansthan campus at Marda, Gumla",
  },
  
  {
  no: "03",
  name: "Shridhar Gyan Sansthan",
  location: "Manjhatoli, Gumla · Jharkhand",
  address: "Manjhatoli, Gumla, Jharkhand, India.",
  area: "12.5 acres",
  affiliation:
    "SMART NSDC and Management & Entrepreneurship and Professional Skills Council (MEPSC). The centre has received the highest 5-Star grading for Security Guard training.",
  description:
    "A large-scale skill development and vocational training centre offering training in Security Guard, Sewing Machine Operator, Light Motor Vehicle and Customer Care Executive (Call Centre) courses.",
  image: "/centers/manjhatoli.png",
  alt: "Shridhar Gyan Sansthan training centre at Manjhatoli, Gumla",
},
{
  no: "04",
  name: "Shridhar Gyan Sansthan",
  location: "Navkel, Karra, Khunti · Jharkhand",
  address: "Navkel, Block – Karra, District – Khunti, Jharkhand, India.",
  area: "13,080 sq. ft.",
  affiliation:
    "Approved by the National Skill Development Corporation (NSDC).",
  description:
    "A well-equipped Multi-Skill Development Training Centre offering vocational training in Self-Employed Tailor and Call Center Executive courses, supporting employment and entrepreneurship opportunities for local youth.",
  image: "/centers/karra.png",
  alt: "Shridhar Gyan Sansthan training centre at Karra, Khunti",
},
{
  no: "05",
  name: "Shridhar Gyan Sansthan",
  location: "Karamdihi, Subdega, Sundargarh · Odisha",
  address: "Karamdihi, Block – Subdega, District – Sundargarh, Odisha – 770002, India.",
  area: "52,272 sq. ft.",
  affiliation:
    "Approved by the Odisha Skill Development Authority (OSDA).",
  description:
    "A well-equipped Multi-Skill Development Training Centre offering vocational training in Solar Lighting Assembler, Counter Sales Executive, and Three-Wheeler Electric Vehicle Technician courses, empowering local youth with practical skills and employment and entrepreneurship opportunities.",
  image: "/centers/sundargarh.png",
  alt: "Shridhar Gyan Sansthan training centre at Karamdihi, Sundargarh, Odisha",
},

  // {
  //   no: "03",
  //   name: "Nipunta Kendra",
  //   location: "Gumla · Jharkhand",
  //   address: "Birsa Nagar, Opp. K.O. College, Palkot Road, Gumla – 835207.",
  //   affiliation:
  //     "SSSDC, a unit of NSDC under the Ministry of Skill Development and Entrepreneurship (MSDE).",
  //   description:
  //     "A well-equipped security training centre established at Birsa Nagar, Gumla, for professional security skilling.",
  //   image: "https://www.rsecurity.in/images/ssd/3%20A.jpeg",
  //   alt: "Nipunta Kendra building at Gumla",
  // },
  // {
  //   no: "04",
  //   name: "Multi Skill Development Centre",
  //   location: "Hazaribag · Jharkhand",
  //   address:
  //     "Amritnagar, Vidyarthi Lodge, Near Bank of India, Post – Korra, Amritnagar, Hazaribag – 825301.",
  //   area: "9,000 sq. ft.",
  //   affiliation:
  //     "SSSDC, a unit of NSDC under the Ministry of Skill Development and Entrepreneurship (MSDE).",
  //   description:
  //     "A dedicated, well-equipped multi-skill training centre located at Amritnagar, Hazaribag.",
  //   image: "https://www.rsecurity.in/images/ssd/hc1.png",
  //   alt: "Multi Skill Development Centre at Hazaribag",
  // },
  // {
  //   no: "05",
  //   name: "Bahu Koushal Prashikshan Kendra",
  //   location: "Jashpur · Chhattisgarh",
  //   address: "Purnanagar, Rani Bagicha, Jashpur, Chhattisgarh – 496331.",
  //   area: "8,000 sq. ft.",
  //   affiliation:
  //     "SSSDC, a unit of NSDC under the Ministry of Skill Development and Entrepreneurship (MSDE).",
  //   description:
  //     "A multi-skill training centre extending training infrastructure across Jashpur, Chhattisgarh.",
  //   image: "https://www.rsecurity.in/images/ssd/j1.png",
  //   alt: "Bahu Koushal Prashikshan Kendra at Jashpur",
  // },
  // {
  //   no: "06",
  //   name: "Dakshta Prashikshan Kendra",
  //   location: "Harmu Road, Ranchi · Jharkhand",
  //   address:
  //     "403, 4th Floor, Panchwati Tower, P.S. Sukhdev Nagar, Harmu Road, Ranchi – 834005.",
  //   area: "2,528 sq. ft.",
  //   affiliation:
  //     "Tourism and Hospitality Sector Council (THSC), a unit of NSDC under the Ministry of Skill Development and Entrepreneurship (MSDE).",
  //   description:
  //     "A well-equipped training centre located at Panchwati Tower, Harmu Road, Ranchi.",
  //   image: "https://www.rsecurity.in/images/ssd/l1.png",
  //   alt: "Dakshta Prashikshan Kendra training classroom",
  // },
];

const COUNCILS = [
  { code: "NSDC", label: "National Skill Development Corporation" },
  { code: "MEPSC", label: "Management & Entrepreneurship and Professional Skills Council" },
  { code: "MSDE", label: "Ministry of Skill Development and Entrepreneurship" },
  { code: "SSSDC", label: "Security Sector Skill Development Council" },
  { code: "THSC", label: "Tourism & Hospitality Skill Council" },
  { code: "CAPSI", label: "Central Association of Private Security Industry" },
];

export function TrainingClient({ serviceTitle }: TrainingClientProps) {
  const [openDetails, setOpenDetails] = useState<Record<string, boolean>>({
    "01": true,
    "02": true,
  });

  const toggleCentre = (no: string) => {
    setOpenDetails((prev) => ({ ...prev, [no]: !prev[no] }));
  };

  return (
    <main className="bg-[#f7f6f3] text-[#161618] selection:bg-[#850025] selection:text-white">
      {/* 1. Simple, High-Clarity Recognition Bar */}
      <section className="border-b border-[#161618]/10 bg-white">
        <div className="mx-auto max-w-[1320px] px-[clamp(16px,4vw,48px)] py-8 sm:py-10">
          <div className="flex flex-col justify-between gap-2 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#850025]">
                Government &amp; Industry Approved
              </p>
              <h2 className="mt-1 font-serif text-2xl font-normal text-[#161618] sm:text-3xl">
                {serviceTitle} — Recognised Bodies
              </h2>
            </div>
            <p className="text-xs text-[#161618]/60 sm:text-sm">
              7 Approved Centres · 6 Featured Campuses
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {COUNCILS.map((item, idx) => (
              <div
                key={item.code}
                className={`rounded-md border p-4 sm:p-5 ${
                  idx % 2 === 1
                    ? "border-[#850025]/25 bg-[#850025]/[0.03]"
                    : "border-[#161618]/12 bg-[#f7f6f3]/60"
                }`}
              >
                <p className="font-serif text-2xl font-semibold text-[#850025] sm:text-3xl">
                  {item.code}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-[#161618]/75 sm:text-[13px]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Open, Visual 2-Column Training Centres Directory (Everything Visible, Zero Hidden Tabs) */}
      <section className="mx-auto max-w-[1320px] px-[clamp(16px,4vw,48px)] py-12 sm:py-16 lg:py-20">
        <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#161618]/12 pb-6 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#850025]">
              Our Training Campuses
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-normal tracking-tight text-[#161618] sm:text-4xl">
              Skill Development Centres
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#161618]/68 sm:text-sm">
            Jharkhand &amp; Chhattisgarh campuses delivering classroom and
            practical skill training.
          </p>
        </div>

        {/* Clean 2-Column Visual Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-10">
          {CENTRES.map((centre, idx) => {
            const isOpen = !!openDetails[centre.no];
            const isAlternate = idx % 2 === 1;
            const imgSrc = centre.image;

            return (
              <article
                key={centre.no}
                className={`flex flex-col overflow-hidden rounded-md border transition-colors ${
                  isAlternate
                    ? "border-[#850025]/25 bg-white"
                    : "border-[#161618]/12 bg-white"
                }`}
              >
                {/* Big, Clear Campus Photo */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#eae5df]">
                  <img
                    src={imgSrc}
                    alt={centre.alt}
                    loading={idx < 2 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />

                  <div className="absolute top-3 left-3 flex items-center gap-2 rounded-sm bg-white/95 px-3 py-1 text-xs font-semibold text-[#161618] shadow-sm">
                    <span className="font-mono text-[#850025]">{centre.no}</span>
                    <span className="text-[#161618]/30">|</span>
                    <span>{centre.location}</span>
                  </div>

                  {centre.area && (
                    <div className="absolute right-3 bottom-3 rounded-sm bg-[#850025] px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                      {centre.area}
                    </div>
                  )}
                </div>

                {/* Clear, Readable Core Information */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                  <div>
                    <h3 className="font-serif text-2xl font-normal leading-snug text-[#161618] sm:text-[28px]">
                      {centre.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#161618]/78 sm:text-[15px]">
                      {centre.description}
                    </p>

                    <div className="mt-4 flex items-start gap-2 text-xs font-medium text-[#161618]/80 sm:text-[13px]">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#850025]" />
                      <span>{centre.address}</span>
                    </div>
                  </div>

                  {/* HCLTech-Style Clean Expandable Bar for Affiliation Details */}
                  <div className="mt-5 pt-2">
                    <button
                      type="button"
                      onClick={() => toggleCentre(centre.no)}
                      aria-expanded={isOpen}
                      className={`flex w-full items-center justify-between rounded-sm border px-4 py-3 text-left text-xs font-semibold transition-colors sm:text-[13px] ${
                        isOpen
                          ? "border-[#850025]/35 bg-[#850025]/[0.05] text-[#850025]"
                          : "border-[#161618]/12 bg-[#f7f6f3] text-[#161618] hover:border-[#850025]/35"
                      }`}
                    >
                      <span>Affiliation &amp; Centre Details</span>
                      {isOpen ? (
                        <Minus className="h-4 w-4 shrink-0 text-[#850025]" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-[#161618]" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="mt-2 rounded-sm border border-[#161618]/10 bg-[#faf9f6] p-4 text-xs leading-relaxed text-[#161618]/78 sm:text-[13px]">
                        <p className="font-semibold text-[#161618]">
                          Affiliated Body:
                        </p>
                        <p className="mt-1">{centre.affiliation}</p>
                        {centre.area && (
                          <p className="mt-2 font-medium text-[#850025]">
                            Campus Area: {centre.area}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}