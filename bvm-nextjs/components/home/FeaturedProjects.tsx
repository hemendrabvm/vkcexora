"use client";

import Link from "next/link";

const PROJECTS = [
  {
    className: "p-card-1",
    img: "/images/p1.png",
    alt: "MediConnect Patient Booking App",
    tags: ["Flutter", "Laravel", "MySQL", "Firebase"],
    title: "MediConnect — Patient Booking App",
    desc: "Developed a secure and user-friendly healthcare application that simplified appointment scheduling, doctor availability, patient management, and digital consultations.",
    stats: [
      { target: "50", label: "Faster Appointment Booking", suffix: "%" },
      {
        target: "35",
        label: "Reduction in No-Show Appointments",
        suffix: "%",
      },
    ],
  },
  {
    className: "p-card-2",
    img: "/images/p2.png",
    alt: "Enterprise Logistics Portal",
    tags: ["Laravel", "React", "MySQL", "AWS"],
    title: "Apex Logistics — Fleet Management",
    desc: "Engineered a real-time tracking and scheduling software solution that integrated routing algorithms to reduce fuel consumption and optimize delivery timelines.",
    stats: [
      { target: "40", label: "Fleet Efficiency Increase", suffix: "%" },
      { target: "20", label: "Fuel Cost Reduction", suffix: "%" },
    ],
  },
  {
    className: "p-card-3",
    img: "/images/p3.png",
    alt: "Fintech Wallet UI",
    tags: ["VueJS", "Python", "Django", "Postgres"],
    title: "PaySafe — Digital Wallet Core",
    desc: "Built a highly secure, transaction-heavy financial platform supporting localized digital wallets, instant peer-to-peer transfers, and automated micro-loans.",
    stats: null as null | { static: string; label: string }[],
    staticStats: [
      { value: "99.9%", label: "Core System Uptime" },
      { value: "4.8M", label: "Transactions Processed" },
    ],
  },
];

