"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export interface SectorBrief {
  id: string;
  code: string;
  label: string;
  title: string;
  image: string;
  imageAlt: string;
  lead: string;
  desktopNote: string;
  points: string[];
}

export const SECTOR_BRIEFS: SectorBrief[] = [
  {
    id: "industrial",
    code: "01",
    label: "Industrial",
    title: "Industrial Security",
    image: "/services/01.png",
    imageAlt: "Industrial security personnel and plant perimeter vigilance",
    lead: "Protection of industrial installations, resources, utilities, materials, and classified information essential to protection from loss or damage.",
    desktopNote:
      "Disciplined gate verification, shift accountability, and controlled material movement safeguard plants, utilities, and restricted site records without slowing operations.",
    points: [
      "Protection of industrial installations, utilities, and critical plant zones",
      "Controlled movement of resources, raw materials, and finished goods",
      "Safeguarding classified information and restricted operational areas",
    ],
  },
  {
    id: "mines",
    code: "02",
    label: "Mines",
    title: "Mining Security",
    image: "/services/02.jpeg",
    imageAlt: "Mining site access control and high-speed patrol supervision",
    lead: "Access control, workforce safety, emergency evacuation accountability, and site-compliant high-speed patrols across mine sites.",
    desktopNote:
      "RSP provides professionally trained mine security guards for employee, contractor, and visitor management alongside site-compliant and high-speed patrol vehicles across vast regional land.",
    points: [
      "Employee, contractor, and visitor control with evacuation accountability",
      "Professionally trained mine guards maintaining a site-wide safety culture",
      "Site-compliant and high-speed patrol vehicles curbing pilfering across vast land",
    ],
  },
  {
    id: "retail",
    code: "03",
    label: "Retail",
    title: "Retail Security",
    image: "/services/04.jpeg",
    imageAlt: "Retail showroom and commercial floor security",
    lead: "Attentive floor presence and structured loss prevention across showrooms and commercial retail spaces.",
    desktopNote:
      "Deters shrinkage, pilferage, and exit bypasses during peak footfall while keeping the shopping floor composed and welcoming for customers.",
    points: [
      "Deters shrinkage, pilferage, and unauthorized exit movement",
      "Supports disciplined opening, closing, and stock-handover routines",
      "Maintains a calm, customer-friendly retail atmosphere",
    ],
  },
  {
    id: "hotel",
    code: "04",
    label: "Hotel",
    title: "Hotel Security",
    image: "/services/01.png",
    imageAlt: "Hotel lobby, guest safety, and premise security",
    lead: "Discreet, round-the-clock protection across lobbies, corridors, parking bays, and service gates aligned with hospitality standards.",
    desktopNote:
      "Balances firm premise oversight and vendor/service-gate verification with polite, composed conduct suited to guests and hospitality teams.",
    points: [
      "24/7 lobby, corridor, banquet, and parking zone vigilance",
      "Service-gate and vendor entry verification",
      "Courteous conduct aligned with hospitality standards",
    ],
  },
  {
    id: "hospitals",
    code: "05",
    label: "Hospitals",
    title: "Hospital Security",
    image: "/services/02.jpeg",
    imageAlt: "Hospital campus access control and patient safety",
    lead: "Orderly access control, emergency lane clarity, and calm protection for patients, staff, and facilities.",
    desktopNote:
      "Regulates attendant and visitor movement, keeps ambulance lanes clear, and maintains steady day-and-night safety across wards and medical zones.",
    points: [
      "Keeps ambulance and emergency routes clear and accessible",
      "Regulates visitor and attendant movement across wards",
      "Supports day and night safety for staff and medical assets",
    ],
  },
  {
    id: "township",
    code: "06",
    label: "Township",
    title: "Township Security",
    image: "/services/04.jpeg",
    imageAlt: "Residential township gate management and patrol",
    lead: "Structured main-gate verification, internal beat patrols, and dependable residential colony safety.",
    desktopNote:
      "Enforces consistent entry logging for visitors, deliveries, and contractors paired with scheduled day and night patrols across internal roads.",
    points: [
      "Main-gate screening and entry logging for visitors and deliveries",
      "Scheduled day and night patrols across internal lanes and blocks",
      "Consistent safety oversight for residents and shared amenities",
    ],
  },
];

interface IndustrialSecurityClientProps {
  heroImage: string;
  serviceTitle: string;
}

