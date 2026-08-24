"use client";

import { useRef } from "react";
import { useTechAnimation } from "@/animations/useTechAnimation";

const OUTER = [
  { angle: "0deg", glow: "glow-html", src: "/images/tech/t1.png", alt: "Tech 1" },
  { angle: "45deg", glow: "glow-css", src: "/images/tech/t2.png", alt: "Tech 2" },
  { angle: "90deg", glow: "glow-js", src: "/images/tech/t3.png", alt: "Tech 3" },
  { angle: "135deg", glow: "glow-angular", src: "/images/tech/t4.png", alt: "Tech 4" },
  { angle: "180deg", glow: "glow-vue", src: "/images/tech/t5.png", alt: "Tech 5" },
  { angle: "225deg", glow: "glow-next", src: "/images/tech/t6.png", alt: "Tech 6" },
  { angle: "270deg", glow: "glow-go", src: "/images/tech/t7.png", alt: "Tech 7" },
  { angle: "315deg", glow: "glow-pwa", src: "/images/tech/t8.png", alt: "Tech 8" },
];

const INNER = [
  { angle: "25deg", glow: "glow-react", src: "/images/tech/t9.png", alt: "Tech 9" },
  { angle: "76.4deg", glow: "glow-android", src: "/images/tech/t10.png", alt: "Tech 10" },
  { angle: "127.8deg", glow: "glow-ios", src: "/images/tech/t11.png", alt: "Tech 11" },
  { angle: "179.2deg", glow: "glow-flutter", src: "/images/tech/t12.png", alt: "Tech 12" },
  { angle: "230.6deg", glow: "glow-php", src: "/images/tech/t13.png", alt: "Tech 13" },
  { angle: "282deg", glow: "glow-java", src: "/images/tech/t14.png", alt: "Tech 14" },
  { angle: "333.4deg", glow: "glow-node", src: "/images/tech/t15.png", alt: "Tech 15" },
];

export default function Technology() {
  const sectionRef = useRef<HTMLElement>(null);
  useTechAnimation(sectionRef);

  return (
    <section className="technology-section position-relative" ref={sectionRef}>
      <div className="tech-orbit-container position-absolute tech-anim-orbit">
        <div className="tech-orbit-track track-outer">
          {OUTER.map((item) => (
            <div
              key={item.alt}
              className="tech-icon-orbit"
              style={
                {
                  ["--angle" as string]: item.angle,
                  ["--radius" as string]: "540px",
                } as React.CSSProperties
              }
            >
              <div className={`tech-bubble ${item.glow}`}>
                <img src={item.src} alt={item.alt} />
              </div>
            </div>
          ))}
        </div>

        <div className="tech-orbit-track track-inner">
          {INNER.map((item) => (
            <div
              key={item.alt}
              className="tech-icon-orbit"
              style={
                {
                  ["--angle" as string]: item.angle,
                  ["--radius" as string]: "410px",
                } as React.CSSProperties
              }
            >
              <div className={`tech-bubble ${item.glow}`}>
                <img src={item.src} alt={item.alt} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="tech-content-container text-center z-10">
        <div className="tech-badge d-inline-flex align-items-center gap-2 mb-3 tech-anim-badge">
          <img src="/images/h.png" alt="Icon" />
          <span>TECHNOLOGY</span>
        </div>

        <h2 className="tech-title text-white">
          <span className="tech-line-mask">
            <span className="tech-line-inner">Technologies We Use </span>
          </span>
          <span className="tech-line-mask">
            <span className="tech-line-inner">for AI Development in</span>
          </span>
          <span className="tech-line-mask">
            <span className="tech-line-inner">Dubai</span>
          </span>
        </h2>
      </div>
    </section>
  );
}
