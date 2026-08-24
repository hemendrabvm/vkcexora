"use client";

import { useEffect, useState } from "react";

const PILLS = [
  { href: "#healthcare", label: "Healthcare" },
  { href: "#finance", label: "Finance & Fintech" },
  { href: "#real-estate", label: "Real Estate" },
  { href: "#retail", label: "Retail & E-commerce" },
  { href: "#construction", label: "Construction" },
  { href: "#education", label: "Education" },
  { href: "#logistics", label: "Logistics" },
  { href: "#manufacturing", label: "Manufacturing" },
];

export default function IndustryNav() {
  const [active, setActive] = useState("#healthcare");

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash) setActive(window.location.hash);
    };
    window.addEventListener("hashchange", onHash);
    onHash();
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <section className="industry-nav-section position-relative">
      <div className="container position-relative z-10">
        <div className="industry-nav-wrapper p-2 rounded-pill">
          <div className="industry-nav-pills d-flex align-items-center justify-content-start justify-content-md-center flex-wrap gap-2">
            {PILLS.map((pill) => (
              <a
                key={pill.href}
                href={pill.href}
                className={`nav-pill-btn${active === pill.href ? " active" : ""}`}
                onClick={() => setActive(pill.href)}
              >
                {pill.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
