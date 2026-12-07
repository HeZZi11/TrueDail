import React from "react";
import Container from "../../ui/Container/Container";
import Card from "../../ui/Card/Card";
import "./TeamBenefits.css";

const TeamBenefits = ({
  title = "The Outbound Data Engine That Works for Your Whole Team",
  items = [
    {
      icon: "/icon-headset.png",
      title: "Reps",
      body: "No more dead numbers or wrong people. Every dial on your list is verified, so you spend your day in real conversations, not voicemail."
    },
    {
      icon: "/icon-leaders.png",
      title: "Sales Leaders",
      body: "More conversations from the same team. TrueDial lifts connect rates and pipeline without adding headcount or new tools."
    },
    {
      icon: "/icon-sliders.png",
      title: "RevOps",
      body: "Clean, verified numbers flow straight into your CRM and dialer, so your data stays accurate and your stack stays simple."
    }
  ]
}) => {
  return (
    <section className="ben">
      <Container className="ben__head">
        <h2 className="ben__title">{title}</h2>
      </Container>
      <Container className="ben__grid">
        {items.map((item, idx) => (
          <Card key={idx} className="ben__card">
            <img
              src={item.icon}
              alt=""
              aria-hidden="true"
              className="ben__icon"
            />
            <h3 className="ben__t">{item.title}</h3>
            <p className="ben__b">{item.body}</p>
          </Card>
        ))}
      </Container>
    </section>
  );
};

export default TeamBenefits;
