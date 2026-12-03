"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import * as icons from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { CLIENTS, CLIENTS_HEADING, ClientData } from "@/src/data/clients";
import { DragMarquee } from "@/src/components/ui/DragMarquee";
import { cn } from "@/src/lib/cn";

/**
 * Builds an ordered list of length `targetCount` from `source` such that:
 * 1) Adjacent items in the same row are never identical (even on ultra-wide screens).
 * 2) Items at the same index never collide with `avoidAtIndex` (the other row).
 */
function buildNonCollidingRow(
  source: ClientData[],
  targetCount: number,
  avoidAtIndex?: ClientData[]
): ClientData[] {
  if (source.length === 0) return [];
  if (source.length === 1) return Array.from({ length: targetCount }, () => source[0]);

  const result: ClientData[] = [];
  let cursor = 0;

  for (let i = 0; i < targetCount; i++) {
    const prevItem = i > 0 ? result[i - 1] : undefined;
    const forbiddenVertical = avoidAtIndex ? avoidAtIndex[i % avoidAtIndex.length] : undefined;

    let picked: ClientData | null = null;
    for (let attempt = 0; attempt < source.length; attempt++) {
      const candidate = source[(cursor + attempt) % source.length];
      const sameAsPrev = prevItem && candidate.slug === prevItem.slug;
      const sameVertical = forbiddenVertical && candidate.slug === forbiddenVertical.slug;

      if (!sameAsPrev && !sameVertical) {
        picked = candidate;
        cursor = (cursor + attempt + 1) % source.length;
        break;
      }
    }

    // Fallback if all candidates match vertical constraint (e.g., very small client list)
    if (!picked) {
      for (let attempt = 0; attempt < source.length; attempt++) {
        const candidate = source[(cursor + attempt) % source.length];
        if (!prevItem || candidate.slug !== prevItem.slug) {
          picked = candidate;
          cursor = (cursor + attempt + 1) % source.length;
          break;
        }
      }
    }

    result.push(picked || source[i % source.length]);
  }

  // Ensure wrap-around boundary (last vs first) doesn't repeat either
  if (result.length > 1 && result[0].slug === result[result.length - 1].slug) {
    const swapIdx = result.length - 2;
    if (swapIdx >= 0 && result[swapIdx].slug !== result[0].slug) {
      const temp = result[result.length - 1];
      result[result.length - 1] = result[swapIdx];
      result[swapIdx] = temp;
    }
  }

  return result;
}

