"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export interface FeaturedService {
  slug: string;
  title: string;
  short: string;
  long: string;
  image: string;
  focal: string;
  tag: string;
  todo: boolean;
}

export const FEATURED_SERVICES: FeaturedService[] = [
  {
    slug: "industrial",
    title: "Security Services",
    short:
      "Dependable security solutions for industrial, corporate, government, and PSU clients, backed by strict compliance standards and disciplined personnel.",
    long:
      "We provide dependable security solutions for industrial installations, corporate establishments, government bodies, and Public Sector Undertakings (PSUs). Our services are backed by strict compliance standards, professionally trained personnel, and disciplined security practices to ensure the protection of people, property, infrastructure, and valuable resources.",
    image: "/services/01.png",
    focal: "center center",
    tag: "01",
    todo: false,
  },
  {
    slug: "manpower",
    title: "Human Resource",
    short:
      "Reliable workforce supply tailored to the operational needs of government bodies, PSUs, and commercial enterprises.",
    long:
      "We provide reliable and professionally managed manpower solutions tailored to the operational requirements of government bodies, Public Sector Undertakings (PSUs), and commercial enterprises. Our workforce deployment focuses on organizational requirements, operational efficiency, and dependable personnel to support diverse business and institutional operations.",
    image: "/services/02.jpeg",
    focal: "center center",
    tag: "02",
    todo: false,
  },
  {
    slug: "training",
    title: "Training and Certification",
    short:
      "Accredited Skill Training Centres since 2012, developing skilled professionals under NSQF through MEPSC and NSDC.",
    long:
      "Since 2012, our Skill Training Centres have been accredited by the Management & Entrepreneurship and Professional Skills Council (MEPSC) and the National Skill Development Corporation (NSDC), under the Ministry of Skill Development and Entrepreneurship, Government of India. We train young men and women under the National Skill Qualification Framework (NSQF), equipping them with professional skills and industry-relevant competencies to elevate professionalism across the security and services sector.",
    image: "centers/training-pc-image.png",
    focal: "center center",
    tag: "03",
    todo: false,
  },
];

