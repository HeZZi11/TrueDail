import React, { useState, useEffect, useRef } from "react";
import "./FeatureCarousel.css";

const FeatureCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const totalSlides = 3;

  const card0Ref = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const rcFrameRef = useRef(null);
  const plFrameRef = useRef(null);

  // Slide 2 animation element refs
  const agR1Ref = useRef(null);
  const agR2Ref = useRef(null);
  const agC1Ref = useRef(null);
  const agC2Ref = useRef(null);
  const agC3Ref = useRef(null);
  const agToastRef = useRef(null);

  const isHoveredRef = useRef(false);
  const elapsedRef = useRef(0);
  const prevActiveRef = useRef(activeIndex);
  const pointerStartRef = useRef(null);

  // Responsive scaling observers for cards & iframes
  useEffect(() => {
    const fitFrames = () => {
      // Fit Card 0 & Rep Frame
      const c0 = card0Ref.current;
      const rf = rcFrameRef.current;
      if (c0) {
        const w = c0.offsetWidth;
        const hh = c0.offsetHeight;
        if (w && hh) {
          c0.style.setProperty("--as", (Math.max(w / 1040, hh / 602)).toString());
          if (rf) {
            const sc = Math.max(w / 1642, hh / 950);
            rf.style.transform = `scale(${sc})`;
            rf.style.left = `${(w - 1642 * sc) / 2}px`;
            rf.style.top = `${(hh - 950 * sc) / 2}px`;
          }
        }
      }

      // Fit Card 1
      const c1 = card1Ref.current;
      if (c1) {
        const w = c1.offsetWidth;
        const hh = c1.offsetHeight;
        if (w && hh) {
          c1.style.setProperty("--as", (Math.max(w / 1040, hh / 597)).toString());
        }
      }

      // Fit Card 2 & Pipeline Frame
      const c2 = card2Ref.current;
      const pf = plFrameRef.current;
      if (c2) {
        const w = c2.offsetWidth;
        const hh = c2.offsetHeight;
        if (w && hh) {
          c2.style.setProperty("--as", (Math.max(w / 1040, hh / 602)).toString());
          if (pf) {
            const sc = Math.max(w / 1642, hh / 950);
            pf.style.transform = `scale(${sc})`;
            pf.style.left = `${(w - 1642 * sc) / 2}px`;
            pf.style.top = `${(hh - 950 * sc) / 2}px`;
          }
        }
      }
    };

    fitFrames();
    window.addEventListener("resize", fitFrames);

    const ro0 = c0RefObserver(card0Ref.current, fitFrames);
    const ro1 = c0RefObserver(card1Ref.current, fitFrames);
    const ro2 = c0RefObserver(card2Ref.current, fitFrames);

    return () => {
      window.removeEventListener("resize", fitFrames);
      if (ro0) ro0.disconnect();
      if (ro1) ro1.disconnect();
      if (ro2) ro2.disconnect();
    };
  }, []);

  function c0RefObserver(el, cb) {
    if (!el || typeof ResizeObserver === "undefined") return null;
    const ro = new ResizeObserver(cb);
    ro.observe(el);
    return ro;
  }

  // Reload iframe content when slide becomes active to restart animation
  useEffect(() => {
    if (prevActiveRef.current !== activeIndex) {
      prevActiveRef.current = activeIndex;
      if (activeIndex === 0 && rcFrameRef.current) {
        try {
          rcFrameRef.current.contentWindow.location.reload();
        } catch (e) {
          rcFrameRef.current.src = rcFrameRef.current.src;
        }
      } else if (activeIndex === 2 && plFrameRef.current) {
        try {
          plFrameRef.current.contentWindow.location.reload();
        } catch (e) {
          plFrameRef.current.src = plFrameRef.current.src;
        }
      }
    }
  }, [activeIndex]);

  // Slide 2 JS Animation (Verified Dials pulse, badges, toast)
  useEffect(() => {
    let animId;
    const R1 = agR1Ref.current;
    const R2 = agR2Ref.current;
    const C = [agC1Ref.current, agC2Ref.current, agC3Ref.current];
    const TS = agToastRef.current;
    const red = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    const ez = (q) => 1 - Math.pow(1 - q, 3);

    const af = (ms) => {
      const now = (ms - t0) / 1000;
      const tt = now % 5;
      const seg = (a, b) => (red ? 1 : ez(Math.min(1, Math.max(0, (tt - a) / (b - a)))));
      const fade = red ? 1 : (tt < 4.75 ? 1 : Math.max(0, 1 - (tt - 4.75) / 0.25));

      const rg = (el, d) => {
        if (!el) return;
        const q = red ? 0 : ((((now - d) % 1.6) + 1.6) % 1.6) / 1.6;
        el.style.transform = `scale(${0.85 + 0.3 * q})`;
        el.style.opacity = red ? "1" : (1 - q).toString();
      };
      rg(R1, 0);
      rg(R2, 0.4);

      [[0.75, 1.1], [1.6, 1.95], [2.45, 2.8]].forEach(([a, b], i) => {
        if (!C[i]) return;
        const v = seg(a, b);
        C[i].style.opacity = (v * fade).toString();
        C[i].style.transform = `scale(${0.7 + 0.3 * v})`;
      });

      if (TS) {
        const tv = seg(3.5, 3.9);
        TS.style.opacity = (tv * fade).toString();
        TS.style.transform = `translateY(${10 * (1 - tv)}px)`;
      }

      if (!red) {
        animId = requestAnimationFrame(af);
      }
    };

    animId = requestAnimationFrame(af);
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  // Carousel Autoplay Timer & Progress Tracking
  useEffect(() => {
    let animId;
    let lastTime = performance.now();
    const DUR = 7000;

    const tick = (now) => {
      const dt = now - lastTime;
      lastTime = now;

      if (!isHoveredRef.current && !document.hidden) {
        elapsedRef.current += dt;
      }

      if (elapsedRef.current >= DUR) {
        elapsedRef.current = 0;
        setActiveIndex((prev) => (prev + 1) % totalSlides);
      } else {
        setProgress((elapsedRef.current / DUR) * 100);
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  const goToSlide = (idx) => {
    elapsedRef.current = 0;
    setProgress(0);
    setActiveIndex(idx);
  };

  const handlePointerDown = (e) => {
    pointerStartRef.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (pointerStartRef.current === null) return;
    const diff = e.clientX - pointerStartRef.current;
    pointerStartRef.current = null;
    if (Math.abs(diff) > 40) {
      goToSlide((activeIndex + (diff < 0 ? 1 : -1) + totalSlides) % totalSlides);
    }
  };

  const getSlideOffset = (slideIdx) => {
    let o = (slideIdx - activeIndex + totalSlides) % totalSlides;
    if (o > totalSlides / 2) o -= totalSlides;
    return o;
  };

  return (
    <section className="car" id="car" aria-roledescription="carousel">
      <div
        className="car__vp"
        id="car-vp"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => (pointerStartRef.current = null)}
      >
        {/* Slide 1: Rep Productivity */}
        {(() => {
          const o = getSlideOffset(0);
          const isActive = o === 0;
          return (
            <div
              ref={card0Ref}
              className={`car__card ${isActive ? "is-active" : ""}`}
              data-idx="0"
              role="group"
              aria-label="Slide 1 of 3"
              aria-hidden={!isActive}
              style={{
                "--o": o,
                zIndex: isActive ? 2 : 1
              }}
              onClick={() => !isActive && goToSlide(0)}
              onMouseEnter={() => {
                if (isActive) isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                isHoveredRef.current = false;
              }}
            >
              <div
                className="car__inner"
                data-screen-label="Rep productivity"
                style={{ overflow: "hidden", background: "#0D7262" }}
              >
                <iframe
                  ref={rcFrameRef}
                  id="rc-frame"
                  src="/rep-card.html"
                  title="Rep productivity"
                  scrolling="no"
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: "1642px",
                    height: "950px",
                    border: 0,
                    transformOrigin: "0 0",
                    pointerEvents: "none"
                  }}
                />
              </div>
            </div>
          );
        })()}

        {/* Slide 2: Verified Dials */}
        {(() => {
          const o = getSlideOffset(1);
          const isActive = o === 0;
          return (
            <div
              ref={card1Ref}
              className={`car__card ${isActive ? "is-active" : ""}`}
              data-idx="1"
              role="group"
              aria-label="Slide 2 of 3"
              aria-hidden={!isActive}
              style={{
                "--o": o,
                zIndex: isActive ? 2 : 1
              }}
              onClick={() => !isActive && goToSlide(1)}
              onMouseEnter={() => {
                if (isActive) isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                isHoveredRef.current = false;
              }}
            >
              <div className="car__inner">
                <div className="car__agent" data-screen-label="Verified dials">
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      width: "650px",
                      height: "100%",
                      background: "url(/car-verified.png) -6px -4.5px/1052px auto no-repeat",
                      WebkitMaskImage: "linear-gradient(to right,#000 580px,transparent 650px)",
                      maskImage: "linear-gradient(to right,#000 580px,transparent 650px)"
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: "600px",
                      top: "40px",
                      width: "410px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      color: "#0F1A14"
                    }}
                  >
                    <span
                      className="car__lbl"
                      style={{
                        fontFamily: "'PolySans',sans-serif",
                        fontSize: "12px",
                        fontWeight: 500,
                        letterSpacing: "0.1em",
                        color: "#0F1A14"
                      }}
                    >
                      VERIFIED DIALS
                    </span>
                    <h3
                      className="car__h car__h--vd"
                      style={{
                        fontFamily: "'PolySans',sans-serif",
                        fontWeight: 300,
                        fontSize: "33.55px",
                        lineHeight: 1.1,
                        color: "#000A1B"
                      }}
                    >
                      95%+ of numbers verified before delivery
                    </h3>
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      left: "600px",
                      top: "236px",
                      width: "380px",
                      boxSizing: "border-box",
                      padding: "24px",
                      borderRadius: "12px",
                      background: "#E1F2D4",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "stretch"
                    }}
                  >
                    <div
                      style={{
                        height: "130px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "6px",
                          width: "64px"
                        }}
                      >
                        <div
                          style={{
                            width: "52px",
                            height: "52px",
                            borderRadius: "50%",
                            background: "#2F5E52",
                            color: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "16px"
                          }}
                        >
                          RP
                        </div>
                        <div style={{ fontSize: "12px", fontStyle: "italic", color: "#5C5C56" }}>
                          Your rep
                        </div>
                      </div>
                      <div style={{ position: "relative", width: "74px", height: "74px" }}>
                        <div
                          id="ag-r2"
                          ref={agR2Ref}
                          style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            width: "128px",
                            height: "128px",
                            margin: "-64px 0 0 -64px",
                            borderRadius: "50%",
                            background: "rgba(127,191,138,0.15)"
                          }}
                        />
                        <div
                          id="ag-r1"
                          ref={agR1Ref}
                          style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            width: "100px",
                            height: "100px",
                            margin: "-50px 0 0 -50px",
                            borderRadius: "50%",
                            background: "rgba(127,191,138,0.25)"
                          }}
                        />
                        <div
                          style={{
                            position: "relative",
                            width: "74px",
                            height: "74px",
                            borderRadius: "50%",
                            background: "#7FBF8A",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                          }}
                        >
                          <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                          </svg>
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "6px",
                          width: "64px"
                        }}
                      >
                        <div
                          style={{
                            width: "52px",
                            height: "52px",
                            borderRadius: "50%",
                            background: "#8A7A6A",
                            color: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "16px"
                          }}
                        >
                          JD
                        </div>
                        <div style={{ fontSize: "12px", fontStyle: "italic", color: "#5C5C56" }}>
                          Prospect
                        </div>
                      </div>
                    </div>
                    <div style={{ marginTop: "14px", display: "flex", justifyContent: "center", gap: "6px" }}>
                      <div
                        id="ag-c1"
                        ref={agC1Ref}
                        style={{
                          padding: "5px 12px",
                          borderRadius: "999px",
                          background: "#fff",
                          border: "1px solid #B8DCA3",
                          color: "#3E9A57",
                          fontSize: "12px",
                          fontWeight: 700,
                          opacity: 0
                        }}
                      >
                        Carrier ✓
                      </div>
                      <div
                        id="ag-c2"
                        ref={agC2Ref}
                        style={{
                          padding: "5px 12px",
                          borderRadius: "999px",
                          background: "#fff",
                          border: "1px solid #B8DCA3",
                          color: "#3E9A57",
                          fontSize: "12px",
                          fontWeight: 700,
                          opacity: 0
                        }}
                      >
                        Social ✓
                      </div>
                      <div
                        id="ag-c3"
                        ref={agC3Ref}
                        style={{
                          padding: "5px 12px",
                          borderRadius: "999px",
                          background: "#fff",
                          border: "1px solid #B8DCA3",
                          color: "#3E9A57",
                          fontSize: "12px",
                          fontWeight: 700,
                          opacity: 0
                        }}
                      >
                        Human ✓
                      </div>
                    </div>
                    <div
                      id="ag-toast"
                      ref={agToastRef}
                      style={{
                        marginTop: "16px",
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "12px 14px",
                        borderRadius: "8px",
                        background: "#fff",
                        border: "1.5px solid #6FB88C",
                        opacity: 0
                      }}
                    >
                      <div
                        style={{
                          flex: "none",
                          width: "30px",
                          height: "30px",
                          borderRadius: "50%",
                          background: "#3E9A57",
                          color: "#fff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "15px"
                        }}
                      >
                        ✓
                      </div>
                      <div style={{ fontSize: "13.5px", lineHeight: 1.35, color: "#0F1A14" }}>
                        Direct dial verified: <strong>Jane Doe</strong>, Head of Sales, Loopline
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Slide 3: Pipeline */}
        {(() => {
          const o = getSlideOffset(2);
          const isActive = o === 0;
          return (
            <div
              ref={card2Ref}
              className={`car__card ${isActive ? "is-active" : ""}`}
              data-idx="2"
              role="group"
              aria-label="Slide 3 of 3"
              aria-hidden={!isActive}
              style={{
                "--o": o,
                zIndex: isActive ? 2 : 1
              }}
              onClick={() => !isActive && goToSlide(2)}
              onMouseEnter={() => {
                if (isActive) isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                isHoveredRef.current = false;
              }}
            >
              <div
                className="car__inner"
                data-screen-label="Pipeline"
                style={{ overflow: "hidden", background: "#E0F2D3" }}
              >
                <iframe
                  ref={plFrameRef}
                  id="pl-frame"
                  src="/pipeline-card.html"
                  title="Pipeline"
                  scrolling="no"
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: "1642px",
                    height: "950px",
                    border: 0,
                    transformOrigin: "0 0",
                    pointerEvents: "none"
                  }}
                />
              </div>
            </div>
          );
        })()}
      </div>

      <div className="car__dots">
        {[0, 1, 2].map((idx) => (
          <button
            key={idx}
            type="button"
            className={`car__dot ${activeIndex === idx ? "is-active" : ""}`}
            onClick={() => goToSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          >
            <span style={{ width: activeIndex === idx ? `${progress}%` : "0%" }} />
          </button>
        ))}
      </div>
    </section>
  );
};

export default FeatureCarousel;

