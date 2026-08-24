"use client";

export default function ContactOffices() {
  return (
    <section className="offices-section position-relative">
      <div className="container position-relative z-10">
        <div className="row align-items-center mb-5 g-4">
          <div className="col-12 col-lg-6">
            <div className="who-badge d-inline-flex align-items-center gap-2 contact-anim-badge mb-3 anim-reveal">
              <img src="/images/h.png" alt="Icon" />
              <span>OUR PHYSICAL OFFICES</span>
            </div>
            <h2 className="office-title text-white mb-0">
              <span className="title-line-mask">
                <span className="title-line-inner anim-text-reveal">
                  Meet Us In Person in Dubai
                </span>
              </span>
            </h2>
          </div>
          <div className="col-12 col-lg-6">
            <p className="office-subtext contact-anim-subtext text-bright-muted mb-0 anim-reveal">
              Visit our headquarters in Dubai Silicon Oasis for face-to-face
              project discovery workshops and executive strategy sessions.
            </p>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-12 col-md-6">
            <div className="office-card spotlight-card contact-anim-elem p-4 p-md-5 anim-reveal">
              <div className="office-card-header d-flex justify-content-between align-items-start mb-3">
                <div>
                  <span className="office-badge-flag mb-2">UAE</span>
                  <h3 className="office-location-title text-white mb-0">
                    Dubai Headquarters
                  </h3>
                </div>
                <div className="office-time-pill">GST (UTC+4)</div>
              </div>

              <p className="office-address text-bright-muted mb-4">
                <i className="fa-solid fa-location-dot text-red me-2" />
                Dubai Silicon Oasis, IFZA Business Park, Building A1, Dubai,
                United Arab Emirates
              </p>

              <div className="dark-map-container rounded-3 overflow-hidden mb-4">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14448.337190131464!2d55.376839!3d25.124318!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f643f87b32813%3A0xb3e6a2b8e348981d!2sDubai%20Silicon%20Oasis!5e0!2m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dubai Silicon Oasis map"
                />
              </div>

              <div className="office-specs-row row g-3">
                <div className="col-6">
                  <div className="spec-box">
                    <div className="spec-label">Primary Focus</div>
                    <div className="spec-value text-white">
                      Strategy &amp; Management
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="spec-box">
                    <div className="spec-label">Support Hours</div>
                    <div className="spec-value text-white">
                      24/7 UAE Coverage
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="office-card spotlight-card contact-anim-elem p-4 p-md-5 anim-reveal">
              <div className="office-card-header d-flex justify-content-between align-items-start mb-3">
                <div>
                  <span className="office-badge-flag mb-2">IN</span>
                  <h3 className="office-location-title text-white mb-0">
                    Engineering Delivery Hub
                  </h3>
                </div>
                <div className="office-time-pill">IST (UTC+5:30)</div>
              </div>

              <p className="office-address text-bright-muted mb-4">
                <i className="fa-solid fa-location-dot text-red me-2" />
                Technology Park, Phase II, IT Development Zone, India
              </p>

              <div className="office-specs-row row g-3">
                <div className="col-6">
                  <div className="spec-box">
                    <div className="spec-label">Primary Focus</div>
                    <div className="spec-value text-white">
                      Core Engineering &amp; QA
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="spec-box">
                    <div className="spec-label">Team Capacity</div>
                    <div className="spec-value text-white">
                      120+ Software Developers
                    </div>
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