export function IndustrialSecurityClient({
  heroImage,
  serviceTitle,
}: IndustrialSecurityClientProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);

  const activeSector = SECTOR_BRIEFS[activeIndex] || SECTOR_BRIEFS[0];
  const activeImageSrc =
    activeIndex === 0 && heroImage
      ? heroImage
      : activeSector.image || heroImage;

  const isAlternateActive = activeIndex % 2 === 1;

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionRefs.current.forEach((el, idx) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(idx);
            }
          });
        },
        {
          rootMargin: "-40% 0px -40% 0px",
          threshold: 0.05,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <div
      style={{
        backgroundColor: isAlternateActive ? "#f5ecef" : "#ffffff",
      }}
      className="flex-1 text-[#161618] transition-colors duration-700 ease-out selection:bg-[#850025] selection:text-white"
    >
      {/* Desktop Split Stage (lg and above) */}
      <section className="hidden lg:block">
        <div className="mx-auto max-w-[1360px] px-[clamp(24px,4vw,56px)] py-20">
          <div className="grid grid-cols-12 items-start gap-12 xl:gap-16">
            {/* Left Side: Slightly Smaller Clean Image Only */}
            <aside className="sticky top-28 col-span-5 flex justify-center">
              <div className="relative aspect-[4/3.3] w-full max-w-[460px] overflow-hidden rounded-sm bg-[#e9e5de] shadow-[0_22px_54px_rgba(133,0,37,0.1)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`desk-${activeSector.id}-${activeImageSrc}`}
                    initial={{ opacity: 0.25, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeImageSrc}
                      alt={activeSector.imageAlt || serviceTitle}
                      fill
                      priority
                      sizes="460px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </aside>

            {/* Right Side: Subtle Alternate Maroon Tint on Sections 02, 04, 06 */}
            <div className="col-span-7 pb-10">
              {SECTOR_BRIEFS.map((sector, idx) => {
                const isCurrent = idx === activeIndex;
                const altSection = idx % 2 === 1;
                const isLast = idx === SECTOR_BRIEFS.length - 1;

                return (
                  <article
                    key={sector.id}
                    id={`sector-${sector.id}`}
                    ref={(el) => {
                      sectionRefs.current[idx] = el;
                    }}
                    className={`flex flex-col justify-center transition-opacity duration-500 ${
                      isLast ? "min-h-[60vh] pt-14 pb-6" : "min-h-[82vh] py-14"
                    } ${isCurrent ? "opacity-100" : "opacity-25"}`}
                  >
                    <div
                      className={
                        altSection
                          ? "rounded-sm border-l-2 border-[#850025]/45 bg-[#850025]/[0.035] px-7 py-7"
                          : "px-2 py-2"
                      }
                    >
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#850025]">
                        {sector.code} · {sector.label}
                      </span>

                      <h2 className="mt-2.5 font-serif text-4xl font-normal tracking-tight text-[#161618] xl:text-[46px] xl:leading-[1.08]">
                        {sector.title}
                      </h2>

                      <p
                        className={`mt-4 text-base leading-[1.78] sm:text-[17px] first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-normal first-letter:leading-[0.88] first-letter:text-[#850025] ${
                          altSection ? "text-[#161618]/90" : "text-[#161618]/84"
                        }`}
                      >
                        {sector.lead}
                      </p>

                      <p className="mt-3.5 text-sm leading-[1.75] text-[#161618]/72 sm:text-[15px]">
                        {sector.desktopNote}
                      </p>

                      <ul
                        className={`mt-6 space-y-2.5 border-t pt-5 ${
                          altSection
                            ? "border-[#850025]/20"
                            : "border-[#161618]/12"
                        }`}
                      >
                        {sector.points.map((point, pIdx) => {
                          const altPoint = pIdx % 2 === 1;
                          return (
                            <li
                              key={point}
                              className={`border-b pb-2 text-sm leading-relaxed ${
                                altPoint
                                  ? "border-[#850025]/35 font-medium text-[#161618]"
                                  : "border-[#161618]/10 text-[#161618]/78"
                              }`}
                            >
                              <span className="mr-2.5 font-mono text-xs font-bold text-[#850025]">
                                —
                              </span>
                              {point}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Small-Screen Stacking Sections (< lg): Subtle Alternate Maroon Tint on 02, 04, 06 */}
      <div className="relative bg-[#f7f6f3] px-3 pt-4 pb-10 lg:hidden">
        {SECTOR_BRIEFS.map((sector, idx) => {
          const altSection = idx % 2 === 1;
          const imgSrc =
            idx === 0 && heroImage ? heroImage : sector.image || heroImage;

          return (
            <motion.section
              key={sector.id}
              id={`mobile-sector-${sector.id}`}
              initial={{ opacity: 0.9, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.32, ease: "easeOut" }}
              onViewportEnter={() => setActiveIndex(idx)}
              style={{
                backgroundColor: altSection ? "#f6edf0" : "#ffffff",
                zIndex: idx + 1,
              }}
              className={`sticky top-3 mb-4 h-fit rounded-t-2xl border p-4 pb-6 text-[#161618] shadow-[0_-10px_28px_rgba(22,22,24,0.08)] ${
                altSection
                  ? "border-[#850025]/25"
                  : "border-[#161618]/12"
              }`}
            >
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#850025]">
                {sector.code} · {sector.label}
              </span>

              <h2 className="mt-1 font-serif text-2xl font-normal tracking-tight">
                {sector.title}
              </h2>

              <div className="relative mt-3 aspect-[16/9] w-full overflow-hidden rounded-sm bg-[#e9e5de]">
                <Image
                  src={imgSrc}
                  alt={sector.imageAlt || serviceTitle}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>

              <p className="mt-3 text-xs leading-[1.68] text-[#161618]/86 first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-2xl first-letter:leading-[0.9] first-letter:text-[#850025]">
                {sector.lead}
              </p>

              <ul
                className={`mt-3 space-y-1.5 border-t pt-2.5 ${
                  altSection ? "border-[#850025]/20" : "border-[#161618]/12"
                }`}
              >
                {sector.points.map((point, pIdx) => {
                  const highlight = (pIdx + (altSection ? 1 : 0)) % 2 === 1;
                  return (
                    <li
                      key={point}
                      className={`border-b pb-1.5 text-[11.5px] leading-snug last:border-b-0 last:pb-0 ${
                        highlight
                          ? "border-[#850025]/35 font-medium text-[#161618]"
                          : "border-[#161618]/8 text-[#161618]/78"
                      }`}
                    >
                      <span className="mr-1.5 font-mono text-[11px] font-bold text-[#850025]">
                        —
                      </span>
                      {point}
                    </li>
                  );
                })}
              </ul>
            </motion.section>
          );
        })}
      </div>
    </div>
  );
}