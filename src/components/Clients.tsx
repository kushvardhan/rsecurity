"use client";

import { useState } from "react";
import Image from "next/image";
import * as icons from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { CLIENTS, CLIENTS_HEADING, ClientData } from "@/src/data/clients";
import { DragMarquee } from "@/src/components/ui/DragMarquee";
import { cn } from "@/src/lib/cn";

const mid = Math.ceil(CLIENTS.length / 2);
const ROW_1 = CLIENTS.slice(0, mid);
const ROW_2 = CLIENTS.slice(mid);

export function Clients() {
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
            {ROW_1.map((client, i) => (
              <ClientTile key={`row1-${client.slug}-${i}`} client={client} />
            ))}
          </DragMarquee>
        </div>

        {/* Row 2 */}
        <div className="w-full bg-white relative">
          <DragMarquee speed={36} direction="right" className="w-full">
            {ROW_2.map((client, i) => (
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