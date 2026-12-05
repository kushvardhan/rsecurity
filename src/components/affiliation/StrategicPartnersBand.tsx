// components/StrategicPartnersBand.tsx
import type { PartnerItem } from "@/src/data/AffiliationsIndex";
import React from "react";

interface StrategicPartnersBandProps {
  partners: PartnerItem[];
  selectedPartnerId?: string | null;
  onSelectPartner?: (partner: PartnerItem) => void;
}

export const StrategicPartnersBand: React.FC<StrategicPartnersBandProps> = ({
  partners,
  selectedPartnerId,
  onSelectPartner,
}) => {
  return (
    <section
      aria-labelledby="strategic-partners-heading"
      className="relative w-full bg-gradient-to-br from-[#4D0D18] via-[#3D0912] to-[#29050B] text-white"
    >
      {/* Top Architectural Section Tab */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2.5 rounded-b-xl bg-[#FAF7F2] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4D0D18] shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4D0D18]" />
          <span id="strategic-partners-heading">
            02 / Strategic Partners &amp; Skill Missions
          </span>
        </div>
      </div>

      {/* Partners Content */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-2 border-b border-white/15 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Mission-Aligned Institutional Collaborations
            </p>
            <p className="mt-1 text-xs text-white/75 sm:text-sm">
              Partnering with state skill missions and national skilling frameworks.
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-white/65">
            {String(partners.length).padStart(2, "0")} Key Missions
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
          {partners.map((partner, index) => {
            const isSelected = selectedPartnerId === partner.id;

            return (
              <div
                key={partner.id}
                className={`${
                  index === 0
                    ? "lg:pr-7"
                    : index === partners.length - 1
                      ? "lg:pl-7"
                      : "lg:px-7"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectPartner?.(partner)}
                  className={`group flex h-full w-full flex-col justify-between rounded-xl p-4 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 lg:p-3 ${
                    isSelected
                      ? "bg-white/12 ring-1 ring-white/30"
                      : "bg-white/[0.03] hover:bg-white/[0.08] lg:bg-transparent lg:hover:bg-white/[0.05]"
                  }`}
                >
                  <div>
                    {/* Emblem Seal + Code */}
                    <div className="flex items-center gap-3.5">
                      <div
                        aria-hidden="true"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E8C8CE]/35 bg-[#5E1220] font-serif text-sm font-bold tracking-wider text-[#F7E7EA] transition-transform duration-300 group-hover:scale-105"
                      >
                        {partner.code.slice(0, 2)}
                      </div>

                      <div className="min-w-0">
                        <span className="block font-sans text-base font-bold tracking-wide text-white">
                          {partner.code}
                        </span>
                        <span className="mt-1 inline-block rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-[#F5DCE1]">
                          {partner.role}
                        </span>
                      </div>
                    </div>

                    {/* Full Mission Name */}
                    <p className="mt-4 text-xs leading-relaxed text-white/85 transition-colors group-hover:text-white sm:text-sm">
                      {partner.name}
                    </p>
                  </div>

                  {/* Subtle Bottom Accent Line */}
                  <div className="mt-5 flex items-center justify-between pt-2 border-t border-white/10 text-[11px] text-white/60">
                    <span>Mission #{String(index + 1).padStart(2, "0")}</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white">
                      -&gt;
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};