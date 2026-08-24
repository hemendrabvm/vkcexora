"use client";

const CARDS = [
  {
    icon: "fa-solid fa-code",
    iconClass: "text-cyan",
    sub: "IP TRANSFER",
    subClass: "text-cyan",
    title: "100% Full Source Code Ownership",
    desc: "Upon final sprint sign-off, full repository control, database schemas, API keys, and deployment scripts are transferred directly to your organization with zero vendor lock-in.",
    tags: ["Full Git Repositories", "Zero Vendor Lock-In", "Transfer Documents"],
  },
  {
    icon: "fa-solid fa-headset",
    iconClass: "text-red",
    sub: "MAINTENANCE SLA",
    subClass: "text-red",
    title: "24/7 Dubai Support Coverage",
    desc: "Our Dubai-based support desk provides guaranteed response times for critical incidents, proactive server monitoring, and continuous security patching.",
    tags: ["15-Min Response SLA", "24/7 Server Monitoring", "Dubai Local Desk"],
  },
  {
    icon: "fa-solid fa-shield-virus",
    iconClass: "text-cyan",
    sub: "SECURITY PATCHING",
    subClass: "text-cyan",
    title: "Automated Vulnerability Audits",
    desc: "Continuous dependency updates, SSL auto-renewals, microservice health checks, and quarterly security vulnerability assessments to prevent downtime.",
    tags: ["Quarterly Audits", "SSL Auto-Renew", "Database Backups"],
  },
  {
    icon: "fa-solid fa-rocket",
    iconClass: "text-red",
    sub: "FEATURE SCALING",
    subClass: "text-red",
    title: "Agile Feature Backlog Scaling",
    desc: "As your business grows across the GCC, retain dedicated engineering capacity on demand for new feature rollouts, API additions, and performance scaling.",
    tags: ["On-Demand Sprints", "Feature Backlogs", "Dedicated Devs"],
  },
];

export default function FaqOwnership() {
  return (
    <section
      className="faq-category-section position-relative"
      id="faq-ownership"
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
        <div className="row align-items-center mb-5 g-4">
          <div className="col-12 col-lg-6">
            <div className="who-badge d-inline-flex align-items-center gap-2 ind-anim-badge mb-3 anim-reveal">
              <img src="/images/h.png" alt="Icon" />
              <span>CATEGORY 03 & 04</span>
            </div>
            <h2 className="section-title text-white mb-0">
              Code Ownership & Post-Launch SLAs
            </h2>
          </div>
          <div className="col-12 col-lg-6">
            <p className="office-subtext ind-anim-subtext text-bright-muted mb-0 anim-reveal">
              Complete intellectual property control transferred to your team,
              backed by round-the-clock proactive cloud maintenance in Dubai.
            </p>
          </div>
        </div>

        <div className="row g-4" id="faq-support">
          {CARDS.map((card) => (
            <div className="col-12 col-md-6" key={card.title}>
              <div className="ownership-card spotlight-card ind-anim-card p-4 p-md-5 h-100 anim-reveal">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className={`card-icon-badge ${card.iconClass}`}>
                    <i className={card.icon} />
                  </div>
                  <div>
                    <span
                      className={`badge-sub-title ${card.subClass} d-block`}
                    >
                      {card.sub}
                    </span>
                    <h4 className="text-white mb-0">{card.title}</h4>
                  </div>
                </div>
                <p className="text-bright-muted mb-4">{card.desc}</p>
                <div className="sector-specs-list d-flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <span className="spec-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
