"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowLeft,
  ChevronUp,
  ChevronDown,
  Calendar,
  Volume2,
  Briefcase,
} from "lucide-react";
import { EVENTS, type EventItem } from "@/src/data/events";
import { cn } from "@/src/lib/cn";

const BLUR_DATA_URL =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' fill='%23e7e2dc'/%3E%3C/svg%3E";

const LEFT_STORY_INTERVAL_MS = 5000; // Left featured story changes every 5 seconds
const VERTICAL_WIRE_SPEED_PX = 22; // Continuous vertical scroll speed for right dispatch list
const MOBILE_DISPATCH_SPEED_PX = 18; // Continuous vertical scroll speed for mobile/tablet dispatches
const MOBILE_TICKER_SPEED_PX = 42; // Smooth horizontal ticker speed on mobile/tablet
const DESKTOP_TICKER_SPEED_PX = 44; // Smooth horizontal ticker speed on desktop

export interface LatestUpdateItem {
  id: string;
  tag: "JOB OPENING" | "RECRUITMENT" | "ANNOUNCEMENT" | "FIELD NOTE";
  title: string;
  meta?: string;
  href: string;
}

// Dedicated Latest Updates & Job Openings feed (independent of main left story)
const LATEST_UPDATES: LatestUpdateItem[] = [
  {
    id: "job-security-guard-ranchi",
    tag: "JOB OPENING",
    title: "Hiring Trained Industrial & Commercial Security Guards — Ranchi & Jamshedpur",
    meta: "Apply Now",
    href: "/careers",
  },
  {
    id: "job-field-supervisor",
    tag: "RECRUITMENT",
    title: "Vacancy Open: Security Supervisors & Shift Commanders (Ex-Servicemen / Certified)",
    meta: "Jharkhand Zones",
    href: "/careers",
  },
  {
    id: "job-skill-trainer",
    tag: "JOB OPENING",
    title: "Hiring Soft-Skill & Physical Security Trainers for Regional Training Centres",
    meta: "Full-Time",
    href: "/careers",
  },
  {
    id: "update-placement-cell",
    tag: "ANNOUNCEMENT",
    title: "Monthly Campus & District Skill Placement Drives Open for Certified Trainees",
    meta: "Placement Cell",
    href: "/events",
  },
  {
    id: "job-operations-coordinator",
    tag: "RECRUITMENT",
    title: "Opening: Client Operations & Site Audit Coordinator — Ranchi HQ",
    meta: "Immediate Joining",
    href: "/careers",
  },
];

