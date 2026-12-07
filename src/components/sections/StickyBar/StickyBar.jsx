import React from "react";
import { Link } from "react-router-dom";
import Container from "../../ui/Container/Container";
import "./StickyBar.css";

const StickyBar = () => {
  return (
    <div className="ds-sticky" id="sticky">
      <Container className="d-flex align-items-center justify-content-between w-100">
        <span className="ds-wordmark">TrueDial</span>
        <div className="ds-sticky__actions">
          <span aria-hidden="true"></span>
          <Link className="ds-btn ds-btn--on-green" to="/calculator">
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="sticky-svg-icon"
            >
              <circle cx="12" cy="12" r="9.5" />
              <path
                d="M15 9.2c-.4-1-1.5-1.7-3-1.7-1.7 0-3 .9-3 2.2 0 3 6 1.5 6 4.6 0 1.3-1.3 2.2-3 2.2-1.6 0-2.7-.7-3.1-1.8"
                strokeWidth="1.8"
              />
              <path d="M12 5.8v1.7M12 16.5v1.7" strokeWidth="1.8" />
            </svg>
            <span>CALCULATE ROI</span>
          </Link>
          <Link className="ds-btn ds-btn--on-green" to="/demo">
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="sticky-svg-icon"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>BOOK A DEMO</span>
          </Link>
        </div>
      </Container>
    </div>
  );
};

export default StickyBar;
