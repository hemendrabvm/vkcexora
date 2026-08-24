"use client";

import FaqAccordion, { type FaqAccordionItem } from "./FaqAccordion";

const ITEMS: FaqAccordionItem[] = [
  {
    id: "prCollapseOne",
    headingId: "prHeadingOne",
    question: "How long does a typical enterprise software project take?",
    answer:
      "Typical custom enterprise software and ERP projects range from 8 to 16 weeks. We work in 2-week agile sprints, giving you clickable staging builds at the end of each sprint to track   in real-time.",
  },
  {
    id: "prCollapseTwo",
    headingId: "prHeadingTwo",
    question:
      "How do fixed-price proposals work if our scope evolves mid-project?",
    answer:
      "Every proposal is backed by a detailed discovery matrix locking down deliverables. If priorities evolve, we reprioritize the sprint backlog collaboratively before writing new code, ensuring zero unexpected invoices.",
  },
  {
    id: "prCollapseThree",
    headingId: "prHeadingThree",
    question: "What is the minimum budget required to build custom software?",
    answer:
      "Dedicated software platforms, MVPs, and custom ERP/CRM integrations start from $15,000 (AED 55,000). We provide a detailed fixed quote after our initial 20-minute discovery call.",
  },
  {
    id: "prCollapseFour",
    headingId: "prHeadingFour",
    question:
      "How quickly can project development begin after executing an NDA?",
    answer:
      "Once a mutual NDA is signed, our Dubai architectural team conducts a discovery workshop within 48 hours and delivers a technical roadmap within 24 business hours.",
  },
];

export default function FaqPricing() {
  return (
    <section
      className="faq-category-section position-relative"
      id="faq-pricing"
    >
      <img
        src="/images/2.png"
        className="section-bg-glow section-glow-right"
        alt="Background Glow"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />

      <div className="container position-relative z-10">
        <div className="row align-items-center mb-4 g-4">
          <div className="col-12 col-lg-6">
            <div className="who-badge d-inline-flex align-items-center gap-2 ind-anim-badge mb-3 anim-reveal">
              <img src="/images/h.png" alt="Icon" />
              <span>CATEGORY 01</span>
            </div>
            <h2 className="section-title text-white mb-0">
              Pricing, Timelines & Agile Sprints
            </h2>
          </div>
          <div className="col-12 col-lg-6">
            <p className="office-subtext ind-anim-subtext text-bright-muted mb-0 anim-reveal">
              Transparent, fixed-cost software development with working code
              delivered to your team every fortnight.
            </p>
          </div>
        </div>

        <div className="row g-4 g-lg-5 align-items-stretch">
          <div className="col-12 col-lg-5">
            <div className="faq-visual-card spotlight-card ind-anim-card p-4 h-100 d-flex flex-column justify-content-between position-relative overflow-hidden anim-reveal">
              <div className="visual-header mb-4">
                <span className="badge-sub-title text-cyan mb-2 d-block">
                  AGILE DELIVERY MODEL
                </span>
                <h3 className="text-white mb-2">2-Week Sprint Cadence</h3>
                <p className="text-bright-muted small mb-0">
                  Demonstrable working software delivered at the end of every
                  two-week sprint cycle.
                </p>
              </div>

              <div className="faq-visual-container position-relative rounded-4 overflow-hidden mt-3">
                <div className="image-reveal-wrapper">
                  <div className="image-reveal-mask" />
                  <img
                    src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=80"
                    alt="Agile Sprint Planning"
                    className="img-fluid image-reveal-img faq-showcase-img"
                  />
                </div>
                <div className="floating-glass-badge">
                  <span className="badge-number text-cyan">FIXED COST</span>
                  <span className="badge-label text-white">Zero Scope Creep</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <FaqAccordion accordionId="pricingFaqAccordion" items={ITEMS} />
          </div>
        </div>
      </div>
    </section>
  );
}
