"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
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
    image: "/services/04.jpeg",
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
      className="relative w-full bg-white py-12 sm:py-16 lg:py-20 text-[#1D0B10]"
    >
      {/* Subtle ambient maroon radial wash for mobile glassmorphism refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden lg:hidden"
      >
        <div className="absolute top-24 -left-20 h-72 w-72 rounded-full bg-[#6B1226]/10 blur-3xl" />
        <div className="absolute top-1/2 -right-20 h-80 w-80 rounded-full bg-[#4A0B18]/12 blur-3xl" />
        <div className="absolute bottom-20 left-1/4 h-72 w-72 rounded-full bg-[#8A1C33]/10 blur-3xl" />
      </div>

      {/* Compact, High-Craft Section Header */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 mb-8 sm:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: SMOOTH_EASE }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-[#5A0E1E]/15 pb-5"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.26em] text-[#7A162B]">
              <span className="h-1.5 w-5 rounded-full bg-[#7A162B]" />
              Service Divisions
            </span>
            <h2
              id="services-showcase-title"
              className="mt-1.5 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#25070E]"
            >
              Our Core Services
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#5E474C] max-w-md">
            Engineered for institutional compliance, operational continuity, and
            accredited workforce readiness.
          </p>
        </motion.div>
      </div>

      {/* =========================================================
          DESKTOP VIEW (lg+): Full-Width Kinetic Alternating Bands
         ========================================================= */}
      <div className="hidden lg:block mx-auto w-full max-w-[1440px] px-10 space-y-6">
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
          SMALL SCREEN VIEW (< lg): Smooth Sticky Glass Card Stack
         ========================================================= */}
      <div className="lg:hidden mx-auto w-full px-4 sm:px-6">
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
  const [tab, setTab] = useState<"overview" | "scope">("overview");
  const isImageLeft = index % 2 === 0;
  const isMaroonCard = index % 2 === 0;

  // Smooth magnetic cursor tracking for the image frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX * -14);
    mouseY.set(normY * -14);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, ease: SMOOTH_EASE }}
      className={`group relative grid grid-cols-12 min-h-[430px] rounded-2xl overflow-hidden border transition-all duration-500 ${
        isMaroonCard
          ? "bg-[#4A0B18] text-white border-[#4A0B18] shadow-[0_24px_50px_-24px_rgba(74,11,24,0.55)]"
          : "bg-[#FAF6F7] text-[#1D0B10] border-[#5A0E1E]/18 shadow-[0_20px_45px_-25px_rgba(37,7,14,0.2)]"
      }`}
    >
      {/* Media Half with Curtain Reveal & Interactive Pan */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative col-span-6 overflow-hidden bg-[#22040A] ${
          isImageLeft ? "order-1" : "order-2"
        }`}
      >
        <motion.div
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.85, ease: SMOOTH_EASE }}
          className="h-full w-full"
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
            className="h-full w-full scale-[1.06] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.11]"
          />
        </motion.div>

        {/* Architectural Corner Frame Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 border border-white/25 transition-all duration-500 group-hover:inset-5 group-hover:border-white/50"
        />

        {/* Floating Tag */}
        <div className="absolute bottom-6 left-6 flex items-center gap-2.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold tracking-[0.2em] text-[#4A0B18] backdrop-blur-md shadow-md">
          <span>{service.tag}</span>
          <span className="h-1 w-1 rounded-full bg-[#8A1C33]" />
          <span className="uppercase text-[10px] tracking-[0.22em]">
            {service.slug}
          </span>
        </div>
      </div>

      {/* Editorial Content Half */}
      <div
        className={`relative col-span-6 flex flex-col justify-between p-11 xl:p-14 ${
          isImageLeft ? "order-2" : "order-1"
        }`}
      >
        {/* Oversized Editorial Watermark */}
        <span
          aria-hidden="true"
          className={`pointer-events-none select-none font-serif font-bold text-[7.5rem] leading-none absolute top-6 right-8 transition-transform duration-500 group-hover:-translate-y-1 ${
            isMaroonCard ? "text-white/[0.06]" : "text-[#5A0E1E]/[0.06]"
          }`}
        >
          {service.tag}
        </span>

        <div className="relative z-10">
          {/* Index + Accent Line */}
          <div className="flex items-center gap-3">
            <span
              className={`text-xs font-bold tracking-[0.24em] uppercase ${
                isMaroonCard ? "text-[#F4C4CF]" : "text-[#7A162B]"
              }`}
            >
              {service.tag}
            </span>
            <span
              className={`h-[2px] w-10 transition-all duration-300 group-hover:w-16 ${
                isMaroonCard ? "bg-[#F4C4CF]/75" : "bg-[#7A162B]"
              }`}
            />
          </div>

          {/* Service Title */}
          <h3
            className={`mt-3 font-serif text-3xl xl:text-[2.25rem] font-semibold tracking-tight leading-[1.15] ${
              isMaroonCard ? "text-white" : "text-[#25070E]"
            }`}
          >
            {service.title}
          </h3>

          {/* Interactive Mode Switcher (Overview vs Full Scope) */}
          <div
            role="tablist"
            aria-label={`${service.title} details`}
            className={`mt-6 inline-flex rounded-full p-1 border ${
              isMaroonCard
                ? "bg-white/10 border-white/15"
                : "bg-[#5A0E1E]/[0.06] border-[#5A0E1E]/12"
            }`}
          >
            {(["overview", "scope"] as const).map((mode) => {
              const active = tab === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(mode)}
                  className={`relative px-4 py-1.5 text-xs font-semibold tracking-wide rounded-full transition-colors cursor-pointer ${
                    active
                      ? isMaroonCard
                        ? "text-[#4A0B18]"
                        : "text-white"
                      : isMaroonCard
                      ? "text-white/80 hover:text-white"
                      : "text-[#5A0E1E]/75 hover:text-[#25070E]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`pill-${service.slug}`}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className={`absolute inset-0 rounded-full ${
                        isMaroonCard ? "bg-white" : "bg-[#5A0E1E]"
                      }`}
                    />
                  )}
                  <span className="relative z-10">
                    {mode === "overview" ? "Overview" : "Detailed Scope"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated Text Switch */}
          <div className="mt-5 min-h-[112px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={tab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                className={`text-[15px] xl:text-base leading-relaxed ${
                  isMaroonCard ? "text-white/90" : "text-[#463338]"
                }`}
              >
                {tab === "overview" ? service.short : service.long}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Action Row */}
        <div
          className={`relative z-10 pt-5 border-t flex items-center justify-between ${
            isMaroonCard ? "border-white/15" : "border-[#5A0E1E]/12"
          }`}
        >
          <span
            className={`text-xs font-medium tracking-wider uppercase ${
              isMaroonCard ? "text-white/60" : "text-[#7A5E64]"
            }`}
          >
            Ranchi Security • Certified Operations
          </span>

          {onNavigate ? (
            <button
              type="button"
              onClick={() => onNavigate(service.slug)}
              className={`group/btn inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                isMaroonCard
                  ? "bg-white text-[#4A0B18] hover:bg-[#F8E7EB]"
                  : "bg-[#5A0E1E] text-white hover:bg-[#7A162B]"
              }`}
            >
              <span>Explore Service</span>
              <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                →
              </span>
            </button>
          ) : (
            <a
              href={`/services/${service.slug}`}
              className={`group/btn inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                isMaroonCard
                  ? "bg-white text-[#4A0B18] hover:bg-[#F8E7EB]"
                  : "bg-[#5A0E1E] text-white hover:bg-[#7A162B]"
              }`}
            >
              <span>Explore Service</span>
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

  // Track scroll progress through this card's wrapper for silky-smooth scale recess
  const { scrollYProgress } = useScroll({
    target: cardWrapperRef,
    offset: ["start start", "end start"],
  });

  // Subtle scale-down as the next card stacks on top (GPU transform only, zero jitter)
  const targetScale = 1 - (total - 1 - index) * 0.032;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  // Staggered sticky top offset so stacked card headers remain visibly layered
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
            {expanded ? service.long : service.short}
          </p>

          <div className="mt-4 pt-3.5 border-t border-[#5A0E1E]/12 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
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