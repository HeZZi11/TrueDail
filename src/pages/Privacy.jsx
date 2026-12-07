import React from "react";
import MainLayout from "../layouts/MainLayout";
import LegalSection from "../components/sections/LegalSection/LegalSection";

const Privacy = () => {
  const intro = "This policy explains how TrueDial (“we”, “us”) collects, uses and protects personal data when you visit our website, use our services, or appear in the business contact data we verify.";

  const sections = [
    {
      heading: "1. What we collect",
      content: (
        <ul>
          <li><strong>Website visitors:</strong> IP address, device and browser details, pages you visit, and cookie data.</li>
          <li><strong>Customers:</strong> your name, work email, company, billing details, and how you use the platform.</li>
          <li><strong>Business contacts:</strong> professional information about people in sales and business roles. This includes their name, job title, company, work email and work phone number. We get it from our data partners, publicly available sources, and lists our customers upload.</li>
        </ul>
      )
    },
    {
      heading: "2. How we use it",
      content: (
        <p>To run and improve our services. That means verifying phone numbers, delivering verified contact data to our customers, managing accounts and billing, providing support, keeping the platform secure, and sending service and product updates. You can unsubscribe from marketing emails at any time.</p>
      )
    },
    {
      heading: "3. Legal basis",
      content: (
        <>
          <p>Where the law requires one, such as the GDPR in the EU and UK, we rely on:</p>
          <ul>
            <li>our legitimate interest in helping businesses reach the right professional contacts;</li>
            <li>the performance of our contract with our customers;</li>
            <li>your consent, where it’s required (for example, for non-essential cookies).</li>
          </ul>
        </>
      )
    },
    {
      heading: "4. Who we share it with",
      content: (
        <>
          <p>We share data with:</p>
          <ul>
            <li>our customers, who receive verified business contact data for B2B outreach;</li>
            <li>our service providers, such as hosting, payment and data partners, who are bound by confidentiality and data protection terms;</li>
            <li>authorities, when the law requires it.</li>
          </ul>
          <p>We never collect or share sensitive data such as health, financial or government ID information.</p>
        </>
      )
    },
    {
      heading: "5. International transfers",
      content: (
        <p>We’re based in India, and our service providers may process data in other countries. When data leaves the EU, the UK or another region with transfer rules, we protect it with approved safeguards such as Standard Contractual Clauses.</p>
      )
    },
    {
      heading: "6. Security and retention",
      content: (
        <p>We protect data with encryption, access controls and staff confidentiality obligations. We keep data only as long as it’s needed for the purposes above, or as long as the law requires. Then we delete or anonymise it.</p>
      )
    },
    {
      heading: "7. Your rights",
      content: (
        <>
          <p>Depending on where you live, you may have the right to:</p>
          <ul>
            <li>access, correct or delete your data;</li>
            <li>object to or restrict how we use it;</li>
            <li>move your data to another provider;</li>
            <li>opt out of your contact details being shared.</li>
          </ul>
          <p>If you’re a professional contact in our data, you can ask us to remove you at any time, and we’ll suppress your details from future deliveries. We respond to requests within 30 days. You can also complain to your local data protection authority.</p>
        </>
      )
    },
    {
      heading: "8. Contact us",
      content: (
        <p>For privacy questions or requests, email <a href="mailto:privacy@truedial.co" className="legal-link">privacy@truedial.co</a>. We may update this policy from time to time, and the latest version will always be on this page with its date.</p>
      )
    }
  ];

  return (
    <MainLayout headerBg="#F0F0F0">
      <LegalSection title="Privacy Policy" updatedDate="25 September 2026" intro={intro} sections={sections} />
    </MainLayout>
  );
};

export default Privacy;
