"use client";

export default function AboutMission() {
  return (
    <section className="about-mission-section position-relative">
      <div className="container position-relative z-10">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-12 col-lg-8">
            <div className="choose-badge d-inline-flex align-items-center gap-2 mb-3 about-anim-badge anim-reveal">
              <img src="/images/h.png" alt="Icon" />
              <span>PURPOSE & FUTURE</span>
            </div>

            <h2 className="choose-title text-white">
              <span className="about-line-mask">
                <span className="about-line-inner anim-text-reveal">
                  What Drives Us Today.
                </span>
              </span>
              <span className="about-line-mask">
                <span className="about-line-inner anim-text-reveal">
                  Where We Are Headed Tomorrow.
                </span>
              </span>
            </h2>
          </div>
        </div>

        <div className="row g-4 mission-grid-container">
          <div className="col-12 col-lg-6">
            <div className="mission-vision-card cyan-theme mission-anim-panel anim-reveal">
              <div className="card-glass-sheen" />
              <div className="card-content-wrap">
                <div className="card-tag-badge cyan-tag mb-4">
                  <span className="tag-dot" />
                  <span>OUR MISSION</span>
                </div>
                <h3 className="panel-headline text-white mb-3">
                  Empowering UAE Enterprises with Digital Sovereignty
                </h3>
                <p className="panel-desc mb-0">
                  To architect custom, highly secure software platforms that
                  eliminate technical debt, automate complex workflows, and give
                  Middle Eastern business leaders absolute control over their
                  digital infrastructure.
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="mission-vision-card red-theme vision-anim-panel anim-reveal">
              <div className="card-glass-sheen" />
              <div className="card-content-wrap">
                <div className="card-tag-badge red-tag mb-4">
                  <span className="tag-dot" />
                  <span>OUR VISION</span>
                </div>
                <h3 className="panel-headline text-white mb-3">
                  Pioneering the Next Era of GCC Technology Leadership
                </h3>
                <p className="panel-desc mb-0">
                  To stand as the undisputed technology engineering standard
                  across the Middle East—setting new benchmarks in enterprise AI
                  automation, cloud microservices, and regional digital
                  transformation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
