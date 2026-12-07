import React, { useEffect, useState } from "react";
import "./PilotTimeline.css";

const PilotTimeline = () => {
  const [isIn, setIsIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsIn(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="pilot-sec">
      <h2 className="pr-h pr-h--vde pilot-h2">
        Your Verified Dial Engine
        <br />
        for Outbound Teams
      </h2>

      <div className="pr-it pr-it28 pilot-sub">
        <p>Every number is carrier-checked, identity-matched and human-confirmed before it reaches your reps.</p>
      </div>

      <div className={`tl ${isIn ? "data-in" : ""}`} id="pr-tl" data-in={isIn ? "true" : undefined}>
        <div className="tl__line">
          <span className="tl__base"></span>
          <span className="tl__prog"></span>
        </div>
        <div className="tl__grid">
          <div className="tl__step" style={{ transitionDelay: "0s" }}>
            <span className="tl__dot" style={{ background: "#f3f6ef" }}></span>
            <span className="tl__k">DAY 1</span>
            <span className="tl__t">Send Us a Sample List</span>
          </div>

          <div className="tl__step" style={{ transitionDelay: "0.9s" }}>
            <span className="tl__dot" style={{ background: "#cfe6bb" }}></span>
            <span className="tl__k">DAY 2</span>
            <span className="tl__t">Verified Dials in Your Dialer</span>
          </div>

          <div className="tl__step" style={{ transitionDelay: "1.8s" }}>
            <span
              className="tl__dot"
              style={{
                background: "#2f8a4c",
                boxShadow: "0 0 0 4px rgba(93,187,115,0.25)",
                display: "grid",
                placeItems: "center"
              }}
            >
              <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true">
                <path
                  d="M1.5 5.2l2.3 2.3L8.5 2.8"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </span>
            <span className="tl__k">DAY 30</span>
            <span className="tl__t">Results Review</span>
          </div>
        </div>

        <p className="tl__note">
          That's the whole pilot. You judge us on your own numbers, not our slides.
        </p>
      </div>
    </section>
  );
};

export default PilotTimeline;
