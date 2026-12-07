import React from "react";
import Container from "../../ui/Container/Container";
import Button from "../../ui/Button/Button";
import "./Hero.css";

const Hero = ({
  titleLine1 = "Your Outbound Data",
  titleLine2 = "Engine for sourcing",
  accentText = "Verified Direct Dials",
  leadText = "Stop wasting dials on bad data. Get verified direct dials and give your reps a better shot at every conversation.",
  primaryBtnText = "Request a demo",
  primaryBtnLink = "/demo",
  secondaryBtnText = "Know more",
  secondaryBtnLink = "#platform"
}) => {
  return (
    <section className="hero">
      <Container className="hero__container">
        <h1 className="ds-h1 hero__h">
          {titleLine1}
          <br />
          {titleLine2}
          <br />
          <span className="hero__accent">
            <span className="ds-grad-text">{accentText}</span>
            <svg className="hero__underline" width="454" height="26" viewBox="0 0 454 26" fill="none">
              <path d="M2 22 C120 12 300 6 452 8" stroke="var(--ink, #000A1B)" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </span>
        </h1>
        <p className="ds-lead hero__lead">
          {leadText}
        </p>
        <div className="row-c">
          <Button variant="primary" to={primaryBtnLink}>
            {primaryBtnText}
          </Button>
          <Button variant="secondary" href={secondaryBtnLink}>
            {secondaryBtnText}
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
