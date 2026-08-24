"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SERVICE_LINKS = [
  { href: "/custom-software-development", label: "Custom Software" },
  { href: "/erp-development", label: "ERP Development" },
  { href: "/crm-development", label: "CRM Development" },
  { href: "/mobile-apps", label: "Mobile Apps" },
  { href: "/web-development", label: "Website Development" },
];

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/industries", label: "Industries" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blogs" },
  { href: "/faq", label: "FAQ" },
];

export default function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const servicesDropdownRef = useRef<HTMLLIElement>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  // Header shrink on scroll
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 40);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    setNavOpen(false);
    setServicesOpen(false);
    document.body.classList.remove("nav-open");
  }, [pathname]);

  // Sync body class for mobile overlay
  useEffect(() => {
    if (navOpen) {
      document.body.classList.add("nav-open");
    } else {
      document.body.classList.remove("nav-open");
    }
  }, [navOpen]);

  // Close Services dropdown on outside click
  useEffect(() => {
    if (!servicesOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      const el = servicesDropdownRef.current;
      if (el && !el.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [servicesOpen]);

  const toggleNav = () => setNavOpen((v) => !v);

  const closeNav = () => {
    if (window.innerWidth < 992) {
      setNavOpen(false);
    }
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="header-section" ref={headerRef}>
      <div className="container">
        <nav className="navbar navbar-expand-lg navbar-dark custom-navbar-capsule py-2 px-4">
          <Link className="navbar-brand d-flex align-items-center" href="/">
            <div className="logo-wrapper">
              <img src="/images/logo.svg" alt="BVM Tech Limited Logo" />
            </div>
          </Link>

          <button
            className={`navbar-toggler custom-toggler ${navOpen ? "active" : ""}`}
            type="button"
            aria-controls="mainNavbar"
            aria-expanded={navOpen}
            aria-label="Toggle navigation"
            onClick={toggleNav}
          >
            <span className="toggler-icon-bar top-bar" />
            <span className="toggler-icon-bar middle-bar" />
            <span className="toggler-icon-bar bottom-bar" />
          </button>

          <div
            className={`collapse navbar-collapse ${navOpen ? "show" : ""}`}
            id="mainNavbar"
          >
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 align-items-center gap-lg-1">
              {NAV_LINKS.slice(0, 2).map((link) => (
                <li className="nav-item" key={link.href}>
                  <Link
                    className={`nav-link ${isActive(link.href) ? "active" : ""}`}
                    href={link.href}
                    onClick={closeNav}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              {/* Services dropdown — React-controlled (no Bootstrap JS) */}
              <li
                className={`nav-item dropdown custom-dropdown${servicesOpen ? " show" : ""}`}
                ref={servicesDropdownRef}
              >
                <button
                  type="button"
                  className="nav-link dropdown-toggle"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => setServicesOpen((v) => !v)}
                >
                  Services{" "}
                  <svg
                    className="dropdown-chevron-svg"
                    width="10"
                    height="6"
                    viewBox="0 0 10 6"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 1L5 5L9 1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <ul
                  className={`dropdown-menu dropdown-menu-dark premium-dropdown-menu${servicesOpen ? " show" : ""}`}
                >
                  {SERVICE_LINKS.map((s) => (
                    <li key={s.href}>
                      <Link
                        className="dropdown-item"
                        href={s.href}
                        onClick={() => {
                          setServicesOpen(false);
                          closeNav();
                        }}
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>

              {NAV_LINKS.slice(2).map((link) => (
                <li className="nav-item" key={link.href}>
                  <Link
                    className={`nav-link ${isActive(link.href) ? "active" : ""}`}
                    href={link.href}
                    onClick={closeNav}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="d-flex align-items-center">
              <Link
                href="/contact"
                className="btn btn-login-red rounded-pill fw-semibold magnetic-btn"
                onClick={closeNav}
              >
                <span className="btn-text">Contact</span>
                <span className="btn-sheen" />
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
