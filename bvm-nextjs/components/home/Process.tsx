"use client";

import { useRef } from "react";
import { useProcessStack } from "@/animations/usePageAnimations";

const STAGES = [
  {
    name: "Discovery",
    desc: "Deep-dive workshops to outline scope, define goals, and plan the technical architecture.",
    num: "1",
    className: "p-card-1",
  },
  {
    name: "UI/UX",
    desc: "Wireframes and prototypes you can click through to validate user flows.",
    num: "2",
    className: "p-card-2",
  },
  {
    name: "Development",
    desc: "Clean, robust, and highly scalable coding using cutting-edge technology stacks.",
    num: "3",
    className: "p-card-3",
  },
  {
    name: "Testing & QA",
    desc: "Rigorous automated and manual testing to ensure maximum performance and security.",
    num: "4",
    className: "p-card-4",
  },
  {
    name: "Deployment",
    desc: "Seamless launch into production with robust CI/CD pipelines and cloud setups.",
    num: "5",
    className: "p-card-5",
  },
  {
    name: "Support & Growth",
    desc: "24/7 proactive monitoring, regular updates, and continuous agile feature scaling.",
    num: "6",
    className: "p-card-6",
  },
];

type ProcessProps = {
  badgeText?: string;
  titleLine1?: string;
  titleLine2?: string;
};

export default function Process({
  badgeText = "DEVELOPMENT PROCESS",
  titleLine1 = "Six stages. One straight",
  titleLine2 = "line to launch.",
}: ProcessProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useProcessStack(sectionRef);

  return (
    <section
      className="process-section position-relative pb-0"
      ref={sectionRef}
    >
      <img
        src="/images/6.png"
        className="devlp-glow devlp-right"
        alt=""
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />

      <div className="container position-relative z-10">
        <div className="row g-5">
          <div className="col-12 col-lg-5">
            <div className="process-sticky-left">
              <div className="process-badge d-inline-flex align-items-center gap-2 mb-3 process-anim-badge anim-reveal">
                <img src="/images/h.png" alt="Icon" />
                <span>{badgeText}</span>
              </div>

              <h2 className="process-title text-white">
                <span className="process-line-mask">
                  <span className="process-line-inner anim-text-reveal">
                    {titleLine1}
                  </span>
                </span>
                <span className="process-line-mask">
                  <span className="process-line-inner anim-text-reveal">
                    {titleLine2}
                  </span>
                </span>
              </h2>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div className="process-cards-stack">
              {STAGES.map((stage) => (
                <div
                  key={stage.num}
                  className={`process-stack-card ${stage.className} process-anim-card`}
                >
                  <div className="process-card-content">
                    <h3 className="process-card-name">{stage.name}</h3>
                    <p className="process-card-desc">{stage.desc}</p>
                  </div>
                  <div className="process-card-number">{stage.num}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
