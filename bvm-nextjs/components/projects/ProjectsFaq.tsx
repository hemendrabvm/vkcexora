"use client";

import { useState } from "react";
import { projectsFaq } from "@/data/projects";
import FaqChevron from "@/components/faq/FaqChevron";

export default function ProjectsFaq() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="projects-faq-section position-relative">
      <div className="container position-relative z-10">
        <div className="row align-items-center mb-4 g-4">
          <div className="col-12 col-lg-8">
            <div className="who-badge d-inline-flex align-items-center gap-2 ind-anim-badge mb-3 anim-reveal">
              <img src="/images/h.png" alt="Icon" />
              <span>PORTFOLIO FAQ</span>
            </div>
            <h2 className="section-title text-white mb-0">
              Case Studies & Demos FAQ
            </h2>
          </div>
        </div>

        <div className="accordion custom-faq-accordion" id="projectsFaqAccordion">
          {projectsFaq.map((item, i) => {
            const id = `projFaqCollapse${i}`;
            const headingId = `projFaqHeading${i}`;
            const isOpen = openId === id;
            return (
              <div
                className="accordion-item faq-item spotlight-card ind-anim-card anim-reveal"
                key={item.q}
              >
                <h2 className="accordion-header" id={headingId}>
                  <button
                    className={`accordion-button faq-btn${isOpen ? "" : " collapsed"}`}
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : id)}
                  >
                    <span>{item.q}</span>
                    <FaqChevron />
                  </button>
                </h2>
                <div
                  id={id}
                  className={`accordion-collapse collapse${isOpen ? " show" : ""}`}
                  aria-labelledby={headingId}
                >
                  <div className="accordion-body faq-body-text text-bright-muted">
                    {item.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
