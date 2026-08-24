"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    id: "collapseOne",
    heading: "headingOne",
    q: "How long does a typical project take?",
    a: "A typical custom software project takes between 8 to 16 weeks, depending on the scope and complexity. We work in two-week agile sprints, delivering working software at the end of each sprint so you can track progress in real-time.",
  },
  {
    id: "collapseTwo",
    heading: "headingTwo",
    q: "Do you work with startups or only large companies?",
    a: "We partner with businesses of all sizes—from early-stage startups looking to build an MVP to large enterprises requiring robust ERP, CRM, or AI solutions. Our processes are tailored to match your specific scale and goals.",
  },
  {
    id: "collapseThree",
    heading: "headingThree",
    q: "Where is your team based?",
    a: "Our core engineering, project management, and design teams are based right here in Dubai, UAE. This allows us to work closely with you during local business hours and provide on-site support whenever needed.",
  },
  {
    id: "collapseFour",
    heading: "headingFour",
    q: "Can you sign an NDA before we share project details?",
    a: "Absolutely. We prioritize intellectual property protection. We sign a mutual Non-Disclosure Agreement (NDA) before any detailed discovery calls, ensuring your data and proprietary ideas remain fully secured.",
  },
  {
    id: "collapseFive",
    heading: "headingFive",
    q: "What does it cost to build custom software in the UAE?",
    a: "Pricing depends on the project's scale, architecture complexity, and integrations. We provide transparent, fixed-cost proposals after our discovery phase, meaning you know the exact price before we write a single line of code.",
  },
  {
    id: "collapseSix",
    heading: "headingSix",
    q: "Do you provide support after launch?",
    a: "Yes, we provide 24/7 proactive monitoring, regular feature scaling, performance optimizations, and security updates as part of our post-launch maintenance plans to ensure your system continues to run flawlessly.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="faq-section position-relative">
      <img
        src="/images/7.png"
        className="fq-glow fq-right"
        alt=""
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
      <img
        src="/images/faqbg.png"
        className="faq-bg-glow"
        alt=""
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />

      <div className="container position-relative z-10">
        <div className="row g-5 align-items-stretch">
          <div className="col-12 col-lg-5 d-flex flex-column justify-content-between">
            <div>
              <div className="faq-badge d-inline-flex align-items-center gap-2 mb-3 faq-anim-badge anim-reveal">
                <img src="/images/h.png" alt="Icon" />
                <span>WHAT YOU NEED TO KNOW</span>
              </div>

              <h2 className="faq-title text-white mb-4">
                <span className="faq-line-mask">
                  <span className="faq-line-inner anim-text-reveal">
                    Frequently Asked
                  </span>
                </span>
                <span className="faq-line-mask">
                  <span className="faq-line-inner anim-text-reveal">
                    Questions
                  </span>
                </span>
              </h2>
            </div>

            <div className="faq-image-wrapper mt-auto">
              <div className="image-reveal-wrapper">
                <div className="image-reveal-mask" />
                <img
                  src="/images/faq.png"
                  alt="Professional working at desk"
                  className="img-fluid image-reveal-img faq-img"
                />
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div className="accordion custom-faq-accordion" id="faqAccordion">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className="accordion-item faq-item faq-anim-card anim-reveal"
                  >
                    <h2 className="accordion-header" id={item.heading}>
                      <button
                        className={`accordion-button faq-btn${isOpen ? "" : " collapsed"}`}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={item.id}
                        onClick={() => toggle(item.id)}
                      >
                        <span>{item.q}</span>
                        <svg
                          className="faq-chevron-svg"
                          width="12"
                          height="8"
                          viewBox="0 0 12 8"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M1 1.5L6 6.5L11 1.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </h2>
                    <div
                      id={item.id}
                      className={`accordion-collapse collapse${isOpen ? " show" : ""}`}
                      aria-labelledby={item.heading}
                    >
                      <div className="accordion-body faq-body-text">{item.a}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
