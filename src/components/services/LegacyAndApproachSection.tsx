"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ShieldCheck,
  Award,
  Handshake,
  MapPin,
  ArrowRight,
} from "lucide-react";

export interface WhyChoosePillar {
  id: string;
  label: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    id: "workforce",
    label: "Experienced\nWorkforce",
    detail:
      "Led by ex-servicemen and disciplined supervisors trained for high-accountability security and operational duty.",
    icon: ShieldCheck,
  },
  {
    id: "compliance",
    label: "High Standards\n& Compliance",
    detail:
      "Structured statutory adherence, verified personnel documentation, and ISO-aligned operating procedures.",
    icon: Award,
  },
  {
    id: "customer",
    label: "Customer\nFirst Approach",
    detail:
      "Responsive site coordination, clear reporting lines, and tailored deployment aligned with client routines.",
    icon: Handshake,
  },
  {
    id: "presence",
    label: "Pan India\nPresence",
    detail:
      "Strong roots in Jharkhand with multi-state operational reach serving industrial, corporate, and PSU sites.",
    icon: MapPin,
  },
];

const APPROACH_STEPS: ApproachStep[] = [
  {
    step: "01",
    title: "Assess\nYour Needs",
    description:
      "On-site evaluation of perimeter risks, footfall patterns, shift requirements, and compliance expectations.",
  },
  {
    step: "02",
    title: "Plan\nSolutions",
    description:
      "Designing post orders, deployment ratios, and SOPs tailored to your facility and operational priorities.",
  },
  {
    step: "03",
    title: "Deploy\nProfessionals",
    description:
      "Onboarding vetted, uniformed personnel briefed on site protocols for smooth, punctual day-one readiness.",
  },
  {
    step: "04",
    title: "Ensure\nOngoing Support",
    description:
      "Continuous field supervision, regular audits, and rapid response to keep operations dependable 24/7.",
  },
];

