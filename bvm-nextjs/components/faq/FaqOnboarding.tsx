"use client";

const STEPS = [
  {
    badge: "STEP 01 — DAY 1",
    badgeClass: "text-cyan",
    title: "Discovery & Mutual NDA",
    desc: "We execute mutual NDA paperwork immediately. Our Senior Dubai Architect conducts a 20-minute discovery workshop to define technical scope.",
  },
  {
    badge: "STEP 02 — DAY 3",
    badgeClass: "text-red",
    title: "Fixed-Price Sprint Proposal",
    desc: "You receive a technical architecture breakdown, sprint deliverable matrix, and fixed-price proposal within 24 business hours.",
  },
  {
    badge: "STEP 03 — DAY 7",
    badgeClass: "text-cyan",
    title: "Agile Kickoff & Staging",
    desc: "Dedicated engineering squad assigned. Sprint 1 begins, with working code deployed to your private staging server every fortnight.",
  },
];

export default function FaqOnboarding() {
  return (
    <section
      className="onboarding-process-section position-relative"
      id="faq-onboarding"
    >
      <div className="container position-relative z-10">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-12 col-lg-8">
            <div className="who-badge d-inline-flex align-items-center gap-2 ind-anim-badge mb-3 anim-reveal">
              <img src="/images/h.png" alt="Icon" />
              <span>ONBOARDING ROADMAP</span>
            </div>

            <h2 className="section-title text-white">
              Your Journey From Discovery to Code Launch
            </h2>
          </div>
        </div>

        <div className="row g-4">
          {STEPS.map((step) => (
            <div className="col-12 col-md-4" key={step.title}>
              <div className="onboarding-card spotlight-card ind-anim-card p-4 p-md-5 h-100 anim-reveal">
                <div className={`step-num-badge mb-3 ${step.badgeClass}`}>
                  {step.badge}
                </div>
                <h4 className="step-title text-white mb-3">{step.title}</h4>
                <p className="step-desc text-bright-muted mb-0">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
