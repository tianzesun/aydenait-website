import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import LegalPage, { LegalSection } from "../components/LegalPage";

// Only state practices we actually follow. Keep the website section in step with vercel.json and the privacy policy,
// and the reporting section in step with public/.well-known/security.txt.
const Security = () => (
  <>
    <SEO
      title="Security & privacy - AydenAIT Solutions"
      description="How AydenAIT protects your data: confidentiality from the first conversation, systems built around your privacy and security requirements, human review of AI decisions, and how to report a vulnerability."
      keywords="AydenAIT security, AI data privacy, AI data security, confidentiality, NDA, human review, vulnerability disclosure"
      ogUrl="https://aydenait.com/security"
      canonical="https://aydenait.com/security"
    />
    <LegalPage
      label="Trust"
      title="Security & privacy"
      updated="2026-12-06"
      lead={<>
        Our clients trust us with student work, staff records and confidential business information. This page explains
        how we protect that information, from the first conversation through to the systems we build and support.
      </>}
    >
      <LegalSection id="confidentiality" title="Confidentiality from the first conversation">
        <ul>
          <li>We offer a non-disclosure agreement before any detailed discussion of your project</li>
          <li>Access to your information is limited to the people working on your project</li>
          <li>We use your information only to deliver the work you have asked for</li>
        </ul>
      </LegalSection>

      <LegalSection id="requirements" title="Built around your requirements">
        <ul>
          <li>
            Data handling is designed around your organization’s privacy, security and retention requirements from the
            start, not added at the end
          </li>
          <li>Where required, we work within your institution’s existing security and policy frameworks</li>
          <li>Systems can be deployed in the cloud or on your own premises</li>
          <li>We integrate with the identity provider you already use, so your staff sign in the way they do today</li>
        </ul>
      </LegalSection>

      <LegalSection id="accountable-ai" title="Accountable AI">
        <ul>
          <li>People make the final decision. Every system has a clear point where a person reviews the result before it takes effect</li>
          <li>AI-assisted decisions include an audit trail, so you can see what was decided, when and by whom</li>
          <li>Assistants cite the sources behind each answer, and scores come with the reasoning behind them</li>
        </ul>
      </LegalSection>

      <LegalSection id="control" title="You stay in control">
        <p>
          You own what we build for you. We provide documentation and knowledge transfer so that your team can operate
          and extend the system without depending on us.
        </p>
      </LegalSection>

      <LegalSection id="website" title="This website">
        <ul>
          <li>The website and its forms are served only over encrypted HTTPS connections</li>
          <li>It uses no cookies or advertising trackers; visit counts come from cookieless analytics that don’t store IP addresses</li>
          <li>A strict content security policy means the site loads scripts only from its own address</li>
          <li>Form submissions are checked and escaped on the server, and used only to respond to your enquiry</li>
        </ul>
        <p>
          Our <Link to="/privacy">privacy policy</Link> explains in detail how we handle personal information submitted
          through this website.
        </p>
      </LegalSection>

      <LegalSection id="reviews" title="Vendor security reviews">
        <p>
          If your organization has a security or privacy review process for new vendors, we will work through it with
          you, including questionnaires and architecture reviews for the system we propose.
        </p>
      </LegalSection>

      <LegalSection id="report" title="Reporting a vulnerability">
        <p>
          If you believe you have found a security vulnerability in this website or one of our products, please email{" "}
          <a href="mailto:contact@aydenait.com?subject=Security%20report">contact@aydenait.com</a> with “Security” in the
          subject line. Include the address or product affected, what you found and the steps to reproduce it.
        </p>
        <ul>
          <li>We will acknowledge your report and keep you informed as we investigate and fix it</li>
          <li>Please give us reasonable time to fix the issue before telling anyone else about it</li>
          <li>
            Please don’t access or change other people’s data, disrupt our services, or run automated scans that send
            large volumes of requests
          </li>
        </ul>
        <p>
          We will not take legal action against anyone who reports a vulnerability in good faith and follows these
          guidelines. Our contact details for security reports are also published at{" "}
          <a href="/.well-known/security.txt">/.well-known/security.txt</a>.
        </p>
      </LegalSection>
    </LegalPage>
  </>
);

export default Security;
