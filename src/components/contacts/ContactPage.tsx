"use client";

import React, { useState } from "react";
import { PageHeader } from "../ui/PageHeader";
import { CenterLocator3D } from "./CenterLocator3D";
import { ConsultationFormSection } from "./ConsultationFormSection";

const SERVICES = [
  "Industrial Security",
  "Mining Security",
  "Executive & Escort Security",
  "Institutional & Corporate",
  "Event & Crowd Management",
  "Skill Training & Manpower",
] as const;

const OFFICE_ADDRESS =
  "301/302, Girdhar Plaza, Opp Gaushala, Harmu Bypass Road, Ranchi-834001, Jharkhand, India";


export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#241417] selection:bg-[#5C111E] selection:text-white">
      <PageHeader
        breadcrumbs={[{ label: "Contact" }]}
        title="Contact Us"
        subtitle="Tell us about your requirement. We respond within one business day."
      />
      <CenterLocator3D />

      <ConsultationFormSection />
    </div>
  );
}