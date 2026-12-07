import React, { useState } from "react";
import Container from "../../ui/Container/Container";
import "./BentoTestimonials.css";

const BentoTestimonials = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <section className="sec bento-sec">
      <div className="head-c bento-head">
        <h2 className="ds-h2 ds-h2--tt bento-h2">
          Don't Take Our Word For It.
          <br />
          Take Theirs.
        </h2>
      </div>

      <Container className="bento">
        {/* Stat 1 */}
        <div className="bento__stat bento-s1">
          <div className="bento__v">3x</div>
          <div className="bento__l">Increase in connect rate</div>
        </div>

        {/* Logo slot */}
        <div className="bento-logo-slot">
          <img
            src="/assets/logos/envizn-labs.png"
            alt="Envizn Labs"
            className="bento-logo-img"
          />
        </div>

        {/* Video preview slot */}
        <div
          id="vid-open"
          role="button"
          tabIndex={0}
          aria-label="Play customer video"
          onClick={() => setShowModal(true)}
          className="bento-video-slot"
        >
          <img
            src="/video-thumb.png"
            alt="Customer testimonial video"
            className="bento-video-thumb"
          />
          <button
            className="bento__play"
            aria-label="Play"
          >
            <span aria-hidden="true" className="bento-play-icon" />
          </button>
        </div>

        {/* Quote 1 */}
        <div className="bento__q bento-q1">
          <div className="bento__qt">
            “Before TrueDial, my reps spent half their day dialing numbers that went nowhere. Now every list comes back verified, and they actually trust the data. Our connect rate went from under 4% to 36% in the first month, and the whole team's energy changed.”
          </div>
          <div className="ds-body">
            Jane Doe
            <br />
            Head of Sales, Loopline
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bento__stat bento-s2">
          <div className="bento__v">60%</div>
          <div className="bento__l">Lesser wasted dials</div>
        </div>

        {/* Stat 3 */}
        <div className="bento__stat bento-s3">
          <div className="bento__v">2.5x</div>
          <div className="bento__l">More conversation per rep</div>
        </div>

        {/* Quote 2 */}
        <div className="bento__q bento-q2">
          <div className="bento__qt">
            “We pull prospects from Sales Navigator, TrueDial turns them into direct dials, and my SDRs are on the phone within the hour. It's the fastest list-to-call workflow we've ever had.”
          </div>
          <div className="ds-body">
            John Smith
            <br />
            Head of Sales Development, Globex Inc.
          </div>
        </div>

        {/* Stat 4 */}
        <div className="bento__stat bento-s4">
          <div className="bento__v">12k</div>
          <div className="bento__l">Meetings booked from verified dials</div>
        </div>
      </Container>

      {/* Video Modal */}
      {showModal && (
        <div
          id="vid-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Video"
          className="bento-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bento-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              id="vid-close"
              type="button"
              aria-label="Close video"
              onClick={() => setShowModal(false)}
              className="bento-modal-close"
            >
              ✕
            </button>
            <span className="bento-modal-title">
              Sorry
            </span>
            <span className="bento-modal-desc">
              This video isn't available. The owner has been notified.
            </span>
          </div>
        </div>
      )}
    </section>
  );
};

export default BentoTestimonials;