export function Clients() {
  // Enough items so even a 4K/5K screen has a wide unique cycle before looping
  const [minItemsPerSet, setMinItemsPerSet] = useState<number>(
    Math.max(CLIENTS.length, 14)
  );

  useEffect(() => {
    const computeItemCount = () => {
      const vw = window.innerWidth;
      const estimatedTileWidth = vw < 640 ? 124 : vw < 768 ? 180 : vw < 1024 ? 220 : 250;
      // Cover at least 2.2x viewport width with unique items before looping
      const neededForWidth = Math.ceil((vw * 2.2) / estimatedTileWidth);
      setMinItemsPerSet(Math.max(CLIENTS.length, neededForWidth, 12));
    };

    computeItemCount();
    window.addEventListener("resize", computeItemCount, { passive: true });
    return () => window.removeEventListener("resize", computeItemCount);
  }, []);

  const { row1, row2 } = useMemo(() => {
    const base1 = buildNonCollidingRow(CLIENTS, minItemsPerSet);
    const reversedSource = [...CLIENTS].reverse();
    const base2 = buildNonCollidingRow(reversedSource, minItemsPerSet, base1);
    return { row1: base1, row2: base2 };
  }, [minItemsPerSet]);

  return (
    <section
      id="clients"
      data-tone="light"
      className="relative isolate w-full overflow-hidden bg-white flex flex-col justify-center border-y border-grey-100 py-10 sm:py-14 md:py-20"
    >
      {/* Header */}
      <div className="mx-auto w-full max-w-[1240px] text-center mb-6 sm:mb-9 md:mb-12 px-4 sm:px-6">
        <p className="text-[10px] sm:text-xs font-sans font-semibold uppercase tracking-[0.22em] text-maroon-900/70 mb-1.5 sm:mb-2.5">
          Our Track Record
        </p>
        <h2 className="flex flex-row items-baseline justify-center gap-x-2 sm:gap-x-3 md:gap-x-4 flex-wrap leading-[1.1]">
          <span
            className="font-display italic uppercase text-maroon-900"
            style={{
              fontSize: "clamp(1.6rem, 5vw, 4.25rem)",
              letterSpacing: "0.02em",
              fontWeight: 700,
            }}
          >
            {CLIENTS_HEADING.part1}
          </span>
          <span
            className="font-sans font-semibold text-text-dark tracking-tight"
            style={{
              fontSize: "clamp(1.5rem, 4.6vw, 4rem)",
            }}
          >
            {CLIENTS_HEADING.part2}
          </span>
        </h2>
      </div>

      {/* Edge-to-Edge Marquee with Cloud Fade Mask */}
      <div
        className={cn(
          "relative w-full flex flex-col border-y border-grey-100 bg-grey-100 gap-px select-none",
          "[mask-image:linear-gradient(to_right,transparent_0%,black_3%,black_97%,transparent_100%)]",
          "sm:[mask-image:linear-gradient(to_right,transparent_0%,black_9%,black_91%,transparent_100%)]",
          "lg:[mask-image:linear-gradient(to_right,transparent_0%,black_14%,black_86%,transparent_100%)]"
        )}
      >
        {/* Row 1 */}
        <div className="w-full bg-white relative">
          <DragMarquee speed={36} direction="left" className="w-full">
            {row1.map((client, i) => (
              <ClientTile key={`row1-${client.slug}-${i}`} client={client} />
            ))}
          </DragMarquee>
        </div>

        {/* Row 2 */}
        <div className="w-full bg-white relative">
          <DragMarquee speed={30} direction="right" className="w-full">
            {row2.map((client, i) => (
              <ClientTile key={`row2-${client.slug}-${i}`} client={client} />
            ))}
          </DragMarquee>
        </div>
      </div>
    </section>
  );
}

function ClientTile({ client }: { client: ClientData }) {
  const [imageError, setImageError] = useState(false);

  let iconWrapper: SimpleIcon | null = null;
  if (client.placeholder) {
    const iconKey =
      "si" + client.slug.charAt(0).toUpperCase() + client.slug.slice(1);
    iconWrapper =
      (icons as unknown as Record<string, SimpleIcon>)[iconKey] || null;
  }

  return (
    <div
      className={cn(
        "group shrink-0 flex items-center justify-center bg-white border-r border-grey-100",
        // Compact on small screens, generous on larger screens
        "w-[124px] h-[70px] px-2.5 py-2",
        "sm:w-[180px] sm:h-[104px] sm:px-5 sm:py-3.5",
        "md:w-[220px] md:h-[124px] md:px-6 md:py-4",
        "lg:w-[250px] lg:h-[140px] lg:px-7 lg:py-5"
      )}
    >
      <div className="relative w-[84%] h-[80%] sm:w-full sm:h-full flex items-center justify-center transition-transform duration-300 ease-out will-change-transform group-hover:scale-105">
        {client.logoUrl && !imageError ? (
          <Image
            src={client.logoUrl}
            alt={client.name}
            fill
            draggable={false}
            className="object-contain pointer-events-none select-none"
            sizes="(max-width: 640px) 110px, (max-width: 1024px) 220px, 250px"
            onError={() => setImageError(true)}
          />
        ) : iconWrapper ? (
          <svg
            viewBox="0 0 24 24"
            fill={`#${iconWrapper.hex}`}
            className="w-[75%] h-[75%] object-contain pointer-events-none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={client.name}
          >
            <title>{iconWrapper.title}</title>
            <path d={iconWrapper.path} />
          </svg>
        ) : (
          <span className="text-xs sm:text-sm md:text-base font-sans font-bold text-maroon-900 text-center leading-tight px-1">
            {client.name}
          </span>
        )}
      </div>
    </div>
  );
}