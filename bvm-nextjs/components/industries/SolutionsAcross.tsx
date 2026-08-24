"use client";

const MODULES = [
  {
    icon: "fa-solid fa-chart-line",
    iconClass: "text-cyan",
    title: "BI & Executive Dashboards",
    desc: "Real-time data visualization aggregating cross-departmental metrics for fast decision-making.",
  },
  {
    icon: "fa-solid fa-file-invoice-dollar",
    iconClass: "text-red",
    title: "FTA VAT E-Invoicing",
    desc: "Automated e-invoicing pipelines certified for Federal Tax Authority compliance in the UAE.",
  },
  {
    icon: "fa-solid fa-network-wired",
    iconClass: "text-cyan",
    title: "Custom API Gateways",
    desc: "High-throughput microservices connecting third-party legacy databases securely.",
  },
  {
    icon: "fa-solid fa-user-shield",
    iconClass: "text-red",
    title: "Granular Role Permissions",
    desc: "Multi-tenant access control systems with automated audit logging and security encryption.",
  },
];

export default function SolutionsAcross() {
  return (
    <section className="solutions-across-section position-relative">
      <img
        src="/images/1.png"
        className="section-bg-glow section-glow-left"
        alt="Background Glow"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />

      <div className="container position-relative z-10">
        <div className="row align-items-center mb-5 g-4">
          <div className="col-12 col-lg-6">
            <div className="who-badge d-inline-flex align-items-center gap-2 ind-anim-badge mb-3 anim-reveal">
              <img src="/images/h.png" alt="Icon" />
              <span>CROSS-INDUSTRY ARCHITECTURE</span>
            </div>
            <h2 className="section-title text-white mb-0">
              Enterprise Software Modules Deployable Across Any Sector.
            </h2>
          </div>
          <div className="col-12 col-lg-6">
            <p className="office-subtext ind-anim-subtext text-bright-muted mb-0 anim-reveal">
              No matter your industry, our modular core components accelerate
              time-to-market while ensuring strict UAE data residency, security,
              and scalability.
            </p>
          </div>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-12 col-lg-7">
            <div className="row g-4 h-100">
              {MODULES.map((mod) => (
                <div className="col-12 col-md-6" key={mod.title}>
                  <div className="solution-card spotlight-card ind-anim-card p-4 h-100 anim-reveal">
                    <div className={`solution-icon-box ${mod.iconClass} mb-3`}>
                      <i className={`${mod.icon} fs-3`} />
                    </div>
                    <h4 className="card-title text-white mb-2">{mod.title}</h4>
                    <p className="card-desc text-bright-muted small mb-0">
                      {mod.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-12 col-lg-5">
            <div className="solutions-visual-showcase spotlight-card ind-anim-card p-4 p-md-5 h-100 d-flex flex-column justify-content-between position-relative overflow-hidden anim-reveal">
              <div className="visual-header mb-4">
                <span className="badge-sub-title text-cyan mb-2 d-block">
                  REAL-TIME DASHBOARD CORE
                </span>
                <h3 className="text-white mb-2">
                  Unified Enterprise Intelligence
                </h3>
                <p className="text-bright-muted small mb-0">
                  Custom dashboard modules integrated across logistics,
                  healthcare, retail, and real estate portals.
                </p>
              </div>

              <div className="visual-img-container position-relative rounded-4 overflow-hidden mt-3">
                <div className="image-reveal-wrapper">
                  <div className="image-reveal-mask" />
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"
                    alt="Enterprise Dashboard Interface"
                    className="img-fluid image-reveal-img solution-showcase-img"
                  />
                </div>
                <div className="visual-glass-overlay">
                  <div className="d-flex align-items-center gap-2">
                    <span className="live-pulse-dot" />
                    <span className="text-white fw-bold small">
                      Live Telemetry Engine
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
