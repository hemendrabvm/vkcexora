"use client";

import { useRef } from "react";
import Link from "next/link";
import { useServicesAnimation } from "@/animations/useServicesAnimation";
import { useServiceCards } from "@/animations/usePageAnimations";

const SERVICE_CARDS = [
  {
    idx: "01",
    title: "Custom Software Development",
    vertical: "Custom Software Development",
    desc: "Bespoke platforms engineered around how your business actually operates.",
    bg: "/images/s1.png",
    href: "/custom-software-development",
    active: true,
  },
  {
    idx: "02",
    title: "ERP Development",
    vertical: "ERP Development",
    desc: "Streamlined enterprise resources planning designed for scalable operational control.",
    bg: "/images/s2.png",
    href: "/erp-development",
  },
  {
    idx: "03",
    title: "CRM Development",
    vertical: "CRM Development",
    desc: "Maximize customer engagement and drive retention with tailor-made funnel architectures.",
    bg: "/images/s3.png",
    href: "/crm-development",
  },
  {
    idx: "04",
    title: "Mobile Applications",
    vertical: "Mobile Apps",
    desc: "Native iOS and Android digital experiences built for high-performance engagement.",
    bg: "/images/s4.png",
    href: "/mobile-apps",
  },
  {
    idx: "05",
    title: "Website Development",
    vertical: "Website Development",
    desc: "Build your digital presence with premium, highly performant web applications.",
    bg: "/images/s5.png",
    href: "/web-development",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  useServicesAnimation(sectionRef);
  useServiceCards(sectionRef);

  return (
    <section className="services-section position-relative" ref={sectionRef}>
      <img
        src="/images/services-bg.png"
        className="services-bg-glow"
        alt=""
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />

      <div className="container position-relative z-10">
        <div className="row align-items-center mb-5 g-4">
          <div className="col-12 col-lg-8">
            <div className="services-badge d-inline-flex align-items-center gap-2 services-anim-badge mb-3">
              <img src="/images/h.png" alt="Icon" />
              <span>OUR SERVICES</span>
            </div>

            <h2 className="services-title text-white mb-3">
              <span className="services-line-mask">
                <span className="services-line-inner">
                  Comprehensive Software Solutions
                </span>
              </span>
              <span className="services-line-mask">
                <span className="services-line-inner">
                  for Modern UAE Businesses
                </span>
              </span>
            </h2>

            <p className="services-subtext services-anim-subtext mb-0">
              From custom software and enterprise ERP systems to AI automation,
              mobile applications, and cloud solutions, we deliver end-to-end
              technology services tailored to your business goals.
            </p>
          </div>

          <div className="col-12 col-lg-4 d-flex justify-content-start justify-content-lg-end align-items-center">
            <Link
              href="/custom-software-development"
              className="btn btn-explore-services rounded-pill fw-semibold magnetic-btn services-anim-btn"
            >
              <span className="btn-text">Explore All Services</span>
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

        <div className="services-accordion-wrapper services-curtain-reveal">
          {SERVICE_CARDS.map((card) => (
            <div
              key={card.idx}
              className={`service-card${card.active ? " active" : ""}`}
              data-cursor="EXPLORE"
            >
              <div
                className="service-card-bg"
                style={{ backgroundImage: `url('${card.bg}')` }}
              />
              <div className="service-card-overlay" />
              <div className="card-index-tag">{card.idx}</div>
              <div className="collapsed-title-wrapper">
                <span className="vertical-title">{card.vertical}</span>
              </div>
              <div className="expanded-content-wrapper">
                <div className="card-text-mask">
                  <h4 className="expanded-title">{card.title}</h4>
                </div>
                <div className="card-text-mask">
                  <p className="expanded-desc">{card.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
