"use client";

import FaqAccordion, { type FaqAccordionItem } from "./FaqAccordion";

const ITEMS: FaqAccordionItem[] = [
  {
    id: "cmCollapseOne",
    headingId: "cmHeadingOne",
    question:
      "How do you ensure local UAE data sovereignty and cloud compliance?",
    answer:
      "We deploy all client enterprise platforms on localized UAE cloud infrastructure (AWS Middle East - me-central-1 or Azure UAE). Your operational data remains stored strictly within UAE borders.",
  },
  {
    id: "cmCollapseTwo",
    headingId: "cmHeadingTwo",
    question:
      "Are your ERP and invoicing platforms certified for Federal Tax Authority (FTA) VAT?",
    answer:
      "Yes. All custom ERP, accounting, and billing systems engineered by BVM feature built-in 5% VAT calculations, multi-currency reporting, and automated e-invoicing pipelines meeting FTA e-invoicing standards.",
  },
  {
    id: "cmCollapseThree",
    headingId: "cmHeadingThree",
    question:
      "How do your fintech and healthcare solutions meet Central Bank and DHA rules?",
    answer:
      "Our healthtech platforms feature NABIDH/DHA interoperable database pipelines, while our fintech wallet engines incorporate automated UAE Pass KYC verification and Central Bank AML audit logs.",
  },
  {
    id: "cmCollapseFour",
    headingId: "cmHeadingFour",
    question:
      "Do your systems support Arabic localization and right-to-left (RTL) interfaces?",
    answer:
      "Yes. Every mobile app, web portal, and dashboard we build includes native multi-language architecture with full English and Arabic (RTL) interface switching.",
  },
];

export default function FaqCompliance() {
  return (
    <section
      className="faq-category-section position-relative"
      id="faq-compliance"
    >
      <img
        src="/images/1.png"
        className="section-bg-glow section-glow-left"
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
              <span>CATEGORY 02</span>
            </div>
            <h2 className="section-title text-white mb-0">
              UAE & GCC Regulatory Compliance
            </h2>
          </div>
          <div className="col-12 col-lg-6">
            <p className="office-subtext ind-anim-subtext text-bright-muted mb-0 anim-reveal">
              Every line of code is engineered to comply with Federal Tax
              Authority, UAE Central Bank, DHA, and local data residency laws.
            </p>
          </div>
        </div>

        <div className="row g-4 g-lg-5 align-items-stretch flex-lg-row-reverse">
          <div className="col-12 col-lg-5">
            <div className="faq-visual-card spotlight-card ind-anim-card p-4 h-100 d-flex flex-column justify-content-between position-relative overflow-hidden anim-reveal">
              <div className="visual-header mb-4">
                <span className="badge-sub-title text-cyan mb-2 d-block">
                  MIDDLE EAST COMPLIANCE
                </span>
                <h3 className="text-white mb-2">Local UAE Cloud Hosting</h3>
                <p className="text-bright-muted small mb-0">
                  Zero cross-border data leakage. Hosted on AWS me-central-1 and
                  Azure UAE Data Centers.
                </p>
              </div>

              <div className="faq-visual-container position-relative rounded-4 overflow-hidden mt-3">
                <div className="image-reveal-wrapper">
                  <div className="image-reveal-mask" />
                  <img
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80"
                    alt="UAE Data Center Cybersecurity"
                    className="img-fluid image-reveal-img faq-showcase-img"
                  />
                </div>
                <div className="floating-glass-badge">
                  <span className="badge-number text-red">FTA VAT</span>
                  <span className="badge-label text-white">
                    E-Invoicing Ready
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <FaqAccordion accordionId="complianceFaqAccordion" items={ITEMS} />
          </div>
        </div>
      </div>
    </section>
  );
}
