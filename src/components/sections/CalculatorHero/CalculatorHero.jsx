import React from "react";
import Container from "../../ui/Container/Container";
import "./CalculatorHero.css";

const CalculatorHero = ({
  eyebrow = "Revenue impact calculator",
  title = "Calculate the Value of Verified Dials for Your Sales Team",
  lead = "See what changes when every number your reps dial is carrier-checked and human-verified: more live conversations, fewer wasted hours, and more pipeline."
}) => {
  return (
    <section className="cx-hero">
      <Container className="cx-hero-container">
        <div className="cx-hero__t">
          <span className="cx-eb">{eyebrow}</span>
          <h1 className="cx-h1">{title}</h1>
          <p className="cx-lead">{lead}</p>
          <a className="cx-btn" href="#calc">
            Calculate now
          </a>
        </div>
        <div className="cx-hero-img-wrap">
          <img src="/calc-hero.png" alt="Sales reps on calls" className="cx-hero-img" />
        </div>
      </Container>
    </section>
  );
};

export default CalculatorHero;
