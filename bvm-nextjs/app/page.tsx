"use client";

import { useRef } from "react";
import Hero from "@/components/home/Hero";
import Trusted from "@/components/home/Trusted";
import WhoWeAre from "@/components/home/WhoWeAre";
import Services from "@/components/home/Services";
import Industries from "@/components/home/Industries";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import ChooseUs from "@/components/home/ChooseUs";
import Technology from "@/components/home/Technology";
import Awards from "@/components/home/Awards";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import CTA from "@/components/home/CTA";
import {
  useAnimReveal,
  useAnimTextReveal,
  useImageReveals,
  useCounters,
  useCtaGlow,
} from "@/animations/usePageAnimations";

/**
 * Home page — full migration from static index.html
 * Section order matches static source exactly.
 */
export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);

  // Page-scoped generic animations (dedicated sections own their own hooks)
  useAnimReveal(pageRef);
  useAnimTextReveal(pageRef);
  useImageReveals(pageRef);
  useCounters(pageRef);
  useCtaGlow(pageRef);

  return (
    <div ref={pageRef}>
      <Hero />
      <Trusted />
      <WhoWeAre />
      <Services />
      <Industries />
      <FeaturedProjects />
      <ChooseUs />
      <Technology />
      <Awards />
      <Process />
      <Testimonials />
      <FAQ />
      <CTA />
    </div>
  );
}
