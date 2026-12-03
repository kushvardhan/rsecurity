import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  subtitle?: string;
}

export function PageHeader({ breadcrumbs, title, subtitle }: PageHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden bg-[var(--color-maroon-950)] text-white pt-24 pb-11 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16 border-b border-white/10">
      {/* Subtle maroon radial lighting & fine top hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_75%_60%_at_80%_15%,rgba(255,255,255,0.08),transparent_65%),radial-gradient(circle_at_15%_90%,rgba(0,0,0,0.38),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      <div className="mx-auto w-full max-w-[1240px] px-[clamp(16px,4vw,48px)]">
        {/* Breadcrumb */}
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 sm:mb-7">
            <ol className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-xs sm:text-[13px] text-white/75 backdrop-blur-sm">
              <li>
                <Link
                  href="/"
                  className="group inline-flex items-center gap-1.5 font-medium text-white/80 hover:text-white transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-white/60 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-white" />
                  <span>Home</span>
                </Link>
              </li>

              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;

                return (
                  <li
                    key={`${crumb.label}-${idx}`}
                    className="inline-flex items-center gap-1.5 sm:gap-2"
                  >
                    <span className="text-white/30 select-none" aria-hidden="true">
                      /
                    </span>

                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="text-white/75 hover:text-white underline-offset-4 hover:underline transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current="page"
                        className="font-medium text-white"
                      >
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {/* Title & Subtitle */}
        <div className="max-w-3xl">
          <h1 className="font-serif text-[28px] sm:text-4xl md:text-5xl lg:text-[54px] font-normal leading-[1.1] tracking-[-0.025em] text-white">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-3 sm:mt-4 max-w-2xl text-sm sm:text-base md:text-[17px] leading-relaxed text-white/80">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </header>
  );
}