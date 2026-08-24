"use client";

import { useEffect, useState } from "react";
import { blogNavPills } from "@/data/blogPosts";

/**
 * Static blog.html uses anchor pills (not hide/show filters).
 * Preserve exact labels, order, and hash navigation.
 */
export default function BlogNav() {
  const [active, setActive] = useState("#all-articles");

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash) setActive(window.location.hash);
    };
    window.addEventListener("hashchange", onHash);
    onHash();
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <section className="faq-nav-section position-relative">
      <div className="container position-relative z-10">
        <div className="faq-nav-wrapper p-2 rounded-pill">
          <div className="faq-filter-pills d-flex align-items-center justify-content-start justify-content-md-center flex-wrap gap-2">
            {blogNavPills.map((pill) => (
              <a
                key={pill.href}
                href={pill.href}
                className={`faq-pill-btn${active === pill.href ? " active" : ""}`}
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
