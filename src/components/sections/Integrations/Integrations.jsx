import React from "react";
import Container from "../../ui/Container/Container";
import "./Integrations.css";

const Integrations = ({
  eyebrow = "INTEGRATIONS",
  title = "Keep Your Stack. \nUpgrade Your Dials.",
  subtitle = "Send verified direct dials straight to Salesforce, HubSpot, Google Sheets, or \nanywhere else with Zapier.",
  caption = "And 5,000+ more apps through Zapier"
}) => {
  const logos = [
    { src: "/logos/salesforce.png", alt: "Salesforce", className: "integrations-logo-0" },
    { src: "/logos/hubspot.png", alt: "HubSpot", className: "integrations-logo-1" },
    { src: "/logos/rainbow.png", alt: "Integration", className: "integrations-logo-2" },
    { src: "/logos/sheets.png", alt: "Google Sheets", className: "integrations-logo-3" },
    { src: "/logos/zapier.png", alt: "Zapier", className: "integrations-logo-4" },
    { src: "/logos/logo6.png", alt: "Integration", className: "integrations-logo-5" },
    { src: "/logos/logo7.png", alt: "Integration", className: "integrations-logo-6" }
  ];

  return (
    <section className="sec ro integrations-sec">
      <Container className="head-c integrations-head">
        <span className="ds-eyebrow integrations-eyebrow">
          <strong>{eyebrow}</strong>
        </span>
        <h2 className="ds-h2 integrations-h2">
          {title.split("\n").map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < title.split("\n").length - 1 && <br />}
            </React.Fragment>
          ))}
        </h2>
        <p className="ds-lead integrations-lead">
          {subtitle.split("\n").map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < subtitle.split("\n").length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>
      </Container>
      <Container className="logos">
        {logos.map((logo, idx) => (
          <img
            key={idx}
            src={logo.src}
            alt={logo.alt}
            className={`integrations-logo ${logo.className}`}
          />
        ))}
      </Container>
      <div className="ds-caption integrations-caption">
        <em>{caption}</em>
      </div>
    </section>
  );
};

export default Integrations;
