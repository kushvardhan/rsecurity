"use client";

import React, { useState, useMemo } from "react";
import { PageHeader } from "../ui/PageHeader";
import { RS_CENTERS, type RsCenter } from "@/src/data/centers";

const STATES = ["All", "Jharkhand", "Odisha", "Bihar"] as const;
type StateFilter = (typeof STATES)[number];

const INQUIRY_TYPES = [
  "Candidate Enrollment / Skill Training",
  "Security Guard & Industrial Deployment",
  "Mining & Infrastructure Security",
  "Executive Escort & Event Security",
  "Institutional / Corporate Partnership",
] as const;

function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export default function ContactPage() {
  const [selectedState, setSelectedState] = useState<StateFilter>("All");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("All");
  const [activeCenterId, setActiveCenterId] = useState<string>(
    RS_CENTERS[0].id
  );
  const [userCoords, setUserCoords] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationNote, setLocationNote] = useState<string | null>(null);

  // Inquiry Form State
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Districts dynamically derived from chosen state
  const availableDistricts = useMemo(() => {
    const pool =
      selectedState === "All"
        ? RS_CENTERS
        : RS_CENTERS.filter((c) => c.state === selectedState);
    const unique = Array.from(new Set(pool.map((c) => c.district)));
    return ["All", ...unique];
  }, [selectedState]);

  // Filtered & optionally distance-sorted centers
  const visibleCenters = useMemo(() => {
    const filtered = RS_CENTERS.filter((center) => {
      const matchState =
        selectedState === "All" || center.state === selectedState;
      const matchDistrict =
        selectedDistrict === "All" || center.district === selectedDistrict;
      return matchState && matchDistrict;
    });

    if (!userCoords) {
      return filtered.map((center) => ({ center, distanceKm: null }));
    }

    return filtered
      .map((center) => ({
        center,
        distanceKm: calculateDistanceKm(
          userCoords.lat,
          userCoords.lng,
          center.lat,
          center.lng
        ),
      }))
      .sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0));
  }, [selectedState, selectedDistrict, userCoords]);

  const activeCenter: RsCenter = useMemo(() => {
    return (
      visibleCenters.find((item) => item.center.id === activeCenterId)
        ?.center ??
      visibleCenters[0]?.center ??
      RS_CENTERS[0]
    );
  }, [visibleCenters, activeCenterId]);

  const activeDistance = useMemo(() => {
    if (!userCoords) return null;
    return calculateDistanceKm(
      userCoords.lat,
      userCoords.lng,
      activeCenter.lat,
      activeCenter.lng
    );
  }, [userCoords, activeCenter]);

  const handleFindNearest = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocationNote("Location access unavailable — choose your state below.");
      return;
    }

    setLocating(true);
    setLocationNote(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setUserCoords(coords);
        setSelectedState("All");
        setSelectedDistrict("All");

        // Automatically select closest center
        let closest = RS_CENTERS[0];
        let minDist = Infinity;
        for (const c of RS_CENTERS) {
          const d = calculateDistanceKm(coords.lat, coords.lng, c.lat, c.lng);
          if (d < minDist) {
            minDist = d;
            closest = c;
          }
        }
        setActiveCenterId(closest.id);
        setLocationNote(`Nearest center matched (${minDist} km away)`);
        setLocating(false);
      },
      () => {
        setLocationNote("Location permission denied — filter by state or district.");
        setLocating(false);
      },
      { timeout: 8000 }
    );
  };

  const handleStateChange = (state: StateFilter) => {
    setSelectedState(state);
    setSelectedDistrict("All");
    const firstMatch =
      state === "All"
        ? RS_CENTERS[0]
        : RS_CENTERS.find((c) => c.state === state);
    if (firstMatch) setActiveCenterId(firstMatch.id);
  };

  const handleDistrictChange = (district: string) => {
    setSelectedDistrict(district);
    const firstMatch = RS_CENTERS.find(
      (c) =>
        (selectedState === "All" || c.state === selectedState) &&
        (district === "All" || c.district === district)
    );
    if (firstMatch) setActiveCenterId(firstMatch.id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#241417] selection:bg-[#5C111E] selection:text-white">
      <PageHeader
        breadcrumbs={[{ label: "Contact" }]}
        title="Contact & Training Centers"
        subtitle="Connect with our Ranchi Head Office or select your nearest Shridhar Gyan Sansthan & Regional Operations Center."
      />

      <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
        {/* =================================================================
            SECTION 1: INTELLIGENT CENTER FINDER (STATE / DISTRICT / NEAREST)
        ================================================================== */}
        <section aria-labelledby="center-locator-heading">
          {/* Top Controls Bar */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#241417]/12 pb-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5C111E]">
                Multi-State Presence · Jharkhand · Odisha · Bihar
              </span>
              <h2
                id="center-locator-heading"
                className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#241417] sm:text-3xl lg:text-[2.25rem]"
              >
                Locate Your Nearest RSPL Center
              </h2>
            </div>

            {/* State Filter + Geolocation Nearest Trigger */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                role="tablist"
                aria-label="Filter centers by state"
                className="inline-flex rounded-xl border border-[#241417]/12 bg-white p-1"
              >
                {STATES.map((st) => {
                  const active = selectedState === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleStateChange(st)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "bg-[#5C111E] text-white"
                          : "text-[#584549] hover:text-[#241417]"
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleFindNearest}
                disabled={locating}
                className="rounded-xl border border-[#5C111E] bg-[#5C111E]/[0.06] px-3.5 py-2 text-xs font-semibold text-[#5C111E] transition-colors hover:bg-[#5C111E] hover:text-white disabled:opacity-60"
              >
                {locating ? "Locating..." : "Use My Location"}
              </button>
            </div>
          </div>

          {/* District Sub-Filter & Status Note */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6A5559]">
                District:
              </span>
              {availableDistricts.map((dist) => {
                const isSelected = selectedDistrict === dist;
                return (
                  <button
                    key={dist}
                    type="button"
                    onClick={() => handleDistrictChange(dist)}
                    className={`border-b pb-0.5 text-xs transition-colors ${
                      isSelected
                        ? "border-[#5C111E] font-semibold text-[#5C111E]"
                        : "border-transparent text-[#6A5559] hover:text-[#241417]"
                    }`}
                  >
                    {dist}
                  </button>
                );
              })}
            </div>

            {locationNote && (
              <span className="font-mono text-[11px] text-[#5C111E]">
                {locationNote}
              </span>
            )}
          </div>

          {/* Interactive Split: Left Center Directory + Right Live Center Dossier & Map */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Selectable Centers List */}
            <div className="flex flex-col gap-2.5 lg:col-span-5">
              {visibleCenters.map(({ center, distanceKm }) => {
                const isSelected = center.id === activeCenter.id;

                return (
                  <button
                    key={center.id}
                    type="button"
                    onClick={() => setActiveCenterId(center.id)}
                    className={`group flex w-full items-start justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? "border-[#5C111E] bg-white shadow-[0_12px_30px_-15px_rgba(92,17,30,0.28)]"
                        : "border-[#241417]/10 bg-white/65 hover:border-[#5C111E]/40 hover:bg-white"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5C111E]">
                          {center.code}
                        </span>
                        <span className="text-[11px] text-[#7A666A]">
                          · {center.district}, {center.state}
                        </span>
                      </div>

                      <p className="mt-1 font-serif text-base font-semibold text-[#241417] sm:text-lg">
                        {center.name}
                      </p>

                      <p className="mt-0.5 text-xs text-[#6A5559] line-clamp-1">
                        {center.address}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                          isSelected
                            ? "bg-[#5C111E] text-white"
                            : "bg-[#FAF7F2] text-[#584549]"
                        }`}
                      >
                        {center.category}
                      </span>

                      {distanceKm !== null && (
                        <span className="font-mono text-[11px] font-semibold text-[#5C111E]">
                          ~{distanceKm} km
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Active Center Dossier + Live Embedded Map */}
            <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#241417]/12 bg-white shadow-[0_20px_50px_-24px_rgba(36,20,23,0.18)] lg:col-span-7">
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#241417]/10 pb-4">
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5C111E]">
                      {activeCenter.category} · {activeCenter.state}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#241417] sm:text-[1.75rem]">
                      {activeCenter.name}
                    </h3>
                  </div>

                  {activeDistance !== null && (
                    <span className="rounded-full border border-[#5C111E]/25 bg-[#FAF7F2] px-3 py-1 font-mono text-xs font-semibold text-[#5C111E]">
                      {activeDistance} km from you
                    </span>
                  )}
                </div>

                {/* Address & Direct Contact Row */}
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A666A]">
                      Campus / Office Address
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#241417]">
                      {activeCenter.address} — {activeCenter.pincode}
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        activeCenter.mapQuery
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block border-b border-[#5C111E] pb-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C111E] hover:text-[#241417]"
                    >
                      Open Directions ↗
                    </a>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A666A]">
                      Helpline &amp; Admission Desk
                    </span>
                    <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-sm font-medium text-[#241417]">
                      {activeCenter.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/[^+\d]/g, "")}`}
                          className="hover:text-[#5C111E] hover:underline underline-offset-4"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                    <a
                      href={`mailto:${activeCenter.email}`}
                      className="mt-1.5 inline-block text-xs text-[#584549] hover:text-[#5C111E]"
                    >
                      {activeCenter.email}
                    </a>
                  </div>
                </div>

                {/* Programs / Operations Available at this Center */}
                <div className="mt-5 border-t border-[#241417]/10 pt-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A666A]">
                    Active Courses &amp; Services at this Center
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeCenter.programs.map((prog) => (
                      <span
                        key={prog}
                        className="rounded-lg border border-[#241417]/10 bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#3A282B]"
                      >
                        {prog}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dynamic Map Synchronized with Selected Center */}
              <div className="h-[230px] w-full border-t border-[#241417]/10 sm:h-[260px]">
                <iframe
                  key={activeCenter.id}
                  title={`Map for ${activeCenter.name}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(
                    activeCenter.mapQuery
                  )}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 2: CENTER-LINKED ENROLLMENT & DEPLOYMENT INQUIRY FORM
        ================================================================== */}
        <section
          aria-labelledby="inquiry-form-heading"
          className="mt-12 overflow-hidden rounded-3xl border border-[#241417]/12 bg-white shadow-[0_20px_50px_-24px_rgba(36,20,23,0.18)] lg:mt-16 lg:grid lg:grid-cols-12"
        >
          {/* Left Burgundy Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#5C111E] via-[#450A14] to-[#28040A] p-6 text-white sm:p-8 lg:col-span-5 lg:p-10">
            <img
              src="/logos/rsshortlogoBGTRANSPARENT.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none hidden sm:block absolute -bottom-10 -right-10 w-64 h-auto object-contain opacity-[0.1] select-none"
            />

            <div className="relative z-10">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F3D2D8]">
                Direct Desk Routing
              </span>
              <h2
                id="inquiry-form-heading"
                className="mt-2 font-serif text-2xl font-medium leading-[1.14] sm:text-3xl lg:text-[2.2rem]"
              >
                Connect with{" "}
                <span className="italic font-normal text-[#F8DCE1]">
                  {activeCenter.district}
                </span>{" "}
                Operations.
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-white/80 sm:text-sm">
                Whether you are a candidate enrolling for NSDC / DDU-GKY / OSDA
                skill training or an enterprise requesting security deployment,
                your inquiry routes directly to your chosen center.
              </p>

              <div className="mt-6 rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-sm">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3D2D8]">
                  Selected Destination Center
                </span>
                <p className="mt-1 font-serif text-base font-semibold text-white">
                  {activeCenter.name}
                </p>
                <p className="mt-0.5 text-xs text-white/75">
                  {activeCenter.district}, {activeCenter.state} —{" "}
                  {activeCenter.pincode}
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-6 border-t border-white/15 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
              Response Time: Within 1 Business Day
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
            {submitted ? (
              <div className="flex min-h-[280px] flex-col items-start justify-center">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#5C111E]">
                  Inquiry Dispatched
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#241417] sm:text-3xl">
                  Thank you, {fullName}.
                </h3>
                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#584549]">
                  Your request for{" "}
                  <strong className="text-[#241417]">{inquiryType}</strong> has
                  been routed to{" "}
                  <strong className="text-[#241417]">
                    {activeCenter.name}
                  </strong>
                  . Our team will reach out on{" "}
                  <strong className="text-[#241417]">{phone}</strong> within one
                  business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFullName("");
                    setPhone("");
                    setMessage("");
                  }}
                  className="mt-6 border-b border-[#5C111E] pb-0.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#5C111E] hover:text-[#241417]"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#584549]"
                    >
                      Candidate / Organization Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="mt-1.5 w-full rounded-xl border border-[#241417]/15 bg-[#FAF7F2]/70 px-3.5 py-2.5 text-sm text-[#241417] placeholder:text-[#9A888C] focus:border-[#5C111E] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#584549]"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="mt-1.5 w-full rounded-xl border border-[#241417]/15 bg-[#FAF7F2]/70 px-3.5 py-2.5 text-sm text-[#241417] placeholder:text-[#9A888C] focus:border-[#5C111E] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-center"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#584549]"
                    >
                      Preferred Center
                    </label>
                    <select
                      id="contact-center"
                      value={activeCenter.id}
                      onChange={(e) => setActiveCenterId(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#241417]/15 bg-[#FAF7F2]/70 px-3.5 py-2.5 text-sm text-[#241417] focus:border-[#5C111E] focus:bg-white focus:outline-none"
                    >
                      {RS_CENTERS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.district} ({c.state}) — {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-purpose"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#584549]"
                    >
                      Purpose of Inquiry
                    </label>
                    <select
                      id="contact-purpose"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#241417]/15 bg-[#FAF7F2]/70 px-3.5 py-2.5 text-sm text-[#241417] focus:border-[#5C111E] focus:bg-white focus:outline-none"
                    >
                      {INQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#584549]"
                  >
                    Additional Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mention preferred trade/course, qualification, or security deployment requirement..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-[#241417]/15 bg-[#FAF7F2]/70 px-3.5 py-2.5 text-sm text-[#241417] placeholder:text-[#9A888C] focus:border-[#5C111E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#5C111E] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#420A14] sm:w-auto"
                  >
                    Request a Call Back
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}