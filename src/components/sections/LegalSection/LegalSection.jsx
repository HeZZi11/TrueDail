import React from "react";
import Container from "../../ui/Container/Container";
import "./LegalSection.css";

const LegalSection = ({ title, updatedDate, intro, sections = [] }) => {
  return (
    <main className="legal">
      <section className="legal-hero-sec">
        <h1 className="legal-hero-h1">
          {title}
        </h1>
      </section>

      <Container className="legal__body">
        <section className="legal-block">
          <h2 className="legal-h2">
            Overview
          </h2>
          <p className="legal-updated">
            Last updated: {updatedDate}
          </p>
          {intro && (typeof intro === 'string' ? <p>{intro}</p> : intro)}
        </section>

        {sections.map((sec, idx) => (
          <section key={idx} className="legal-block">
            <h2 className="legal-h2">
              {sec.heading}
            </h2>
            {sec.content}
          </section>
        ))}
      </Container>
    </main>
  );
};

export default LegalSection;
