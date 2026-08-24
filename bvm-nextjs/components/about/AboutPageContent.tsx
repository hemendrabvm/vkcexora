"use client";

import { useRef } from "react";
import ServicePageHeader from "@/components/services/ServicePageHeader";
import AboutWho from "@/components/about/AboutWho";
import AboutTimeline from "@/components/about/AboutTimeline";
import AboutMission from "@/components/about/AboutMission";
import AboutNumbers from "@/components/about/AboutNumbers";
import AboutLeadership from "@/components/about/AboutLeadership";
import ChooseUs from "@/components/home/ChooseUs";
import Process from "@/components/home/Process";
import CTA from "@/components/home/CTA";
import {
  useAnimReveal,
  useAnimTextReveal,
  useImageReveals,
  useCounters,
  useCtaGlow,
} from "@/animations/usePageAnimations";
import { useAboutTimeline } from "@/animations/useAboutTimeline";

export default function AboutPageContent() {
  const pageRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useAnimReveal(pageRef);
  useAnimTextReveal(pageRef);
  useImageReveals(pageRef);
  useCounters(pageRef);
  useCtaGlow(pageRef);
  useAboutTimeline(timelineRef);

  return (
    <div ref={pageRef}>
      <ServicePageHeader
        category="COMPANY / ABOUT BVM"
        titleLine1="Architecting Digital Vision into"
        titleLine2="Enterprise Reality."
        summary="We are an enterprise software engineering firm based in Dubai, building custom ERP, AI automation, CRM, and cloud platforms for ambitious enterprises across Dubai, Abu Dhabi, and the Middle East."
        trustTags={[
          {
            icon: "fa-solid fa-building text-cyan",
            text: "Dubai HQ (Silicon Oasis)",
          },
          {
            icon: "fa-solid fa-award text-red",
            text: "15+ Years UAE Tech",
          },
          {
            icon: "fa-solid fa-users-gear text-cyan",
            text: "120+ Engineers",
          },
        ]}
        floatingPills={[
          {
            position: "pill-top",
            icon: "fa-solid fa-location-dot text-cyan",
            text: "Dubai Silicon Oasis",
          },
          {
            position: "pill-bottom-left",
            icon: "fa-solid fa-trophy text-red",
            text: "15+ Years Experience",
          },
          {
            position: "pill-bottom-right",
            icon: "fa-solid fa-shield-halved text-cyan",
            text: "100% In-House Team",
          },
        ]}
        showcaseImg="/images/who-2.png"
        showcaseAlt="BVM Dubai Team & Headquarters"
        pillImg="/images/who-2.png"
      />
      <AboutWho />
      <AboutTimeline trackRef={timelineRef} />
      <AboutMission />
      <ChooseUs />
      <AboutNumbers />
      <AboutLeadership />
      <Process badgeText="HOW WE WORK" />
      <CTA />
    </div>
  );
}