export default function FeaturedProjects() {
  return (
    <section className="featured-projects-section">
      <img src="/images/torch.png" alt="" className="torch-bg" />

      <div className="container position-relative z-3">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-12 col-lg-8">
            <div className="projects-badge d-inline-flex align-items-center gap-2 mb-4 projects-anim-badge">
              <img src="/images/h2.png" alt="Icon" />
              <span>FEATURED PROJECTS</span>
            </div>

            <h2 className="projects-title text-white">
              <span className="projects-line-mask">
                <span className="projects-line-inner anim-text-reveal">
                  Software that Moved
                </span>
              </span>
              <span className="projects-line-mask">
                <span className="projects-line-inner anim-text-reveal">
                  the Numbers
                </span>
              </span>
            </h2>
          </div>
        </div>

        <div className="projects-sticky-stack">
          {/* Project 1 */}
          <div className="project-stack-card p-card-1" data-cursor="VIEW">
            <div className="row align-items-center g-5">
              <div className="col-12 col-lg-6">
                <div className="project-media-wrapper">
                  <div className="image-reveal-wrapper">
                    <div className="image-reveal-mask" />
                    <img
                      src="/images/p1.png"
                      alt="MediConnect Patient Booking App"
                      className="img-fluid image-reveal-img project-mockup-img"
                    />
                  </div>
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div className="project-content-block">
                  <div className="project-tags-group d-flex flex-wrap gap-2 mb-3">
                    <span className="project-tag">Flutter</span>
                    <span className="project-tag">Laravel</span>
                    <span className="project-tag">MySQL</span>
                    <span className="project-tag">Firebase</span>
                  </div>
                  <h3 className="project-card-title text-white mb-3">
                    MediConnect — Patient Booking App
                  </h3>
                  <p className="project-card-desc mb-4">
                    Developed a secure and user-friendly healthcare application
                    that simplified appointment scheduling, doctor availability,
                    patient management, and digital consultations.
                  </p>
                  <div className="project-stats-row row g-0 mb-4 py-3 border-top border-bottom border-secondary border-opacity-20">
                    <div className="col-6">
                      <div className="stat-number text-white">
                        <span className="proj-counter" data-target="50">
                          0
                        </span>
                        %
                      </div>
                      <div className="stat-label">Faster Appointment Booking</div>
                    </div>
                    <div className="col-6 ps-3 border-start border-secondary border-opacity-20">
                      <div className="stat-number text-white">
                        <span className="proj-counter" data-target="35">
                          0
                        </span>
                        %
                      </div>
                      <div className="stat-label">
                        Reduction in No-Show Appointments
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/case-study/mediconnect"
                    className="btn btn-case-study rounded-pill fw-semibold magnetic-btn"
                  >
                    <span className="btn-text">View Case Study</span>
                    <span className="arrow-icon-wrapper">
                      <svg
                        className="diagonal-arrow-svg"
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1.5 10.5L10.5 1.5M10.5 1.5H3.5M10.5 1.5V8.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="btn-sheen" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-stack-card p-card-2" data-cursor="VIEW">
            <div className="row align-items-center g-5">
              <div className="col-12 col-lg-6">
                <div className="project-media-wrapper">
                  <div className="image-reveal-wrapper">
                    <div className="image-reveal-mask" />
                    <img
                      src="/images/p2.png"
                      alt="Enterprise Logistics Portal"
                      className="img-fluid image-reveal-img project-mockup-img"
                    />
                  </div>
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div className="project-content-block">
                  <div className="project-tags-group d-flex flex-wrap gap-2 mb-3">
                    <span className="project-tag">Laravel</span>
                    <span className="project-tag">React</span>
                    <span className="project-tag">MySQL</span>
                    <span className="project-tag">AWS</span>
                  </div>
                  <h3 className="project-card-title text-white mb-3">
                    Apex Logistics — Fleet Management
                  </h3>
                  <p className="project-card-desc mb-4">
                    Engineered a real-time tracking and scheduling software
                    solution that integrated routing algorithms to reduce fuel
                    consumption and optimize delivery timelines.
                  </p>
                  <div className="project-stats-row row g-0 mb-4 py-3 border-top border-bottom border-secondary border-opacity-20">
                    <div className="col-6">
                      <div className="stat-number text-white">
                        <span className="proj-counter" data-target="40">
                          0
                        </span>
                        %
                      </div>
                      <div className="stat-label">Fleet Efficiency Increase</div>
                    </div>
                    <div className="col-6 ps-3 border-start border-secondary border-opacity-20">
                      <div className="stat-number text-white">
                        <span className="proj-counter" data-target="20">
                          0
                        </span>
                        %
                      </div>
                      <div className="stat-label">Fuel Cost Reduction</div>
                    </div>
                  </div>
                  <Link
                    href="/case-study/apex-logistics"
                    className="btn btn-case-study rounded-pill fw-semibold magnetic-btn"
                  >
                    <span className="btn-text">View Case Study</span>
                    <span className="arrow-icon-wrapper">
                      <svg
                        className="diagonal-arrow-svg"
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1.5 10.5L10.5 1.5M10.5 1.5H3.5M10.5 1.5V8.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="btn-sheen" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="project-stack-card p-card-3" data-cursor="VIEW">
            <div className="row align-items-center g-5">
              <div className="col-12 col-lg-6">
                <div className="project-media-wrapper">
                  <div className="image-reveal-wrapper">
                    <div className="image-reveal-mask" />
                    <img
                      src="/images/p3.png"
                      alt="Fintech Wallet UI"
                      className="img-fluid image-reveal-img project-mockup-img"
                    />
                  </div>
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div className="project-content-block">
                  <div className="project-tags-group d-flex flex-wrap gap-2 mb-3">
                    <span className="project-tag">VueJS</span>
                    <span className="project-tag">Python</span>
                    <span className="project-tag">Django</span>
                    <span className="project-tag">Postgres</span>
                  </div>
                  <h3 className="project-card-title text-white mb-3">
                    PaySafe — Digital Wallet Core
                  </h3>
                  <p className="project-card-desc mb-4">
                    Built a highly secure, transaction-heavy financial platform
                    supporting localized digital wallets, instant peer-to-peer
                    transfers, and automated micro-loans.
                  </p>
                  <div className="project-stats-row row g-0 mb-4 py-3 border-top border-bottom border-secondary border-opacity-20">
                    <div className="col-6">
                      <div className="stat-number text-white">99.9%</div>
                      <div className="stat-label">Core System Uptime</div>
                    </div>
                    <div className="col-6 ps-3 border-start border-secondary border-opacity-20">
                      <div className="stat-number text-white">4.8M</div>
                      <div className="stat-label">Transactions Processed</div>
                    </div>
                  </div>
                  <Link
                    href="/case-study/paysafe"
                    className="btn btn-case-study rounded-pill fw-semibold magnetic-btn"
                  >
                    <span className="btn-text">View Case Study</span>
                    <span className="arrow-icon-wrapper">
                      <svg
                        className="diagonal-arrow-svg"
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1.5 10.5L10.5 1.5M10.5 1.5H3.5M10.5 1.5V8.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="btn-sheen" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
