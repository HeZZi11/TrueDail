import React, { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../../ui/Container/Container";
import "./DemoHero.css";

const DemoHero = () => {
  const [formData, setFormData] = useState({
    first: "",
    last: "",
    email: "",
    phone: "",
    company: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.first || !formData.last || !formData.email || !formData.company) {
      setErrorMsg(true);
      return;
    }
    setErrorMsg(false);
    setIsSubmitted(true);
  };

  return (
    <section className="dp-hero">
      <Container className="dp-hero-container">
        {/* Left Column */}
        <div className="dp-hero-left">
          <h1 className="dp-h1">
            Book a demo.&nbsp;
            <br />
            Hear the
            <br />
            difference direct
            <br />
            dials make.
          </h1>
          <p className="dp-serif">
            <span className="dp-lead">
              Send us a sample of your prospect list and we'll verify it on the call. Every number is carrier-checked, matched to the right person, and confirmed by a human. See your real connect rate before you commit, in a 20-minute walkthrough built around your team.
            </span>
          </p>
        </div>

        {/* Right Column: Form Card */}
        <div id="demo-card" className="dp-demo-card">
          {!isSubmitted ? (
            <form id="demo-form" onSubmit={handleSubmit} className="dp-demo-form">
              <span className="dp-eyebrow">
                BOOK A DEMO
              </span>

              <div className="dp-form-row">
                <label className="dp-field-group">
                  <span className="dp-lbl">
                    First name
                  </span>
                  <input
                    className="dp-in"
                    type="text"
                    name="first"
                    placeholder="Your first name"
                    value={formData.first}
                    onChange={handleChange}
                    required
                  />
                </label>
                <label className="dp-field-group">
                  <span className="dp-lbl">
                    Last name
                  </span>
                  <input
                    className="dp-in"
                    type="text"
                    name="last"
                    placeholder="Your last name"
                    value={formData.last}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <label className="dp-field-group">
                <span className="dp-lbl">
                  Work email
                </span>
                <input
                  className="dp-in"
                  type="email"
                  name="email"
                  placeholder="Your work email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </label>

              <div className="dp-form-row">
                <label className="dp-field-group">
                  <span className="dp-lbl">
                    Phone number (optional)
                  </span>
                  <input
                    className="dp-in"
                    type="tel"
                    name="phone"
                    placeholder="(111) 111-1111"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </label>
                <label className="dp-field-group">
                  <span className="dp-lbl">
                    Company
                  </span>
                  <input
                    className="dp-in"
                    type="text"
                    name="company"
                    placeholder="Your company Ltd."
                    value={formData.company}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              {errorMsg && (
                <p className="dp-error-msg">
                  Please fill in every required field with a valid work email.
                </p>
              )}

              <p className="dp-legal">
                By submitting, you agree to TrueDial processing your details to arrange your demo, as described in our{" "}
                <Link to="/privacy" className="dp-legal-link">
                  Privacy Policy
                </Link>.
              </p>

              <div>
                <button
                  type="submit"
                  className="ds-btn ds-btn--primary dp-submit-btn"
                >
                  <span>BOOK MY DEMO</span>
                </button>
              </div>
            </form>
          ) : (
            <div id="demo-ok" className="dp-success-wrap">
              <span aria-hidden="true" className="dp-success-icon">
                <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.5 6.2l2.3 2.3 4.7-4.9" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h2 className="dp-success-h2">
                You're booked in
              </h2>
              <p className="dp-success-p">
                Thanks. We'll be in touch within one business day to confirm a time.
              </p>
              <Link className="ds-btn ds-btn--secondary dp-success-btn" to="/">
                <span>Back to home</span>
              </Link>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

export default DemoHero;
