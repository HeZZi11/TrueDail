import React from "react";
import Container from "../../ui/Container/Container";
import "./Platform.css";

const Platform = ({
  title = "Dial People, Not Guesses",
  subtitle = "Pull prospects from anywhere, get verified direct dials back, and give every rep a list they can trust."
}) => {
  return (
    <section className="dark ro" id="platform">
      <Container className="head-c platform__head">
        <h2 className="ds-h2 platform__title">
          {title}
        </h2>
        <p className="ds-lead platform__subtitle">
          {subtitle}
        </p>
      </Container>
      <div className="dap-box" id="dap-box">
        <iframe
          src="/data-activation-v3.html"
          title="Data Activation Platform"
          className="dap-frame dap-iframe"
          id="dap-frame"
          scrolling="no"
        />
      </div>
    </section>
  );
};

export default Platform;
