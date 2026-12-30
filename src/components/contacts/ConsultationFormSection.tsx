"use client";

import React, { useState } from "react";

const SERVICES = [
  "Industrial Security",
  "Mining Security",
  "Executive & Escort Security",
  "Institutional & Corporate",
  "Event & Crowd Management",
  "Skill Training & Manpower",
  "Personal / Custom Query",
] as const;

const OFFICE_ADDRESS =
  "301/302, Girdhar Plaza, Opp Gaushala, Harmu Bypass Road, Ranchi-834001, Jharkhand, India";

const PHONES = ["7070794888", "89234012013", "89234615297"] as const;
const EMAIL = "security.rsp@gmail.com";

export function ConsultationFormSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(SERVICES[0]);
  const [customSubject, setCustomSubject] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  const isCustomQuery = service === "Personal / Custom Query";

  const handleCopy = (value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedValue(value);
    setTimeout(() => {
      setCopiedValue((prev) => (prev === value ? null : prev));
    }, 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    if (isCustomQuery && !customSubject.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    setService(SERVICES[0]);
    setCustomSubject("");
    setDetails("");
  };

  return (
    <section
      aria-label="Consultation and Callback Request"
      className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-8 sm:py-12 lg:px-12"
    >
      <div className="overflow-hidden rounded-2xl border border-[#241417]/10 bg-white shadow-[0_24px_60px_-28px_rgba(36,20,23,0.16)] sm:rounded-3xl lg:grid lg:grid-cols-12">
        {/* Left Dossier */}
        <aside className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#5C111E] via-[#450A14] to-[#28040A] p-6 text-white sm:p-9 lg:col-span-5 lg:p-11">
          <img
            src="/logos/rsshortlogoBGTRANSPARENT.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none hidden sm:block absolute -bottom-8 -right-6 h-auto w-60 select-none object-contain opacity-[0.1] sm:w-72"
          />

          <div className="relative z-10">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F3D2D8]">
              Direct Consultation
            </span>

            <h2 className="mt-2 font-serif text-2xl font-medium leading-[1.15] tracking-tight sm:text-3xl lg:text-[2.25rem]">
              Let&apos;s secure what{" "}
              <span className="italic font-normal text-[#F8DCE1]">
                matters.
              </span>
            </h2>

            <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/75 sm:text-sm">
              Share your facility, event, training, or personal requirement. We
              respond within one business day.
            </p>

            <div className="mt-8 space-y-5 border-t border-white/12 pt-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F3D2D8]/80">
                    Head Office
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(OFFICE_ADDRESS)}
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/65 transition-colors hover:text-white"
                  >
                    {copiedValue === OFFICE_ADDRESS ? "Copied" : "Copy"}
                  </button>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-white/90 sm:text-[13px]">
                  {OFFICE_ADDRESS}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#F3D2D8]/80">
                  Direct Lines
                </span>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-white sm:text-sm">
                  {PHONES.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/[^+\d]/g, "")}`}
                      className="border-b border-white/20 pb-0.5 transition-colors hover:border-white hover:text-[#F8DCE1]"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F3D2D8]/80">
                    Email
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(EMAIL)}
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/65 transition-colors hover:text-white"
                  >
                    {copiedValue === EMAIL ? "Copied" : "Copy"}
                  </button>
                </div>
                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-1.5 inline-block border-b border-white/20 pb-0.5 text-xs font-medium text-white transition-colors hover:border-white hover:text-[#F8DCE1] sm:text-sm"
                >
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-8 border-t border-white/12 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/65">
            24/7 Field Operations · Ex-Servicemen Leadership
          </div>
        </aside>

        {/* Right Callback Form */}
        <div className="flex flex-col justify-center p-6 sm:p-9 lg:col-span-7 lg:p-11">
          {submitted ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5C111E]">
                Inquiry Received
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#241417] sm:text-3xl">
                Thank you, {name}.
              </h3>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#584549]">
                Your{" "}
                <strong className="font-medium text-[#241417]">
                  {isCustomQuery ? customSubject : service}
                </strong>{" "}
                request has been noted. We will contact{" "}
                <strong className="font-medium text-[#241417]">{phone}</strong>{" "}
                within one business day.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-7 rounded-xl bg-[#5C111E] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#420A14]"
              >
                Submit Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Form Header */}
              <div className="border-b border-[#241417]/10 pb-3.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5C111E]">
                  Callback Request
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#241417] sm:text-2xl">
                  Share Your Requirement
                </h3>
              </div>

              {/* Name & Phone */}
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
                    className="mt-1.5 w-full rounded-xl border border-[#241417]/15 bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#241417] placeholder:text-[#8C7A7E] transition-all focus:border-[#5C111E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5C111E]/10"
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
                    className="mt-1.5 w-full rounded-xl border border-[#241417]/15 bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#241417] placeholder:text-[#8C7A7E] transition-all focus:border-[#5C111E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5C111E]/10"
                  />
                </div>
              </div>

              {/* Category Dropdown */}
              <div>
                <label
                  htmlFor="contact-service"
                  className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#584549]"
                >
                  Service or Query Type
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-[#241417]/15 bg-[#FAF7F2]/60 px-4 py-3 pr-10 text-sm text-[#241417] transition-all focus:border-[#5C111E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5C111E]/10"
                  >
                    {SERVICES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#5C111E]"
                  >
                    ▾
                  </span>
                </div>
              </div>

              {/* Conditional Personal Query Subject */}
              {isCustomQuery && (
                <div>
                  <label
                    htmlFor="contact-custom-subject"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#584549]"
                  >
                    Query Subject *
                  </label>
                  <input
                    id="contact-custom-subject"
                    type="text"
                    required
                    value={customSubject}
                    onChange={(e) => setCustomSubject(e.target.value)}
                    placeholder="Topic of your personal query"
                    className="mt-1.5 w-full rounded-xl border border-[#5C111E]/35 bg-white px-4 py-3 text-sm text-[#241417] placeholder:text-[#8C7A7E] transition-all focus:border-[#5C111E] focus:outline-none focus:ring-2 focus:ring-[#5C111E]/10"
                  />
                </div>
              )}

              {/* Details Textarea */}
              <div>
                <label
                  htmlFor="contact-details"
                  className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#584549]"
                >
                  {isCustomQuery ? "Your Message" : "Requirement Details"}
                </label>
                <textarea
                  id="contact-details"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={
                    isCustomQuery
                      ? "Write your personal query, preferred location, or callback time..."
                      : "Site location, shift coverage, or deployment scale..."
                  }
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#241417]/15 bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#241417] placeholder:text-[#8C7A7E] transition-all focus:border-[#5C111E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5C111E]/10"
                />
              </div>

              {/* Centered Submit Button */}
              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#5C111E] px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#420A14] sm:w-auto"
                >
                  Request a Call Back
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}