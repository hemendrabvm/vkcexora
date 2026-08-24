"use client";

import { useRef } from "react";
import ServicePageHeader from "@/components/services/ServicePageHeader";
import BlogNav from "./BlogNav";
import BlogFeatured from "./BlogFeatured";
import BlogGrid from "./BlogGrid";
import CTA from "@/components/home/CTA";
import { featuredPost, listingPosts } from "@/data/blogPosts";
import {
  useAnimReveal,
  useAnimTextReveal,
  useImageReveals,
  useCtaGlow,
} from "@/animations/usePageAnimations";

export default function BlogPageContent() {
  const headerRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const belowRef = useRef<HTMLDivElement>(null);

  useAnimReveal(headerRef);
  useAnimTextReveal(headerRef);
  useImageReveals(headerRef);

  useAnimReveal(featuredRef);
  useAnimTextReveal(featuredRef);
  useImageReveals(featuredRef);

  // CTA is in belowRef. CSS hides [class*="-line-inner"] until text-reveal runs.
  useAnimReveal(belowRef);
  useAnimTextReveal(belowRef);
  useCtaGlow(belowRef);

  return (
    <>
      <div ref={headerRef}>
        <ServicePageHeader
          category="RESOURCES / TECH INSIGHTS & ARTICLES"
          titleLine1="Enterprise Software Insights"
          titleLine2="for Middle East Leaders."
          summary="Architectural deep-dives, UAE VAT compliance guides, AI automation strategies, and enterprise mobile insights written by BVM's senior Dubai engineering team."
          trustTags={[
            {
              icon: "fa-solid fa-file-lines text-cyan",
              text: "Engineering Whitepapers",
            },
            {
              icon: "fa-solid fa-robot text-red",
              text: "AI & Automation",
            },
            {
              icon: "fa-solid fa-scale-balanced text-cyan",
              text: "UAE VAT Guides",
            },
          ]}
          floatingPills={[
            {
              position: "pill-top",
              icon: "fa-solid fa-globe text-cyan",
              text: "GCC Tech Insights",
            },
            {
              position: "pill-bottom-left",
              icon: "fa-solid fa-check-double text-red",
              text: "Verified Architecture",
            },
            {
              position: "pill-bottom-right",
              icon: "fa-solid fa-newspaper text-cyan",
              text: "Weekly Whitepapers",
            },
          ]}
          showcaseImg="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80"
          showcaseAlt="Enterprise software insights"
          pillImg="/images/faq.png"
        />
      </div>

      <BlogNav />
      <div ref={featuredRef}>
        <BlogFeatured post={featuredPost} />
      </div>
      <BlogGrid posts={listingPosts} />

      <div ref={belowRef}>
        <CTA />
      </div>
    </>
  );
}
