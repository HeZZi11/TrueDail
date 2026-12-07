import React from "react";
import Container from "../../ui/Container/Container";
import Card from "../../ui/Card/Card";
import "./WorksWithTools.css";

const WorksWithTools = ({
  title = "Works with the tools\nyou already trust",
  sameTitle = "What stays the same",
  sameBody = "Your reps, your process and the tools they use every day. TrueDial slots in behind the scenes, so there's no retraining, no new logins and no change to how your team works.",
  changesTitle = "What changes",
  changesBody = "The numbers they dial. Every contact is carrier-checked, identity-matched and confirmed by a person, so more calls reach the right buyer and more conversations turn into meetings."
}) => {
  return (
    <section className="sec ro tools-sec">
      <Container className="ben__head">
        <h2 className="ben__title ben__title--lg ben__title--tools">
          {title.split("\n").map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < title.split("\n").length - 1 && <br />}
            </React.Fragment>
          ))}
        </h2>
      </Container>
      <Container className="grid2 tools-grid">
        <Card className="ds-card ds-card--tint tools-card">
          <h3 className="ds-card__title ds-card__title--wc">{sameTitle}</h3>
          <div className="ds-card__body">
            <div aria-hidden="true" className="tools-card__icon-wrap">
              <svg width="56" height="56" className="tools-card__svg" viewBox="0 0 120 120" fill="none" stroke="#0a1620" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M40 52 L40 38 C40 26 49 18 60 18 C71 18 80 26 80 38 L80 52" />
                <path d="M28 53 C50 51 72 52 93 53 C94 70 94 86 93 102 C72 103 49 103 28 102 C27 86 27 70 28 53 Z" />
                <path d="M60 70 C64 70 66 73 66 76 C66 79 63 81 60 81 C57 81 54 79 54 76 C54 73 57 70 60 70 Z" />
                <path d="M60 81 L60 90" />
              </svg>
            </div>
            {sameBody}
          </div>
        </Card>

        <Card className="ds-card ds-card--tint tools-card">
          <h3 className="ds-card__title ds-card__title--wc">{changesTitle}</h3>
          <div className="ds-card__body">
            <div aria-hidden="true" className="tools-card__icon-wrap">
              <svg width="56" height="56" className="tools-card__svg" viewBox="0 0 120 120" fill="none" stroke="#0a1620" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 22 C36 20 58 21 76 22 C77 34 77 46 76 58 C62 59 48 59 38 59 L26 70 L27 59 L16 58 C15 46 15 34 16 22 Z" />
                <path d="M28 36 L62 35" />
                <path d="M28 47 L50 47" />
                <path d="M84 44 C92 44 99 44 104 45 C105 57 105 69 104 80 L96 81 L97 94 L84 81 C73 81 62 81 52 80 C51 75 51 71 51 67" />
              </svg>
            </div>
            {changesBody}
          </div>
        </Card>
      </Container>
    </section>
  );
};

export default WorksWithTools;
