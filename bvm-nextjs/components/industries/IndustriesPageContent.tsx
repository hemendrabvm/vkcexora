"use client";

import { useRef } from "react";
import ServicePageHeader from "@/components/services/ServicePageHeader";
import IndustryNav from "@/components/industries/IndustryNav";
import IndustrySpotlight from "@/components/industries/IndustrySpotlight";
import SolutionsAcross from "@/components/industries/SolutionsAcross";
import SecurityScalability from "@/components/industries/SecurityScalability";
import CTA from "@/components/home/CTA";
import {
  useAnimReveal,
  useAnimTextReveal,
  useImageReveals,
  useCtaGlow,
} from "@/animations/usePageAnimations";

export default function IndustriesPageContent() {
  const pageRef = useRef<HTMLDivElement>(null);

  useAnimReveal(pageRef);
  useAnimTextReveal(pageRef);
  useImageReveals(pageRef);
  useCtaGlow(pageRef);

  return (
    <div ref={pageRef}>
      <ServicePageHeader
        category="INDUSTRIES / SECTOR EXPERTISE"
        titleLine1="Software Engineered for the Sectors"
        titleLine2="Driving the UAE Economy."
        summary="Purpose-built platforms designed around local compliance, regulatory frameworks, and operational workflows across Dubai, Abu Dhabi, and the Middle East."
        trustTags={[
          {
            icon: "fa-solid fa-hospital text-cyan",
            text: "DHA / DOH Health",
          },
          {
            icon: "fa-solid fa-building-columns text-red",
            text: "Central Bank Fintech",
          },
          {
            icon: "fa-solid fa-file-invoice-dollar text-cyan",
            text: "FTA VAT E-Invoicing",
          },
        ]}
        floatingPills={[
          {
            position: "pill-top",
            icon: "fa-solid fa-industry text-cyan",
            text: "8 Core UAE Sectors",
          },
          {
            position: "pill-bottom-left",
            icon: "fa-solid fa-calculator text-red",
            text: "FTA VAT Certified",
          },
          {
            position: "pill-bottom-right",
            icon: "fa-solid fa-shield-halved text-cyan",
            text: "100% Data Sovereignty",
          },
        ]}
        showcaseImg="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80"
        showcaseAlt="UAE Industry & Real Estate"
        pillImg="/images/i2.png"
      />
      <IndustryNav />
      <IndustrySpotlight />
      <SolutionsAcross />
      <SecurityScalability />
      <CTA />
    </div>
  );
}
