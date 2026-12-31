"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Landmark,
  ShieldCheck,
  Play,
  Award,
  Shield,
  Users,
  MapPin,
  Medal,
  ArrowUpRight,
  Calendar,
  Radio,
  FileCheck2,
  CheckCircle2,
  Eye,
  X,
  Layers,
  Briefcase,
  TrendingUp,
} from "lucide-react";
import { ABOUT } from "@/src/data/about";
import { milestones } from "@/src/data/milestones";
import { CountUp } from "@/src/components/ui/CountUp";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState, type ComponentType } from "react";
import {
  MEMBERSHIP_LOGOS,
  MEMBERSHIPS,
  type Membership,
} from "@/src/data/membership";
import { AWARDS, type AwardItem } from "@/src/data/awards";

const METRICS = [
  {
    id: "personnel",
    end: 40000,
    suffix: "+",
    label: "Personnel Deployed",
    sub: "Active field force",
    icon: Users,
  },
  {
    id: "trained",
    end: 25000,
    suffix: "+",
    label: "Youth Trained & Certified",
    sub: "MEPSC & Skill India",
    icon: GraduationCap,
  },
  {
    id: "veterans",
    end: 1000,
    suffix: "+",
    label: "Ex-Servicemen",
    sub: "Military leadership & ops",
    icon: Medal,
  },
  {
    id: "states",
    end: 28,
    suffix: "+",
    label: "States & UTs Reached",
    sub: "Pan-India presence",
    icon: MapPin,
  },
];

