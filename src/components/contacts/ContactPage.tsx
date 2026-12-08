"use client";

import React, { useState } from "react";
import { PageHeader } from "../ui/PageHeader";

const SERVICES = [
  "Industrial Security",
  "Mining Security",
  "Executive & Escort Security",
  "Institutional & Corporate",
  "Event & Crowd Management",
  "Skill Training & Manpower",
] as const;

const OFFICE_ADDRESS =
  "301, Girdhar Plaza, Opp Gaushala, Harmu Bypass Road, Ranchi-834001, Jharkhand, India";

const PHONES = ["0651-2280191", "89234012013", "89234615297"] as const;
const EMAIL = "security.rsp@gmail.com";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(SERVICES[0]);
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#241417] selection:bg-[#5C111E] selection:text-white">
      <PageHeader
        breadcrumbs={[{ label: "Contact" }]}
        title="Contact Us"
        subtitle="Tell us about your requirement. We respond within one business day."
      />

      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 sm:py-10 lg:px-12">
        {/* Compact Quick-Action Bar */}
        <div className="mb-6 grid grid-cols-1 gap-3 border-b border-[#241417]/12 pb-5 sm:mb-8 sm:grid-cols-3 sm:gap-6">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5C111E]">
              Head Office
            </p>
            <p className="mt-1 text-xs leading-snug text-[#4E3C40] sm:text-sm">
              {OFFICE_ADDRESS}
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5C111E]">
              Direct Lines
            </p>
            <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-[#241417] sm:text-sm">
              {PHONES.map((num) => (
                <a
                  key={num}
                  href={`tel:${num.replace(/[^+\d]/g, "")}`}
                  className="hover:text-[#5C111E] hover:underline underline-offset-4"
                >
                  {num}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5C111E]">
              Electronic Mail
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-1 inline-block text-xs font-medium text-[#241417] hover:text-[#5C111E] hover:underline underline-offset-4 sm:text-sm"
            >
              {EMAIL}
            </a>
          </div>
        </div>

        {/* Main Split: Consultation Brief + Callback Form */}
        <div className="overflow-hidden rounded-2xl border border-[#241417]/12 bg-white shadow-[0_18px_45px_-22px_rgba(36,20,23,0.18)] lg:grid lg:grid-cols-12">
          {/* Left Burgundy Consultation Panel */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-[#5C111E] via-[#470B15] to-[#2D050C] p-6 text-white sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F3D2D8]">
                Direct Consultation
              </span>

              <h2 className="mt-2.5 font-serif text-2xl font-medium leading-[1.15] sm:text-3xl lg:text-[2.25rem]">
                Let&apos;s secure what <span className="italic font-normal">matters.</span>
              </h2>

              <p className="mt-3 text-xs leading-relaxed text-white/80 sm:text-sm">
                Share your facility, event, or deployment requirements. Our
                operations desk responds within one business day.
              </p>
            </div>

            <div className="mt-6 border-t border-white/15 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 sm:mt-8">
              24/7 Field Operations · Ex-Servicemen Leadership
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
            {submitted ? (
              <div className="flex h-full min-h-[260px] flex-col items-start justify-center">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#5C111E]">
                  Request Logged
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#241417]">
                  Thank you, {name}.
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#584549]">
                  We have noted your callback request for{" "}
                  <strong className="text-[#241417]">{service}</strong> and will
                  reach out on <strong className="text-[#241417]">{phone}</strong>{" "}
                  within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setPhone("");
                    setDetails("");
                  }}
                  className="mt-6 border-b border-[#5C111E] pb-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5C111E] hover:text-[#241417]"
                >
                  Send Another Inquiry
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
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name or organization"
                      className="mt-1.5 w-full rounded-lg border border-[#241417]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#241417] placeholder:text-[#9A888C] focus:border-[#5C111E] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#584549]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="mt-1.5 w-full rounded-lg border border-[#241417]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#241417] placeholder:text-[#9A888C] focus:border-[#5C111E] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#584549]"
                  >
                    Service Requirement
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#241417]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#241417] focus:border-[#5C111E] focus:bg-white focus:outline-none"
                  >
                    {SERVICES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#584549]"
                  >
                    Requirement Details
                  </label>
                  <textarea
                    id="contact-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Site location, shift coverage, or personnel scale..."
                    className="mt-1.5 w-full resize-none rounded-lg border border-[#241417]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#241417] placeholder:text-[#9A888C] focus:border-[#5C111E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#5C111E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#420A14] sm:w-auto"
                  >
                    Request a Call Back
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Compact Location Map Strip */}
        <section
          aria-label="Office Location Map"
          className="mt-6 overflow-hidden rounded-2xl border border-[#241417]/12 bg-white sm:mt-8"
        >
          <div className="flex flex-col justify-between gap-2 border-b border-[#241417]/10 px-5 py-3.5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5C111E]">
                Location · Harmu Bypass Road, Ranchi
              </span>
              <p className="text-xs text-[#584549] sm:text-sm">
                301, Girdhar Plaza, Opp Gaushala, Ranchi - 834001
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=301+Girdhar+Plaza+Harmu+Bypass+Road+Ranchi+834001"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C111E] hover:underline underline-offset-4"
            >
              Open in Maps ↗
            </a>
          </div>

          <div className="h-[220px] w-full sm:h-[260px] lg:h-[280px]">
            <iframe
              title="Ranchi Security Pvt. Ltd. Head Office Map"
              src="https://www.google.com/maps?q=301+Girdhar+Plaza+Opp+Gaushala+Harmu+Bypass+Road+Ranchi+834001&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>
        </section>
      </main>
    </div>
  );
}