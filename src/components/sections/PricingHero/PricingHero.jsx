import React from "react";
import { Link } from "react-router-dom";
import Container from "../../ui/Container/Container";
import "./PricingHero.css";

const PricingHero = ({
  pillText = "PRICED ON IMPACT, NOT HEADCOUNT",
  title = "Pay for Verified Dials,\nNot Guesses",
  lead = "Credits that match your targets, not your team size. Start small, prove it works, then scale when you're ready."
}) => {
  return (
    <section className="pr-hero-sec">
      <Container className="pr-hero-container">
        <span className="pr-pill">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5DBB73" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          {pillText}
        </span>

        <h1 className="pr-h1">
          {title.split("\n").map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < title.split("\n").length - 1 && <br />}
            </React.Fragment>
          ))}
        </h1>

        <p className="pr-lead">{lead}</p>

        <div className="pr-actions">
          <Link className="pr-btn pr-btn12 pr-btn-primary" to="/demo">
            Request pricing
          </Link>
          <Link className="pr-btn pr-btn12 pr-btn-secondary" to="/calculator">
            Calculate ROI
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default PricingHero;
