import React from "react";
import { Link } from "react-router-dom";
import Container from "../../ui/Container/Container";
import Card from "../../ui/Card/Card";
import "./OutcomeCards.css";

const OutcomeCards = ({
  title = "Real Outcomes for\nReal Sales Teams",
  subtitle = "Every number we deliver is verified against carrier data, live profiles, and\nconfirmed by a human before it hits your dialer."
}) => {
  const cards = [
    {
      cardClass: "oc-card-0",
      icon: (
        <svg className="oc-card-icon" width="48" height="48" viewBox="0 0 120 120" fill="none" stroke="#0a1620" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
          <defs><filter id="w1"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" /><feDisplacementMap in="SourceGraphic" scale="3" /></filter></defs>
          <g filter="url(#w1)">
            <path d="M35 29 C28 31 23 38 25 48 C30 67 50 88 71 94 C81 97 88 92 90 86 L91 80 C91 77 89 75 86 74 L76 70 C73 69 70 70 68 73 L65 78 C54 72 46 63 41 53 L46 50 C49 48 50 45 49 42 L45 32 C44 29 41 27 38 28 Z" />
            <path d="M69 31 C79 33 86 40 88 50" />
            <path d="M71 17 C88 20 100 32 103 48" />
          </g>
        </svg>
      ),
      stat: "+500%",
      statTitle: "Higher connect rate",
      body: "Dead and wrong numbers burn rep hours and ruin morale. TrueDial filters them out before you dial."
    },
    {
      cardClass: "oc-card-1",
      icon: (
        <svg className="oc-card-icon" width="120" height="120" viewBox="0 0 120 120" fill="none" stroke="#0a1620" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
          <defs><filter id="w2"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" /><feDisplacementMap in="SourceGraphic" scale="3" /></filter></defs>
          <g filter="url(#w2)">
            <path d="M24 35 C45 32 76 33 96 34 C97 55 96 78 95 97 C72 99 47 99 25 97 C23 76 24 56 24 35 Z" />
            <path d="M25 53 C48 51 72 52 95 54" />
            <path d="M42 23 L43 41" />
            <path d="M78 23 L77 41" />
            <path d="M44 76 L55 86 L77 64" />
          </g>
        </svg>
      ),
      stat: "5–8x",
      statTitle: "More meetings per rep",
      body: "Same 1,000 dials, 5x to 8x more conversations with real decision makers on your target list."
    },
    {
      cardClass: "oc-card-2",
      icon: (
        <svg className="oc-card-icon" width="48" height="48" viewBox="0 0 120 120" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
          <defs><filter id="w3"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="11" /><feDisplacementMap in="SourceGraphic" scale="3" /></filter></defs>
          <g filter="url(#w3)">
            <path d="M60 36 C80 35 94 50 94 68 C95 87 79 101 60 101 C40 102 25 87 26 67 C26 49 41 36 60 36 Z" />
            <path d="M60 68 L60 51" />
            <path d="M60 68 L73 76" />
            <path d="M52 20 L68 21" />
            <path d="M60 21 L60 35" />
            <path d="M85 41 L92 34" />
          </g>
        </svg>
      ),
      stat: "48 hours",
      statTitle: "Impact in days, not quarters",
      body: "Verified numbers land straight in your dialer in 24–48 hours, so reps see results in week one."
    }
  ];

  return (
    <section className="sec container ro oc-sec">
      <Container className="head-c oc-head">
        <h2 className="ds-h2 oc-h2">
          {title.split("\n").map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < title.split("\n").length - 1 && <br />}
            </React.Fragment>
          ))}
        </h2>
        <p className="ds-body oc-lead">
          {subtitle.split("\n").map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < subtitle.split("\n").length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>
      </Container>

      <div className="oc-grid">
        {cards.map((card, idx) => (
          <Card
            key={idx}
            className={`oc-card ${card.cardClass}`}
          >
            <div className="oc-card-top-icon">
              {card.icon}
            </div>
            <div className="oc-card-stat-wrap">
              <div className="oc-card-stat">
                {card.stat}
              </div>
            </div>
            <div>
              <h3 className="oc-card-title">
                {card.statTitle}
              </h3>
              <p className="oc-card-body">
                {card.body}
              </p>
            </div>
          </Card>
        ))}
      </div>

      <div className="oc-btn-wrap">
        <Link
          className="ds-btn ds-btn--primary oc-btn"
          to="/pricing"
        >
          <span>Request pricing</span>
        </Link>
      </div>
    </section>
  );
};

export default OutcomeCards;
