import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = ({
  ctaTitle = "Turn Every Dial Into a Real\nConversation with TrueDial",
  ctaButtonText = "Request a demo",
  ctaButtonLink = "/demo"
}) => {
  return (
    <footer className="site-foot">
      <div className="site-foot__cta">
        <h2 className="site-foot__t">
          {ctaTitle.split("\n").map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < ctaTitle.split("\n").length - 1 && <br />}
            </React.Fragment>
          ))}
        </h2>
        <Link className="site-foot__btn" to={ctaButtonLink}>
          {ctaButtonText}
        </Link>
      </div>
      <div className="site-foot__bottom">
        <span className="ds-wordmark site-foot__wordmark">
          TrueDial
        </span>
        <div className="site-foot__legal">
          <span className="site-foot__tm">
            TrueDial<sup>TM</sup>
          </span>
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
