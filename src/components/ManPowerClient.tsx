"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Phone } from "lucide-react";

type ManpowerClientProps = {
  heroImage?: string;
  serviceTitle?: string;
};

interface StageBlock {
  number: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  description: string;
  points: string[];
}

const STAGES: StageBlock[] = [
  {
    number: "01",
    title: "Recruitment",
    subtitle: "Finding the right workers",
    image: "/services/02.jpeg",
    imageAlt: "Workforce sourcing and district-wide recruitment",
    description:
      "We find and bring together reliable candidates from across cities and districts who match the exact work and skill needs of your company.",
    points: [
      "Local & regional candidate sourcing",
      "Skilled, semi-skilled & office staff search",
      "Workforce planning for your site",
    ],
  },
  {
    number: "02",
    title: "Selection",
    subtitle: "Checking & verifying every person",
    image: "/services/02.jpeg",
    imageAlt: "Candidate background verification and practical testing",
    description:
      "Every candidate is checked for identity, background, physical fitness, and job ability before they are sent to your workplace.",
    points: [
      "ID & background verification",
      "Practical skill & fitness check",
      "Role-matched candidate shortlisting",
    ],
  },
  {
    number: "03",
    title: "Supply",
    subtitle: "Deploying & managing staff on site",
    image: "/services/02.jpeg",
    imageAlt: "Supervised manpower deployment and shift continuity",
    description:
      "We deploy verified workers on time, handle shift attendance and statutory compliance, and provide immediate backup whenever required.",
    points: [
      "Timely on-site workforce deployment",
      "Attendance & shift supervision",
      "PF, ESIC & full statutory compliance",
    ],
  },
];

