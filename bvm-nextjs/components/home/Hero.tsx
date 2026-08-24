"use client";

import { useRef } from "react";
import Link from "next/link";
import { useHeroAnimation } from "@/animations/useHeroAnimation";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  useHeroAnimation(heroRef);

  return (
    <section
      className="hero-section d-flex align-items-center position-relative glow-left glow-right"
      ref={heroRef}
    >
      <img
        src="/images/1.png"
        className="hero-bg-glow hero-bg-glow-left"
        alt=""
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
      <img
        src="/images/2.png"
        className="hero-bg-glow hero-bg-glow-right"
        alt=""
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />

      <div className="container position-relative z-10">
        <div className="row min-vh-80 align-items-center">
          <div className="col-12 col-lg-12 text-start position-relative hero-text-container">
            <div className="hero-shimmer-badge hero-anim-badge d-inline-flex align-items-center gap-2 mb-4">
              <img src="/images/h.png" alt="Icon" />
              <span className="badge-text">NEXT-GEN SOFTWARE SOLUTIONS</span>
              <span className="shimmer-line" />
            </div>

            <h1 className="hero-headline text-white mb-4">
              <span className="hero-line-mask">
                <span className="hero-line-inner">Enterprise software </span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-inner">
                  <span className="skyline-pill-container">
                    <span className="skyline-pill" />
                  </span>{" "}
                  built for{" "}
                </span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-inner">UAE Businesses.</span>
              </span>
            </h1>

            <p className="hero-subtext mb-5 hero-anim-subtext">
              Custom ERP, CRM, HRMS, mobile apps and AI solutions — engineered by
              a dedicated team that understands how Dubai, Abu Dhabi and Sharjah
              companies actually work.
            </p>

            <div className="hero-actions d-flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="btn btn-sky-blue hero-anim-btn d-inline-flex align-items-center justify-content-center px-4 py-3 rounded-pill fw-semibold magnetic-btn"
              >
                <span className="btn-text">Request Proposal</span>
                <span className="arrow-icon-wrapper">
                  <svg
                    className="diagonal-arrow-svg"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 12L12 2M12 2H4M12 2V10"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="btn-sheen" />
              </Link>

              <Link
                href="/contact"
                className="btn btn-consult-red hero-anim-btn d-inline-flex align-items-center justify-content-center px-4 py-3 rounded-pill fw-semibold magnetic-btn"
              >
                <span className="btn-text">Book Free Consultation</span>
                <span className="arrow-icon-wrapper">
                  <svg
                    className="diagonal-arrow-svg"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 12L12 2M12 2H4M12 2V10"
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

        <div className="hero-banner-absolute">
          <img
            src="/images/ui.png"
            alt="Enterprise Mobile App Mockup"
            className="img-fluid hero-banner-img"
          />
        </div>
      </div>
    </section>
  );
}
