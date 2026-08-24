"use client";

const CARDS = [
  {
    icon: "fa-bolt-lightning",
    title: "Fast Delivery",
    desc: "Working software in your hands every two weeks, sprint by sprint.",
  },
  {
    icon: "fa-user-group",
    title: "Dedicated Team",
    desc: "The same engineers from kickoff to launch — no rotating strangers.",
  },
  {
    icon: "fa-wallet",
    title: "Fixed Cost",
    desc: "Clear scope, clear price, agreed before we write a line of code.",
  },
  {
    icon: "fa-file-shield",
    title: "NDA First",
    desc: "Your data and IP are protected before the first discovery call.",
  },
  {
    icon: "fa-arrows-rotate",
    title: "Agile Process",
    desc: "Priorities shift — our process absorbs change without losing pace.",
  },
  {
    icon: "fa-headset",
    title: "24×7 Support",
    desc: "A UAE-hours support line backed by a team that never really sleeps.",
  },
];

export default function ChooseUs() {
  return (
    <section className="choose-us-section position-relative">
      <img
        src="/images/5.png"
        className="choose-glow choose-right"
        alt=""
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />

      <div className="container position-relative z-10">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-12 col-lg-8">
            <div className="choose-badge d-inline-flex align-items-center gap-2 mb-3 choose-anim-badge anim-reveal">
              <img src="/images/h.png" alt="Icon" />
              <span>WHY UAE COMPANIES CHOOSE US</span>
            </div>

            <h2 className="choose-title text-white">
              <span className="choose-line-mask">
                <span className="choose-line-inner anim-text-reveal">
                  Delivery you can Set
                </span>
              </span>
              <span className="choose-line-mask">
                <span className="choose-line-inner anim-text-reveal">
                  your Clock by
                </span>
              </span>
            </h2>
          </div>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {CARDS.map((card) => (
            <div className="col" key={card.title}>
              <div className="choose-card choose-anim-card anim-reveal">
                <div className="choose-card-content position-relative z-2">
                  <div className="choose-card-icon mb-4">
                    <i className={`fa-solid ${card.icon}`} />
                  </div>
                  <h4 className="choose-card-title text-white mb-2">
                    {card.title}
                  </h4>
                  <p className="choose-card-desc">{card.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
