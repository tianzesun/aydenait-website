import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import LegalPage, { LegalSection } from "../components/LegalPage";

// Website terms only. Client work is governed by separate written agreements (see "Client services").
const Terms = () => (
  <>
    <SEO
      title="Terms of use - AydenAIT Solutions"
      description="The terms that apply to your use of aydenait.com, including website content, enquiries, intellectual property, liability and governing law."
      keywords="AydenAIT terms of use, website terms, terms and conditions"
      ogUrl="https://aydenait.com/terms"
      canonical="https://aydenait.com/terms"
    />
    <LegalPage
      label="Legal"
      title="Terms of use"
      updated="2026-12-06"
      lead={<>
        These terms apply to your use of aydenait.com (the “website”), operated by AydenAIT Solutions Inc.
        (“AydenAIT”, “we”). By using the website, you agree to them. If you do not agree, please do not use the website.
      </>}
    >
      <LegalSection id="client-services" title="Client services">
        <p>
          These terms cover the website only. Consulting, development and support services are provided under a
          separate written agreement, such as a proposal, statement of work or services agreement. Where that agreement
          conflicts with these terms, the agreement applies.
        </p>
      </LegalSection>

      <LegalSection id="use" title="Use of the website">
        <p>You agree to use the website lawfully and not to:</p>
        <ul>
          <li>Interfere with, disrupt or attempt to gain unauthorized access to the website or its systems</li>
          <li>Submit false, misleading, abusive or malicious content through our forms</li>
          <li>Use automated means to submit forms or to copy the website’s content in bulk</li>
        </ul>
        <p>
          If you find a security weakness, please report it as described on our{" "}
          <Link to="/security#report">security page</Link> rather than testing it further.
        </p>
      </LegalSection>

      <LegalSection id="content" title="Website content">
        <p>
          Content on the website is provided for general information. It is not professional advice and is not an offer
          or commitment to provide services. Descriptions of products, results, timelines and engagement options are
          indicative; the scope, schedule and fees for any engagement are set out in a written proposal.
        </p>
      </LegalSection>

      <LegalSection id="enquiries" title="Enquiries and confidential information">
        <p>
          Contacting us does not create a client relationship or oblige either party to proceed. Please do not send
          confidential information through the website or by email until a non-disclosure agreement is in place. We are
          happy to sign one before detailed discussions.
        </p>
      </LegalSection>

      <LegalSection id="ip" title="Intellectual property">
        <p>
          The website’s content and design, and the names and logos of AydenAIT and its products, are owned by AydenAIT
          or its licensors. You may view and print pages for your own reference, but you may not copy, modify or
          distribute them without our written permission.
        </p>
        <p>
          Other organizations’ names and trademarks belong to their respective owners. Their mention on the website is
          for identification only and does not imply endorsement.
        </p>
      </LegalSection>

      <LegalSection id="links" title="Third-party links">
        <p>
          The website links to websites and services operated by others, such as product demos and our scheduling
          service. We are not responsible for their content, availability or privacy practices.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="Disclaimer and limitation of liability">
        <p>
          The website is provided “as is” and “as available”, without warranties of any kind, to the extent permitted by
          law. We do not guarantee that it will be uninterrupted, error-free or free of harmful components.
        </p>
        <p>
          To the extent permitted by law, AydenAIT is not liable for any loss or damage arising from your use of, or
          inability to use, the website or its content.
        </p>
      </LegalSection>

      <LegalSection id="privacy" title="Privacy and accessibility">
        <p>
          Our <Link to="/privacy">privacy policy</Link> explains how we handle personal information submitted through
          the website. Our <Link to="/accessibility">accessibility statement</Link> explains how we make the website
          usable for everyone and how to ask for information in another format.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="Changes to these terms">
        <p>
          We may update these terms from time to time. The date at the top shows when they were last revised. Continued
          use of the website after a change means you accept the revised terms.
        </p>
      </LegalSection>

      <LegalSection id="law" title="Governing law">
        <p>
          These terms are governed by the laws of the Province of Ontario and the federal laws of Canada that apply
          there. Any dispute about them will be heard by the courts of Ontario sitting in Toronto.
        </p>
        <p>
          If any part of these terms is found to be unenforceable, the rest remains in effect.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contact">
        <p>
          For questions about these terms, email <a href="mailto:contact@aydenait.com">contact@aydenait.com</a>.
          <br />
          AydenAIT Solutions Inc., Toronto, Ontario, Canada
        </p>
      </LegalSection>
    </LegalPage>
  </>
);

export default Terms;
