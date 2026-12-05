// components/CertificateSpotlight.tsx
import type { CredentialRecord } from "@/src/data/AffiliationsIndex";
import React, { useRef, useState } from "react";
import {
  MEMBERSHIPS,
  MEMBERSHIP_LOGOS,
  type Membership,
  type MembershipLogo,
} from "@/src/data/membership";

interface CertificateSpotlightProps {
  items?: readonly Membership[];
  logos?: readonly MembershipLogo[];
  onInspect?: (item: Membership) => void;
}

export const CertificateSpotlight: React.FC<CertificateSpotlightProps> = ({
  items = MEMBERSHIPS,
  logos = MEMBERSHIP_LOGOS,
  onInspect,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartXRef = useRef<number | null>(null);
  const hasMovedRef = useRef(false);

  if (!items.length) return null;

  const total = items.length;
  const activeItem = items[activeIndex];

  const goToIndex = (nextIdx: number) => {
    const normalized = ((nextIdx % total) + total) % total;
    setActiveIndex(normalized);
    setDragOffsetX(0);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
    hasMovedRef.current = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > 6) {
      hasMovedRef.current = true;
    }
    // Slight resistance at edges of drag so it feels tactile and smooth
    setDragOffsetX(deltaX * 0.85);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const threshold = 52;
    if (dragOffsetX < -threshold) {
      goToIndex(activeIndex + 1);
    } else if (dragOffsetX > threshold) {
      goToIndex(activeIndex - 1);
    } else {
      setDragOffsetX(0);
      if (!hasMovedRef.current) {
        onInspect?.(activeItem);
      }
    }

    dragStartXRef.current = null;
    setIsDragging(false);
    hasMovedRef.current = false;
  };

  const getCardStyle = (index: number): React.CSSProperties => {
    const rel = (index - activeIndex + total) % total;
    const dragInfluence = index === activeIndex ? dragOffsetX : dragOffsetX * 0.25;
    const dragTilt = dragInfluence * 0.03;

    if (rel === 0) {
      return {
        transform: `translate3d(${dragInfluence}px, 0px, 0px) rotate(${-1 + dragTilt}deg)`,
        opacity: 1,
        zIndex: 30,
        transition: isDragging
          ? "none"
          : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease",
      };
    }

    if (rel === 1) {
      return {
        transform: `translate3d(${14 + dragInfluence * 0.35}px, 10px, 0px) rotate(1.6deg)`,
        opacity: 0.88,
        zIndex: 20,
        transition: isDragging
          ? "none"
          : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease",
      };
    }

    if (rel === 2) {
      return {
        transform: `translate3d(${26 + dragInfluence * 0.2}px, 20px, 0px) rotate(3.2deg)`,
        opacity: 0.65,
        zIndex: 10,
        transition: isDragging
          ? "none"
          : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease",
      };
    }

    return {
      transform: "translate3d(32px, 24px, 0px) rotate(4deg)",
      opacity: 0,
      zIndex: 1,
      pointerEvents: "none",
      transition: "transform 350ms ease, opacity 250ms ease",
    };
  };

  return (
    <aside
      aria-labelledby="credentials-deck-heading"
      className="flex w-full flex-col gap-6"
    >
      {/* Airy Section Header */}
      <div className="flex items-end justify-between border-b border-[#5C111E]/15 pb-3">
        <div>
          <p
            id="credentials-deck-heading"
            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C111E]"
          >
            Certificates, Awards &amp; Memberships
          </p>
          <p className="mt-1 text-xs text-[#685458]">
            Drag smoothly or tap to view full document
          </p>
        </div>

        <span className="font-mono text-xs font-medium text-[#5C111E]">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Smooth Draggable Deck (Compact Height on Mobile) */}
      <div className="relative mx-auto w-full max-w-md pr-4 sm:max-w-lg sm:pr-6">
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="region"
          aria-roledescription="carousel"
          aria-label="Credentials slider"
          className="relative h-[230px] w-full cursor-grab select-none touch-none active:cursor-grabbing sm:h-[290px]"
        >
          {items.map((item, idx) => (
            <div
              key={item.id}
              style={getCardStyle(idx)}
              className="absolute inset-0 overflow-hidden rounded-2xl border border-[#5C111E]/20 bg-white shadow-[0_16px_36px_-18px_rgba(92,17,30,0.25)]"
            >
              <div className="flex h-full flex-col justify-between p-3.5 sm:p-5">
                {/* Pill + Type */}
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#5C111E] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                    {item.type}
                  </span>
                  <span className="text-[11px] font-medium text-[#7A6065]">
                    {item.width}x{item.height}
                  </span>
                </div>

                {/* Framed Certificate Preview */}
                <div className="my-2 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-[#FAF7F2] p-2">
                  <img
                    src={item.image}
                    alt={item.name}
                    draggable={false}
                    className="max-h-full w-auto max-w-full rounded-md object-contain"
                  />
                </div>

                {/* Title & Inspect Trigger */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <h3 className="truncate font-serif text-base font-semibold text-[#241417] sm:text-lg">
                    {item.name}
                  </h3>

                  {onInspect && idx === activeIndex && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspect(item);
                      }}
                      className="shrink-0 rounded-full border border-[#5C111E]/25 bg-[#FAF7F2] px-3 py-1 text-[11px] font-semibold text-[#5C111E] transition-colors hover:bg-[#5C111E] hover:text-white"
                    >
                      Inspect
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Minimal Navigation Bar: Prev / Dots / Next */}
      <div className="flex items-center justify-between gap-4 pt-1">
        <button
          type="button"
          onClick={() => goToIndex(activeIndex - 1)}
          aria-label="Previous credential"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#5C111E]/25 bg-white text-sm font-semibold text-[#5C111E] transition-colors hover:bg-[#5C111E] hover:text-white"
        >
          &lt;-
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Credential slides">
          {items.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Show ${item.name}`}
                onClick={() => goToIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isCurrent
                    ? "w-6 bg-[#5C111E]"
                    : "w-2 bg-[#5C111E]/25 hover:bg-[#5C111E]/50"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => goToIndex(activeIndex + 1)}
          aria-label="Next credential"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#5C111E]/25 bg-white text-sm font-semibold text-[#5C111E] transition-colors hover:bg-[#5C111E] hover:text-white"
        >
          -&gt;
        </button>
      </div>

      {/* Compact Horizontal Strip for MEMBERSHIP_LOGOS */}
      <div className="border-t border-[#5C111E]/12 pt-4">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A5D63]">
          Recognised Industry Bodies
        </p>

        <div className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {logos.map((logo) => (
            <div
              key={logo.id}
              className="flex shrink-0 items-center gap-2.5 rounded-full border border-[#5C111E]/15 bg-white px-3.5 py-1.5"
            >
              <img
                src={logo.image}
                alt={logo.caption}
                className="h-5 w-5 object-contain"
              />
              <span className="text-[11px] font-semibold tracking-wide text-[#241417]">
                {logo.caption}
              </span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};