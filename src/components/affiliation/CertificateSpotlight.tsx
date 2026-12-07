"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  animate,
  PanInfo,
} from "framer-motion";
import type { Membership, MembershipLogoItem } from "@/src/data/membership";

interface CredentialsShowcaseProps {
  items: readonly Membership[];
  logos?: readonly MembershipLogoItem[];
  onInspect?: (item: Membership) => void;
}

export default function CredentialsShowcase({
  items,
  onInspect,
}: CredentialsShowcaseProps) {
  const total = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isCompactScreen, setIsCompactScreen] = useState(false);

  const virtualIndex = useMotionValue(0);
  const [renderPos, setRenderPos] = useState(0);
  const dragStartPos = useRef(0);

  useEffect(() => {
    const updateViewport = () => {
      setIsCompactScreen(window.innerWidth < 640);
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    if (total === 0) return;
    const unsubscribe = virtualIndex.on("change", (latest) => {
      setRenderPos(latest);
      const normalized = ((Math.round(latest) % total) + total) % total;
      setActiveIndex((prev) => (prev !== normalized ? normalized : prev));
    });
    return () => unsubscribe();
  }, [virtualIndex, total]);

  const snapToNearest = useCallback(
    (targetPos: number) => {
      animate(virtualIndex, targetPos, {
        type: "spring",
        stiffness: 255,
        damping: 30,
        mass: 0.85,
      });
    },
    [virtualIndex]
  );

  const stepSlide = useCallback(
    (direction: -1 | 1) => {
      const next = Math.round(virtualIndex.get()) + direction;
      snapToNearest(next);
    },
    [virtualIndex, snapToNearest]
  );

  const handlePanStart = () => {
    setIsDragging(true);
    virtualIndex.stop();
    dragStartPos.current = virtualIndex.get();
  };

  const handlePan = (_: PointerEvent, info: PanInfo) => {
    const divisor = isCompactScreen ? 185 : 260;
    const delta = -info.offset.x / divisor;
    virtualIndex.set(dragStartPos.current + delta);
  };

  const handlePanEnd = (_: PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    const current = virtualIndex.get();
    const velocityBoost = -info.velocity.x / 1150;
    snapToNearest(Math.round(current + velocityBoost));
  };

  if (!items || items.length === 0) return null;

  const activeItem = items[activeIndex] ?? items[0];

  return (
    <div className="relative w-full">
      {/* Small screen: Stage UP (order-1), Details DOWN (order-2)
          Desktop: Details LEFT (lg:col-span-4), Stage RIGHT (lg:col-span-8) */}
      <div className="flex flex-col gap-5 sm:gap-7 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
        {/* =========================================================
            LEFT / MOBILE-BOTTOM: ESSENTIAL CREDENTIAL DETAILS ONLY
        ========================================================== */}
        <div className="order-2 lg:order-1 lg:col-span-4 flex flex-col justify-center lg:pl-2">
          <div className="border-l-2 border-[#5C111E] pl-4 sm:pl-6">
            <div className="min-h-[125px] sm:min-h-[175px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  <p className="text-xs font-medium text-[#6A5559]">
                    {activeItem.type} · {activeItem.issuer}
                  </p>

                  <h2 className="mt-1.5 font-serif text-2xl font-semibold leading-[1.14] text-[#241417] sm:text-3xl xl:text-[2.3rem]">
                    {activeItem.name}
                  </h2>

                  <p className="mt-2.5 text-sm leading-[1.6] text-[#4E3C40] sm:mt-4 sm:text-[15px] sm:leading-[1.7]">
                    {activeItem.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {onInspect && (
              <div className="mt-3.5 sm:mt-6">
                <button
                  type="button"
                  onClick={() => onInspect(activeItem)}
                  className="border-b border-[#241417] pb-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#241417] transition-colors hover:border-[#5C111E] hover:text-[#5C111E] sm:text-xs"
                >
                  Inspect Certificate
                </button>
              </div>
            )}
          </div>
        </div>

        {/* =========================================================
            RIGHT / MOBILE-TOP: LAYERED INFINITE DRAG STAGE
        ========================================================== */}
        <div className="order-1 lg:order-2 lg:col-span-8 relative flex flex-col items-center justify-center lg:pl-8 xl:pl-12">
          {/* Desktop-only Low-Opacity Background Logo (hidden on small screens) */}
          {/* <img
            src="/logos/rsshortlogoBGTRANSPARENT.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none hidden lg:block absolute right-4 top-[28%] -translate-y-1/2 w-[390px] h-auto object-contain opacity-[0.14] select-none"
          /> */}

          {/* Infinite Drag Track */}
          <motion.div
            onPanStart={handlePanStart}
            onPan={handlePan}
            onPanEnd={handlePanEnd}
            className={`relative z-10 flex h-[275px] w-full items-center justify-center overflow-x-clip touch-pan-y select-none sm:h-[360px] lg:h-[445px] ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
            style={{ perspective: "1400px" }}
          >
            {items.map((item, idx) => {
              let delta = (idx - renderPos) % total;
              if (delta > total / 2) delta -= total;
              if (delta < -total / 2) delta += total;

              if (Math.abs(delta) > 2.2) return null;

              const absDelta = Math.abs(delta);
              const spreadX = isCompactScreen ? 90 : 215;
              const depthZ = isCompactScreen ? -absDelta * 145 : -absDelta * 125;
              const scaleFloor = isCompactScreen ? 0.6 : 0.7;
              const translateX = delta * spreadX;
              const translateZ = depthZ;
              const scale = Math.max(scaleFloor, 1 - absDelta * 0.22);
              const rotateY = delta * (isCompactScreen ? -11 : -8);
              const opacity = Math.max(
                0,
                1 - Math.max(0, absDelta - 1.15) * 1.45
              );
              const zIndex = Math.round(40 - absDelta * 10);
              const isLandscape = item.width > item.height;

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    if (!isDragging && Math.abs(delta) > 0.12) {
                      snapToNearest(Math.round(renderPos + delta));
                    } else if (!isDragging && absDelta <= 0.12 && onInspect) {
                      onInspect(item);
                    }
                  }}
                  style={{
                    transform: `translate3d(${translateX}px, ${
                      absDelta * -4
                    }px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                    transformStyle: "preserve-3d",
                  }}
                  className="absolute flex items-center justify-center will-change-transform"
                >
                  <div
                    className={`relative bg-gradient-to-br from-[#F4F1EC] via-[#DDD5CA] to-[#C2B8AA] p-[5px] sm:p-[8px] shadow-[0_22px_45px_-14px_rgba(36,20,23,0.3)] ${
                      isLandscape
                        ? "w-[255px] sm:w-[345px] lg:w-[420px]"
                        : "w-[190px] sm:w-[250px] lg:w-[305px]"
                    }`}
                  >
                    <div className="bg-white p-1 sm:p-1.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        draggable={false}
                        className="block h-auto w-full object-contain pointer-events-none"
                      />
                    </div>

                    <div
                      aria-hidden="true"
                      style={{ opacity: Math.min(0.28, absDelta * 0.22) }}
                      className="pointer-events-none absolute inset-0 bg-[#241417]"
                    />
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* Plinth */}
          {/* <div
            aria-hidden="true"
            className="relative z-10 -mt-1.5 h-3 w-[92%] max-w-[660px] rounded-full bg-gradient-to-b from-white via-[#EFE9E2] to-[#D8CFC5] shadow-[0_10px_22px_rgba(36,20,23,0.14)] sm:-mt-3 sm:h-4"
          /> */}

          {/* Step Controls */}
          <div className="relative z-10 mt-3 flex items-center gap-4 text-xs text-[#6A5559] sm:mt-5 sm:gap-5">
            <button
              type="button"
              onClick={() => stepSlide(-1)}
              aria-label="Previous certificate"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#241417]/20 bg-white/80 text-[#241417] transition-colors hover:border-[#5C111E] hover:bg-[#5C111E] hover:text-white"
            >
              ←
            </button>

            <span className="font-mono text-[11px] tracking-widest text-[#5C111E]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => stepSlide(1)}
              aria-label="Next certificate"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#241417]/20 bg-white/80 text-[#241417] transition-colors hover:border-[#5C111E] hover:bg-[#5C111E] hover:text-white"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}