import React, { useState } from "react";
import Container from "../../ui/Container/Container";
import "./FAQ.css";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "Where do the numbers come from?",
      a: "We combine data from multiple trusted providers alongside Sales Navigator, so no single database's gaps become your gaps. Each prospect gets the best number we can find, not just the first one."
    },
    {
      q: "How are dials verified?",
      a: "Every number goes through four checks: a carrier check to confirm there's an active SIM on the line, a social check to match it to the person's current profile, a human review for accuracy, and a final sort into high intent, low intent and bad data, so your reps know exactly who to call first."
    },
    {
      q: "Which tools does it work with?",
      a: "TrueDial fits into the stack you already use. Verified dials can go straight into Salesforce, HubSpot, Outreach, Salesloft, Apollo or your dialer, or you can download them as a CSV. There's nothing new for your reps to learn."
    },
    {
      q: "How is TrueDial different from other data providers?",
      a: "Most providers sell you a database and leave you to find out which numbers work. TrueDial starts from your list and verifies each number before delivery, so you pay for dials that connect, not guesses."
    },
    {
      q: "How does pricing work?",
      a: "Every team dials differently, so we build plans around your volume and goals. Book a demo and we'll walk you through pricing that fits your team."
    },
    {
      q: "How fast will I get my verified list back?",
      a: "Most lists come back within 24–48 hours, depending on size. Every number goes through carrier checks and a human review before it reaches you, so you can load it straight into your dialer and start calling."
    },
    {
      q: "Is TrueDial compliant with privacy and calling regulations?",
      a: "Yes. We only work with business contact data, screen every number against national and state Do Not Call lists, and follow GDPR, CCPA and TCPA requirements. Your list stays private and is never resold or shared."
    }
  ];

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="faq" id="faq">
      <Container className="faq__in">
        <h2 className="faq__title">Frequently Asked Questions</h2>
        <div className="faq__list">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className={`faq__item ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  onClick={() => toggle(idx)}
                >
                  <span>{faq.q}</span>
                  <span className="faq__icon" aria-hidden="true" />
                </button>
                {isOpen && <p className="faq__a">{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default FAQ;
