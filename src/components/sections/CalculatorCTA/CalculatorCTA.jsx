import React from "react";
import { Link } from "react-router-dom";
import Container from "../../ui/Container/Container";
import "./CalculatorCTA.css";

const CalculatorCTA = ({
  eyebrow = "Book your demo now",
  title = "Let’s Review Your Results",
  paragraph = "Ready to put verified dials to work? Book a 30-minute session to see exactly how these results will impact your pipeline.",
  buttonText = "Schedule a demo",
  buttonLink = "/demo",
  imageSrc = "/calc-cta.png",
  imageAlt = "Rep reviewing results"
}) => {
  return (
    <section className="cx-cta">
      <Container className="cx-cta-container">
        <div style={{ justifySelf: "start", width: "100%", maxWidth: "none" }}>
          <img
            src={imageSrc}
            alt={imageAlt}
            style={{ display: "block", width: "100%", height: "auto" }}
          />
        </div>
        <div className="cx-cta__t">
          <span className="cx-eb">{eyebrow}</span>
          <h2
            className="cx-h2"
            style={{ fontSize: "48px", lineHeight: "48px", color: "#1a1a1a" }}
          >
            {title}
          </h2>
          <p className="cx-cta__p sf">{paragraph}</p>
          <Link className="cx-btn" to={buttonLink}>
            {buttonText}
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default CalculatorCTA;
