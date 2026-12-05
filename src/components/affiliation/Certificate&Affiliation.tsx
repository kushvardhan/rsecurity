// app/awards-and-affiliations/page.tsx
"use client";

import { AFFILIATIONS, STRATEGIC_PARTNERS, type AffiliationItem, type CredentialRecord, type PartnerItem } from "@/src/data/AffiliationsIndex";
import React, { useState } from "react";
import { CertificateSpotlight} from "./CertificateSpotlight";
import { AffiliationsIndex } from "./AffiliationsIndex";
import { StrategicPartnersBand } from "./StrategicPartnersBand";
import { MEMBERSHIP_LOGOS, MEMBERSHIPS, type Membership } from "@/src/data/membership";


export default function AwardsAndAffiliationsPage() {
  const [selectedAffiliation, setSelectedAffiliation] =
    useState<AffiliationItem | null>(null);
  const [selectedPartner, setSelectedPartner] = useState<PartnerItem | null>(
    null
  );
  const [inspectedMembership, setInspectedMembership] =
    useState<Membership | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#241417] selection:bg-[#5C111E] selection:text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#5C111E]/12 bg-[#FAF7F2]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#5C111E] font-serif text-sm font-bold text-white">
              RS
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-sm font-bold tracking-wide text-[#241417] sm:text-base">
                RANCHI SECURITY PVT. LTD.
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-[#7A5D63]">
                National Security &amp; Skill Standards
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-xs font-medium text-[#4A373B] md:flex"
          >
            <a href="#affiliations" className="hover:text-[#5C111E]">
              Affiliations
            </a>
            <a href="#certificates" className="hover:text-[#5C111E]">
              Credentials
            </a>
            <a href="#partners" className="hover:text-[#5C111E]">
              Partners
            </a>
            <button
              type="button"
              onClick={() => setInspectedMembership(MEMBERSHIPS[0])}
              className="rounded-full bg-[#5C111E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#430B15]"
            >
              View Certificates -&gt;
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="rounded-lg border border-[#5C111E]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#5C111E] md:hidden"
          >
            {mobileMenuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#5C111E]/12 bg-[#FAF7F2] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium">
              <a
                href="#affiliations"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#4A373B] hover:text-[#5C111E]"
              >
                01 / Affiliations
              </a>
              <a
                href="#certificates"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#4A373B] hover:text-[#5C111E]"
              >
                Certificates &amp; Awards
              </a>
              <a
                href="#partners"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#4A373B] hover:text-[#5C111E]"
              >
                02 / Partners
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 sm:pt-14 sm:pb-12 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#5C111E] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F3D2D8]" />
              National Accreditations &amp; Recognitions
            </span>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#4D0D18] sm:text-5xl lg:text-[3.5rem]">
              Awards, Affiliations &amp; Strategic Partners
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#584549] sm:text-base">
              Recognized across national skill councils, state skill missions,
              and industry bodies for structured training and institutional
              excellence.
            </p>
          </div>
        </section>

        {/* Upper Section */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div id="affiliations" className="lg:col-span-7">
              <AffiliationsIndex
                items={AFFILIATIONS}
                selectedId={selectedAffiliation?.id ?? null}
                onSelectItem={(item) =>
                  setSelectedAffiliation((prev) =>
                    prev?.id === item.id ? null : item
                  )
                }
              />

              {selectedAffiliation && (
                <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-[#5C111E]/20 bg-white px-4 py-3 text-xs">
                  <p>
                    <strong className="text-[#5C111E]">
                      {selectedAffiliation.code}
                    </strong>{" "}
                    — {selectedAffiliation.name}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedAffiliation(null)}
                    className="font-semibold text-[#5C111E] underline underline-offset-4"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>

            <div id="certificates" className="lg:col-span-5">
              <CertificateSpotlight
                items={MEMBERSHIPS}
                logos={MEMBERSHIP_LOGOS}
                onInspect={(item) => setInspectedMembership(item)}
              />
            </div>
          </div>
        </section>

        {/* Lower Section */}
        <div id="partners">
          <StrategicPartnersBand
            partners={STRATEGIC_PARTNERS}
            selectedPartnerId={selectedPartner?.id ?? null}
            onSelectPartner={(partner) =>
              setSelectedPartner((prev) =>
                prev?.id === partner.id ? null : partner
              )
            }
          />
        </div>
      </main>

      <footer className="border-t border-[#5C111E]/12 bg-white py-6 text-xs text-[#6A5559]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>
            Ranchi Security Pvt. Ltd. · Awards, Affiliations &amp; Strategic
            Partners
          </p>
          <p className="font-mono text-[11px] text-[#5C111E]">
            {AFFILIATIONS.length} Councils · {MEMBERSHIPS.length} Credentials ·{" "}
            {STRATEGIC_PARTNERS.length} Partners
          </p>
        </div>
      </footer>

      {/* Certificate Modal */}
      {inspectedMembership && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={inspectedMembership.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241417]/65 p-4 backdrop-blur-xs"
          onClick={() => setInspectedMembership(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-[#5C111E]/20 bg-[#FAF7F2] p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#5C111E]/15 pb-3">
              <div>
                <span className="rounded-full bg-[#5C111E] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                  {inspectedMembership.type}
                </span>
                <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#241417] sm:text-2xl">
                  {inspectedMembership.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setInspectedMembership(null)}
                className="rounded-lg border border-[#5C111E]/20 bg-white px-3 py-1 text-xs font-semibold text-[#5C111E] hover:bg-[#5C111E] hover:text-white"
              >
                Close
              </button>
            </div>

            <div className="mt-4 flex max-h-[65vh] items-center justify-center overflow-auto rounded-xl bg-white p-3">
              <img
                src={inspectedMembership.image}
                alt={inspectedMembership.name}
                className="max-h-[58vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}