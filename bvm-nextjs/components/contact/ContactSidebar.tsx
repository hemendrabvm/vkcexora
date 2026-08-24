"use client";

export default function ContactSidebar() {
  return (
    <div className="d-flex flex-column gap-4">
      <div className="sla-guarantee-card spotlight-card contact-anim-elem p-4 anim-reveal">
        <div className="d-flex align-items-center gap-3 mb-3">
          <div className="sla-icon-badge text-cyan">
            <i className="fa-solid fa-clock-rotate-left" />
          </div>
          <div>
            <span className="sla-mini-label text-cyan">FAST RESPONSE SLA</span>
            <h4 className="sla-title text-white mb-0">
              24-Hour Proposal Guarantee
            </h4>
          </div>
        </div>
        <p className="sla-desc text-bright-muted mb-0">
          Every submission is reviewed directly by a Senior Solution Architect
          in Dubai. You will receive a technical breakdown and fixed quote
          within 24 business hours.
        </p>
      </div>

      <div className="direct-channels-card spotlight-card contact-anim-elem p-4 anim-reveal">
        <div className="live-status-row d-flex align-items-center justify-content-between mb-4 pb-3 border-bottom border-secondary border-opacity-25">
          <div className="d-flex align-items-center gap-2">
            <span className="live-pulse-dot" />
            <span className="status-text text-white fw-bold">
              Dubai HQ Active
            </span>
          </div>
          <span className="status-time text-bright-muted small fw-semibold">
            GST (UTC+4)
          </span>
        </div>

        <h4 className="card-subtitle text-white mb-3">
          Direct Contact Channels
        </h4>

        <div className="contact-channel-list d-flex flex-column gap-3">
          <a
            href="mailto:hello@bvmtechlimited.com"
            className="channel-item d-flex align-items-center gap-3 p-3 rounded-3 text-decoration-none"
          >
            <div className="channel-icon-circle text-red">
              <i className="fa-solid fa-envelope" />
            </div>
            <div>
              <div className="channel-label text-bright-muted small">
                Email Inquiries
              </div>
              <div className="channel-value text-white fw-semibold">
                hello@bvmtechlimited.com
              </div>
            </div>
          </a>

          <a
            href="tel:+97143998820"
            className="channel-item d-flex align-items-center gap-3 p-3 rounded-3 text-decoration-none"
          >
            <div className="channel-icon-circle text-cyan">
              <i className="fa-solid fa-phone" />
            </div>
            <div>
              <div className="channel-label text-bright-muted small">
                Direct Phone (Dubai, UAE)
              </div>
              <div className="channel-value text-white fw-semibold">
                +971 4 399 8820
              </div>
            </div>
          </a>

          <a
            href="https://wa.me/971508821920"
            target="_blank"
            rel="noopener noreferrer"
            className="channel-item d-flex align-items-center gap-3 p-3 rounded-3 text-decoration-none highlight-whatsapp"
          >
            <div className="channel-icon-circle text-success">
              <i className="fa-brands fa-whatsapp" />
            </div>
            <div>
              <div className="channel-label text-bright-muted small">
                WhatsApp Quick Chat
              </div>
              <div className="channel-value text-white fw-semibold">
                +971 50 882 1920
              </div>
            </div>
          </a>
        </div>
      </div>

      <div className="security-note-box spotlight-card contact-anim-elem p-4 anim-reveal">
        <div className="d-flex align-items-start gap-3">
          <i className="fa-solid fa-shield-halved text-cyan fs-4 mt-1" />
          <div>
            <h5 className="text-white mb-1">Strict IP Protection</h5>
            <p className="text-bright-muted small mb-0">
              Your operational data, source code, and business models are
              covered under strict non-disclosure compliance from minute one.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