interface ServicesShowcaseSectionProps {
  services?: readonly FeaturedService[];
  onNavigate?: (slug: string) => void;
}

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ServicesShowcaseSection({
  services = FEATURED_SERVICES,
  onNavigate,
}: ServicesShowcaseSectionProps) {
  return (
    <section
      aria-labelledby="services-showcase-title"
      className="relative w-full bg-white py-12 sm:py-16 lg:py-20 text-[#240910]"
    >
      {/* Section Header */}
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 mb-8 sm:mb-11">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-[#5A0E1E]/15 pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7A162B]">
              Service Divisions
            </p>
            <h2
              id="services-showcase-title"
              className="mt-1.5 font-serif text-2xl sm:text-3xl lg:text-[38px] font-normal tracking-tight text-[#240910]"
            >
              Our Core Services
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#5C464B] max-w-sm sm:text-right leading-relaxed">
            Disciplined guarding, managed workforce, and accredited skill training.
          </p>
        </div>
      </div>

      {/* =========================================================
          DESKTOP VIEW (lg+): Minimal White & Maroon Bands
         ========================================================= */}
      <div className="hidden lg:block mx-auto w-full max-w-[1320px] px-24 space-y-6">
        {services.map((service, index) => (
          <DesktopServiceBand
            key={service.slug}
            service={service}
            index={index}
            onNavigate={onNavigate}
          />
        ))}
      </div>

      {/* =========================================================
          SMALL SCREEN VIEW (< lg): Sticky Glass Card Stack
         ========================================================= */}
      <div className="lg:hidden mx-auto w-full px-5 sm:px-8">
        <div className="relative space-y-6 pb-6">
          {services.map((service, index) => (
            <MobileStickyGlassCard
              key={service.slug}
              service={service}
              index={index}
              total={services.length}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* DESKTOP BAND COMPONENT                                                     */
/* -------------------------------------------------------------------------- */

function DesktopServiceBand({
  service,
  index,
  onNavigate,
}: {
  service: FeaturedService;
  index: number;
  onNavigate?: (slug: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const isImageLeft = index % 2 === 0;
  const isMaroonBand = index % 2 === 0;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX * -10);
    mouseY.set(normY * -10);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: SMOOTH_EASE }}
      className={`group grid grid-cols-12 items-stretch min-h-[380px] rounded-xl overflow-hidden border ${
        isMaroonBand
          ? "bg-[#4A0B18] text-white border-[#4A0B18]"
          : "bg-white text-[#240910] border-[#5A0E1E]/20"
      }`}
    >
      {/* Image Side */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative col-span-6 overflow-hidden bg-[#26050C] ${
          isImageLeft ? "order-1" : "order-2"
        }`}
      >
        <motion.img
          src={service.image}
          alt={service.title}
          loading={index === 0 ? "eager" : "lazy"}
          style={{
            x: smoothX,
            y: smoothY,
            objectPosition: service.focal || "center center",
          }}
          className="h-full w-full scale-[1.05] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.09] will-change-transform"
        />
      </div>

      {/* Editorial Content Side */}
      <div
        className={`col-span-6 flex flex-col justify-between p-10 xl:p-12 ${
          isImageLeft ? "order-2" : "order-1"
        }`}
      >
        <div>
          <span
            className={`block font-serif text-sm tracking-wide ${
              isMaroonBand ? "text-[#E8C2CA]" : "text-[#7A162B]"
            }`}
          >
            {service.tag}
          </span>

          <h3
            className={`mt-2 font-serif text-3xl xl:text-[34px] font-normal tracking-tight leading-[1.15] ${
              isMaroonBand ? "text-white" : "text-[#240910]"
            }`}
          >
            {service.title}
          </h3>

          <div
            className={`mt-4 h-px w-12 transition-all duration-300 group-hover:w-20 ${
              isMaroonBand ? "bg-white/25" : "bg-[#7A162B]/30"
            }`}
          />

          {/* Smooth Jitter-Free Scope Expansion */}
          <div className="mt-5">
            <p
              className={`text-[15px] leading-[1.72] ${
                isMaroonBand ? "text-white/90" : "text-[#473338]"
              }`}
            >
              {service.short}
            </p>

            <div
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`pt-3.5 text-[14.5px] leading-[1.72] transition-opacity duration-300 ${
                    expanded ? "opacity-100" : "opacity-0"
                  } ${isMaroonBand ? "text-white/80" : "text-[#5A4449]"}`}
                >
                  {service.long}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Controls */}
        <div
          className={`mt-8 pt-5 border-t flex items-center justify-between gap-4 ${
            isMaroonBand ? "border-white/15" : "border-[#5A0E1E]/12"
          }`}
        >
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className={`text-xs font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-75 cursor-pointer ${
              isMaroonBand ? "text-[#F2CFD7]" : "text-[#7A162B]"
            }`}
          >
            {expanded ? "Less Details −" : "More Details +"}
          </button>

          {onNavigate ? (
            <button
              type="button"
              onClick={() => onNavigate(service.slug)}
              className={`group/btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                isMaroonBand
                  ? "bg-white text-[#4A0B18] hover:bg-[#F7EAED]"
                  : "bg-[#4A0B18] text-white hover:bg-[#661223]"
              }`}
            >
              <span>Explore</span>
              <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                →
              </span>
            </button>
          ) : (
            <a
              href={`/services/${service.slug}`}
              className={`group/btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                isMaroonBand
                  ? "bg-white text-[#4A0B18] hover:bg-[#F7EAED]"
                  : "bg-[#4A0B18] text-white hover:bg-[#661223]"
              }`}
            >
              <span>Explore</span>
              <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                →
              </span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/* -------------------------------------------------------------------------- */
/* SMALL SCREEN STICKY GLASS STACKING CARD (< lg)                             */
/* -------------------------------------------------------------------------- */

function MobileStickyGlassCard({
  service,
  index,
  total,
  onNavigate,
}: {
  service: FeaturedService;
  index: number;
  total: number;
  onNavigate?: (slug: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const cardWrapperRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: cardWrapperRef,
    offset: ["start start", "end start"],
  });

  const targetScale = 1 - (total - 1 - index) * 0.032;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const stickyTopPx = 76 + index * 16;

  return (
    <div
      ref={cardWrapperRef}
      style={{ top: `${stickyTopPx}px`, zIndex: index + 1 }}
      className="sticky will-change-transform"
    >
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        className="overflow-hidden rounded-2xl border border-[#7A162B]/25 bg-white/85 backdrop-blur-xl shadow-[0_18px_40px_-14px_rgba(74,11,24,0.28)]"
      >
        {/* Top Glassy Maroon Accent Strip */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#4A0B18] via-[#681224] to-[#4A0B18] px-4 py-2.5 text-white">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-[10px] font-bold">
              {service.tag}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7CFD8]">
              {service.slug}
            </span>
          </div>
          <span className="text-[10px] font-medium tracking-widest text-white/75">
            {index + 1} / {total}
          </span>
        </div>

        {/* Crisp Image Header */}
        <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-[#2A060E]">
          <img
            src={service.image}
            alt={service.title}
            loading={index === 0 ? "eager" : "lazy"}
            style={{ objectPosition: service.focal || "center center" }}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#24060D]/75 via-[#24060D]/15 to-transparent"
          />
          <h3 className="absolute bottom-3.5 left-4 right-4 font-serif text-xl sm:text-2xl font-semibold text-white leading-snug drop-shadow-sm">
            {service.title}
          </h3>
        </div>

        {/* Frosted White-Maroon Body */}
        <div className="p-4 sm:p-5 bg-gradient-to-b from-white/95 to-[#FDF7F8]/95">
          <p className="text-xs sm:text-sm leading-relaxed text-[#382429]">
            {service.short}
          </p>

          {/* Smooth Jitter-Free Expansion */}
          <div
            className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              <p
                className={`pt-2.5 text-xs sm:text-sm leading-relaxed transition-opacity duration-300 ${
                  expanded ? "opacity-100" : "opacity-0"
                } text-[#4E373C]`}
              >
                {service.long}
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#5A0E1E]/12 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B1226] active:scale-95 transition-transform cursor-pointer"
            >
              <span>{expanded ? "Less Info" : "Read Full Scope"}</span>
              <span className="text-sm leading-none">
                {expanded ? "−" : "+"}
              </span>
            </button>

            {onNavigate ? (
              <button
                type="button"
                onClick={() => onNavigate(service.slug)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#5A0E1E] px-4 py-2 text-xs font-semibold text-white shadow-sm active:scale-95 transition-transform cursor-pointer"
              >
                <span>View Details</span>
                <span>→</span>
              </button>
            ) : (
              <a
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#5A0E1E] px-4 py-2 text-xs font-semibold text-white shadow-sm active:scale-95 transition-transform"
              >
                <span>View Details</span>
                <span>→</span>
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}