export function Events() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [isFeaturedPaused, setIsFeaturedPaused] = useState(false);
  const [isWirePaused, setIsWirePaused] = useState(false);
  const [isMobileDispatchPaused, setIsMobileDispatchPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isDesktopTickerPaused, setIsDesktopTickerPaused] = useState(false);
  const [isMobileTickerPaused, setIsMobileTickerPaused] = useState(false);
  const [storyProgress, setStoryProgress] = useState(0);

  const [mobileDispatchOffset, setMobileDispatchOffset] = useState(0);
  const [mobileTickerOffset, setMobileTickerOffset] = useState(0);
  const [desktopTickerOffset, setDesktopTickerOffset] = useState(0);

  const wireViewportRef = useRef<HTMLDivElement | null>(null);
  const wireTrackRef = useRef<HTMLDivElement | null>(null);
  const slideRafRef = useRef<number | null>(null);

  const mobileDispatchSetRef = useRef<HTMLDivElement | null>(null);
  const mobileDispatchPosRef = useRef(0);

  const mobileSetRef = useRef<HTMLDivElement | null>(null);
  const desktopSetRef = useRef<HTMLDivElement | null>(null);
  const mobileTickerPosRef = useRef(0);
  const desktopTickerPosRef = useRef(0);

  const totalEvents = EVENTS?.length ?? 0;

  // Respect system prefers-reduced-motion setting
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  // Slide right vertical dispatch wire smoothly by one item up or down
  const slideWireStep = useCallback(
    (direction: "up" | "down") => {
      const viewport = wireViewportRef.current;
      const track = wireTrackRef.current;
      if (!viewport || !track || totalEvents === 0) return;

      const halfHeight = track.scrollHeight / 2;
      const firstCard = track.firstElementChild as HTMLElement | null;
      const stepPx = firstCard
        ? firstCard.getBoundingClientRect().height + 12
        : 112;

      if (slideRafRef.current) {
        cancelAnimationFrame(slideRafRef.current);
      }

      let startTop = viewport.scrollTop;
      if (direction === "down" && startTop + stepPx >= halfHeight) {
        startTop = Math.max(0, startTop - halfHeight);
        viewport.scrollTop = startTop;
      } else if (direction === "up" && startTop - stepPx < 0) {
        startTop = Math.min(halfHeight, startTop + halfHeight);
        viewport.scrollTop = startTop;
      }

      const targetTop =
        direction === "down"
          ? startTop + stepPx
          : Math.max(0, startTop - stepPx);
      const distance = targetTop - startTop;
      const duration = 340;
      const startTime = performance.now();

      const stepFrame = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        viewport.scrollTop = startTop + distance * eased;

        if (t < 1) {
          slideRafRef.current = requestAnimationFrame(stepFrame);
        } else {
          slideRafRef.current = null;
        }
      };

      slideRafRef.current = requestAnimationFrame(stepFrame);
    },
    [totalEvents]
  );

  // Manual arrow nudge on the desktop Latest Updates ticker
  const handleDesktopTickerNudge = useCallback(
    (direction: -1 | 1) => {
      const setWidth = desktopSetRef.current?.scrollWidth || 400;
      let next = desktopTickerPosRef.current + direction * 240;
      if (next >= setWidth) next -= setWidth;
      if (next < 0) next += setWidth;
      desktopTickerPosRef.current = next;
      setDesktopTickerOffset(next);
      slideWireStep(direction > 0 ? "down" : "up");
    },
    [slideWireStep]
  );

  // Left side cycles featured story every 5 seconds
  useEffect(() => {
    if (totalEvents <= 1 || isFeaturedPaused) return;

    const tickMs = 50;
    const step = (tickMs / LEFT_STORY_INTERVAL_MS) * 100;

    const timer = window.setInterval(() => {
      setStoryProgress((prev) => {
        if (prev + step >= 100) {
          setFeaturedIndex((idx) => (idx + 1) % totalEvents);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [totalEvents, isFeaturedPaused]);

  // Continuous infinite vertical news scroll on right side
  useEffect(() => {
    if (totalEvents <= 1) return;

    let rafId: number;
    let lastTime = performance.now();

    const animateVerticalScroll = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      const viewport = wireViewportRef.current;
      const track = wireTrackRef.current;

      if (viewport && track && !isWirePaused && !slideRafRef.current) {
        const halfHeight = track.scrollHeight / 2;
        if (halfHeight > 0) {
          let nextScrollTop = viewport.scrollTop + VERTICAL_WIRE_SPEED_PX * dt;
          if (nextScrollTop >= halfHeight) {
            nextScrollTop -= halfHeight;
          }
          viewport.scrollTop = nextScrollTop;
        }
      }

      rafId = requestAnimationFrame(animateVerticalScroll);
    };

    rafId = requestAnimationFrame(animateVerticalScroll);
    return () => cancelAnimationFrame(rafId);
  }, [totalEvents, isWirePaused]);

  // Dedicated continuous infinite vertical marquee for Mobile / Tablet dispatches (< lg)
  useEffect(() => {
    if (prefersReducedMotion || totalEvents <= 1) {
      mobileDispatchPosRef.current = 0;
      setMobileDispatchOffset(0);
      return;
    }

    let rafId: number;
    let lastTime = performance.now();

    const tickMobileDispatchMarquee = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      const setHeight = mobileDispatchSetRef.current?.scrollHeight || 0;
      if (!isMobileDispatchPaused && setHeight > 0) {
        let next = mobileDispatchPosRef.current + MOBILE_DISPATCH_SPEED_PX * dt;
        if (next >= setHeight) {
          next %= setHeight;
        }
        mobileDispatchPosRef.current = next;
        setMobileDispatchOffset(next);
      }

      rafId = requestAnimationFrame(tickMobileDispatchMarquee);
    };

    rafId = requestAnimationFrame(tickMobileDispatchMarquee);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, totalEvents, isMobileDispatchPaused]);

  // Dedicated continuous horizontal scroll for Mobile / Small Screens (< lg)
  useEffect(() => {
    if (prefersReducedMotion) {
      mobileTickerPosRef.current = 0;
      setMobileTickerOffset(0);
      return;
    }

    let rafId: number;
    let lastTime = performance.now();

    const tickMobileMarquee = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      const setWidth = mobileSetRef.current?.scrollWidth || 0;
      if (!isMobileTickerPaused && setWidth > 0) {
        let next = mobileTickerPosRef.current + MOBILE_TICKER_SPEED_PX * dt;
        if (next >= setWidth) {
          next %= setWidth;
        }
        mobileTickerPosRef.current = next;
        setMobileTickerOffset(next);
      }

      rafId = requestAnimationFrame(tickMobileMarquee);
    };

    rafId = requestAnimationFrame(tickMobileMarquee);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, isMobileTickerPaused]);

  // Dedicated continuous horizontal scroll for Desktop (>= lg)
  useEffect(() => {
    let rafId: number;
    let lastTime = performance.now();

    const tickDesktopMarquee = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      const setWidth = desktopSetRef.current?.scrollWidth || 0;
      if (!isDesktopTickerPaused && setWidth > 0) {
        let next = desktopTickerPosRef.current + DESKTOP_TICKER_SPEED_PX * dt;
        if (next >= setWidth) {
          next %= setWidth;
        }
        desktopTickerPosRef.current = next;
        setDesktopTickerOffset(next);
      }

      rafId = requestAnimationFrame(tickDesktopMarquee);
    };

    rafId = requestAnimationFrame(tickDesktopMarquee);
    return () => cancelAnimationFrame(rafId);
  }, [isDesktopTickerPaused]);

  useEffect(() => {
    return () => {
      if (slideRafRef.current) {
        cancelAnimationFrame(slideRafRef.current);
      }
    };
  }, []);

  if (!EVENTS || totalEvents === 0) return null;

  const activeEvent = EVENTS[featuredIndex] ?? EVENTS[0];
  const infiniteWireEvents = [...EVENTS, ...EVENTS];

  const mobileFeatured = EVENTS[0];
  const mobileDispatchSource =
    EVENTS.length > 1 ? EVENTS.slice(1) : EVENTS;

  return (
    <section
      id="events"
      data-tone="light"
      className={cn(
        "relative isolate bg-[#FAF8F5] text-[#181512] border-t border-stone-200/90 overflow-hidden",
        // Mobile/Tablet: natural flow | Desktop: 90-95vh cap
        "py-10 sm:py-14 lg:py-0 lg:h-[92vh] lg:min-h-[620px] lg:max-h-[94vh] lg:flex lg:flex-col"
      )}
    >
      {/* Subtle Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: "radial-gradient(#181512 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* =====================================================================
          1. MOBILE & TABLET VIEW (< lg)
         ===================================================================== */}
      <div className="relative z-10 lg:hidden mx-auto w-full max-w-2xl px-4 sm:px-6">
        {/* Refined Editorial Mobile Heading */}
        <header className="text-center max-w-md mx-auto mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center gap-2 text-[10px] font-sans font-extrabold uppercase tracking-[0.22em] text-[#800020] mb-1.5">
            <span className="w-1.5 h-1.5 bg-[#800020]" />
            <span>RANCHI SECURITY JOURNAL</span>
            <span className="w-1.5 h-1.5 bg-[#800020]" />
          </div>

          <h2 className="font-serif text-[31px] xs:text-[35px] sm:text-[40px] font-bold tracking-[-0.02em] text-[#181512] leading-[1.08]">
            News &amp;{" "}
            <span className="text-[#800020] italic font-normal">
              Field Dispatches
            </span>
          </h2>

          <div className="mt-2.5 flex items-center justify-center gap-3">
            <span className="h-[1px] w-8 bg-stone-300" />
            <p className="text-xs xs:text-[13px] sm:text-sm font-medium text-stone-600 font-sans tracking-wide">
              Updates. Achievements. Our Ongoing Commitment.
            </p>
            <span className="h-[1px] w-8 bg-stone-300" />
          </div>
        </header>

        <div className="flex flex-col gap-4 sm:gap-5">
          <MobileFeaturedCard event={mobileFeatured} />

          {/* Continuous Infinite Vertical News Marquee (~2 items visible, clean legibility) */}
          <div
            aria-label="Latest Dispatches Feed"
            onMouseEnter={() => setIsMobileDispatchPaused(true)}
            onMouseLeave={() => setIsMobileDispatchPaused(false)}
            onTouchStart={() => setIsMobileDispatchPaused(true)}
            onTouchEnd={() => setIsMobileDispatchPaused(false)}
            onTouchCancel={() => setIsMobileDispatchPaused(false)}
            onPointerDown={() => setIsMobileDispatchPaused(true)}
            onPointerUp={() => setIsMobileDispatchPaused(false)}
            onPointerCancel={() => setIsMobileDispatchPaused(false)}
            className="relative h-[204px] xs:h-[212px] sm:h-[228px] w-full overflow-hidden rounded-2xl border border-stone-200/90 bg-white/90 px-3.5 shadow-2xs"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-gradient-to-b from-white/80 to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5 bg-gradient-to-t from-white/90 to-transparent z-10"
            />

            <div
              style={{
                transform: `translate3d(0, -${mobileDispatchOffset}px, 0)`,
              }}
              className="flex flex-col will-change-transform"
            >
              <div
                ref={mobileDispatchSetRef}
                className="flex flex-col divide-y divide-stone-200/80"
              >
                {mobileDispatchSource.map((event) => (
                  <MobileDispatchRow
                    key={`mob-marquee-a-${event.slug}`}
                    event={event}
                  />
                ))}
              </div>

              {!prefersReducedMotion && mobileDispatchSource.length > 1 && (
                <div
                  aria-hidden="true"
                  className="flex flex-col divide-y divide-stone-200/80"
                >
                  {mobileDispatchSource.map((event) => (
                    <MobileDispatchRow
                      key={`mob-marquee-b-${event.slug}`}
                      event={event}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Latest Updates & Job Openings Continuous Marquee */}
          <div
            onMouseEnter={() => setIsMobileTickerPaused(true)}
            onMouseLeave={() => setIsMobileTickerPaused(false)}
            onTouchStart={() => setIsMobileTickerPaused(true)}
            onTouchEnd={() => setIsMobileTickerPaused(false)}
            onTouchCancel={() => setIsMobileTickerPaused(false)}
            className="rounded-xl bg-[#241216] text-white h-12 flex items-center overflow-hidden border border-[#3B1D24] shadow-xs"
          >
            <div className="shrink-0 h-full px-3 xs:px-3.5 bg-[#190B0E] border-r border-white/10 flex items-center gap-1.5 z-20">
              <Volume2 className="w-3 h-3 text-rose-300 shrink-0" />
              <span className="text-[9.2px] xs:text-[10.5px] font-sans font-extrabold uppercase tracking-[0.14em] text-white whitespace-nowrap">
                LATEST UPDATES
              </span>
            </div>

            <div className="relative flex-1 min-w-0 h-full overflow-hidden flex items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-[#241216] to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 bottom-0 w-3 bg-gradient-to-l from-[#241216] to-transparent z-10"
              />

              <div
                style={{
                  transform: `translate3d(-${mobileTickerOffset}px, 0, 0)`,
                }}
                className="inline-flex w-max items-center will-change-transform"
              >
                <div
                  ref={mobileSetRef}
                  className="inline-flex items-center shrink-0"
                >
                  {LATEST_UPDATES.map((item) => (
                    <MobileTickerEntry key={`mob-a-${item.id}`} item={item} />
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="inline-flex items-center shrink-0"
                >
                  {LATEST_UPDATES.map((item) => (
                    <MobileTickerEntry key={`mob-b-${item.id}`} item={item} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-0.5">
            <Link
              href="/events"
              className="group flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-full border border-[#800020] bg-transparent hover:bg-[#800020] text-[#800020] hover:text-white transition-all duration-300 active:scale-[0.99]"
            >
              <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.14em]">
                VIEW ALL STORIES
              </span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* =====================================================================
          2. DESKTOP RANCHI SECURITY LAYOUT (lg+ — Strict 92vh Fit)
         ===================================================================== */}
      <div className="relative z-10 hidden lg:flex lg:flex-col lg:h-full lg:min-h-0 mx-auto w-full max-w-[1380px] px-8 xl:px-12 pt-5 pb-4 gap-4 xl:gap-5">
        {/* ── Refined Desktop Header ── */}
        <header className="shrink-0 flex items-end justify-between gap-6 border-b border-stone-200/80 pb-3.5">
          <div>
            <div className="flex items-center gap-2 text-[10.5px] font-sans font-extrabold uppercase tracking-[0.22em] text-[#800020] mb-1">
              <span className="w-1.5 h-1.5 bg-[#800020]" />
              <span>RANCHI SECURITY JOURNAL</span>
            </div>

            <h2 className="font-serif text-[38px] xl:text-[46px] 2xl:text-[52px] font-bold tracking-[-0.025em] text-[#181512] leading-[1.04]">
              News &amp;{" "}
              <span className="text-[#800020] italic font-normal">
                Field Dispatches
              </span>
            </h2>

            <p className="mt-1 text-[13.5px] xl:text-[15px] text-stone-600 font-sans tracking-wide">
              Updates. Achievements. Our Ongoing Commitment.
            </p>
          </div>

          <Link
            href="/events"
            className="group shrink-0 inline-flex items-center gap-3 rounded-full border border-stone-300 bg-white hover:border-[#800020] hover:bg-[#800020] text-[#181512] hover:text-white pl-5 pr-1.5 py-1.5 transition-all duration-300 shadow-2xs"
          >
            <span className="text-[11px] font-sans font-bold uppercase tracking-[0.14em]">
              VIEW ALL STORIES
            </span>
            <span className="w-7 h-7 rounded-full bg-[#800020] group-hover:bg-white text-white group-hover:text-[#800020] flex items-center justify-center transition-colors duration-300">
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </header>

        {/* ── Main 12-Column Grid ── */}
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-7 xl:gap-9 items-stretch">
          {/* LEFT (7 Cols): Spotlight Story (Auto-changes every 5 seconds) */}
          <div
            onMouseEnter={() => setIsFeaturedPaused(true)}
            onMouseLeave={() => setIsFeaturedPaused(false)}
            className="col-span-7 min-h-0 flex flex-col"
          >
            <DesktopSpotlightCard
              key={activeEvent.slug}
              event={activeEvent}
              progress={isFeaturedPaused ? 100 : storyProgress}
              storyNumber={featuredIndex + 1}
              totalStories={totalEvents}
            />
          </div>

          {/* RIGHT (5 Cols): Continuous Vertical Infinite Dispatch Wire */}
          <aside
            aria-label="Latest Field Dispatches"
            onMouseEnter={() => setIsWirePaused(true)}
            onMouseLeave={() => setIsWirePaused(false)}
            className="col-span-5 min-h-0 flex flex-col"
          >
            <div className="shrink-0 flex items-center justify-between mb-2.5 px-1">
              <div className="flex items-center gap-2 text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-stone-700">
                <span className="w-1.5 h-1.5 rounded-full bg-[#800020]" />
                <span>LATEST DISPATCHES</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => slideWireStep("up")}
                  aria-label="Slide dispatches up"
                  className="w-7 h-7 rounded-full border border-stone-300 bg-white hover:border-[#800020] hover:text-[#800020] text-stone-700 flex items-center justify-center transition-colors active:scale-95"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => slideWireStep("down")}
                  aria-label="Slide dispatches down"
                  className="w-7 h-7 rounded-full border border-stone-300 bg-white hover:border-[#800020] hover:text-[#800020] text-stone-700 flex items-center justify-center transition-colors active:scale-95"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 min-h-0 rounded-2xl bg-stone-100/75 border border-stone-200/90 p-2.5 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-stone-100/95 to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-stone-100/95 to-transparent z-10"
              />

              <div
                ref={wireViewportRef}
                className="h-full overflow-y-auto pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <div ref={wireTrackRef} className="flex flex-col gap-3 py-1">
                  {infiniteWireEvents.map((event, idx) => (
                    <DesktopWireCard
                      key={`wire-${event.slug}-${idx}`}
                      event={event}
                    />
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* ── Separate Bottom Latest Updates & Job Openings Marquee Bar ── */}
        <footer
          aria-label="Latest Job Openings and Updates"
          onMouseEnter={() => setIsDesktopTickerPaused(true)}
          onMouseLeave={() => setIsDesktopTickerPaused(false)}
          className="shrink-0 h-11 xl:h-12 rounded-xl bg-[#241216] text-white flex items-center overflow-hidden shadow-xs border border-[#3B1D24] mr-14 xl:mr-16"
        >
          {/* Left Speaker Label */}
          <div className="shrink-0 h-full px-4 xl:px-5 bg-[#190B0E] border-r border-white/10 flex items-center gap-2.5 z-10">
            <Volume2 className="w-4 h-4 text-rose-300 shrink-0" />
            <span className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-white whitespace-nowrap">
              LATEST UPDATES
            </span>
            <span className="text-white/25">|</span>
          </div>

          {/* Seamless Horizontal Marquee Track (Job Openings + Announcements) */}
          <div className="relative flex-1 min-w-0 h-full overflow-hidden flex items-center">
            <div
              style={{
                transform: `translate3d(-${desktopTickerOffset}px, 0, 0)`,
              }}
              className="inline-flex w-max items-center will-change-transform"
            >
              <div
                ref={desktopSetRef}
                className="inline-flex items-center shrink-0"
              >
                {LATEST_UPDATES.map((item) => (
                  <TickerEntry key={`desk-a-${item.id}`} item={item} />
                ))}
              </div>
              <div
                aria-hidden="true"
                className="inline-flex items-center shrink-0"
              >
                {LATEST_UPDATES.map((item) => (
                  <TickerEntry key={`desk-b-${item.id}`} item={item} />
                ))}
              </div>
            </div>
          </div>

          {/* Ticker Navigation Controls */}
          <div className="shrink-0 h-full px-3 flex items-center gap-1.5 bg-[#190B0E]/85 border-l border-white/10 z-10">
            <button
              type="button"
              onClick={() => handleDesktopTickerNudge(-1)}
              aria-label="Previous update"
              className="w-7 h-7 rounded-full border border-white/30 hover:border-white hover:bg-white/15 flex items-center justify-center text-white transition-all active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleDesktopTickerNudge(1)}
              aria-label="Next update"
              className="w-7 h-7 rounded-full border border-white/30 hover:border-white hover:bg-white/15 flex items-center justify-center text-white transition-all active:scale-95"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}

/* =============================================================================
   SUB-COMPONENTS
   ============================================================================= */

function MobileTickerEntry({ item }: { item: LatestUpdateItem }) {
  const isJob = item.tag === "JOB OPENING" || item.tag === "RECRUITMENT";

  return (
    <Link
      href={item.href}
      className="group inline-flex items-center gap-2 pr-10 text-xs font-sans text-white hover:text-rose-100 transition-colors whitespace-nowrap"
    >
      <span
        className={cn(
          "text-[10px] font-extrabold uppercase tracking-wider shrink-0",
          isJob ? "text-amber-300" : "text-rose-300"
        )}
      >
        [{item.tag}]
      </span>
      <span className="font-medium tracking-normal">{item.title}</span>
      {item.meta && (
        <span className="text-[11px] text-rose-200/90 font-semibold">
          • {item.meta}
        </span>
      )}
    </Link>
  );
}

function TickerEntry({ item }: { item: LatestUpdateItem }) {
  const isJob = item.tag === "JOB OPENING" || item.tag === "RECRUITMENT";

  return (
    <Link
      href={item.href}
      className="group inline-flex items-center gap-2.5 pr-12 text-[12px] xl:text-[13px] font-sans text-stone-200 hover:text-white transition-colors whitespace-nowrap"
    >
      <span
        className={cn(
          "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold uppercase tracking-wider shrink-0",
          isJob
            ? "bg-amber-400/20 text-amber-200 border border-amber-300/30"
            : "bg-rose-500/20 text-rose-200 border border-rose-400/30"
        )}
      >
        {isJob && <Briefcase className="w-2.5 h-2.5 shrink-0" />}
        {item.tag}
      </span>

      <span className="font-medium tracking-wide group-hover:underline underline-offset-4">
        {item.title}
      </span>

      {item.meta && (
        <span className="text-[11px] text-rose-300/90 font-semibold">
          • {item.meta}
        </span>
      )}
    </Link>
  );
}

function DesktopSpotlightCard({
  event,
  progress,
  storyNumber,
  totalStories,
}: {
  event: EventItem;
  progress: number;
  storyNumber: number;
  totalStories: number;
}) {
  const isHindi = /[ऀ-ॿ]/.test(event.headline);
  const summary =
    (event as EventItem & { excerpt?: string; summary?: string }).excerpt ||
    (event as EventItem & { excerpt?: string; summary?: string }).summary ||
    "Advancing disciplined training, placement, and community safety across our operations.";

  return (
    <article className="group relative flex-1 min-h-0 rounded-2xl overflow-hidden bg-[#181512] shadow-sm border border-stone-200 transition-all duration-300">
      <Link
        href={`/events/${event.slug}`}
        className="relative block w-full h-full focus:outline-none"
      >
        <Image
          src={event.image}
          alt={event.imageAlt || event.headline}
          fill
          priority
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          sizes="(min-width: 1024px) 56vw, 100vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15"
        />

        {/* <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#800020] text-white text-[10.5px] font-sans font-bold uppercase tracking-[0.15em] shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            FEATURED
          </span>

          <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-xs text-stone-200 text-[10.5px] font-mono tracking-wider">
            {String(storyNumber).padStart(2, "0")} /{" "}
            {String(totalStories).padStart(2, "0")}
          </span>
        </div> */}

        <div className="absolute inset-x-0 bottom-0 z-10 p-5 xl:p-7 flex items-end justify-between gap-4">
          <div className="max-w-2xl min-w-0">
            <h3
              lang={isHindi ? "hi" : "en"}
              className={cn(
                "font-serif font-bold text-white line-clamp-2",
                isHindi
                  ? "text-2xl xl:text-3xl leading-snug"
                  : "text-[26px] xl:text-[34px] 2xl:text-[38px] leading-[1.12] tracking-[-0.015em]"
              )}
            >
              {event.headline}
            </h3>

            <p className="mt-2 text-[13px] xl:text-[14.5px] text-stone-200/90 font-sans leading-relaxed line-clamp-2 max-w-xl">
              {summary}
            </p>

            <div className="mt-3 flex items-center gap-2.5 text-[11px] xl:text-[12px] font-sans font-semibold uppercase tracking-[0.12em] text-stone-200">
              {event.date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-stone-300 shrink-0" />
                  <span>{event.date}</span>
                </span>
              )}
              {event.date && event.kicker && (
                <span className="text-white/35">|</span>
              )}
              {event.kicker && (
                <span className="text-white font-bold tracking-[0.14em]">
                  {event.kicker}
                </span>
              )}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="shrink-0 w-11 h-11 xl:w-12 xl:h-12 rounded-full border border-white/75 bg-black/25 backdrop-blur-xs flex items-center justify-center text-white group-hover:bg-[#800020] group-hover:border-[#800020] transition-all duration-300"
          >
            <ArrowRight className="w-4 h-4 xl:w-5 xl:h-5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </div>
        </div>

        {/* 5-Second Story Timer Line */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-[3px] bg-white/15 z-20"
        >
          <div
            className="h-full bg-[#C81D45] transition-all duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </Link>
    </article>
  );
}

function DesktopWireCard({ event }: { event: EventItem }) {
  const isHindi = /[ऀ-ॿ]/.test(event.headline);

  return (
    <article className="group rounded-xl border border-stone-200/90 hover:border-stone-300 bg-white transition-colors duration-200 shadow-2xs">
      <Link
        href={`/events/${event.slug}`}
        className="flex items-center gap-3.5 xl:gap-4 p-2.5 xl:p-3 focus:outline-none"
      >
        <div className="relative w-[108px] xl:w-[128px] aspect-[16/10] shrink-0 rounded-lg overflow-hidden bg-stone-200">
          <Image
            src={event.image}
            alt={event.imageAlt || event.headline}
            fill
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            sizes="140px"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 text-[10px] font-sans font-bold uppercase tracking-[0.14em] text-[#800020]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#800020] shrink-0" />
            <span className="truncate">{event.kicker || "TRAINING"}</span>
          </div>

          <h4
            lang={isHindi ? "hi" : "en"}
            className={cn(
              "mt-0.5 font-serif font-bold text-[#181512] group-hover:text-[#800020] transition-colors duration-200 line-clamp-2",
              isHindi
                ? "text-[14.5px] xl:text-[15.5px] leading-snug"
                : "text-[15px] xl:text-[16.5px] leading-[1.22]"
            )}
          >
            {event.headline}
          </h4>

          {event.date && (
            <div className="mt-1 flex items-center gap-1.5 text-[10.5px] xl:text-[11px] font-sans font-medium text-stone-500">
              <Calendar className="w-3 h-3 text-stone-400 shrink-0" />
              <span>{event.date}</span>
            </div>
          )}
        </div>

        <div className="shrink-0 pr-1 text-[#800020]">
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </Link>
    </article>
  );
}

function MobileFeaturedCard({ event }: { event: EventItem }) {
  const isHindi = /[ऀ-ॿ]/.test(event.headline);

  return (
    <article className="group">
      <Link
        href={`/events/${event.slug}`}
        className="relative block w-full aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden bg-[#181512] shadow-md active:scale-[0.99] transition-transform duration-200"
      >
        <Image
          src={event.image}
          alt={event.imageAlt || event.headline}
          fill
          priority
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10"
        />

        <div className="absolute top-3.5 left-3.5 z-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#800020] text-white text-[10px] font-sans font-bold uppercase tracking-[0.14em] shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            FEATURED
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 flex items-end justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3
              lang={isHindi ? "hi" : "en"}
              className={cn(
                "font-serif font-bold text-white line-clamp-2",
                isHindi
                  ? "text-lg sm:text-xl leading-snug"
                  : "text-[20px] xs:text-[22px] sm:text-2xl leading-[1.2]"
              )}
            >
              {event.headline}
            </h3>

            <div className="mt-2.5 flex items-center gap-2 text-[11px] font-sans font-medium uppercase tracking-wider text-stone-300">
              {event.date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-stone-300 shrink-0" />
                  <span>{event.date}</span>
                </span>
              )}
              {event.date && event.kicker && (
                <span className="text-stone-500">|</span>
              )}
              {event.kicker && (
                <span className="truncate text-stone-200">{event.kicker}</span>
              )}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/65 bg-black/25 backdrop-blur-xs flex items-center justify-center text-white group-hover:bg-[#800020] group-hover:border-[#800020] transition-colors duration-300"
          >
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </div>
        </div>
      </Link>
    </article>
  );
}

function MobileDispatchRow({ event }: { event: EventItem }) {
  const isHindi = /[ऀ-ॿ]/.test(event.headline);

  return (
    <article className="group py-3 first:pt-2">
      <Link
        href={`/events/${event.slug}`}
        className="flex items-center gap-3.5 sm:gap-4 active:opacity-80 transition-opacity"
      >
        <div className="relative w-[104px] xs:w-[116px] sm:w-[136px] aspect-[16/10] shrink-0 rounded-xl overflow-hidden bg-stone-200 shadow-2xs">
          <Image
            src={event.image}
            alt={event.imageAlt || event.headline}
            fill
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            sizes="140px"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="flex-1 min-w-0">
          <span className="block text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-[0.12em] text-[#800020]">
            {event.kicker || "TRAINING"}
          </span>

          <h4
            lang={isHindi ? "hi" : "en"}
            className={cn(
              "mt-0.5 font-serif font-bold text-[#181512] group-hover:text-[#800020] transition-colors line-clamp-2",
              isHindi
                ? "text-[14px] sm:text-[16px] leading-snug"
                : "text-[15px] xs:text-[16px] sm:text-[18px] leading-[1.24]"
            )}
          >
            {event.headline}
          </h4>

          {event.date && (
            <div className="mt-1.5 flex items-center gap-1.5 text-[11px] font-sans font-medium text-stone-500">
              <Calendar className="w-3.5 h-3.5 text-[#800020]/80 shrink-0" />
              <span>{event.date}</span>
            </div>
          )}
        </div>

        <div className="shrink-0 pl-1 text-[#800020]">
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </Link>
    </article>
  );
}