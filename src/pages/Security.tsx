import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { heyMarkhamLinks } from "../data/projects";
import LegalPage, { LegalSection } from "../components/LegalPage";

// Only state practices we actually follow. Keep the website section in step with vercel.json and the privacy policy,
// and the reporting section in step with public/.well-known/security.txt.
const Security = () => (
  <>
    <SEO
      title="Security & privacy - AydenAIT Solutions"
      description="How AydenAIT protects information: confidentiality with municipalities, privacy in Hey Markham, sourced and verified answers, and vulnerability reporting."
      keywords="AydenAIT security, AI data privacy, AI data security, confidentiality, NDA, human review, vulnerability disclosure"
      ogUrl="https://www.aydenait.com/security"
      canonical="https://www.aydenait.com/security"
    />
    <LegalPage
      label="Trust"
      title="Security & privacy"
      updated="2027-01-01"
      lead={<>
        Hey Markham answers residents’ questions about their city, and municipalities trust us to run it for them. This
        page explains how we protect information, from the first conversation to the product we operate.
      </>}
    >
      <LegalSection id="confidentiality" title="Confidentiality from the first conversation">
        <ul>
          <li>We offer a non-disclosure agreement before any detailed discussion with a municipality</li>
          <li>Access to a customer’s information is limited to the people who need it to set up and support the product</li>
          <li>We use that information only to provide Hey Markham to that customer</li>
        </ul>
      </LegalSection>

      <LegalSection id="product" title="Hey Markham">
        <ul>
          <li>Answers come from official, publicly available city information, and every answer lists its sources</li>
          <li>Residents can ask in the browser with no account; the app asks only for what its features need</li>
          <li>Problem reports have photo location data removed before they are sent</li>
          <li>
            Hey Markham’s own <a href={heyMarkhamLinks.privacy}>privacy policy</a> explains what the app and the assistant
            collect and how residents can delete their account
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="accountable-ai" title="Accountable AI">
        <ul>
          <li>Answers are grounded in official sources, not the model’s general knowledge, and say so when they don’t know</li>
          <li>Answers published on the website are verified by a person against the official page</li>
          <li>The city’s own published information remains the authority</li>
        </ul>
      </LegalSection>

      <LegalSection id="website" title="This website">
        <ul>
          <li>The website and its forms are served only over encrypted HTTPS connections</li>
          <li>It uses no advertising trackers and only one cookie, which remembers Day or Night; visit counts come from cookieless analytics that don’t store IP addresses</li>
          <li>A strict content security policy means the site loads scripts only from its own address</li>
          <li>Form submissions are checked and escaped on the server, and used only for the request you made</li>
        </ul>
        <p>
          Our <Link to="/privacy">privacy policy</Link> explains in detail how we handle personal information on this
          website.
        </p>
      </LegalSection>

      <LegalSection id="reviews" title="Vendor security reviews">
        <p>
          If your municipality has a security or privacy review process for new vendors, we will work through it with
          you, including questionnaires and an architecture review of Hey Markham.
        </p>
      </LegalSection>

      <LegalSection id="report" title="Reporting a vulnerability">
        <p>
          If you believe you have found a security vulnerability in this website or in Hey Markham, please email{" "}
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
