import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

const Header = ({ bgColor = "#fff" }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hideHeader, setHideHeader] = useState(false);
  const location = useLocation();

  const openSidebar = () => setSidebarOpen(true);
  const closeSidebar = () => setSidebarOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      const stickyEl = document.getElementById("sticky");
      if (stickyEl) {
        const rect = stickyEl.getBoundingClientRect();
        // Hide header when the sticky bar reaches top of viewport
        if (rect.top <= 10) {
          setHideHeader(true);
        } else {
          setHideHeader(false);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  const handleNavClick = (e, targetHash) => {
    closeSidebar();
    if (location.pathname === "/" && targetHash.startsWith("#")) {
      const el = document.getElementById(targetHash.replace("#", ""));
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const navClass = `ds-nav ${bgColor === "#fff" ? "ds-nav--bordered" : "ds-nav--borderless"}`;

  return (
    <>
      <div className={`dp-navwrap${hideHeader ? " is-hidden" : ""}`} style={{ background: bgColor }}>
        <header className={navClass}>
          <Link className="ds-nav__logo" to="/">
            <span className="ds-wordmark">TrueDial</span>
            <span className="ds-nav__subbrand">by boomerang</span>
          </Link>

          <ul className="ds-nav__links">
            <li>
              <Link className="ds-nav__link" to="/#platform" onClick={(e) => handleNavClick(e, "#platform")}>
                Platform
              </Link>
            </li>
            <li>
              <Link className="ds-nav__link" to="/pricing">
                Pricing
              </Link>
            </li>
            <li>
              <Link className="ds-nav__link" to="/#faq" onClick={(e) => handleNavClick(e, "#faq")}>
                Faq
              </Link>
            </li>
            <li>
              <Link className="ds-nav__link" to="/calculator">
                ROI Calculator
              </Link>
            </li>
          </ul>

          <div className="ds-nav__actions">
            <Link className="ds-btn ds-btn--secondary d-none d-md-inline-flex" to="/demo">
              <span>Book a demo</span>
            </Link>
            <button
              className="mobile-burger-btn d-lg-none"
              onClick={openSidebar}
              aria-label="Open menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </header>
      </div>

      {/* Sidebar Overlay */}
      <div
        className={`sidebar-overlay${sidebarOpen ? " is-open" : ""}`}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      {/* Mobile Slide-Over Sidebar */}
      <aside className={`mobile-sidebar${sidebarOpen ? " is-open" : ""}`}>
        <div className="sidebar-header">
          <Link className="ds-nav__logo" to="/" onClick={closeSidebar}>
            <span className="ds-wordmark">TrueDial</span>
            <span className="ds-nav__subbrand">by boomerang</span>
          </Link>
          <button
            className="sidebar-close-btn"
            onClick={closeSidebar}
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul>
            <li>
              <Link className="sidebar-link" to="/#platform" onClick={(e) => handleNavClick(e, "#platform")}>
                Platform
              </Link>
            </li>
            <li>
              <Link className="sidebar-link" to="/pricing" onClick={closeSidebar}>
                Pricing
              </Link>
            </li>
            <li>
              <Link className="sidebar-link" to="/#faq" onClick={(e) => handleNavClick(e, "#faq")}>
                Faq
              </Link>
            </li>
            <li>
              <Link className="sidebar-link" to="/calculator" onClick={closeSidebar}>
                ROI Calculator
              </Link>
            </li>
          </ul>
        </nav>

        <div className="sidebar-ctas">
          <Link className="ds-btn ds-btn--secondary w-100" to="/demo" onClick={closeSidebar}>
            <span>Book a demo</span>
          </Link>
          <Link className="ds-btn ds-btn--primary w-100" to="/calculator" onClick={closeSidebar}>
            <span>Calculate ROI</span>
          </Link>
        </div>
      </aside>
    </>
  );
};

export default Header;
