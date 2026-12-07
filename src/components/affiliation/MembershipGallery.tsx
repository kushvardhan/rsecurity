"use client";

import React from "react";
import type { MembershipLogoData } from "@/src/data/membership";

interface MembershipGalleryProps {
  logos: readonly MembershipLogoData[];
}

export function MembershipGallery({ logos }: MembershipGalleryProps) {
  if (!logos || logos.length === 0) return null;

  const upperTier = logos.slice(0, 4);
  const lowerTier = logos.slice(4);

  const renderEmblem = (logo: MembershipLogoData, index: number) => (
    <div
      key={logo.id}
      className="flex flex-col items-center justify-center text-center"
    >
      <div className="relative flex h-24 w-full items-center justify-center sm:h-28 lg:h-32">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-serif text-4xl font-semibold text-[#241417]/[0.045] sm:text-5xl"
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <img
          src={logo.image}
          alt={logo.caption}
          draggable={false}
          className="absolute max-h-[72%] max-w-[115px] sm:max-h-[76%] sm:max-w-[140px] lg:max-w-[160px] w-auto object-contain select-none"
        />
      </div>

      <div className="mt-2 flex items-center gap-2">
        <span className="h-[1px] w-3 bg-[#5C111E]/35" />
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#241417]">
          {logo.caption}
        </span>
        <span className="h-[1px] w-3 bg-[#5C111E]/35" />
      </div>
    </div>
  );

  return (
    <section
      aria-label="Affiliated Bodies & Memberships"
      className="relative w-full bg-white py-12 sm:py-16 lg:py-20"
    >
      {/* Desktop-only subtle background logo (hidden on small screens) */}
      <img
        src="/logos/rsshortlogoBGTRANSPARENT.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 w-[360px] h-auto object-contain opacity-[0.07] select-none"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        {/* Centered Editorial Title */}
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5C111E]">
            Memberships &amp; Affiliations
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#241417] sm:text-3xl lg:text-[2.35rem]">
            Institutional Standing
          </h2>
        </div>

        {/* Small Screen: All 7 emblems in a balanced 2-column gallery with last item centered */}
        <div className="mt-9 grid grid-cols-2 gap-x-5 gap-y-8 sm:hidden">
          {logos.map((logo, idx) => {
            const isLastOdd =
              idx === logos.length - 1 && logos.length % 2 !== 0;
            return (
              <div
                key={logo.id}
                className={isLastOdd ? "col-span-2 flex justify-center" : ""}
              >
                <div className={isLastOdd ? "w-1/2" : "w-full"}>
                  {renderEmblem(logo, idx)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tablet & Desktop: All 7 emblems in an interlocking 4 + 3 gallery composition */}
        <div className="mt-12 hidden sm:flex sm:flex-col sm:items-center sm:gap-10 lg:mt-14 lg:gap-12">
          <div className="grid w-full max-w-5xl grid-cols-4 items-center gap-6 lg:gap-10">
            {upperTier.map((logo, idx) => renderEmblem(logo, idx))}
          </div>

          {lowerTier.length > 0 && (
            <div className="grid w-full max-w-3xl grid-cols-3 items-center gap-8 lg:gap-12">
              {lowerTier.map((logo, idx) =>
                renderEmblem(logo, idx + upperTier.length)
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}