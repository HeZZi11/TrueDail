import React from "react";
import Container from "../../ui/Container/Container";
import "./IncludedFeatures.css";

const IncludedFeatures = () => {
  const features = [
    {
      price: "$0",
      title: "Platform Fee",
      desc: "Full access to verification, sync and reporting during the pilot."
    },
    {
      price: "$0",
      title: "Setup Fee",
      desc: "We connect TrueDial to your CRM, sequences and dialer."
    },
    {
      price: "$0",
      title: "Onboarding Fee",
      desc: "Hands-on help from our team through your first campaign."
    },
    {
      price: "Free*",
      title: "Verified Dials",
      desc: "A verified sample from your own prospect list to test live."
    }
  ];

  return (
    <section className="inc-sec">
      <Container className="inc-container">
        <h2 className="pr-inc">
          Included in Every Plan
        </h2>

        <div className="inc-grid">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="inc-card"
            >
              <span className="pr-inp inc-price">
                {feat.price}
              </span>
              <span className="pr-int inc-title">
                {feat.title}
              </span>
              <p className="pr-ind inc-desc">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>

        <p className="pr-inn inc-footer-note">
          *All plans are paid upfront. No hidden fees, no per-seat charges.
        </p>
      </Container>
    </section>
  );
};

export default IncludedFeatures;