export interface LegacyAndApproachSectionProps {
  imageSrc?: string;
  imageAlt?: string;
  approachBgImageSrc?: string;
  aboutHref?: string;
  onAboutClick?: () => void;
  /** Interval between automatic step shifts in milliseconds (3500ms default) */
  stepIntervalMs?: number;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function LegacyAndApproachSection({
  imageSrc = "/services/01.png",
  imageAlt = "Ranchi Security personnel in uniform on parade",
  approachBgImageSrc = "/events/trainees-with-mos-delhi.jpg",
  aboutHref = "/about",
  onAboutClick,
  stepIntervalMs = 3500,
}: LegacyAndApproachSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const approachSectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [selectedPillarId, setSelectedPillarId] = useState<string>(
    WHY_CHOOSE_PILLARS[1].id
  );
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [cycleSeed, setCycleSeed] = useState<number>(0);

  const isApproachInView = useInView(approachSectionRef, {
    amount: 0.15,
    once: false,
  });

  // Automatically moves step-by-step and resets the timer cleanly whenever a point is clicked
  useEffect(() => {
    if (prefersReducedMotion || isHovered || !isApproachInView) return;

    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % APPROACH_STEPS.length);
    }, stepIntervalMs);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isHovered, isApproachInView, stepIntervalMs, cycleSeed]);

  const handleSelectStep = (idx: number) => {
    setActiveStepIndex(idx);
    setCycleSeed((prev) => prev + 1);
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const approachBgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  const activePillar =
    WHY_CHOOSE_PILLARS.find((p) => p.id === selectedPillarId) ??
    WHY_CHOOSE_PILLARS[0];
  const activeStep = APPROACH_STEPS[activeStepIndex] ?? APPROACH_STEPS[0];

  const trackProgressPercent =
    (activeStepIndex / (APPROACH_STEPS.length - 1)) * 100;

  return (
    <div
      ref={containerRef}
      className="w-full overflow-x-clip bg-[#F7F5F2] text-[#211A1C]"
    >
      {/* ===================================================================
          SECTION 1: WHY CHOOSE US — LEGACY OF TRUST & EXCELLENCE
         =================================================================== */}
      <section
        aria-labelledby="legacy-trust-heading"
        className="relative bg-[#F7F5F2] py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 2xl:px-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
            {/* Left Visual Frame + 30+ Years Seal */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
              className="relative lg:col-span-5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-3 -right-3 bottom-8 w-24 rounded-tr-[2.25rem] bg-gradient-to-b from-[#7E0D26] to-[#460513]"
              />

              <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4.3] w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-[#2A0910] shadow-[0_22px_48px_-22px_rgba(33,10,15,0.35)]">
                <motion.div
                  style={{ y: portraitY }}
                  className="relative -top-[4%] h-[108%] w-full will-change-transform"
                >
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                </motion.div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#24050C]/55 via-transparent to-transparent"
                />
              </div>

              {/* 30+ Years of Trust Emblem */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, delay: 0.18, ease: EASE_EDITORIAL }}
                className="relative -mt-12 ml-4 sm:absolute sm:-bottom-6 sm:-left-4 sm:mt-0 sm:ml-0 z-10 flex h-28 w-28 sm:h-32 sm:w-32 flex-col items-center justify-center rounded-full border-4 border-[#F7F5F2] bg-gradient-to-br from-[#6D0B21] via-[#530617] to-[#34030D] text-center text-white shadow-[0_14px_30px_-8px_rgba(52,3,13,0.65)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-[#E5B769]/55"
                />

                <span className="font-serif text-2xl sm:text-[28px] font-bold leading-none tracking-tight text-white">
                  30+
                </span>
                <span className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4D89B]">
                  Years
                </span>
                <span className="mt-0.5 text-[9px] italic tracking-wide text-white/80">
                  of Trust
                </span>
              </motion.div>
            </motion.div>

            {/* Right Editorial Content + Interactive 4 Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE_EDITORIAL }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#850025]">
                  Why Choose Us
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-10 bg-[#850025]/35"
                />
              </div>

              <h2
                id="legacy-trust-heading"
                className="mt-3 font-serif text-3xl sm:text-4xl xl:text-[46px] font-semibold tracking-tight text-[#1E1417] leading-[1.12]"
              >
                A Legacy of{" "}
                <span className="italic font-normal text-[#850025]">
                  Trust &amp; Excellence
                </span>
              </h2>

              <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#54464A]">
                With decades of experience, a team of ex-servicemen and a
                commitment to quality, we stand as one of the pioneers in the
                private security industry of Jharkhand.
              </p>

              <div
                role="group"
                aria-label="Key strengths"
                className="mt-7 grid grid-cols-2 sm:grid-cols-4 border-y border-[#850025]/15 py-4 divide-y sm:divide-y-0 sm:divide-x divide-[#850025]/15"
              >
                {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
                  const IconComponent = pillar.icon;
                  const isSelected = pillar.id === selectedPillarId;

                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onMouseEnter={() => setSelectedPillarId(pillar.id)}
                      onFocus={() => setSelectedPillarId(pillar.id)}
                      onClick={() => setSelectedPillarId(pillar.id)}
                      aria-pressed={isSelected}
                      className={`group flex cursor-pointer flex-col items-center justify-start px-3 py-3 sm:py-1 text-center transition-colors focus:outline-none ${
                        idx % 2 === 1
                          ? "border-l sm:border-l-0 border-[#850025]/15"
                          : ""
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ${
                          isSelected
                            ? "bg-[#850025] text-white scale-105 shadow-sm"
                            : "bg-[#850025]/8 text-[#850025] group-hover:bg-[#850025]/15"
                        }`}
                      >
                        <IconComponent className="h-4 w-4" />
                      </span>

                      <span
                        className={`mt-2.5 whitespace-pre-line text-xs sm:text-[13px] leading-snug transition-colors duration-200 ${
                          isSelected
                            ? "font-bold text-[#850025]"
                            : "font-medium text-[#3C2B2F] group-hover:text-[#850025]"
                        }`}
                      >
                        {pillar.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 min-h-[40px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activePillar.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    className="text-xs sm:text-[13px] leading-relaxed text-[#625256]"
                  >
                    <span className="font-semibold text-[#850025]">
                      {activePillar.label.replace("\n", " ")}:
                    </span>{" "}
                    {activePillar.detail}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="mt-6">
                {onAboutClick ? (
                  <button
                    type="button"
                    onClick={onAboutClick}
                    className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#78061F] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_12px_24px_-10px_rgba(120,6,31,0.65)] transition-all duration-300 hover:bg-[#5E0418] hover:shadow-[0_16px_28px_-10px_rgba(94,4,24,0.75)] active:scale-[0.98]"
                  >
                    <span>Know More About Us</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                ) : (
                  <a
                    href={aboutHref}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#78061F] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_12px_24px_-10px_rgba(120,6,31,0.65)] transition-all duration-300 hover:bg-[#5E0418] hover:shadow-[0_16px_28px_-10px_rgba(94,4,24,0.75)] active:scale-[0.98]"
                  >
                    <span>Know More About Us</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 2: OUR APPROACH — PROFESSIONAL. PROACTIVE. RELIABLE.
         =================================================================== */}
      <section
        ref={approachSectionRef}
        aria-labelledby="our-approach-heading"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative overflow-hidden bg-[#2E060F] py-12 sm:py-14 lg:py-16 text-white"
      >
        <motion.div
          style={{ y: approachBgY }}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-8 inset-x-0 will-change-transform"
        >
          <Image
            src={approachBgImageSrc}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-20 mix-blend-luminosity"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#24040B]/95 via-[#4A0917]/88 to-[#26040C]/92"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 2xl:px-14">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
            {/* Left Approach Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
              className="lg:col-span-5"
            >
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6B89C]">
                  Our Approach
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-10 bg-[#E6B89C]/40"
                />
              </div>

              <h2
                id="our-approach-heading"
                className="mt-2.5 font-serif text-2xl sm:text-3xl xl:text-[36px] font-semibold tracking-tight text-white leading-tight"
              >
                Professional. Proactive.{" "}
                <span className="italic font-normal text-[#F2B8C6]">
                  Reliable.
                </span>
              </h2>

              <p className="mt-3 max-w-lg text-xs sm:text-sm leading-relaxed text-white/80">
                We follow a structured approach — from detailed risk assessment
                to continuous monitoring — to provide the highest level of
                security and operational efficiency.
              </p>
            </motion.div>

            {/* Right 4-Step Auto-Advancing Editorial Timeline (No Loader) */}
            <div className="lg:col-span-7">
              <div
                role="tablist"
                aria-label="Operational process steps"
                className="relative grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-6 sm:gap-3"
              >
                {/* Smoothly Advancing Horizontal Track Line (Tablet & Desktop) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute top-6 left-[12.5%] right-[12.5%] h-[1.5px] bg-white/15 overflow-hidden"
                >
                  <motion.div
                    animate={{ width: `${trackProgressPercent}%` }}
                    transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
                    className="h-full bg-gradient-to-r from-[#E6B89C] via-[#F2B8C6] to-white"
                  />
                </div>

                {APPROACH_STEPS.map((item, idx) => {
                  const isCurrent = idx === activeStepIndex;
                  const isCompleted = idx < activeStepIndex;

                  return (
                    <motion.button
                      key={item.step}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => handleSelectStep(idx)}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.55,
                        delay: idx * 0.08,
                        ease: EASE_EDITORIAL,
                      }}
                      className="group relative z-10 flex cursor-pointer flex-col items-center text-center focus:outline-none"
                    >
                      <div className="relative flex h-12 w-12 items-center justify-center">
                        <span
                          aria-hidden="true"
                          className={`absolute -inset-1.5 rounded-full border transition-all duration-700 ease-out ${
                            isCurrent
                              ? "scale-100 opacity-100 border-[#F2B8C6]/45 bg-[#8D122D]/35"
                              : "scale-90 opacity-0 border-transparent bg-transparent"
                          }`}
                        />

                        <span
                          className={`relative flex h-12 w-12 items-center justify-center rounded-full border font-serif text-sm sm:text-[15px] tracking-wider transition-all duration-700 ease-out ${
                            isCurrent
                              ? "border-white bg-[#7D0E26] text-white font-semibold scale-105 shadow-[0_0_24px_rgba(242,184,198,0.32)]"
                              : isCompleted
                              ? "border-[#F2B8C6]/65 bg-[#460916] text-[#F7D7DF]"
                              : "border-white/25 bg-[#330610]/90 text-white/75 group-hover:border-[#F2B8C6]/70 group-hover:text-white"
                          }`}
                        >
                          {item.step}
                        </span>
                      </div>

                      <span
                        className={`mt-2.5 whitespace-pre-line text-xs sm:text-[13px] leading-snug transition-colors duration-500 ${
                          isCurrent
                            ? "font-semibold text-white"
                            : "font-medium text-white/70 group-hover:text-[#F2B8C6]"
                        }`}
                      >
                        {item.title}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Clean Cross-Fading Step Description (No Loader) */}
              <div className="mt-5 border-t border-white/15 pt-4 min-h-[54px] sm:min-h-[44px] flex items-center justify-center sm:justify-start">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeStep.step}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                    className="text-center sm:text-left text-xs sm:text-[13px] leading-relaxed text-white/85"
                  >
                    <span className="font-serif text-xs sm:text-[13px] font-semibold tracking-wide text-[#F2B8C6]">
                      {activeStep.step}. {activeStep.title.replace("\n", " ")}
                    </span>
                    <span className="mx-2 text-white/30" aria-hidden="true">
                      —
                    </span>
                    <span>{activeStep.description}</span>
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LegacyAndApproachSection;