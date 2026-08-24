"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Single global Lenis instance for the entire app lifetime.
 *
 * ScrollTrigger integration matches the static site + Lenis docs:
 *   lenis.on('scroll', ScrollTrigger.update)
 *   gsap.ticker drives lenis.raf
 *
 * Route change:
 *   - Immediate scroll to 0 (no smooth animation)
 *   - NO ScrollTrigger.refresh() here
 *
 * Why no refresh on route change:
 *   useGSAP contexts on each page create/destroy their own ScrollTriggers via
 *   context.revert(). Calling global refresh() during/after navigation races with
 *   that cleanup and with Lenis scroll updates, which is what produced:
 *     TypeError: Cannot read properties of undefined (reading 'end')
 *
 *   Fresh ScrollTriggers created in useGSAP already measure positions on create.
 *   A global refresh is unnecessary and unsafe during App Router transitions.
 */
export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const isFirstMount = useRef(true);
  // Stable listener identity so off() can remove the exact same function
  const onScrollRef = useRef<() => void>(() => {
    ScrollTrigger.update();
  });

  // Create Lenis ONCE
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.body.classList.add("reduce-motion");
      return;
    }

    // Avoid double-init under Strict Mode remount edge cases
    if (lenisRef.current) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    (window as unknown as { lenis: Lenis }).lenis = lenis;

    const onScroll = onScrollRef.current;
    lenis.on("scroll", onScroll);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as unknown as { lenis?: Lenis }).lenis;
    };
  }, []);

  // Route change: immediate scroll reset ONLY. No ScrollTrigger.refresh().
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    const lenis = lenisRef.current;
    if (lenis) {
      // Prevent Lenis from emitting intermediate scroll events that would
      // call ScrollTrigger.update while the previous page context is reverting.
      // stop() cancels any in-flight smooth scroll; immediate jump follows.
      if (typeof lenis.stop === "function") {
        lenis.stop();
      }
      lenis.scrollTo(0, { immediate: true, force: true });
      if (typeof lenis.start === "function") {
        lenis.start();
      }
    } else if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return <>{children}</>;
}