const ABOUT_MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export function AboutHero() {
  return (
    <section
      aria-label="About Ranchi Security"
      className="relative w-full overflow-x-clip bg-white pt-24 pb-12 sm:pt-28 lg:pt-36 lg:pb-16"
    >
      {/* Desktop diagonal maroon ribbon (hidden on small screens) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 hidden h-[78%] w-[44%] overflow-hidden lg:block"
      >
        <div className="h-full w-full origin-top-right -skew-x-12 translate-x-20 bg-gradient-to-br from-[#7A1024] via-[#5C0A19] to-[#3B0610] opacity-[0.06]" />
        <div className="absolute top-0 right-0 h-full w-24 origin-top-right -skew-x-12 translate-x-6 bg-[#6E0D1F]/90" />
      </div>

      {/* Mobile skewed maroon edge accent (matches reference mobile framing) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-12 h-[340px] w-36 -skew-x-12 rounded-l-2xl bg-gradient-to-b from-[#7A1024] via-[#5C0A19] to-[#3D0610] shadow-lg lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-12 h-[340px] w-40 -skew-x-12 border-l-2 border-amber-400/50 lg:hidden"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT / TOP: Editorial Copy + Mobile Split Photo Strip */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: ABOUT_MOTION_EASE }}
              className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-[#6E0D1F]/20 bg-[#6E0D1F]/[0.05] px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-[#6E0D1F] uppercase sm:text-xs"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6E0D1F]" />
              <span className="truncate">
                Veteran Led &middot; MoD Empanelled &middot; Estd. 1995
              </span>
            </motion.div>

            {/* Mobile (<lg): 2-column split with headline left & skewed photo stack right */}
            <div className="grid grid-cols-12 items-start gap-3 lg:block">
              <div className="col-span-7 lg:col-span-12">
                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06, ease: ABOUT_MOTION_EASE }}
                  className="text-[1.75rem] leading-[1.08] font-bold tracking-tight text-neutral-900 sm:text-4xl lg:text-[2.95rem] lg:leading-[1.12]"
                >
                  A Legacy of{" "}
                  <span className="text-[#6E0D1F]">Trust,</span>
                  <br />
                  Discipline &amp; Excellence.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.14, ease: ABOUT_MOTION_EASE }}
                  className="mt-3.5 text-xs leading-relaxed text-neutral-600 sm:mt-5 sm:max-w-xl sm:text-base lg:text-[1.05rem]"
                >
                  Founded by ex-servicemen, M/S Ranchi Security (P) Ltd. has
                  pioneered private security, tactical training, and
                  DGR-empanelled workforce solutions across India for nearly three
                  decades.
                </motion.p>

                {/* Primary CTA (visible right under copy on mobile too) */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.22, ease: ABOUT_MOTION_EASE }}
                  className="mt-4 sm:mt-7"
                >
                  <Link
                    href="#our-journey"
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#6E0D1F] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#520916] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E0D1F] sm:px-6 sm:py-3 sm:text-sm"
                  >
                    Explore Our DNA
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
                  </Link>
                </motion.div>
              </div>

              {/* Mobile-only right-side skewed photo stack */}
              <div className="relative col-span-5 space-y-2.5 pt-1 lg:hidden">
                <motion.div
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.14, ease: ABOUT_MOTION_EASE }}
                  className="relative aspect-[4/3] w-full -skew-x-6 overflow-hidden rounded-lg border-2 border-white bg-neutral-100 shadow-md ring-1 ring-[#6E0D1F]/20"
                >
                  <Image
                    src="/gallery/f1.jpg"
                    alt="Ranchi Security leadership receiving national recognition"
                    fill
                    priority
                    sizes="42vw"
                    className="skew-x-6 scale-110 object-cover object-center"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.24, ease: ABOUT_MOTION_EASE }}
                  className="relative aspect-[4/3] w-full -skew-x-6 overflow-hidden rounded-lg border-2 border-white bg-neutral-100 shadow-md ring-1 ring-[#6E0D1F]/20"
                >
                  <Image
                    src="/gallery/f4.jpg"
                    alt="Disciplined Ranchi Security personnel formation"
                    fill
                    sizes="42vw"
                    className="skew-x-6 scale-110 object-cover object-center"
                  />
                </motion.div>
              </div>
            </div>

            {/* Compact Compliance Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neutral-200/80 pt-4 text-xs font-medium text-neutral-600"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#6E0D1F]" />
                DGR Empanelled (1996)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-4 w-4 text-[#6E0D1F]" />
                ISO 9001:2015 &amp; PSARA Compliant
              </span>
            </motion.div>
          </div>

          {/* DESKTOP (lg+): Asymmetric Photo Collage */}
          <div className="relative hidden lg:col-span-6 lg:block">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 -left-3 h-12 w-12 rounded-tl-xl border-t-2 border-l-2 border-[#6E0D1F]/60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-3 h-12 w-12 rounded-br-xl border-r-2 border-b-2 border-[#6E0D1F]/60"
            />

            <div className="grid grid-cols-12 gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14, ease: ABOUT_MOTION_EASE }}
                className="relative col-span-7 row-span-2 h-[360px] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 shadow-lg"
              >
                <Image
                  src="/gallery/f1.jpg"
                  alt="Ranchi Security leadership receiving national recognition"
                  fill
                  priority
                  sizes="30vw"
                  className="object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4">
                  <p className="text-[11px] font-semibold tracking-wider text-white/95 uppercase">
                    Trusted Since 1995
                  </p>
                  <p className="text-[11px] text-white/80">
                    Ministry of Defence &amp; CAPSI Recognized
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: ABOUT_MOTION_EASE }}
                className="relative col-span-5 h-[172px] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 shadow-md"
              >
                <Image
                  src="/gallery/f4.jpg"
                  alt="Disciplined Ranchi Security personnel formation"
                  fill
                  sizes="22vw"
                  className="object-cover object-center transition-transform duration-500 hover:scale-[1.04]"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.34, ease: ABOUT_MOTION_EASE }}
                className="relative col-span-5 h-[172px] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 shadow-md"
              >
                <Image
                  src="/events/placement-drive-gumla-2023.jpeg"
                  alt="Marda Skill Centre tactical security training"
                  fill
                  sizes="22vw"
                  className="object-cover object-center transition-transform duration-500 hover:scale-[1.04]"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* BOTTOM ANCHORED METRIC COUNTER BAR */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.14, ease: ABOUT_MOTION_EASE }}
          className="mt-8 rounded-xl border border-neutral-200/90 bg-white shadow-[0_8px_30px_rgba(110,13,31,0.06)] sm:mt-12"
        >
          <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-2.5 sm:px-6">
            <span className="text-[10px] font-bold tracking-[0.16em] text-[#6E0D1F] uppercase sm:text-[11px]">
              Operational Impact Snapshot
            </span>
            <span className="hidden text-[11px] font-medium text-neutral-500 sm:inline">
              Verified Enterprise Footprint
            </span>
          </div>

          {/* Mobile: horizontal snap strip; Desktop: 4-column grid */}
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto p-3 sm:grid sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-y sm:divide-neutral-100 sm:overflow-visible sm:p-0 lg:grid-cols-4 lg:divide-y-0">
            {METRICS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="group flex w-[68%] shrink-0 snap-start flex-col justify-between rounded-lg border border-neutral-100 bg-[#FAF8F8]/70 p-3.5 transition-colors duration-200 hover:bg-[#6E0D1F]/[0.03] sm:w-auto sm:rounded-none sm:border-0 sm:bg-white sm:p-5 lg:p-6"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#6E0D1F]/[0.09] text-[#6E0D1F] transition-colors group-hover:bg-[#6E0D1F] group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-lg font-bold tracking-tight text-[#6E0D1F] sm:text-2xl lg:text-[1.7rem]">
                      <CountUp
                        to={item.end}
                        suffix={item.suffix}
                        duration={2.2}
                      />
                    </span>
                  </div>

                  <div className="mt-2">
                    <p className="text-xs font-semibold text-neutral-900 sm:text-sm">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-neutral-500">
                      {item.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface Leader {
  id: string;
  name: string;
  role: string;
  badge: string;
  service: string;
  affiliation: string;
  image: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
}

const LEADERS: Leader[] = [
  {
    id: "chairman",
    name: "Brigadier S. P. Singh (Retd.)",
    role: "Founder & Chairman",
    badge: "Veteran Command",
    service: "Indian Army Veteran · 30+ Years Service",
    affiliation: "CAPSI Executive Council",
    image: "/about/bg-image.png",
    summary:
      "Pioneered Jharkhand's first organized private security and ex-servicemen enterprise, establishing RSP's foundational culture of military discipline and operational integrity.",
    highlights: [
      "Founded Ranchi Security (P) Ltd. in 1995",
      "Led Ministry of Defence / DGR empanelment (1996)",
      "Spearheaded statewide youth skill development initiatives",
    ],
    ctaLabel: "Read Chairman's Vision",
  },
  {
    id: "md",
    name: "Col. R. K. Sinha (Retd.)",
    role: "Managing Director",
    badge: "Operations Lead",
    service: "Operational Commander · Strategic Defence",
    affiliation: "Director of Training & Compliance",
    image: "/about/director-minister.jpg",
    summary:
      "Oversees pan-India public and private sector security deployments, accredited training academies, and ISO-compliant operational protocols across industrial and PSU sites.",
    highlights: [
      "Directs Marda Skill Centre training curriculum",
      "Manages 40,000+ personnel compliance standards",
      "Specialized in industrial & mining asset protection",
    ],
    ctaLabel: "View Executive Profile",
  },
];

export function LeadershipSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="leadership"
      aria-label="Executive Command and Leadership"
      className="relative w-full scroll-mt-20 overflow-x-clip bg-[#FAF8F8] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Subtle architectural background lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#6e0d1f08_1px,transparent_1px),linear-gradient(to_bottom,#6e0d1f08_1px,transparent_1px)] bg-[size:56px_56px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: ABOUT_MOTION_EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#6E0D1F] uppercase">
            <span className="h-px w-6 bg-[#6E0D1F]/50" />
            Executive Command &amp; Leadership
            <span className="h-px w-6 bg-[#6E0D1F]/50" />
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl lg:text-4xl">
            Led by Veterans.{" "}
            <span className="text-[#6E0D1F]">Built on Command.</span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Guided by decorated retired armed forces officers bringing
            unwavering discipline, statutory compliance, and tactical precision
            to modern enterprise security.
          </p>
        </motion.div>

        {/* Executive Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-2 lg:gap-8">
          {LEADERS.map((leader, idx) => {
            const isExpanded = expandedId === leader.id;

            return (
              <motion.article
                key={leader.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: ABOUT_MOTION_EASE,
                }}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-neutral-200/90 bg-white shadow-[0_6px_28px_rgba(110,13,31,0.05)] transition-all duration-300 hover:border-[#6E0D1F]/30 hover:shadow-[0_12px_36px_rgba(110,13,31,0.09)]"
              >
                {/* Top maroon accent bar */}
                <div className="h-1 w-full bg-gradient-to-r from-[#6E0D1F] via-[#8F152B] to-[#6E0D1F]/40" />

                <div className="flex flex-1 flex-col p-5 sm:flex-row sm:gap-6 sm:p-6">
                  {/* Portrait Frame */}
                  <div className="relative mx-auto w-full max-w-[220px] shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 sm:mx-0 sm:w-44 md:w-48">
                    <div className="relative aspect-[4/4.6] w-full">
                      <Image
                        src={leader.image}
                        alt={`${leader.name}, ${leader.role}`}
                        fill
                        sizes="(max-width: 640px) 220px, 192px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded bg-[#6E0D1F]/90 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-white uppercase backdrop-blur-xs">
                      <Medal className="h-3 w-3" />
                      {leader.badge}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="mt-5 flex flex-1 flex-col sm:mt-0">
                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-neutral-900 sm:text-xl">
                        {leader.name}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-[#6E0D1F]">
                        {leader.role}
                      </p>

                      {/* Credential pills */}
                      <div className="mt-3 space-y-1.5 text-xs text-neutral-600">
                        <div className="flex items-center gap-2">
                          <Shield className="h-3.5 w-3.5 shrink-0 text-[#6E0D1F]" />
                          <span>{leader.service}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="h-3.5 w-3.5 shrink-0 text-[#6E0D1F]" />
                          <span>{leader.affiliation}</span>
                        </div>
                      </div>

                      <p className="mt-4 text-xs leading-relaxed text-neutral-600 sm:text-[13px]">
                        {leader.summary}
                      </p>
                    </div>

                    {/* Expandable Highlights */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="highlights"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: ABOUT_MOTION_EASE }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-4 space-y-1.5 border-t border-neutral-100 pt-3 text-xs text-neutral-700">
                            {leader.highlights.map((point) => (
                              <li key={point} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6E0D1F]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Action Row */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4 sm:mt-auto">
                      <button
                        type="button"
                        onClick={() => toggleExpand(leader.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-700 transition-colors hover:text-[#6E0D1F]"
                        aria-expanded={isExpanded}
                      >
                        {isExpanded ? "Hide Credentials" : "View Bio & Medals"}
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-[#6E0D1F]" : ""
                          }`}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleExpand(leader.id)}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#6E0D1F] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#520916]"
                      >
                        {leader.ctaLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface Milestone {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  icon: ComponentType<{ className?: string }>;
}

const MILESTONES: Milestone[] = [
  {
    id: "1995",
    year: "1995",
    title: "The Inception",
    subtitle: "Founded in Ranchi",
    description:
      "Incorporated by ex-servicemen to build disciplined, veteran-led private security operations.",
    tag: "Foundation",
    icon: ShieldCheck,
  },
  {
    id: "1996",
    year: "1996",
    title: "DGR Empanelment",
    subtitle: "Ministry of Defence",
    description:
      "Empanelled with DGR, scaling trust across public sector undertakings and defence-aligned sites.",
    tag: "Defence",
    icon: Award,
  },
  {
    id: "2005",
    year: "2005",
    title: "Industrial Scale",
    subtitle: "Eastern India",
    description:
      "Expanded deployment across mining belts, steel corridors, power plants, and industrial campuses.",
    tag: "Expansion",
    icon: Building2,
  },
  {
    id: "2012",
    year: "2012",
    title: "Marda Skill Centre",
    subtitle: "Training Hub",
    description:
      "Launched residential skill training aligned with MEPSC and Skill India standards to certify youth.",
    tag: "Skill India",
    icon: GraduationCap,
  },
  {
    id: "2025",
    year: "2025+",
    title: "Modern Command",
    subtitle: "Pan-India Ops",
    description:
      "Unified ISO-backed compliance, structured reporting, and rapid-response coordination for enterprises.",
    tag: "Present",
    icon: Radio,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function JourneySection() {
  return (
    <section
      id="our-journey"
      aria-label="Our Journey and Milestones"
      className="relative w-full scroll-mt-24 overflow-x-clip bg-gradient-to-br from-[#6E0D1F] via-[#540917] to-[#34040D] pt-24 pb-20 text-white sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
    >
      {/* Soft ambient top-right highlight (no grid lines) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.08),transparent_45%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Editorial Left-Aligned Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-rose-200 uppercase">
              <span className="h-px w-6 bg-rose-200/70" />
              Milestones That Built Us
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Three Decades of Operational Evolution
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-rose-100/75">
            From veteran-led inception in 1995 to pan-India compliance and
            accredited skilling today.
          </p>
        </motion.div>

        {/* Timeline Container: Horizontal on lg+, Vertical top-to-bottom on <lg */}
        <div className="relative mt-12 lg:mt-16">
          {/* Desktop horizontal hairline rail */}
          <div
            aria-hidden="true"
            className="absolute top-[19px] right-0 left-0 hidden h-px bg-gradient-to-r from-white/20 via-white/45 to-white/20 lg:block"
          />

          {/* Mobile vertical hairline rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[19px] w-px bg-gradient-to-b from-white/45 via-white/25 to-white/10 lg:hidden"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-7">
            {MILESTONES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: EASE,
                  }}
                  className="group relative flex gap-5 lg:flex-col lg:gap-0"
                >
                  {/* Node on the rail */}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-[#4A0814] text-rose-100 shadow-[0_0_0_6px_rgba(84,9,23,0.9)] transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#6E0D1F] lg:mb-7">
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Clean open-air typography (no heavy boxes) */}
                  <div className="min-w-0 flex-1 border-b border-white/10 pb-8 last:border-b-0 lg:border-b-0 lg:border-t lg:border-white/10 lg:pt-6 lg:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-2xl font-bold tracking-tight text-white lg:text-[1.7rem]">
                        {item.year}
                      </span>
                      <span className="text-[10px] font-semibold tracking-[0.14em] text-rose-200/85 uppercase">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-semibold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-rose-200/80">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-rose-100/75 sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

interface Pillar {
  code: string;
  title: string;
  standard: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
}

const KPI_STRIP = [
  {
    value: "5x → 10x",
    label: "Growth velocity",
    meta: "5x in 1 yr · 10x in 18 mos",
  },
  {
    value: "500+",
    label: "Ex-Servicemen deployed",
    meta: "Veteran field command",
  },
  {
    value: "100%",
    label: "Contract retention",
    meta: "Throughout active tenure",
  },
  {
    value: "50%+ p.a.",
    label: "Sustained expansion",
    meta: "Multi-year joint trajectory",
  },
];

const PILLARS: Pillar[] = [
  {
    code: "01",
    title: "Ex-Servicemen Leadership",
    standard: "Chain of Command",
    description:
      "Armed-forces discipline across roll-calls, field officers, supervisors, and incident escalation.",
    icon: ShieldCheck,
  },
  {
    code: "02",
    title: "Government Empanelled",
    standard: "DGR · PSARA",
    description:
      "Trusted partner for defence-aligned, PSU, mining, and institutional mandates with strict vetting.",
    icon: Building2,
  },
  {
    code: "03",
    title: "ISO 9001:2015 Governance",
    standard: "Audited QMS",
    description:
      "Repeatable SOPs, periodic audits, and statutory PF, ESIC, and wage accountability across sites.",
    icon: Award,
  },
  {
    code: "04",
    title: "NSDC & MEPSC Skilling",
    standard: "Skill India",
    description:
      "Residential and practical academy preparation delivering certified, deployment-ready personnel.",
    icon: GraduationCap,
  },
];


export function WhyChooseUsSection() {
  return (
    <section
      id="why-rsp"
      aria-labelledby="why-rsp-heading"
      className="w-full scroll-mt-24 bg-white py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex flex-col justify-between gap-4 border-t-2 border-[#6E0D1F] pt-6 lg:flex-row lg:items-end lg:gap-10"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#6E0D1F] uppercase">
              Why Organisations Choose RSP
            </p>
            <h2
              id="why-rsp-heading"
              className="mt-2.5 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl lg:text-[2.6rem] lg:leading-[1.1]"
            >
              Institutional command,{" "}
              <span className="text-[#6E0D1F]">proven at scale.</span>
            </h2>
          </div>

          <Link
            href="#certifications"
            className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#6E0D1F] transition-colors hover:text-[#4A0714] sm:text-sm"
          >
            View accreditations &amp; filings
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Always-Visible KPI Ledger */}
        <div className="mt-8 grid grid-cols-2 divide-y divide-neutral-200 border-y border-neutral-200 sm:mt-10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {KPI_STRIP.map((kpi, idx) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
              className="py-4 sm:px-6 sm:py-6 first:sm:pl-0 last:sm:pr-0"
            >
              <p className="font-mono text-2xl font-bold tracking-tight text-[#6E0D1F] sm:text-3xl">
                {kpi.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-neutral-950 sm:text-sm">
                {kpi.label}
              </p>
              <p className="mt-0.5 text-[11px] text-neutral-500">{kpi.meta}</p>
            </motion.div>
          ))}
        </div>

        {/* Main 2-Column Editorial Matrix */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Organizational Structure (Maroon Anchor) */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, ease: EASE }}
            className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#6E0D1F] via-[#530917] to-[#32040C] p-6 text-white shadow-[0_18px_48px_rgba(110,13,31,0.16)] sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-rose-200 uppercase">
                  <Layers className="h-3.5 w-3.5" />
                  Organizational Structure
                </span>
                <span className="rounded bg-white/12 px-2 py-0.5 font-mono text-[10px] text-rose-100">
                  3 Entities
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold tracking-tight sm:text-2xl">
                Distinct hierarchies, jointly executed.
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-rose-100/85 sm:text-sm">
                Each establishment maintains a tailored structure, with office
                holders serving as the main authorities so all ventures are
                jointly undertaken and accomplished.
              </p>

              <dl className="mt-6 space-y-4 border-t border-white/15 pt-5 text-xs sm:text-[13px]">
                <div>
                  <dt className="font-semibold text-white">
                    Ranchi Security (RSP)
                  </dt>
                  <dd className="mt-1 leading-relaxed text-rose-100/80">
                    Managing Director, Directors, Managers, Executives, and
                    Supervisors—supported by Field Officers, Training
                    Coordinators, and site staff.
                  </dd>
                </div>

                <div className="border-t border-white/15 pt-4">
                  <dt className="font-semibold text-white">BCSPL</dt>
                  <dd className="mt-1 leading-relaxed text-rose-100/80">
                    Dedicated Directors, Managers, and staff aligned under the
                    same office-holder governance.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 border-t border-white/15 pt-4 font-mono text-[11px] tracking-wider text-rose-200/85 uppercase">
              Shared Authority · Unified Delivery
            </div>
          </motion.aside>

          {/* Right: 4 Core Pillars + Specialized Services & Growth */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            {/* 4 Pillars (Clean 2x2 Matrix) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.article
                    key={pillar.code}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.06,
                      ease: EASE,
                    }}
                    className="rounded-xl border border-neutral-200/90 bg-[#FAF8F8]/70 p-5 transition-colors duration-200 hover:border-[#6E0D1F]/35 hover:bg-white"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#6E0D1F]/10 text-[#6E0D1F]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-[#6E0D1F] uppercase">
                        {pillar.code} · {pillar.standard}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-bold tracking-tight text-neutral-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 sm:text-[13px]">
                      {pillar.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>

            {/* Bottom Dual Editorial Band: Specialized Services & Growth Roadmap */}
            <div className="grid grid-cols-1 gap-4 rounded-xl border border-neutral-200/90 bg-white p-5 sm:grid-cols-2 sm:gap-6 sm:p-6">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#6E0D1F] uppercase">
                  <Briefcase className="h-3.5 w-3.5" />
                  Specialized Services
                </p>
                <p className="mt-2 text-xs leading-relaxed text-neutral-700 sm:text-[13px]">
                  Beyond finance and security, we deliver specialized outsourcing
                  tailored directly to customer operational needs.
                </p>
              </div>

              <div className="border-t border-neutral-200 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#6E0D1F] uppercase">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Growth &amp; Diversification
                </p>
                <p className="mt-2 text-xs leading-relaxed text-neutral-700 sm:text-[13px]">
                  An insightful growth roadmap expanding beyond core security into
                  Security Training &amp; Certification, Outsourcing, and
                  Finance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


interface PreviewDoc {
  badge: string;
  title: string;
  issuer: string;
  summary: string;
  image: string;
}

const ISO_STANDARDS = [
  { code: "ISO 9001:2015", name: "Quality Management System" },
  { code: "ISO 45001:2018", name: "Occupational Health & Safety" },
  { code: "ISO 14001:2015", name: "Environmental Management" },
  { code: "ISO 27001:2022", name: "Information Security" },
] as const;


function fromMembership(m: Membership): PreviewDoc {
  return {
    badge: m.type,
    title: m.name,
    issuer: m.issuer,
    summary: m.description,
    image: m.image,
  };
}

function fromAward(a: AwardItem): PreviewDoc {
  return {
    badge: a.year,
    title: a.title,
    issuer: a.presentedBy,
    summary: `Presented for ${a.year} excellence in private security and workforce development.`,
    image: a.image,
  };
}

export function CredentialsSection() {
  const [preview, setPreview] = useState<PreviewDoc | null>(null);

  const certificateDocs = useMemo(
    () => MEMBERSHIPS.map(fromMembership),
    []
  );
  const awardDocs = useMemo(() => AWARDS.map(fromAward), []);

  useEffect(() => {
    if (!preview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [preview]);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="w-full scroll-mt-24 bg-[#FAF8F8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-3 border-t-2 border-[#6E0D1F] pt-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#6E0D1F] uppercase">
              Credentials &amp; Affiliations
            </p>
            <h2
              id="certifications-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl"
            >
              Verified Certificates, Honours &amp; Standards
            </h2>
            <p className="mt-1.5 text-xs text-neutral-600 sm:text-sm">
              Click any certificate or trophy below to inspect the full record.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-[11px] text-neutral-700">
            <span className="rounded-md bg-white px-2.5 py-1 ring-1 ring-neutral-200">
              {MEMBERSHIPS.length} Certificates
            </span>
            <span className="rounded-md bg-white px-2.5 py-1 ring-1 ring-neutral-200">
              {AWARDS.length} Awards
            </span>
            <span className="rounded-md bg-white px-2.5 py-1 ring-1 ring-neutral-200">
              4 ISO
            </span>
          </div>
        </div>

        {/* Affiliations Bar */}
        <div className="mt-6 flex items-center gap-5 overflow-x-auto rounded-xl border border-neutral-200/90 bg-white px-4 py-3">
          <span className="shrink-0 font-mono text-[10px] font-semibold tracking-[0.16em] text-neutral-400 uppercase">
            Affiliated Bodies
          </span>
          {MEMBERSHIP_LOGOS.map((logo) => (
            <div
              key={logo.id}
              className="flex shrink-0 items-center gap-2 text-xs font-semibold text-neutral-700"
            >
              <div className="relative h-6 w-6 overflow-hidden rounded bg-neutral-100">
                <Image
                  src={logo.image}
                  alt={logo.caption}
                  fill
                  sizes="24px"
                  className="object-contain p-0.5"
                />
              </div>
              <span>{logo.caption}</span>
            </div>
          ))}
        </div>

        {/* 1. Certificates & Recognitions (horizontal rail on mobile, clean grid on sm+) */}
        <div className="mt-9">
          <div className="flex items-center justify-between">
            <h3 className="inline-flex items-center gap-2 text-sm font-bold text-neutral-950 sm:text-base">
              <FileCheck2 className="h-4 w-4 text-[#6E0D1F]" />
              Certificates &amp; Memberships
            </h3>
            <span className="text-[11px] text-neutral-500 sm:hidden">
              Swipe →
            </span>
          </div>

          <div className="mt-3.5 flex gap-3.5 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
            {certificateDocs.map((doc) => (
              <button
                key={doc.title}
                type="button"
                onClick={() => setPreview(doc)}
                className="group flex w-64 shrink-0 flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white text-left transition hover:border-[#6E0D1F]/50 hover:shadow-md sm:w-auto"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={doc.image}
                    alt={doc.title}
                    fill
                    sizes="(max-width: 640px) 256px, 25vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-2 left-2 rounded bg-[#6E0D1F] px-2 py-0.5 text-[10px] font-semibold text-white">
                    {doc.badge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-3.5">
                  <div>
                    <p className="line-clamp-1 text-sm font-bold text-neutral-950">
                      {doc.title}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-neutral-500">
                      {doc.issuer}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#6E0D1F]">
                    <Eye className="h-3.5 w-3.5" />
                    View document
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Trophies & Honours */}
        <div className="mt-10">
          <div className="flex items-center justify-between">
            <h3 className="inline-flex items-center gap-2 text-sm font-bold text-neutral-950 sm:text-base">
              <Award className="h-4 w-4 text-[#6E0D1F]" />
              Awards &amp; Honours
            </h3>
            <span className="text-[11px] text-neutral-500 sm:hidden">
              Swipe →
            </span>
          </div>

          <div className="mt-3.5 flex gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 lg:grid-cols-6">
            {awardDocs.map((doc) => (
              <button
                key={doc.title}
                type="button"
                onClick={() => setPreview(doc)}
                className="group flex w-40 shrink-0 flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white text-left transition hover:border-[#6E0D1F]/50 sm:w-auto"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={doc.image}
                    alt={doc.title}
                    fill
                    sizes="(max-width: 640px) 160px, 18vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-3">
                  <span className="font-mono text-[10px] font-semibold text-[#6E0D1F]">
                    {doc.badge}
                  </span>
                  <p className="mt-0.5 line-clamp-2 text-xs font-semibold text-neutral-950">
                    {doc.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 3. ISO Standards Strip */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ISO_STANDARDS.map((iso) => (
            <div
              key={iso.code}
              className="rounded-xl border border-neutral-200 bg-white p-3.5 sm:p-4"
            >
              <div className="flex items-center justify-between text-[#6E0D1F]">
                <span className="font-mono text-xs font-bold">{iso.code}</span>
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              </div>
              <p className="mt-1.5 text-xs font-medium text-neutral-700">
                {iso.name}
              </p>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl bg-[#6E0D1F] px-5 py-4 text-white sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            <ShieldCheck className="h-5 w-5 shrink-0 text-rose-200" />
            <span>Need tender copies or compliance verification?</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/contact"
              className="rounded-md bg-white px-3.5 py-2 text-xs font-semibold text-[#6E0D1F] transition hover:bg-rose-50"
            >
              Contact Us
            </Link>
            <Link
              href="/members-and-affiliations"
              className="rounded-md border border-white/30 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              All Credentials
            </Link>
          </div>
        </div>
      </div>

      {/* Document Lightbox */}
      <AnimatePresence>
        {preview && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={preview.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-neutral-100 px-5 py-3.5">
                <div>
                  <span className="font-mono text-[10px] font-semibold text-[#6E0D1F] uppercase">
                    {preview.badge}
                  </span>
                  <h4 className="text-sm font-bold text-neutral-950 sm:text-base">
                    {preview.title}
                  </h4>
                  <p className="text-xs text-neutral-500">{preview.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  aria-label="Close preview"
                  className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full bg-neutral-100">
                <Image
                  src={preview.image}
                  alt={preview.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 672px"
                  className="object-contain p-4"
                />
              </div>

              <p className="border-t border-neutral-100 px-5 py-3.5 text-xs leading-relaxed text-neutral-600">
                {preview.summary}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}






export function AboutStory() {
  const accentIndex = ABOUT.headline.indexOf(ABOUT.accent);

  return (
    <section
      id="about-story"
      aria-labelledby="about-story-heading"
      className="relative overflow-hidden bg-[var(--color-paper)] pb-8 sm:pb-12"
    >
      <div className="mx-auto max-w-[1320px] px-5 pt-4 sm:px-8 sm:pt-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6">
          <ol className="flex items-center gap-2 text-[11px] text-[var(--color-grey-700)] sm:text-xs">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-[var(--color-accent)] motion-reduce:transition-none"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3" />
            </li>
            <li aria-current="page" className="font-medium text-[var(--color-maroon-900)]">
              About
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-0 md:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] md:gap-8 lg:gap-12">
          <figure className="group relative order-1 grid h-[clamp(230px,66vw,410px)] grid-cols-[1.18fr_0.82fr] grid-rows-[1fr_0.72fr] gap-2 sm:gap-3 md:order-2 md:h-auto md:aspect-[1.15] lg:h-[500px] lg:aspect-auto">
            <div className="relative row-span-2 overflow-hidden bg-[var(--color-maroon-900)]">
              <Image
                src={ABOUT.images.portrait}
                alt={ABOUT.images.portraitAlt}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 36vw, 65vw"
                className="object-cover object-[center_28%] transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[var(--color-maroon-950)]/45 via-transparent to-transparent"
              />
            </div>

            <div className="relative overflow-hidden bg-[var(--color-grey-soft)]">
              <Image
                src="/gallery/f6.jpeg"
                alt="Ranchi Security representatives with President Pratibha Patil and the CAPSI delegation"
                fill
                sizes="(min-width: 1024px) 24vw, 35vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
              />
            </div>

            <div className="flex flex-col justify-between border border-[var(--color-maroon-900)]/15 bg-white p-3 sm:p-5 lg:p-6">
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--color-grey-700)] sm:text-[10px]">
                DGR empanelled
              </span>
              <span className="font-serif text-[clamp(1.7rem,3vw,2.7rem)] leading-none tracking-tight text-[var(--color-maroon-900)]">
                1996
              </span>
              <span className="text-[9px] leading-snug text-[var(--color-grey-700)] sm:text-[10px]">
                Ministry of Defence
              </span>
            </div>
            <figcaption className="pointer-events-none absolute bottom-3 left-3 z-10 bg-[var(--color-maroon-950)]/80 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-white sm:bottom-4 sm:left-4 sm:text-[10px]">
              Service since 1995
            </figcaption>
          </figure>

          <header className="relative z-10 order-2 -mt-8 bg-[var(--color-paper)] px-3 pb-2 pt-4 sm:px-6 md:order-1 md:mt-0 md:bg-transparent md:px-0 md:py-4">
            <p className="mb-3 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-grey-700)] sm:mb-4 sm:text-[11px]">
              <span aria-hidden="true" className="h-px w-7 bg-[#B99A63]" />
              {ABOUT.eyebrow}
            </p>
            <h1
              id="about-story-heading"
              className="max-w-[14ch] font-serif text-[clamp(2.35rem,5.7vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.045em] text-[var(--color-maroon-950)]"
            >
              {accentIndex >= 0 ? (
                <>
                  {ABOUT.headline.slice(0, accentIndex)}
                  <span className="italic text-[var(--color-accent)]">
                    {ABOUT.accent}
                  </span>
                  {ABOUT.headline.slice(accentIndex + ABOUT.accent.length)}
                </>
              ) : (
                ABOUT.headline
              )}
            </h1>
            <p className="mt-4 max-w-[48ch] text-[13px] leading-[1.75] text-[var(--color-grey-700)] sm:mt-5 sm:text-[15px]">
              {ABOUT.summary}
            </p>
            <details className="group mt-4 max-w-[48ch] border-t border-[var(--color-maroon-900)]/15 pt-1">
              <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.13em] text-[var(--color-maroon-900)] marker:hidden focus-visible:outline-offset-2 sm:text-xs">
                More about our history
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <div className="space-y-3 pb-3 pt-1 text-[12px] leading-[1.7] text-[var(--color-grey-700)] sm:text-[13px]">
                <p>{ABOUT.homeDetail}</p>
                {ABOUT.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </details>
          </header>
        </div>

        <dl
          aria-label="Ranchi Security at a glance"
          className="mt-7 grid grid-cols-2 border-y border-[var(--color-maroon-900)]/15 sm:mt-9 sm:grid-cols-4"
        >
          {ABOUT.stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex min-h-[68px] flex-col justify-center py-2.5 pr-3 sm:min-h-[82px] sm:py-4 ${
                index % 2 === 0 ? "border-r" : ""
              } ${
                index < 2 ? "border-b sm:border-b-0" : ""
              } ${
                index < ABOUT.stats.length - 1
                  ? "border-[var(--color-maroon-900)]/15 sm:border-r"
                  : "sm:border-r-0"
              } ${
                index % 2 === 1 ? "pl-4 sm:pl-5" : "sm:pl-0"
              }`}
            >
              <dt className="order-2 mt-1 text-[9px] font-semibold uppercase tracking-[0.13em] text-[var(--color-grey-700)] sm:text-[10px]">
                {stat.label}
              </dt>
              <dd className="order-1 font-serif text-[1.45rem] leading-none tracking-tight text-[var(--color-maroon-900)] sm:text-[1.7rem]">
                <CountUp to={stat.count} suffix={stat.suffix} duration={1.2} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function AboutJourney() {
  return (
    <section
      id="about-journey"
      aria-labelledby="about-journey-heading"
      data-tone="dark"
      className="overflow-hidden bg-[var(--color-maroon-950)] py-10 text-white sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <header         className="mb-6 flex flex-col gap-3 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/65 sm:text-[11px]">
              <span aria-hidden="true" className="h-px w-7 bg-[#D4B77B]" />
              Our Journey
            </p>
            <h2
              id="about-journey-heading"
              className="font-serif text-[clamp(2rem,4.3vw,3.35rem)] font-medium leading-[1.02] tracking-[-0.035em]"
            >
              Milestones that <span className="italic text-[#D4B77B]">built us.</span>
            </h2>
          </div>
          <p className="max-w-[37ch] text-[12px] leading-relaxed text-white/70 sm:text-[13px] sm:text-right">
            From an ex-servicemen enterprise to a group shaped by service,
            training and growth.
          </p>
        </header>

        <p className="mb-2 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#D4B77B] md:hidden">
          Swipe through the milestones
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </p>
        <ol
          aria-label="Ranchi Security milestones"
          tabIndex={0}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain focus-visible:outline-offset-4 md:grid md:grid-cols-3 md:overflow-visible md:snap-none xl:grid-cols-6"
        >
          {milestones.map((milestone, index) => (
            <li
              key={milestone.id}
              className="relative w-[78vw] max-w-[280px] shrink-0 snap-start border-t border-white/25 pb-2 pr-5 pt-4 before:absolute before:left-0 before:top-[-4px] before:h-2 before:w-2 before:rounded-full before:bg-[#D4B77B] before:content-[''] md:w-auto md:max-w-none md:pb-0 md:pr-5 md:pt-5 xl:pr-4"
            >
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#D4B77B] sm:text-[10px]">
                {milestone.year}
              </p>
              <h3 className="mt-2 font-serif text-[1.15rem] leading-tight text-white sm:text-[1.25rem] xl:text-[1.1rem]">
                {milestone.title}
              </h3>
              <p className="mt-2 max-w-[28ch] text-[11px] leading-[1.65] text-white/65 sm:text-xs">
                {milestone.text}
              </p>
              {index < milestones.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-[-1px] hidden h-px w-3 bg-[#D4B77B]/70 xl:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AboutGroup() {
  return (
    <section
      id="about-group"
      aria-labelledby="about-group-heading"
      className="border-b border-[var(--color-maroon-900)]/15 bg-white py-8 sm:py-12"
    >
      <div className="mx-auto grid max-w-[1320px] gap-4 px-5 sm:px-8 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-10 lg:px-12">
        <header className="flex items-start gap-3 md:block">
          <Building2
            aria-hidden="true"
            className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)] md:mb-3"
            strokeWidth={1.5}
          />
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--color-grey-700)]">
              Our group
            </p>
            <h2
              id="about-group-heading"
              className="mt-1 font-serif text-[1.45rem] font-medium leading-tight tracking-tight text-[var(--color-maroon-950)] sm:text-[1.75rem]"
            >
              Three organisations, one group.
            </h2>
          </div>
        </header>

        <ol className="grid divide-y divide-[var(--color-maroon-900)]/15 border-y border-[var(--color-maroon-900)]/15 md:grid-cols-3 md:divide-y-0 md:divide-x">
          {ABOUT.organisations.map((organisation, index) => (
            <li
              key={organisation.name}
              className="grid grid-cols-[2rem_minmax(0,1fr)] gap-2 py-2 md:block md:px-4 md:py-2 md:first:pl-0 md:last:pr-0"
            >
              <span className="pt-0.5 font-serif text-sm italic text-[var(--color-accent)]">
                0{index + 1}
              </span>
              <div>
                <h3 className="font-serif text-[1rem] leading-snug text-[var(--color-maroon-900)] sm:text-[1.05rem]">
                  {organisation.name}
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--color-grey-700)] sm:text-xs">
                  {organisation.note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// export function AboutPillars() {
//   return (
//     <section
//       id="about-credentials"
//       aria-labelledby="about-credentials-heading"
//       className="bg-[var(--color-paper)] py-9 sm:py-14"
//     >
//       <div className="mx-auto grid max-w-[1320px] gap-5 px-5 sm:px-8 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:items-start md:gap-10 lg:px-12">
//         <header className="relative border-l-2 border-[#B99A63] pl-4 sm:pl-5">
//           <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--color-grey-700)] sm:text-[10px]">
//             The RSP difference
//           </p>
//           <h2
//             id="about-credentials-heading"
//             className="max-w-[16ch] font-serif text-[clamp(1.9rem,3.8vw,2.8rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--color-maroon-950)]"
//           >
//             Why organisations choose RSP
//           </h2>
//           <p className="mt-3 max-w-[40ch] text-[12px] leading-relaxed text-[var(--color-grey-700)] sm:text-[13px]">
//             Four foundations of institutional trust, from leadership and
//             empanelment to quality and accredited training.
//           </p>
//         </header>

//         <ol className="divide-y divide-[var(--color-maroon-900)]/15 border-y border-[var(--color-maroon-900)]/15">
//           {ABOUT.whyChooseUs.map((item, index) => {
//             const Icon = credentialIcons[item.icon];

//             return (
//               <li key={item.title}>
//                 <details className="group">
//                   <summary className="grid min-h-[54px] cursor-pointer list-none grid-cols-[2rem_1.75rem_minmax(0,1fr)_1rem] items-center gap-2 py-2 text-[var(--color-maroon-950)] marker:hidden focus-visible:outline-offset-2 sm:min-h-[62px] sm:grid-cols-[2.4rem_2rem_minmax(0,1fr)_1rem] sm:gap-3">
//                     <span
//                       aria-hidden="true"
//                       className="font-serif text-sm italic text-[var(--color-accent)]"
//                     >
//                       0{index + 1}
//                     </span>
//                     <Icon
//                       aria-hidden="true"
//                       className="h-[17px] w-[17px] text-[var(--color-maroon-800)] sm:h-[18px] sm:w-[18px]"
//                       strokeWidth={1.5}
//                     />
//                     <span className="text-[13px] font-semibold leading-snug sm:text-sm">
//                       {item.title}
//                     </span>
//                     <ChevronDown
//                       aria-hidden="true"
//                       className="h-4 w-4 text-[var(--color-grey-700)] transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
//                     />
//                   </summary>
//                   <p className="pb-4 pl-[3.5rem] pr-5 text-[11px] leading-[1.7] text-[var(--color-grey-700)] sm:pb-5 sm:pl-[4.8rem] sm:text-xs">
//                     {item.description}
//                   </p>
//                 </details>
//               </li>
//             );
//           })}
//         </ol>
//       </div>
//     </section>
//   );
// }
