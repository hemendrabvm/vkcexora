"use client";

const PILLARS = [
  {
    icon: "fa-solid fa-server",
    iconClass: "text-cyan",
    title: "UAE Data Sovereignty",
    desc: "Local cloud hosting on AWS me-central-1 and Azure UAE Data Centers.",
  },
  {
    icon: "fa-solid fa-lock",
    iconClass: "text-red",
    title: "AES-256 Encryption",
    desc: "Bank-grade end-to-end encryption for data at rest and in transit.",
  },
  {
    icon: "fa-solid fa-clipboard-check",
    iconClass: "text-cyan",
    title: "Regulatory Audit Ready",
    desc: "Built-in compliance logs for FTA VAT, Central Bank AML, and DHA.",
  },
  {
    icon: "fa-solid fa-code-branch",
    iconClass: "text-red",
    title: "100% IP Transfer",
    desc: "Full source code ownership transferred to your team upon delivery.",
  },
];

export default function SecurityScalability() {
  return (
    <section className="security-scalability-section position-relative">
      <img
        src="/images/2.png"
        className="section-bg-glow section-glow-right"
        alt="Background Glow"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />

      <div className="container position-relative z-10">
        <div className="spotlight-card ind-anim-card p-4 p-lg-5 anim-reveal">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-5">
              <div className="security-media-box position-relative overflow-hidden rounded-4">
                <div className="image-reveal-wrapper">
                  <div className="image-reveal-mask" />
                  <img
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80"
                    alt="Cybersecurity Server Room"
                    className="img-fluid image-reveal-img security-showcase-img"
                  />
                </div>
                <div className="floating-glass-badge">
                  <span className="badge-number text-cyan">
                    <i className="fa-solid fa-shield-halved me-1" /> ISO 27001
                  </span>
                  <span className="badge-label text-white">
                    SOC 2 Type II Certified
                  </span>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-7">
              <div className="security-content-block">
                <span className="badge-sub-title text-cyan mb-2 d-block">
                  ZERO-TRUST ARCHITECTURE
                </span>
                <h2 className="text-white mb-3">
                  Enterprise Security & Local Data Sovereignty
                </h2>
                <p className="text-bright-muted mb-4">
                  Every platform engineered by BVM adheres strictly to Middle
                  East data residency laws, Central Bank protocols, and local
                  encryption standards. Your source code and customer data remain
                  100% protected.
                </p>

                <div className="row g-3">
                  {PILLARS.map((p) => (
                    <div className="col-12 col-md-6" key={p.title}>
                      <div className="security-pillar-box p-3 rounded-3 d-flex align-items-start gap-3">
                        <div className={`pillar-icon ${p.iconClass} fs-4 mt-1`}>
                          <i className={p.icon} />
                        </div>
                        <div>
                          <h5 className="text-white mb-1 small fw-bold">
                            {p.title}
                          </h5>
                          <p className="text-bright-muted extra-small mb-0">
                            {p.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
