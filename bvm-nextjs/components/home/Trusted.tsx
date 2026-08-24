"use client";

export default function Trusted() {
  return (
    <section className="trusted-section position-relative z-3">
      <div className="container position-relative z-10">
        <p className="trusted-label mb-4 text-center text-lg-start trusted-anim-label anim-reveal">
          Trusted by the world&apos;s most innovative teams
        </p>

        <div className="d-none d-lg-flex justify-content-between align-items-center gap-3 trusted-desktop-row">
          <div className="trusted-logo-card trusted-anim-card anim-reveal">
            <img
              src="/images/logo-1.png"
              alt="Y Combinator"
              className="trusted-logo-img"
            />
          </div>
          <div className="trusted-logo-card trusted-anim-card anim-reveal">
            <img
              src="/images/logo-2.png"
              alt="Coinbase"
              className="trusted-logo-img"
            />
          </div>
          <div className="trusted-logo-card trusted-anim-card anim-reveal">
            <img
              src="/images/logo-3.png"
              alt="a16z"
              className="trusted-logo-img"
            />
          </div>
          <div className="trusted-logo-card trusted-anim-card anim-reveal">
            <img
              src="/images/logo-4.png"
              alt="Blockchange"
              className="trusted-logo-img"
            />
          </div>
          <div className="trusted-logo-card trusted-anim-card anim-reveal">
            <img
              src="/images/logo-5.png"
              alt="Coinbase"
              className="trusted-logo-img"
            />
          </div>
        </div>

        <div className="d-lg-none trusted-mobile-marquee">
          <div className="marquee-track">
            <div className="trusted-logo-wrapper">
              <img
                src="/images/logo-1.png"
                alt="Y Combinator"
                className="trusted-logo-img"
              />
            </div>
            <div className="trusted-logo-wrapper">
              <img
                src="/images/logo-2.png"
                alt="Coinbase"
                className="trusted-logo-img"
              />
            </div>
            <div className="trusted-logo-wrapper">
              <img
                src="/images/logo-3.png"
                alt="a16z"
                className="trusted-logo-img"
              />
            </div>
            <div className="trusted-logo-wrapper">
              <img
                src="/images/logo-4.png"
                alt="Blockchange"
                className="trusted-logo-img"
              />
            </div>
            <div className="trusted-logo-wrapper">
              <img
                src="/images/logo-5.png"
                alt="Coinbase"
                className="trusted-logo-img"
              />
            </div>
            <div className="trusted-logo-wrapper">
              <img
                src="/images/logo-1.png"
                alt="Y Combinator"
                className="trusted-logo-img"
              />
            </div>
            <div className="trusted-logo-wrapper">
              <img
                src="/images/logo-2.png"
                alt="Coinbase"
                className="trusted-logo-img"
              />
            </div>
            <div className="trusted-logo-wrapper">
              <img
                src="/images/logo-3.png"
                alt="a16z"
                className="trusted-logo-img"
              />
            </div>
            <div className="trusted-logo-wrapper">
              <img
                src="/images/logo-4.png"
                alt="Blockchange"
                className="trusted-logo-img"
              />
            </div>
            <div className="trusted-logo-wrapper">
              <img
                src="/images/logo-5.png"
                alt="Coinbase"
                className="trusted-logo-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
