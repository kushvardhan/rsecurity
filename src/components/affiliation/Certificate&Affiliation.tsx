// app/awards-and-affiliations/page.tsx
"use client";

import {
  AFFILIATIONS,
  STRATEGIC_PARTNERS,
  type AffiliationItem,
  type PartnerItem,
} from "@/src/data/AffiliationsIndex";
import React, { useState } from "react";
import { AffiliationsIndex } from "./AffiliationsIndex";
import {
  MEMBERSHIP_LOGOS,
  MEMBERSHIPS,
  type Membership,
} from "@/src/data/membership";
import { PageHeader } from "../ui/PageHeader";
import CredentialsShowcase from "./CertificateSpotlight";
import { MembershipGallery } from "./MembershipGallery";
import StrategicPartnersBand from "./StrategicPartnersBand";

export default function AwardsAndAffiliationsPage() {
  const [selectedAffiliation, setSelectedAffiliation] =
    useState<AffiliationItem | null>(null);
  const [selectedPartner, setSelectedPartner] = useState<PartnerItem | null>(
    null
  );
  const [inspectedMembership, setInspectedMembership] =
    useState<Membership | null>(null);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#241417] selection:bg-[#5C111E] selection:text-white">


      <PageHeader
        breadcrumbs={[{ label: "Members & Affiliations" }]}
        title="Recognitions & Affiliations"
        subtitle="A reflection of our industry achievements, professional memberships and commitment to excellence in security and skill development."
      />



      <main id="top">
        {/* Hero */}
        <section className="mx-auto max-w-[1440px] px-4 pt-5 pb-4 sm:px-8 sm:pt-12 sm:pb-8 lg:px-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#5C111E] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white sm:px-3.5 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F3D2D8]" />
              National Accreditations &amp; Recognitions
            </span>
            <h1 className="mt-2.5 font-serif text-3xl font-semibold leading-[1.08] tracking-tight text-[#4D0D18] sm:mt-4 sm:text-5xl lg:text-[3.5rem]">
              Awards, Affiliations &amp; Strategic Partners
            </h1>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#584549] sm:mt-4 sm:text-base">
              Recognized across national skill councils, state skill missions,
              and industry bodies for structured training and institutional
              excellence.
            </p>
          </div>
        </section>

        {/* Certificate Showcase */}
        <section
          aria-label="Certificates and Awards Showcase"
          className="mx-auto max-w-[1440px] px-4 pb-10 sm:px-8 sm:pb-16 lg:px-12"
        >
          <div id="certificates">
            <CredentialsShowcase
              items={MEMBERSHIPS}
              logos={MEMBERSHIP_LOGOS}
              onInspect={(item) => setInspectedMembership(item)}
            />
          </div>

          {selectedAffiliation && (
            <div className="mt-6 flex items-center justify-between gap-4 border-y border-[#5C111E]/20 py-3 text-xs">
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

          <div id="affiliations" className="sr-only">
            <AffiliationsIndex
              items={AFFILIATIONS}
              selectedId={selectedAffiliation?.id ?? null}
              onSelectItem={(item) =>
                setSelectedAffiliation((prev) =>
                  prev?.id === item.id ? null : item
                )
              }
            />
          </div>
        </section>

        {/* Static All-Emblem Gallery on Full White */}
        <div id="memberships">
          <MembershipGallery logos={MEMBERSHIP_LOGOS} />
        </div>

        {/* Glassmorphic Strategic Partners Band with Background Image */}
        {/* <div id="partners">
          <StrategicPartnersBand
            partners={STRATEGIC_PARTNERS}
            selectedPartnerId={selectedPartner?.id ?? null}
            backgroundImage="/logos/rsshortlogoBGTRANSPARENT.png"
            onSelectPartner={(partner) =>
              setSelectedPartner((prev) =>
                prev?.id === partner.id ? null : partner
              )
            }
          />
        </div> */}
      </main>

      {/* <footer className="border-t border-[#5C111E]/12 bg-white py-6 text-xs text-[#6A5559]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-8 lg:px-12">
          <p>
            Ranchi Security Pvt. Ltd. · Awards, Affiliations &amp; Strategic
            Partners
          </p>
          <p className="font-mono text-[11px] text-[#5C111E]">
            {AFFILIATIONS.length} Councils · {MEMBERSHIPS.length} Credentials ·{" "}
            {STRATEGIC_PARTNERS.length} Partners
          </p>
        </div>
      </footer> */}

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
                <p className="mt-0.5 text-xs text-[#6A5559]">
                  {inspectedMembership.issuer}
                </p>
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

            <p className="mt-4 text-xs leading-relaxed text-[#4E3C40]">
              {inspectedMembership.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}