
"use client";

import React from "react";
import type { PartnerItem } from "@/src/data/AffiliationsIndex";

interface StrategicPartnersBandProps {
  partners: PartnerItem[];
  selectedPartnerId?: string | null;
  onSelectPartner?: (partner: PartnerItem) => void;
}

const StrategicPartnersBand: React.FC<StrategicPartnersBandProps> = ({
  partners,
  selectedPartnerId,
  onSelectPartner,
}) => {
  return (
    <section
      aria-labelledby="strategic-partners-heading"
      className="relative overflow-hidden bg-[#F7F5F2] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-7 lg:px-12">

        {/* Architectural Feature Panel */}
        <div className="relative isolate overflow-hidden rounded-[22px] bg-[#390914] text-white sm:rounded-[28px]">

          {/* Background Image */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('/images/strategic-partners-architecture.jpg')",
            }}
          />

          {/* Maroon Image Treatment */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10"
            style={{
              background:
                "linear-gradient(105deg, rgba(54,5,17,.96) 0%, rgba(75,9,27,.88) 48%, rgba(54,5,17,.55) 100%)",
            }}
          />

          {/* Glass Surface */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,.12), transparent 45%, rgba(255,255,255,.04))",
              backdropFilter: "blur(1px)",
            }}
          />

          {/* Fine Architectural Lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(120deg, transparent 48%, rgba(255,255,255,.2) 48.15%, transparent 48.3%), linear-gradient(155deg, transparent 65%, rgba(255,255,255,.16) 65.15%, transparent 65.3%)",
            }}
          />

          <div className="relative grid min-h-[250px] grid-cols-1 items-center gap-8 px-6 py-9 sm:px-10 sm:py-11 lg:min-h-[300px] lg:grid-cols-[.9fr_1.1fr] lg:gap-14 lg:px-16">

            {/* Introduction */}
            <div className="max-w-[460px]">
              <div className="mb-5 flex items-center gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[.25em] text-[#F1C8D0]">
                  Institutional Network
                </span>
                <span className="h-px w-12 bg-white/40" />
                <span className="font-mono text-[10px] text-white/55">
                  02
                </span>
              </div>

              <h2
                id="strategic-partners-heading"
                className="max-w-[440px] font-serif text-[36px] font-medium leading-[1.06] tracking-[-.045em] text-white sm:text-[46px] lg:text-[54px]"
              >
                Stronger
                <br />
                <span className="italic text-[#EBC4CC]">
                  Together.
                </span>
              </h2>

              <p className="mt-5 max-w-[350px] text-[13px] leading-[1.85] text-white/75 sm:text-sm">
                Working alongside institutional partners and skill
                development organisations to build a capable workforce.
              </p>
            </div>

            {/* Glass Information Surface */}
            <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/[0.09] p-5 shadow-[0_20px_80px_rgba(0,0,0,.16)] backdrop-blur-xl sm:p-7 lg:p-8">

              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

              <div className="flex items-center justify-between gap-4">
                <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#F0CAD1]">
                  Our Collaborations
                </p>

                <span className="font-mono text-[11px] text-white/65">
                  {String(partners.length).padStart(2, "0")} Partners
                </span>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-7 sm:gap-x-8">
                {partners.slice(0, 4).map((partner) => (
                  <div key={partner.id} className="min-w-0">
                    <p className="font-serif text-[25px] leading-none tracking-[-.035em] text-white sm:text-[30px]">
                      {partner.code}
                    </p>
                    <p className="mt-2 text-[10px] leading-relaxed text-white/65 sm:text-xs">
                      {partner.role}
                    </p>
                  </div>
                ))}
              </div>

              {partners.length > 4 && (
                <p className="mt-7 border-t border-white/15 pt-4 text-[10px] uppercase tracking-[.16em] text-white/60">
                  And {partners.length - 4} more institutional collaborations
                </p>
              )}
            </div>
          </div>

          {/* Bottom Glass Edge */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/30" />
        </div>

        {/* Partner Gallery */}
        <div className="mt-14 sm:mt-16 lg:mt-20">

          {/* Gallery Heading */}
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#DCD6D2] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.22em] text-[#7D2639]">
                The organisations behind our progress
              </p>

              <h3 className="font-serif text-[29px] font-medium tracking-[-.035em] text-[#21191B] sm:text-[36px]">
                Our strategic partners
              </h3>
            </div>

            <p className="max-w-[300px] text-xs leading-[1.8] text-[#777071] sm:text-right">
              A network of institutions supporting skill development,
              industry collaboration and workforce advancement.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 gap-x-0 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((partner, index) => {
              const isSelected = selectedPartnerId === partner.id;

              return (
                <button
                  key={partner.id}
                  type="button"
                  disabled={!onSelectPartner}
                  aria-pressed={isSelected}
                  onClick={() => onSelectPartner?.(partner)}
                  className={`group relative flex min-h-[205px] flex-col justify-between overflow-hidden border-b border-[#DDD7D3] p-5 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7D2639] sm:p-6 lg:border-r lg:border-[#DDD7D3] lg:even:border-r-0 xl:min-h-[225px] ${
                    isSelected
                      ? "bg-[#EDE1E3]"
                      : "bg-transparent hover:bg-white/80"
                  }`}
                >
                  {/* Index */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-widest text-[#A49A98]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`text-lg transition-transform duration-300 ${
                        isSelected
                          ? "translate-x-1 text-[#7D2639]"
                          : "text-[#A79B99] group-hover:translate-x-1 group-hover:text-[#7D2639]"
                      }`}
                    >
                      ↗
                    </span>
                  </div>

                  {/* Partner Identity */}
                  <div className="mt-8">
                    <p className="font-serif text-[32px] font-medium leading-none tracking-[-.045em] text-[#4D0D18] transition-colors duration-300 group-hover:text-[#8A263B] sm:text-[36px]">
                      {partner.code}
                    </p>

                    <p className="mt-3 max-w-[240px] text-[11px] leading-relaxed text-[#686062] sm:text-xs">
                      {partner.name}
                    </p>
                  </div>

                  {/* Bottom Information */}
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#DDD7D3] pt-3">
                    <span className="text-[9px] font-medium uppercase tracking-[.13em] text-[#8D7F80]">
                      {partner.role}
                    </span>

                    {isSelected && (
                      <span className="text-[9px] font-semibold uppercase tracking-wider text-[#7D2639]">
                        Selected
                      </span>
                    )}
                  </div>

                  {/* Selected Accent */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#7D2639] transition-all duration-300 ${
                      isSelected ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Footer Note */}
          <div className="mt-6 flex flex-col justify-between gap-2 text-[10px] text-[#8B8281] sm:flex-row sm:items-center">
            <span>Institutional relationships &amp; affiliations</span>
            <span className="font-mono tracking-wider">
              R SECURITY / PARTNERSHIPS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StrategicPartnersBand;
