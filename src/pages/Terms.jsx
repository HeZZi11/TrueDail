import React from "react";
import MainLayout from "../layouts/MainLayout";
import LegalSection from "../components/sections/LegalSection/LegalSection";

const Terms = () => {
  const intro = (
    <>
      <p>
        These Terms of Service (“Terms”) govern your access to and use of the TrueDial website,
        platform, and services. They form a binding agreement between TrueDial, a company registered in
        India, with its registered office at the address published on TrueDial’s website (“TrueDial”,
        “we”, “us”, “our”), and the business or organisation that accesses or uses the Services
        (“Customer”, “you”, “your”). TrueDial and Customer are each a “Party” and together the
        “Parties”.
      </p>
      <p>
        By creating an account, signing an Order Form, clicking to accept these Terms, or otherwise
        accessing or using the Services, you confirm that you have read and agree to these Terms. If you
        accept these Terms on behalf of a company or other legal entity, you confirm that you have
        authority to bind that entity. If you do not agree, do not use the Services.
      </p>
      <p>
        The Services are provided for business use only. They are not intended for consumers or for
        personal, family, or household purposes, and you must be at least 18 years old and legally able
        to enter into contracts to use them.
      </p>
    </>
  );

  const sections = [
    {
      heading: "1. Definitions",
      content: (
        <>
          <p><strong>1.1</strong> “Authorized Users” means your employees and contractors whom you allow to use the Services, each using their own login.</p>
          <p><strong>1.2</strong> “Credits” means the units purchased under an Order Form or plan that are used up when TrueDial processes, enriches, verifies, or delivers a record.</p>
          <p><strong>1.3</strong> “Data Protection Laws” means all laws that apply to the processing of personal data under these Terms anywhere in the world, including, where applicable, the EU General Data Protection Regulation (GDPR), the UK GDPR and Data Protection Act 2018, the California Consumer Privacy Act as amended by the CPRA and other U.S. state privacy laws, Canada’s PIPEDA, Australia’s Privacy Act 1988, Singapore’s PDPA, Brazil’s LGPD, and India’s Digital Personal Data Protection Act, 2023.</p>
          <p><strong>1.4</strong> “Deliverables” means the enriched and verified records TrueDial returns to you through the Services, including Verified Dials.</p>
          <p><strong>1.5</strong> “Order Form” means an ordering document, quote, or online checkout that references these Terms and sets out the Services, Fees, Credits, and Subscription Term.</p>
          <p><strong>1.6</strong> “Prohibited Data” means government identification numbers, financial account or payment card numbers, health or medical information, biometric data, full dates of birth, passwords or security answers, special category or sensitive personal data under Data Protection Laws, and any data about individuals under 18.</p>
          <p><strong>1.7</strong> “Services” means the TrueDial website, platform, APIs, integrations, and related services, including list enrichment, phone verification, and delivery of Deliverables.</p>
          <p><strong>1.8</strong> “Submitted Data” means the data you upload, connect, or otherwise submit to the Services, such as prospect lists, CSV files, or CRM records.</p>
          <p><strong>1.9</strong> “Subscription Term” means the period during which you are entitled to use the paid Services, as set out in your Order Form or plan.</p>
          <p><strong>1.10</strong> “Third-Party Platforms” means tools, websites, and services not provided by TrueDial, including CRMs, dialers, sales engagement platforms, data providers, and professional networking sites.</p>
          <p><strong>1.11</strong> “TrueDial Data” means any data TrueDial obtains, licenses, or generates from any source other than you, including phone numbers, verification results, confidence ratings, and routing labels such as High intent, Low intent, and Bad data.</p>
          <p><strong>1.12</strong> “Verified Dial” means a phone number that TrueDial has run through its verification process, which may include carrier and line checks, identity matching against publicly available profile information, and human review.</p>
        </>
      )
    },
    {
      heading: "2. Using the website",
      content: (
        <>
          <p><strong>2.1 Website licence.</strong> Subject to these Terms, TrueDial grants you a limited, non-exclusive, non-transferable, revocable licence to access and view the public TrueDial website for the purpose of learning about and buying the Services.</p>
          <p><strong>2.2 Acceptable use of the website.</strong> You will not (a) use the website for any unlawful purpose; (b) upload or transmit viruses, malware, or other harmful code; (c) interfere with, overload, or disrupt the website or its servers; (d) attempt to gain unauthorised access to any part of the website or its systems; (e) scrape, crawl, or harvest content or data from the website by automated means without our written permission; or (f) copy, frame, or republish website content except as allowed by law.</p>
          <p><strong>2.3 Electronic communications.</strong> By using the Services or contacting us, you consent to receive communications from TrueDial electronically, including by email and through in-product notices. You agree that all agreements, notices, disclosures, and other communications we provide electronically satisfy any legal requirement that they be in writing. You can opt out of marketing emails at any time using the unsubscribe link, but we will still send service and account messages.</p>
          <p><strong>2.4 Cookies and usage data.</strong> The website and Services use cookies, pixels, and similar technologies to operate, secure, and improve them and to understand how they are used. Where the law requires it, including in the European Economic Area and the United Kingdom, we ask for your consent before using non-essential cookies. Details are in our Privacy Policy and Cookie Policy, published on TrueDial’s website.</p>
          <p><strong>2.5 Third-party links.</strong> The website may link to third-party websites or content. TrueDial does not control them and is not responsible for their content, policies, or practices. Your use of them is at your own risk and subject to their terms.</p>
        </>
      )
    },
    {
      heading: "3. The Services",
      content: (
        <>
          <p><strong>3.1 Access.</strong> Subject to these Terms and payment of Fees, TrueDial grants you a limited, non-exclusive, non-transferable, non-sublicensable right during the Subscription Term to use the Services and Deliverables for your internal sales and business-development purposes, within the limits of your plan or Order Form.</p>
          <p><strong>3.2 How verification works.</strong> TrueDial’s verification process may include (a) combining results from multiple data providers; (b) carrier and line-type checks to confirm a number appears active; (c) matching a number to a person’s current role using publicly available profile information; and (d) review by a member of TrueDial’s team. The checks applied may vary by record, country, and plan.</p>
          <p><strong>3.3 No guarantee of accuracy.</strong> Contact data changes constantly. People change jobs and numbers are reassigned. Verification reduces bad data but cannot eliminate it. TrueDial does not guarantee that any Verified Dial will connect, reach a particular person, or produce any business result. If a delivered number is confirmed invalid within 7 days of delivery, you may report it and TrueDial will return the Credit used for that record.</p>
          <p><strong>3.4 Accounts and security.</strong> You are responsible for your Authorized Users and for all activity under your account. You must keep login details confidential, use strong passwords, not share accounts, and remove access for departing users within 24 hours. You must notify TrueDial at the security contact email published on TrueDial’s website within 72 hours of any suspected unauthorised access to your account.</p>
          <p><strong>3.5 Changes to the Services.</strong> TrueDial may update and improve the Services. TrueDial will not materially reduce the core functionality of the paid Services during your current Subscription Term.</p>
          <p><strong>3.6 Third-Party Platforms.</strong> The Services may connect to Third-Party Platforms. TrueDial does not control them and is not responsible for their availability, accuracy, or changes. Your use of any Third-Party Platform is governed by that platform’s own terms, and you are solely responsible for complying with them, including the terms of any professional networking site from which you build prospect lists.</p>
          <p><strong>3.7 Beta features.</strong> Features marked beta, pilot, preview, or early access are provided “as is” for evaluation, may change or be withdrawn at any time, and carry no warranty, support, or service-level commitment.</p>
          <p><strong>3.8 Not a telephony provider.</strong> TrueDial supplies data. It does not place, route, record, or carry calls or messages. All calls, texts, and emails are made by you using your own tools, and you are the caller or sender for all legal purposes.</p>
          <p><strong>3.9 Support and availability.</strong> TrueDial provides support by email during business hours and uses commercially reasonable efforts to keep the Services available. Planned maintenance will be announced in advance where practical. Any specific service-level commitment applies only if stated in your Order Form.</p>
        </>
      )
    },
    {
      heading: "4. Your responsibilities and compliance",
      content: (
        <>
          <p><strong>4.1 Lawful outreach worldwide.</strong> You are solely responsible for how you use Deliverables and for complying with all laws that apply to your outreach in every country where you or your prospects are located. These may include:</p>
          <ul>
            <li><strong>United States:</strong> the Telephone Consumer Protection Act (TCPA), the Telemarketing Sales Rule, the National Do Not Call Registry and state Do-Not-Call and telemarketing laws, and the CAN-SPAM Act.</li>
            <li><strong>Canada:</strong> the National Do Not Call List (DNCL), Unsolicited Telecommunications Rules, and Canada’s Anti-Spam Legislation (CASL).</li>
            <li><strong>United Kingdom:</strong> the Privacy and Electronic Communications Regulations (PECR) and the Telephone Preference Service (TPS) and Corporate Telephone Preference Service (CTPS).</li>
            <li><strong>European Union and EEA:</strong> the GDPR, the ePrivacy Directive and national rules implementing it, and national do-not-call or opt-out registers such as Bloctel (France) and the Robinson lists.</li>
            <li><strong>Australia:</strong> the Do Not Call Register Act 2006, the Spam Act 2003, and the Privacy Act 1988.</li>
            <li><strong>India:</strong> the Telecom Regulatory Authority of India (TRAI) commercial communications rules and National Customer Preference Register (NCPR), and the Digital Personal Data Protection Act, 2023.</li>
            <li><strong>Everywhere else:</strong> all equivalent local laws on marketing calls, messages, call recording, and personal data.</li>
          </ul>
          <p><strong>4.2 Do-Not-Call screening.</strong> Unless your Order Form states that TrueDial provides Do-Not-Call screening, you are responsible for screening numbers against all applicable Do-Not-Call registries and your own internal suppression lists before calling. Any screening TrueDial provides is an aid only and does not transfer your legal obligations to TrueDial.</p>
          <p><strong>4.3 Lawful basis and transparency.</strong> Where Data Protection Laws require it, you are responsible for having a lawful basis (such as legitimate interests or consent) for contacting each prospect, for giving any required privacy notices, and for honouring objections and opt-outs promptly.</p>
          <p><strong>4.4 Submitted Data.</strong> You represent that (a) you have all rights and permissions needed to submit Submitted Data and to let TrueDial process it; (b) Submitted Data was collected lawfully, including in compliance with the terms of any Third-Party Platform it came from; and (c) you will not submit Prohibited Data. If Prohibited Data is submitted, you will tell TrueDial so it can be deleted.</p>
          <p><strong>4.5 Individual rights.</strong> If an individual asks you to stop contacting them or to delete their data, you will honour that request and, where it relates to Deliverables, let TrueDial know so TrueDial can suppress that record for you.</p>
          <p><strong>4.6 Security of Deliverables.</strong> You will protect Deliverables with reasonable administrative, technical, and physical safeguards, including access controls and encryption in transit, and limit access to people who need it.</p>
        </>
      )
    },
    {
      heading: "5. Data protection and privacy",
      content: (
        <>
          <p><strong>5.1 Privacy Policy.</strong> TrueDial’s Privacy Policy, published on TrueDial’s website, explains how TrueDial collects and uses personal data, including website visitor data and TrueDial Data, and how individuals can access, correct, delete, or opt out of their data.</p>
          <p><strong>5.2 Data Processing Addendum.</strong> TrueDial’s processing of personal data in Submitted Data on your behalf is governed by TrueDial’s Data Processing Addendum (“DPA”), published on TrueDial’s website, which forms part of these Terms.</p>
          <p><strong>5.3 Roles.</strong> For Submitted Data, you are the controller (or business) and TrueDial is a processor (or service provider) acting on your instructions. For TrueDial Data, TrueDial acts as an independent controller and is responsible for having a lawful basis to collect and supply it.</p>
          <p><strong>5.4 International transfers.</strong> TrueDial and its subprocessors may process personal data in India and in other countries. Where Data Protection Laws restrict transfers of personal data, TrueDial will use an appropriate safeguard, such as the European Commission’s Standard Contractual Clauses, the UK International Data Transfer Addendum, or another lawful mechanism, as set out in the DPA.</p>
          <p><strong>5.5 Security.</strong> TrueDial maintains reasonable administrative, technical, and physical safeguards appropriate to the data it handles, including encryption in transit, access controls, logging, and staff confidentiality obligations. TrueDial’s human reviewers access personal data only as needed to verify records.</p>
          <p><strong>5.6 Subprocessors.</strong> TrueDial uses third-party subprocessors, such as hosting providers and data providers. The current list is published on TrueDial’s website or available on request, and TrueDial will give notice of new subprocessors as described in the DPA.</p>
          <p><strong>5.7 Breach notice.</strong> TrueDial will notify you without undue delay, and in any event within 72 hours, after becoming aware of a security breach affecting your Submitted Data.</p>
          <p><strong>5.8 U.S. state privacy laws.</strong> Where TrueDial acts as your service provider or processor, it will not sell or share your Submitted Data, retain, use, or disclose it outside the direct business relationship with you, or combine it with other data except as permitted by law.</p>
        </>
      )
    },
    {
      heading: "6. Ownership and licences",
      content: (
        <>
          <p><strong>6.1 Your data.</strong> You own your Submitted Data. You grant TrueDial a worldwide, non-exclusive licence to host, copy, and process Submitted Data only to provide, secure, and support the Services.</p>
          <p><strong>6.2 TrueDial’s property.</strong> TrueDial owns the Services, the website and its content, its software, trademarks, verification methods, scoring models, and TrueDial Data, together with all improvements and all related intellectual property rights worldwide. Nothing in these Terms transfers ownership of any of these to you.</p>
          <p><strong>6.3 Use of Deliverables.</strong> During the Subscription Term, you may use Deliverables for your own internal sales outreach. After the Subscription Term ends, you may keep and continue using Deliverables that were delivered during the Subscription Term for your own internal sales outreach, subject to Section 7 and applicable law.</p>
          <p><strong>6.4 Aggregated data.</strong> TrueDial may use aggregated, de-identified data derived from use of the Services, which does not identify you or any individual, to operate, measure, and improve the Services.</p>
          <p><strong>6.5 Feedback.</strong> If you give TrueDial suggestions or feedback, TrueDial may use it freely and without obligation to you.</p>
        </>
      )
    },
    {
      heading: "7. Restrictions",
      content: (
        <>
          <p>You will not, and will not allow anyone else to:</p>
          <ol>
            <li>resell, sublicense, publish, or share the Services or Deliverables with any third party, except your own contractors working on your behalf;</li>
            <li>use Deliverables to build or sell a competing contact database or data product;</li>
            <li>scrape, bulk-extract, or systematically download data from the Services beyond normal use;</li>
            <li>reverse engineer, decompile, or copy the Services or TrueDial’s verification methods, except where the law expressly allows it;</li>
            <li>use the Services or Deliverables to train machine-learning models that replicate TrueDial’s Services;</li>
            <li>use Deliverables to decide anyone’s eligibility for credit, insurance, housing, or employment, or as a consumer report under the U.S. Fair Credit Reporting Act;</li>
            <li>use the Services for harassment, stalking, fraud, spam, discrimination, or any unlawful purpose;</li>
            <li>use the Services to contact individuals in their personal capacity for consumer marketing where that is prohibited by law;</li>
            <li>exceed the usage limits of your plan or Order Form; or</li>
            <li>access the Services if you are a competitor of TrueDial, or to benchmark or build a competing product.</li>
          </ol>
        </>
      )
    },
    {
      heading: "8. Fees, Credits, and payment",
      content: (
        <>
          <p><strong>8.1 Fees.</strong> You will pay the Fees in your plan or Order Form. Unless stated otherwise, Fees are billed in advance, charged to your payment method on file or invoiced, and due within 30 days of invoice. All Fees are stated in U.S. dollars unless your Order Form states another currency.</p>
          <p><strong>8.2 Taxes.</strong> Fees exclude taxes. You are responsible for all sales, use, value added, goods and services, withholding, and similar taxes, other than taxes on TrueDial’s income. If you are required by law to withhold tax, you will gross up your payment so TrueDial receives the full amount invoiced.</p>
          <p><strong>8.3 Credits.</strong> Credits are used as described in your plan or Order Form. Unless stated otherwise, monthly plan Credits reset each month and do not roll over; separately purchased Credit packs remain valid while you have an active subscription; and Credits have no cash value and cannot be transferred or resold. Unused Credits are forfeited when the subscription ends, unless it ends because of TrueDial’s uncured material breach.</p>
          <p><strong>8.4 Refunds.</strong> Except as stated in Section 3.3, Section 11.2, or required by law, Fees are non-refundable.</p>
          <p><strong>8.5 Late payment.</strong> If undisputed amounts are more than 15 days overdue after notice, TrueDial may suspend the Services until payment is made. Overdue amounts may accrue interest at 1% per month or the maximum allowed by law, if lower.</p>
          <p><strong>8.6 Price changes.</strong> TrueDial may change Fees for a renewal term by giving at least 30 days’ written notice before the renewal. Fees will not change during your current Subscription Term.</p>
          <p><strong>8.7 Pilots and trials.</strong> Pilot or trial terms, including any results-based commitment, apply only as written in your Order Form.</p>
        </>
      )
    },
    {
      heading: "9. Term and termination",
      content: (
        <>
          <p><strong>9.1 Term.</strong> These Terms apply from the moment you first access the Services and continue while you use them. Unless your plan or Order Form says otherwise, each Subscription Term renews automatically for the same length unless either Party gives notice of non-renewal at least 30 days before the end of the current term. Monthly plans can be cancelled at any time and end at the close of the current billing month.</p>
          <p><strong>9.2 Termination for cause.</strong> Either Party may terminate if the other materially breaches these Terms and does not fix the breach within 30 days of written notice (10 days for non-payment). TrueDial may suspend or terminate access immediately if you breach Section 4 or Section 7, or if required by law or a regulator.</p>
          <p><strong>9.3 Effect of termination.</strong> When these Terms end, your access to the Services stops, amounts already owed remain payable, and Section 6.3 governs Deliverables. On request made within 30 days, TrueDial will return a copy of your Submitted Data in a standard format, and then delete it within a reasonable period, except where retention is required by law.</p>
          <p><strong>9.4 Survival.</strong> Sections 1, 4, 5, 6, 7, 8, 9.3, 10, 11, 12, 13, 14, and 15, and any other terms that by their nature should survive, survive the end of these Terms.</p>
        </>
      )
    },
    {
      heading: "10. Confidentiality",
      content: (
        <p>Each Party will use the other’s non-public information only to perform these Terms, protect it with at least reasonable care, and share it only with people who need to know it and are bound by similar obligations. This does not cover information that is public, already known, independently developed, or lawfully received from someone else. If disclosure is required by law, the disclosing Party will give notice where allowed and limit disclosure to what is required. These obligations last 3 years after disclosure, and indefinitely for trade secrets.</p>
      )
    },
    {
      heading: "11. Warranties and disclaimers",
      content: (
        <>
          <p><strong>11.1 Mutual warranties.</strong> Each Party warrants that it has the authority to enter into these Terms.</p>
          <p><strong>11.2 TrueDial warranty.</strong> TrueDial warrants that the paid Services will perform materially as described in its documentation. If they do not, your remedy is for TrueDial to fix the issue or, if it cannot, to refund prepaid Fees for the affected Services.</p>
          <p><strong>11.3 Disclaimer.</strong> EXCEPT AS STATED ABOVE AND TO THE FULLEST EXTENT PERMITTED BY LAW, THE WEBSITE, SERVICES, TRUEDIAL DATA, AND DELIVERABLES ARE PROVIDED “AS IS” AND “AS AVAILABLE”. TRUEDIAL DISCLAIMS ALL OTHER WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, SATISFACTORY QUALITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT, AND ACCURACY OR COMPLETENESS OF DATA. TRUEDIAL DOES NOT WARRANT THAT THE SERVICES WILL BE UNINTERRUPTED OR ERROR-FREE, DOES NOT WARRANT ANY PARTICULAR CONNECT RATE, CONVERSATION VOLUME, OR BUSINESS OUTCOME, AND DOES NOT ADVISE ON WHAT THE LAW REQUIRES OF YOU.</p>
        </>
      )
    },
    {
      heading: "12. Indemnification",
      content: (
        <>
          <p><strong>12.1 By TrueDial.</strong> TrueDial will defend you against third-party claims that the Services infringe that third party’s intellectual property rights, and pay resulting damages or approved settlements. This does not apply to claims caused by Submitted Data, your modifications, combinations with items not provided by TrueDial, or use in breach of these Terms. If such a claim arises, TrueDial may modify the Services, obtain a licence, or end the affected Services and refund unused prepaid Fees.</p>
          <p><strong>12.2 By you.</strong> You will defend TrueDial, its affiliates, and their officers, employees, and data providers against third-party claims, fines, and regulatory actions arising from (a) Submitted Data; (b) your outreach, including calls, texts, and emails made using Deliverables; or (c) your breach of these Terms or applicable law, including telemarketing, Do-Not-Call, anti-spam, and Data Protection Laws, and pay resulting damages, fines, or approved settlements.</p>
          <p><strong>12.3 Process.</strong> The Party seeking protection must promptly notify the other, let it control the defence, and reasonably cooperate. No settlement may admit fault for, or impose obligations on, the protected Party without its consent.</p>
        </>
      )
    },
    {
      heading: "13. Limitation of liability",
      content: (
        <>
          <p><strong>13.1</strong> TO THE FULLEST EXTENT PERMITTED BY LAW, NEITHER PARTY IS LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES, OR FOR LOST PROFITS, REVENUE, GOODWILL, OR DATA, EVEN IF ADVISED OF THE POSSIBILITY.</p>
          <p><strong>13.2</strong> EACH PARTY’S TOTAL LIABILITY UNDER THESE TERMS IS LIMITED TO THE FEES PAID OR PAYABLE BY YOU IN THE 12 MONTHS BEFORE THE EVENT GIVING RISE TO THE CLAIM. FOR USE OF THE WEBSITE OR FREE SERVICES, TRUEDIAL’S TOTAL LIABILITY IS LIMITED TO USD 100.</p>
          <p><strong>13.3</strong> These limits do not apply to your payment obligations, either Party’s indemnity obligations, a breach of Section 7 (Restrictions) or Section 10 (Confidentiality), or liability that cannot be limited by law, such as liability for fraud, gross negligence, wilful misconduct, or death or personal injury caused by negligence.</p>
        </>
      )
    },
    {
      heading: "14. Governing law and disputes",
      content: (
        <>
          <p><strong>14.1 Governing law.</strong> These Terms are governed by the laws of Singapore, without regard to conflict-of-laws rules. The United Nations Convention on Contracts for the International Sale of Goods does not apply.</p>
          <p><strong>14.2 Negotiation first.</strong> The Parties will first try to resolve any dispute through good-faith discussion between senior representatives for 30 days after written notice of the dispute.</p>
          <p><strong>14.3 Arbitration.</strong> Any dispute that is not resolved will be finally settled by binding arbitration administered by the Singapore International Arbitration Centre (SIAC) under its Arbitration Rules in force at the time, before a sole arbitrator. The seat of arbitration is Singapore, the language is English, and the award is final and enforceable in any court with jurisdiction, including under the New York Convention.</p>
          <p><strong>14.4 Injunctive relief.</strong> Either Party may seek urgent injunctive or other interim relief from any competent court at any time to protect its intellectual property, Confidential Information, or data.</p>
          <p><strong>14.5 Class action waiver.</strong> Disputes will be resolved on an individual basis only, and not as a class, consolidated, or representative action, to the extent permitted by law.</p>
          <p><strong>14.6 Mandatory local law.</strong> Nothing in these Terms removes any rights you have under mandatory laws of your country that cannot be excluded by contract.</p>
        </>
      )
    },
    {
      heading: "15. General",
      content: (
        <>
          <p><strong>15.1 Entire agreement.</strong> These Terms, your Order Forms, the DPA, and the policies referenced in them are the entire agreement between the Parties and replace any earlier discussions. Terms in your purchase order, vendor portal, or procurement documents do not apply unless both Parties sign them.</p>
          <p><strong>15.2 Order of precedence.</strong> If documents conflict: the DPA controls on data protection; then a signed Order Form controls on commercial terms; then these Terms.</p>
          <p><strong>15.3 Changes to these Terms.</strong> TrueDial may update these Terms by posting a new version on its website and notifying you by email or in the product. Changes that materially reduce your rights take effect at your next renewal. Signed Order Forms can only be changed in writing signed by both Parties.</p>
          <p><strong>15.4 Assignment.</strong> Neither Party may assign these Terms without the other’s consent, except to a successor in a merger, acquisition, or sale of substantially all related assets, provided the successor is not a competitor of the other Party.</p>
          <p><strong>15.5 Force majeure.</strong> Neither Party is liable for delays caused by events beyond its reasonable control, including natural disasters, pandemics, war, terrorism, government action, internet or cloud outages, cyberattacks, or failures of data providers, other than payment obligations.</p>
          <p><strong>15.6 Export controls and sanctions.</strong> You will comply with all applicable export control and economic sanctions laws, including those of the United States, the European Union, the United Kingdom, the United Nations, and India. You confirm that you are not located in, or owned or controlled by anyone located in, a comprehensively sanctioned country or region, and that you are not on any restricted-party list.</p>
          <p><strong>15.7 Anti-bribery.</strong> Each Party will comply with applicable anti-bribery and anti-corruption laws, including the U.S. Foreign Corrupt Practices Act, the UK Bribery Act 2010, and India’s Prevention of Corruption Act, 1988.</p>
          <p><strong>15.8 Publicity.</strong> TrueDial may list your name and logo as a customer unless you opt out in writing. Case studies, quotes, and testimonials require your prior written approval.</p>
          <p><strong>15.9 Notices.</strong> Notices to you will be sent to the email address on your account or Order Form. Notices to TrueDial must be sent to the legal contact email published on TrueDial’s website. Notices are effective when received.</p>
          <p><strong>15.10 Independent parties.</strong> The Parties are independent contractors. Nothing in these Terms creates a partnership, agency, joint venture, or employment relationship.</p>
          <p><strong>15.11 Language.</strong> These Terms are written in English. Any translation is for convenience only, and the English version controls if there is a conflict.</p>
          <p><strong>15.12 Severability and waiver.</strong> If any part of these Terms is unenforceable, it will be limited to the minimum extent necessary and the rest remains in effect. Failure to enforce a term is not a waiver of it.</p>
          <p><strong>15.13 Third-party rights.</strong> No one other than the Parties has any right to enforce these Terms, except that TrueDial’s affiliates and data providers may rely on Section 12.2.</p>
        </>
      )
    },
    {
      heading: "16. Contact us",
      content: (
        <p>If you have questions about these Terms, contact TrueDial using the legal contact email published on TrueDial’s website.</p>
      )
    }
  ];

  return (
    <MainLayout headerBg="#F0F0F0">
      <LegalSection title="Terms of Service" updatedDate="25 September 2026" intro={intro} sections={sections} />
    </MainLayout>
  );
};

export default Terms;
