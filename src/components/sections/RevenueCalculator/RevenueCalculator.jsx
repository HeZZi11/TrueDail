import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import Container from "../../ui/Container/Container";
import "./RevenueCalculator.css";

const RevenueCalculator = () => {
  const [costPerRep, setCostPerRep] = useState(80000);
  const [costInput, setCostInput] = useState("$80,000");
  const [dialsPerRep, setDialsPerRep] = useState(60);
  const [reps, setReps] = useState(10);
  const [dealValue, setDealValue] = useState(5000);
  const [isLocked, setIsLocked] = useState(true);
  const [isConnecting, setIsConnecting] = useState(false);

  const gaugeSvgRef = useRef(null);

  // Formulas
  const extra = reps * dialsPerRep * 250 * 0.20;
  const eff = extra * (1.5 / 60) * (costPerRep / 2000);
  const rev = extra * 0.05 * 0.15 * dealValue;
  const tot = eff + rev;
  const pe = tot ? eff / tot : 0;

  // Formatters
  const f = (n) => "$" + Math.round(n).toLocaleString("en-US");
  const f2 = (n) =>
    "$" +
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  // Slider Fill Percentages
  const dialsPercent = ((dialsPerRep - 10) / (300 - 10)) * 100;
  const repsPercent = ((reps - 1) / (200 - 1)) * 100;

  // Gauge SVG Math
  const G = { cx: 220, cy: 220, r: 190, L: Math.PI * 190 };
  const dealPercent = Math.min(1, Math.max(0, dealValue / 50000));
  const th = Math.PI * (1 - dealPercent);
  const handleCx = G.cx + G.r * Math.cos(th);
  const handleCy = G.cy - G.r * Math.sin(th);
  const fillDasharray = `${dealPercent * G.L} ${G.L}`;

  // Donut Chart SVG Math
  const C = 2 * Math.PI * 85;
  const effDasharray = `${pe * C} ${C}`;
  const revDasharray = `${(1 - pe) * C} ${C}`;
  const revDashoffset = -pe * C;

  // Handle Cost Input
  const handleCostChange = (e) => {
    const rawVal = e.target.value;
    setCostInput(rawVal);
    const num = parseInt(rawVal.replace(/[^0-9]/g, ""), 10) || 0;
    setCostPerRep(num);
  };

  const handleCostBlur = () => {
    setCostInput(f(costPerRep));
  };

  // Handle Gauge Drag / Click
  const handleGaugePointer = (e) => {
    if (!gaugeSvgRef.current) return;
    const b = gaugeSvgRef.current.getBoundingClientRect();
    const k = 440 / b.width;
    const x = (e.clientX - b.left) * k;
    const y = (e.clientY - b.top) * k;
    let angle = Math.atan2(G.cy - y, x - G.cx);
    if (angle < 0) angle = x < G.cx ? Math.PI : 0;
    const newVal = Math.round((1 - angle / Math.PI) * 100) * 500;
    setDealValue(Math.min(50000, Math.max(0, newVal)));
  };

  const handleGaugeKeyDown = (e) => {
    const stepMap = { ArrowRight: 500, ArrowUp: 500, ArrowLeft: -500, ArrowDown: -500 };
    const step = stepMap[e.key];
    if (step !== undefined) {
      e.preventDefault();
      setDealValue((prev) => Math.min(50000, Math.max(0, prev + step)));
    }
  };

  const handleLinkedInUnlock = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsLocked(false);
      setIsConnecting(false);
    }, 900);
  };

  return (
    <section className="cx-sec cx-sec-top-pad" id="calc">
      <Container>
      <div className="cx-head">
        <h2 className="cx-h2">Quantify Your Pipeline Impact</h2>
        <p className="cx-sub">
          Verifying every dial before it reaches your reps leads to substantial results for your sales floor. See your projected impact below:
        </p>
      </div>

      <div className="cx-grid">
        {/* Questions Panel */}
        <div className="cx-q">
          <h3 className="cx-q__h">Answer the questions below to tailor your results</h3>

          {/* Cost input */}
          <div className="cx-in sf">
            <label className="cx-lbl" htmlFor="cx-cost">
              annual cost per rep
            </label>
            <input
              id="cx-cost"
              className="cx-val"
              type="text"
              inputMode="numeric"
              value={costInput}
              onChange={handleCostChange}
              onBlur={handleCostBlur}
            />
          </div>

          {/* Dials slider */}
          <div className="cx-in sf">
            <label className="cx-lbl" htmlFor="cx-dials">
              dials per rep per day
            </label>
            <input
              id="cx-dials"
              className="cx-range"
              type="range"
              min="10"
              max="300"
              step="5"
              value={dialsPerRep}
              onChange={(e) => setDialsPerRep(parseInt(e.target.value, 10))}
              style={{ "--p": `${dialsPercent}%` }}
            />
            <div className="cx-rng">
              <span>10</span>
              <span>300+</span>
            </div>
            <span id="cx-dials-v" className="cx-val">
              {dialsPerRep.toLocaleString("en-US")} dials
            </span>
          </div>

          {/* Reps slider */}
          <div className="cx-in sf">
            <label className="cx-lbl" htmlFor="cx-reps">
              number of reps
            </label>
            <input
              id="cx-reps"
              className="cx-range"
              type="range"
              min="1"
              max="200"
              step="1"
              value={reps}
              onChange={(e) => setReps(parseInt(e.target.value, 10))}
              style={{ "--p": `${repsPercent}%` }}
            />
            <div className="cx-rng">
              <span>1</span>
              <span>200+</span>
            </div>
            <span id="cx-reps-v" className="cx-val">
              {reps} {reps === 1 ? "rep" : "reps"}
            </span>
          </div>

          {/* Deal value Gauge */}
          <div className="cx-in sf cx-gauge-wrap">
            <div className="cx-gauge">
              <svg
                ref={gaugeSvgRef}
                id="cx-g"
                viewBox="0 0 440 250"
                tabIndex={0}
                role="slider"
                aria-label="average deal value"
                aria-valuemin={0}
                aria-valuemax={50000}
                aria-valuenow={dealValue}
                onKeyDown={handleGaugeKeyDown}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  handleGaugePointer(e);
                }}
                onPointerMove={(e) => {
                  if (e.buttons === 1) handleGaugePointer(e);
                }}
              >
                <path d="M30 220 A190 190 0 0 1 410 220" fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" />
                <path
                  id="cx-g-fill"
                  d="M30 220 A190 190 0 0 1 410 220"
                  fill="none"
                  stroke="#0D7C5A"
                  strokeWidth="26"
                  strokeLinecap="round"
                  strokeDasharray={fillDasharray}
                />
                <circle id="cx-g-h" cx={handleCx} cy={handleCy} r="22" fill="#0D7C5A" />
              </svg>

              <div className="cx-gauge__c">
                <span id="cx-deal-v" className="cx-pill">
                  {f(dealValue)}
                </span>
                <span className="cx-lbl cx-gauge-lbl">
                  average deal value
                </span>
              </div>

              <div className="cx-rng cx-gauge-rng">
                <span>$0</span>
                <span>$50k</span>
              </div>
            </div>
          </div>

          <Link className="cx-btn" to="/demo" style={{ marginTop: "22px", width: "100%" }}>
            Download your report
          </Link>
          <Link className="cx-btn cx-btn--o" to="/demo" style={{ width: "100%" }}>
            Schedule your review
          </Link>
          <p className="cx-disc sf">
            This calculator is for informational purposes only. By using it, you acknowledge and accept this{" "}
            <Link to="/terms">disclaimer</Link>.
          </p>
        </div>

        {/* Results Report Card */}
        <div className={`cx-rep ${isLocked ? "is-locked" : ""}`} id="cx-rep">
          <div className="cx-lock">
            <div className="cx-gate">
              <div className="cx-gate__c">
                <h3 className="cx-gate__h">Your results are ready</h3>
                <p className="cx-gate__p sf">
                  Log in with LinkedIn to see your projected efficiency gains and revenue growth.
                </p>
                <button
                  id="cx-li"
                  className="cx-li"
                  type="button"
                  onClick={handleLinkedInUnlock}
                  disabled={isConnecting}
                >
                  <span className="cx-li__i">in</span>
                  <span id="cx-li-t">{isConnecting ? "Connecting…" : "Continue with LinkedIn"}</span>
                </button>
                <span className="cx-gate__s sf">We never post on your behalf.</span>
              </div>
            </div>

            <div className="cx-rep__top">
              <div className="cx-rep__l">
                <span className="cx-rep__k">Verified dialing ROI</span>
                <h3 className="cx-rep__h">Maximize Pipeline. Minimize Wasted Dials.</h3>
                <p className="cx-rep__p">
                  Verifying every number before your reps dial it leads to substantial results for your team. See your projected impact below:
                </p>

                <div className="cx-tiles">
                  <div className="cx-tile">
                    <span className="cx-tile__h cx-tile-h-eff">
                      efficiency gains
                    </span>
                    <div className="cx-tile__b">
                      <span id="cx-eff" className="cx-blur">
                        {f(eff)}
                      </span>
                      <span className="cx-blur cx-blur--ph cx-blur-ph" />
                      <span className="cx-tile__d sf">saved in rep time per year</span>
                    </div>
                  </div>

                  <div className="cx-tile">
                    <span className="cx-tile__h cx-tile-h-rev">
                      revenue growth
                    </span>
                    <div className="cx-tile__b">
                      <span id="cx-rev" className="cx-blur">
                        {f(rev)}
                      </span>
                      <span className="cx-blur cx-blur--ph cx-blur-ph" />
                      <span className="cx-tile__d sf">added pipeline revenue per year</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="cx-rep__r">
                <span className="ds-wordmark cx-rep-wordmark">
                  TrueDial
                </span>

                <div className="cx-tot sf">
                  <span id="cx-tot" className="cx-tot__v">
                    {f2(tot)}
                  </span>
                  <span className="cx-tot-sub">total annual value</span>

                  <svg viewBox="0 0 220 220" className="cx-tot-svg">
                    <circle cx="110" cy="110" r="85" fill="none" stroke="#fff" strokeWidth="28" />
                    <circle
                      id="cx-d-rev"
                      cx="110"
                      cy="110"
                      r="85"
                      fill="none"
                      stroke="#0A5C4C"
                      strokeWidth="28"
                      strokeDasharray={revDasharray}
                      strokeDashoffset={revDashoffset}
                      transform="rotate(-90 110 110)"
                    />
                    <circle
                      id="cx-d-eff"
                      cx="110"
                      cy="110"
                      r="85"
                      fill="none"
                      stroke="#3DBE6E"
                      strokeWidth="28"
                      strokeDasharray={effDasharray}
                      transform="rotate(-90 110 110)"
                    />
                  </svg>

                  <div className="cx-tot-legend">
                    <span className="cx-tot-legend-item">
                      <span className="cx-tot-dot-eff" />
                      efficiency
                    </span>
                    <span className="cx-tot-legend-item">
                      <span className="cx-tot-dot-rev" />
                      revenue
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="cx-dark">
            <h3 className="cx-dark__h">it’s time for every dial to become a real conversation</h3>
            <p className="cx-dark__p sf">
              Give reps direct dials that actually connect while cutting the hours lost to dead lines, wrong numbers and gatekeepers, all verified before they reach your dialer.
            </p>

            <div className="cx-feats">
              <div className="cx-feat">
                <span className="cx-feat__i">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="cx-feat__k">Carrier verification</span>
                <h3 className="cx-feat__t">connect on up to 25% of your dials</h3>
                <p className="cx-feat__b sf">
                  Every number is checked against live carrier data, so reps stop burning time on disconnected and recycled lines.
                </p>
              </div>

              <div className="cx-feat">
                <span className="cx-feat__i">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="8.5" cy="7" r="4" />
                    <polyline points="17 11 19 13 23 9" stroke="#fff" strokeWidth="2" fill="none" />
                  </svg>
                </span>
                <span className="cx-feat__k">Human verification</span>
                <h3 className="cx-feat__t">reach the right person the first time</h3>
                <p className="cx-feat__b sf">
                  Our team confirms who answers each direct dial, so conversations start with the decision maker.
                </p>
              </div>

              <div className="cx-feat">
                <span className="cx-feat__i">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                  </svg>
                </span>
                <span className="cx-feat__k">CRM sync</span>
                <h3 className="cx-feat__t">keep every record clean automatically</h3>
                <p className="cx-feat__b sf">
                  Verified numbers write back to Salesforce and HubSpot, keeping sequences and reporting accurate.
                </p>
              </div>
            </div>

            <div className="cx-dark__f">
              <p className="sf">Verify every number to maximize both rep output and pipeline.</p>
              <Link className="cx-btn cx-btn--g cx-btn-g-sm" to="/pricing">
                See pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
      </Container>
    </section>
  );
};

export default RevenueCalculator;