export function ManpowerClient({
  heroImage = "/services/02.jpeg",
  serviceTitle = "Manpower & Outsourcing",
}: ManpowerClientProps) {
  const reduceMotion = useReducedMotion();

  const first = STAGES[0];
  const second = STAGES[1];
  const third = STAGES[2];
  const firstImg = heroImage || first.image;

  return (
    <main className="w-full bg-[#f7f6f3] text-[#161618] selection:bg-[#850025] selection:text-white">
      <section className="mx-auto max-w-[1360px] px-[clamp(16px,4vw,48px)] py-12 sm:py-16 lg:py-20">
       

        {/* Ordered 01 -> 02 -> 03 Visual Composition */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* STEP 01: RECRUITMENT */}
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-md border border-[#161618]/12 bg-white shadow-[0_14px_40px_rgba(22,22,24,0.05)] lg:col-span-5"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e9e5de] lg:aspect-[4/3]">
                <Image
                  src={firstImg}
                  alt={first.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161618]/65 via-transparent to-transparent" />

                <div className="absolute bottom-3.5 left-4 flex items-center gap-2.5">
                  <span className="rounded-sm bg-[#850025] px-2.5 py-1 font-mono text-xs font-bold text-white">
                    {first.number}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                    {first.subtitle}
                  </span>
                </div>
              </div>

              <div className="relative p-5 sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-5 select-none font-serif text-6xl font-normal text-[#850025]/[0.07]"
                >
                  {first.number}
                </span>

                <h3 className="font-serif text-2xl font-normal tracking-tight text-[#161618] sm:text-3xl">
                  {first.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.78] text-[#161618]/78 sm:text-[15px]">
                  {first.description}
                </p>
              </div>
            </div>

            <div className="border-t border-[#161618]/10 bg-[#faf9f6] px-5 py-4 sm:px-7 sm:py-5">
              <ul className="space-y-2.5">
                {first.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-xs font-medium text-[#161618]/88 sm:text-[13.5px]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#850025]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>

          {/* RIGHT COLUMN: STEP 02 (SELECTION) THEN STEP 03 (SUPPLY) */}
          <div className="flex flex-col gap-6 lg:col-span-7 lg:gap-8">
            {/* STEP 02: SELECTION (Subtle Maroon Tint) */}
            <motion.article
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: reduceMotion ? 0 : 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden rounded-md border border-[#850025]/25 bg-[#f6edf0] transition-shadow duration-300 hover:shadow-[0_16px_44px_rgba(133,0,37,0.08)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e9e5de] sm:col-span-5 sm:aspect-auto sm:min-h-[250px]">
                  <Image
                    src={second.image}
                    alt={second.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 rounded-sm bg-[#850025] px-2.5 py-1 font-mono text-xs font-bold text-white shadow-sm">
                    {second.number}
                  </div>
                </div>

                <div className="relative flex flex-col justify-between p-5 sm:col-span-7 sm:p-7">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-5 select-none font-serif text-6xl font-normal text-[#850025]/[0.08]"
                  >
                    {second.number}
                  </span>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#850025]">
                      {second.subtitle}
                    </p>

                    <h3 className="mt-1.5 font-serif text-2xl font-normal tracking-tight text-[#161618] sm:text-3xl">
                      {second.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.75] text-[#161618]/80">
                      {second.description}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[#850025]/15 pt-4">
                    {second.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-xs font-medium text-[#161618]/88 sm:text-[13px]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#850025]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>

            {/* STEP 03: SUPPLY */}
            <motion.article
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: reduceMotion ? 0 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden rounded-md border border-[#161618]/12 bg-white transition-shadow duration-300 hover:shadow-[0_16px_44px_rgba(22,22,24,0.07)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e9e5de] sm:col-span-5 sm:aspect-auto sm:min-h-[250px]">
                  <Image
                    src={third.image}
                    alt={third.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 rounded-sm bg-[#850025] px-2.5 py-1 font-mono text-xs font-bold text-white shadow-sm">
                    {third.number}
                  </div>
                </div>

                <div className="relative flex flex-col justify-between p-5 sm:col-span-7 sm:p-7">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-5 select-none font-serif text-6xl font-normal text-[#850025]/[0.07]"
                  >
                    {third.number}
                  </span>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#850025]">
                      {third.subtitle}
                    </p>

                    <h3 className="mt-1.5 font-serif text-2xl font-normal tracking-tight text-[#161618] sm:text-3xl">
                      {third.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.75] text-[#161618]/78">
                      {third.description}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[#161618]/10 pt-4">
                    {third.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-xs font-medium text-[#161618]/88 sm:text-[13px]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#850025]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          </div>
        </div>

      </section>
      <section className="border-b border-[#F3C6D0]/15 bg-gradient-to-br from-[#4A0A1D] via-[#5B0E24] to-[#3B0716] text-white">
  <div className="mx-auto max-w-[1320px] px-[clamp(16px,4vw,48px)] py-10 sm:py-14 lg:py-16">
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#350614] ring-1 ring-[#F3C6D0]/20 sm:aspect-[4/3]">
          <Image
            src={heroImage}
            alt={serviceTitle}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[#F3C6D0]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F3C6D0]">
            How We Work
          </span>
        </div>

        <h2 className="mt-3 font-serif text-3xl font-normal leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
          Trained, verified workers ready for your workplace.
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-[1.8] text-white/85 sm:text-base">
          We handle the entire process—finding candidates, verifying their
          background and skills, and supplying dependable staff on site so
          your daily work runs without interruption.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#FAF8F5] px-6 text-xs font-semibold uppercase tracking-[0.15em] text-[#4A0A1D] transition-colors hover:bg-[#F3C6D0] hover:text-[#350614]"
          >
            Request Manpower
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href="tel:+916512280191"
            className="inline-flex h-11 items-center gap-2 rounded-sm border border-[#F3C6D0]/30 bg-white/[0.04] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#F3C6D0] hover:bg-white/10"
          >
            <Phone className="h-3.5 w-3.5 text-[#F3C6D0]" />
            0651-2280191
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
    </main>
  );
}