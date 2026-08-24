"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { RefObject } from "react";

function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Dedicated Hero timeline — matches static animations.js hero().
 * Does NOT use generic .anim-reveal.
 */
export function useHeroAnimation(heroRef: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const heroSection = heroRef.current;
      if (!heroSection) return;

      const lines = heroSection.querySelectorAll(".hero-line-inner");
      if (lines.length) {
        gsap.set(lines, {
          y: "125%",
          rotateX: -28,
          opacity: 0,
          filter: "blur(14px)",
        });
      }

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Header lives outside the hero scope element — use a live element ref
      const headerEl = document.querySelector(".header-section");
      if (headerEl) {
        tl.fromTo(
          headerEl,
          { y: -50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 }
        );
      }

      tl.fromTo(
          heroSection.querySelectorAll(".hero-anim-badge"),
          { rotateX: -90, opacity: 0 },
          {
            rotateX: 0,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
          },
          "-=0.7"
        )
        .to(
          lines,
          {
            y: "0%",
            rotateX: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.3,
            stagger: 0.12,
            ease: "expo.out",
          },
          "-=0.6"
        )
        .fromTo(
          heroSection.querySelectorAll(".skyline-pill"),
          { scale: 0.35, rotate: -8 },
          {
            scale: 1,
            rotate: 0,
            duration: 1,
            ease: "elastic.out(1, 0.5)",
          },
          "-=0.9"
        )
        .fromTo(
          heroSection.querySelectorAll(".hero-anim-subtext"),
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          "-=0.8"
        )
        .fromTo(
          heroSection.querySelectorAll(".hero-anim-btn"),
          { y: 28, opacity: 0, scale: 0.88 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "back.out(2)",
          },
          "-=0.7"
        )
        .fromTo(
          heroSection.querySelectorAll(".hero-banner-img"),
          { x: 48, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.3 },
          "-=1.1"
        )
        .add(() => {
          const banner = heroSection.querySelector(".hero-banner-img");
          if (banner) {
            gsap.to(banner, {
              y: -16,
              duration: 3.4,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
          }
        });
    },
    { scope: heroRef, dependencies: [] }
  );
}
