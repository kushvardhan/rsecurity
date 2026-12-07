// components/AffiliationsIndex.tsx
import type { AffiliationItem } from "@/src/data/AffiliationsIndex";
import React from "react";

interface AffiliationsIndexProps {
  items: AffiliationItem[];
  selectedId?: string | null;
  onSelectItem?: (item: AffiliationItem) => void;
}

export const AffiliationsIndex: React.FC<AffiliationsIndexProps> = ({
  items,
  selectedId,
  onSelectItem,
}) => {
  return (
    <section
      aria-labelledby="affiliations-heading"
      className="w-full"
    >
      <div className="mb-5 flex items-baseline justify-between border-b border-[#5C111E]/15 pb-2.5">
        <h2
          id="affiliations-heading"
          className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5C111E]"
        >
          01 / Affiliations &amp; Sector Councils
        </h2>
        <span className="font-mono text-[11px] text-[#5C111E]/60">
          {String(items.length).padStart(2, "0")} Councils
        </span>
      </div>

      <ol className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => {
          const indexLabel = `${String(idx + 1).padStart(2, "0")}.`;
          const isActive = selectedId === item.id;

          return (
            <li key={item.id} className="group relative">
              <button
                type="button"
                onClick={() => onSelectItem?.(item)}
                className={`flex w-full items-start gap-3.5 rounded-lg py-1.5 text-left transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5C111E]/40 ${
                  isActive ? "text-[#5C111E]" : "text-[#241417]"
                }`}
              >
                <span
                  className={`mt-0.5 shrink-0 font-serif text-lg leading-none transition-colors duration-200 ${
                    isActive
                      ? "text-[#5C111E]"
                      : "text-[#8B5A62]/70 group-hover:text-[#5C111E]"
                  }`}
                >
                  {indexLabel}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-sans text-sm font-bold tracking-wide text-[#241417] transition-colors group-hover:text-[#5C111E]">
                      {item.code}
                    </span>

                    {item.tag && (
                      <span className="rounded-full border border-[#5C111E]/20 bg-white/80 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#5C111E]">
                        {item.tag}
                      </span>
                    )}
                  </span>

                  <span className="mt-1 block text-xs leading-relaxed text-[#5A474B] transition-colors group-hover:text-[#241417]">
                    {item.name}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`mt-2 block h-px origin-left bg-[#5C111E] transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100 opacity-70"
                        : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-50"
                    }`}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
};