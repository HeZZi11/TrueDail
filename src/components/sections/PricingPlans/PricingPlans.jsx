import React from "react";
import { Link } from "react-router-dom";
import "./PricingPlans.css";

const PricingPlans = () => {
  return (
    <section style={{ background: "#000", padding: "72px 0 120px" }}>
      <div
        style={{
          boxSizing: "border-box",
          width: "calc(100% - 2 * max(var(--gutter, 24px), 7.8vw) - 2 * clamp(0px, 8vw, 100px))",
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
          gap: "14px"
        }}
      >
        {/* Starter Plan */}
        <div
          style={{
            boxSizing: "border-box",
            background: "#fff",
            borderRadius: "6px",
            padding: "23px",
            display: "grid",
            gridTemplateRows: "subgrid",
            gridRow: "span 8",
            rowGap: "10px",
            minWidth: 0
          }}
        >
          <span
            style={{
              boxSizing: "border-box",
              alignSelf: "start",
              justifySelf: "start",
              display: "inline-flex",
              alignItems: "center",
              height: "36px",
              padding: "0 15px",
              border: "2px solid transparent",
              borderRadius: "999px",
              background:
                "linear-gradient(#fff,#fff) padding-box, linear-gradient(120deg,#2FF59B 0%,#8CF77A 45%,#DCFF55 90%) border-box",
              font: "500 14px/1 var(--font-hero, 'PolySans', sans-serif)",
              letterSpacing: "0.14em",
              color: "#000A1B"
            }}
          >
            <span style={{ fontFamily: "PolySans, 'Inter Tight', 'Helvetica Neue', Arial, sans-serif", letterSpacing: "0.14em" }}>
              GROWING TEAMS
            </span>
          </span>

          <h3
            className="pr-ct"
            style={{
              margin: "4px 0 0",
              font: "500 24px/1.15 var(--font-hero, 'PolySans', sans-serif)",
              letterSpacing: "-0.01em",
              color: "#000A1B"
            }}
          >
            &nbsp;
            <span style={{ fontFamily: "PolySans, 'Inter Tight', 'Helvetica Neue', Arial, sans-serif", letterSpacing: "-0.01em" }}>
              Starter Plan
            </span>
          </h3>

          <p
            className="pr-pay"
            style={{
              margin: "0 0 20px",
              font: "400 20px/1.35 'PolySans', sans-serif",
              color: "#000A1B",
              textWrap: "balance"
            }}
          >
            Pay once upfront for a set volume of verified dials, delivered whenever your pipeline needs them.
          </p>

          <div style={{ display: "contents" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px" }}>
              <span className="pr-rh" style={{ font: "500 18px/1.3 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B" }}>
                Use cases:
              </span>
              <span className="pr-rv" style={{ font: "400 20px/1.4 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B", textWrap: "balance" }}>
                <span style={{ whiteSpace: "nowrap" }}>New outbound</span> • <span style={{ whiteSpace: "nowrap" }}>Territory launches</span> • <span style={{ whiteSpace: "nowrap" }}>Event follow-up</span>
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px" }}>
              <span className="pr-rh" style={{ font: "500 18px/1.3 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B" }}>
                Outcomes:
              </span>
              <span className="pr-rv" style={{ font: "400 20px/1.4 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B", textWrap: "balance" }}>
                <span style={{ whiteSpace: "nowrap" }}>More conversations</span> • <span style={{ whiteSpace: "nowrap" }}>Less voicemail</span> • <span style={{ whiteSpace: "nowrap" }}>Cleaner CRM</span>
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px" }}>
              <span className="pr-rh" style={{ font: "500 18px/1.3 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B" }}>
                Impact metrics:
              </span>
              <span className="pr-rv" style={{ font: "400 20px/1.4 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B", textWrap: "balance" }}>
                <span style={{ whiteSpace: "nowrap" }}>1 in 4 dials connect</span> • <span style={{ whiteSpace: "nowrap" }}>Numbers in 48 hours</span>
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px" }}>
              <span className="pr-rh" style={{ font: "500 18px/1.3 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B" }}>
                Integrates with:
              </span>
              <span className="pr-rv" style={{ font: "400 20px/1.4 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B", textWrap: "balance" }}>
                <span style={{ whiteSpace: "nowrap" }}>Salesforce</span> • <span style={{ whiteSpace: "nowrap" }}>HubSpot</span> • <span style={{ whiteSpace: "nowrap" }}>Outreach</span>
              </span>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignSelf: "end", paddingTop: "32px" }}>
            <Link
              className="pr-btn"
              to="/demo"
              style={{
                border: "2px solid transparent",
                color: "#000A1B",
                background: "linear-gradient(#fff,#fff) padding-box, linear-gradient(120deg,#2FF59B 0%,#8CF77A 45%,#DCFF55 90%) border-box"
              }}
            >
              View plan
            </Link>
            <Link
              className="pr-btn"
              to="/demo"
              style={{
                background: "linear-gradient(120deg,#2FF59B 0%,#8CF77A 45%,#DCFF55 90%)",
                color: "#000A1B",
                border: 0
              }}
            >
              Get started
            </Link>
          </div>
        </div>

        {/* Target-Based Plan */}
        <div
          style={{
            boxSizing: "border-box",
            background: "#fff",
            borderRadius: "6px",
            padding: "23px",
            display: "grid",
            gridTemplateRows: "subgrid",
            gridRow: "span 8",
            rowGap: "10px",
            minWidth: 0
          }}
        >
          <span
            style={{
              boxSizing: "border-box",
              alignSelf: "start",
              justifySelf: "start",
              display: "inline-flex",
              alignItems: "center",
              height: "36px",
              padding: "0 15px",
              border: "2px solid transparent",
              borderRadius: "999px",
              background:
                "linear-gradient(#fff,#fff) padding-box, linear-gradient(120deg,#2FF59B 0%,#8CF77A 45%,#DCFF55 90%) border-box",
              font: "500 14px/1 var(--font-hero, 'PolySans', sans-serif)",
              letterSpacing: "0.14em",
              color: "#000A1B"
            }}
          >
            <span style={{ fontFamily: "PolySans, 'Inter Tight', 'Helvetica Neue', Arial, sans-serif", letterSpacing: "0.14em" }}>
              SALES FLOORS
            </span>
          </span>

          <h3
            className="pr-ct"
            style={{
              margin: "4px 0 0",
              font: "500 24px/1.15 var(--font-hero, 'PolySans', sans-serif)",
              letterSpacing: "-0.01em",
              color: "#000A1B"
            }}
          >
            <span style={{ fontFamily: "PolySans, 'Inter Tight', 'Helvetica Neue', Arial, sans-serif", letterSpacing: "-0.01em" }}>
              Target-Based Plan
            </span>
          </h3>

          <p
            style={{
              margin: "0 0 20px",
              font: "400 20px/1.35 var(--font-hero, 'PolySans', sans-serif)",
              color: "#000A1B"
            }}
          >
            Share your meeting target. We work out the verified dials it takes and deliver them on schedule.
          </p>

          <div style={{ display: "contents" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px" }}>
              <span className="pr-rh" style={{ font: "500 18px/1.3 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B" }}>
                Use cases:
              </span>
              <span className="pr-rv" style={{ font: "400 20px/1.4 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B", textWrap: "balance" }}>
                <span style={{ whiteSpace: "nowrap" }}>Pipeline targets</span> • <span style={{ whiteSpace: "nowrap" }}>Multi-region teams</span> • <span style={{ whiteSpace: "nowrap" }}>SDR floors</span>
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px" }}>
              <span className="pr-rh" style={{ font: "500 18px/1.3 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B" }}>
                Outcomes:
              </span>
              <span className="pr-rv" style={{ font: "400 20px/1.4 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B", textWrap: "balance" }}>
                <span style={{ whiteSpace: "nowrap" }}>Predictable meetings</span> • <span style={{ whiteSpace: "nowrap" }}>Higher output</span> • <span style={{ whiteSpace: "nowrap" }}>Monthly reviews</span>
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px" }}>
              <span className="pr-rh" style={{ font: "500 18px/1.3 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B" }}>
                Impact metrics:
              </span>
              <span className="pr-rv" style={{ font: "400 20px/1.4 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B", textWrap: "balance" }}>
                <span style={{ whiteSpace: "nowrap" }}>5–8x meetings per rep</span> • <span style={{ whiteSpace: "nowrap" }}>+500% connect rate</span>
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px" }}>
              <span className="pr-rh" style={{ font: "500 18px/1.3 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B" }}>
                Integrates with:
              </span>
              <span className="pr-rv" style={{ font: "400 20px/1.4 var(--font-hero, 'PolySans', sans-serif)", color: "#000A1B", textWrap: "balance" }}>
                <span style={{ whiteSpace: "nowrap" }}>CRM</span> • <span style={{ whiteSpace: "nowrap" }}>Sequences</span> • <span style={{ whiteSpace: "nowrap" }}>Dialer</span>
              </span>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignSelf: "end", paddingTop: "32px" }}>
            <Link
              className="pr-btn"
              to="/demo"
              style={{
                border: "2px solid transparent",
                color: "#000A1B",
                background: "linear-gradient(#fff,#fff) padding-box, linear-gradient(120deg,#2FF59B 0%,#8CF77A 45%,#DCFF55 90%) border-box"
              }}
            >
              SEE HOW IT WORKS
            </Link>
            <Link
              className="pr-btn"
              to="/demo"
              style={{
                background: "linear-gradient(120deg,#2FF59B 0%,#8CF77A 45%,#DCFF55 90%)",
                color: "#000A1B",
                border: 0
              }}
            >
              TALK TO SALES
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;
