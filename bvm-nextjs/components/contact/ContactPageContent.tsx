"use client";

import { useRef } from "react";
import ServicePageHeader from "@/components/services/ServicePageHeader";
import ContactMain from "./ContactMain";
import ContactOnboarding from "./ContactOnboarding";
import ContactOffices from "./ContactOffices";
import CTA from "@/components/home/CTA";
import {
  useAnimReveal,
  useAnimTextReveal,
  useImageReveals,
  useCtaGlow,
} from "@/animations/usePageAnimations";

export default function ContactPageContent() {
  const pageRef = useRef<HTMLDivElement>(null);

  useAnimReveal(pageRef);
  useAnimTextReveal(pageRef);
  useImageReveals(pageRef);
  useCtaGlow(pageRef);

  return (
    <div ref={pageRef}>
      <ServicePageHeader
        category="CONTACT / START A PROJECT"
        titleLine1="Let's Engineer Your Next"
        titleLine2="Big Advantage."
        summary="Share your project vision below. We sign mutual NDAs upfront and deliver fixed-price technical proposals within 24 business hours."
        trustTags={[
          {
            icon: "fa-solid fa-clock text-cyan",
            text: "24h Proposal SLA",
          },
          {
            icon: "fa-solid fa-file-signature text-red",
            text: "Mutual NDA Upfront",
          },
          {
            icon: "fa-solid fa-tags text-cyan",
            text: "Fixed-Price Quotes",
          },
        ]}
        floatingPills={[
          {
            position: "pill-top",
            icon: "fa-solid fa-bolt text-cyan",
            text: "24h Response SLA",
          },
          {
            position: "pill-bottom-left",
            icon: "fa-solid fa-building text-red",
            text: "Dubai Silicon Oasis HQ",
          },
          {
            position: "pill-bottom-right",
            icon: "fa-solid fa-lock text-cyan",
            text: "Mutual NDA First",
          },
        ]}
        showcaseImg="/images/faq.png"
        showcaseAlt="Contact BVM Tech Limited"
        pillImg="/images/faq.png"
      />
      <ContactMain />
      <ContactOnboarding />
      <ContactOffices />
      <CTA />
    </div>
  );
}
