"use client";

const STEPS = [
  {
    num: "STEP 01",
    numClass: "text-cyan",
    title: "Architect Review",
    desc: "A Senior Dubai Architect reviews your submission and executes NDA paperwork within 4 hours.",
  },
  {
    num: "STEP 02",
    numClass: "text-red",
    title: "Discovery Session",
    desc: "We conduct a focused 20-minute video or in-person Dubai call to lock down technical specifications.",
  },
  {
    num: "STEP 03",
    numClass: "text-cyan",
    title: "Fixed-Price Proposal",
    desc: "You receive a transparent proposal with sprint deliverables, milestones, and guaranteed timeline.",
  },
];

export default function ContactOnboarding() {
  return (
    <section className="onboarding-process-section position-relative">
      <div className="container position-relative z-10">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-12 col-lg-8">
            <div className="who-badge d-inline-flex align-items-center gap-2 contact-anim-badge mb-3 anim-reveal">
              <img src="/images/h.png" alt="Icon" />
              <span>TRANSPARENT PROCESS</span>
            </div>

            <h2 className="section-title text-white">
              <span className="title-line-mask">
                <span className="title-line-inner anim-text-reveal">
                  What Happens After You Submit?
                </span>
              </span>
            </h2>
          </div>
        </div>

        <div className="row g-4">
          {STEPS.map((s) => (
            <div className="col-12 col-md-4" key={s.title}>
              <div className="onboarding-card spotlight-card contact-anim-elem p-4 anim-reveal">
                <div className={`step-num-badge mb-3 ${s.numClass}`}>
                  {s.num}
                </div>
                <h4 className="step-title text-white mb-2">{s.title}</h4>
                <p className="step-desc text-bright-muted mb-0">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
