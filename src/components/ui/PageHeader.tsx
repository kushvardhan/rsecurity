"use client";

import { useState } from "react";
import Image from "next/image";

interface PageHeaderProps {
  breadcrumbs?: Array<{ label: string; href?: string }>;
  title: string;
  subtitle?: string;
  eyebrow?: string;
  backgroundImage?: string;
  backgroundAlt?: string;
  imagePosition?: string;
}

const DEFAULT_PAGE_IMAGES: Record<string, string> = {
  services: "/services/01.png",
  about: "/services/01.png",
  events: "/services/01.png",
  awards: "/services/01.png",
  gallery: "/services/01.png",
  careers: "/services/01.png",
  contact: "/services/01.png",
};

function resolvePageImage(title: string, explicitImage?: string): string {
  if (explicitImage) return explicitImage;

  const normalized = title.toLowerCase();
  const matchedKey = Object.keys(DEFAULT_PAGE_IMAGES).find((key) =>
    normalized.includes(key)
  );

  return matchedKey ? DEFAULT_PAGE_IMAGES[matchedKey] : "/services/01.png";
}

export function PageHeader({
  title,
  subtitle,
  eyebrow,
  backgroundImage,
  backgroundAlt,
  imagePosition = "center 30%",
}: PageHeaderProps) {
  const resolvedSrc = resolvePageImage(title, backgroundImage);
  const [imgSrc, setImgSrc] = useState(resolvedSrc);

  return (
    <header className="relative isolate flex min-h-[280px] sm:min-h-[340px] md:min-h-[400px] lg:min-h-[440px] w-full items-end overflow-hidden bg-[var(--color-maroon-950)] text-white pt-28 pb-12 sm:pt-32 sm:pb-14 md:pt-36 md:pb-16 lg:pt-40 lg:pb-20">
      {/* Contextual Background Image */}
      <Image
        src={imgSrc}
        alt={backgroundAlt || `${title} banner`}
        fill
        priority
        sizes="100vw"
        style={{ objectPosition: imagePosition }}
        onError={() => {
          if (imgSrc !== "/services/01.png") {
            setImgSrc("/services/01.png");
          }
        }}
        className="object-cover scale-[1.02] opacity-65 brightness-95 contrast-105 select-none pointer-events-none"
      />

      {/* Directional Maroon Gradient — Keeps text crisp on the left, reveals image on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--color-maroon-950)]/95 via-[var(--color-maroon-950)]/72 to-[var(--color-maroon-950)]/25"
      />

      {/* Top navbar legibility & bottom edge anchor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-maroon-950)]/90 via-transparent to-[var(--color-maroon-950)]/65"
      />

      {/* Subtle Architectural Accent Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-transparent via-rose-300/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-white/20 via-white/10 to-transparent"
      />

      {/* Header Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-[clamp(16px,4vw,48px)]">
        <div className="max-w-3xl">
          {eyebrow && (
            <div className="mb-3 sm:mb-4 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-px w-6 sm:w-8 bg-rose-300/80"
              />
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-rose-200">
                {eyebrow}
              </span>
            </div>
          )}

          <h1 className="font-serif text-[32px] sm:text-[42px] md:text-[52px] lg:text-[62px] font-normal leading-[1.06] tracking-[-0.025em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-3.5 sm:mt-4 md:mt-5 max-w-2xl text-sm sm:text-base md:text-[17px] lg:text-lg leading-relaxed text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </header>
  );
}