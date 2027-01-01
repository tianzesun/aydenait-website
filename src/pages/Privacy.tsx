import SEO from "../components/SEO";
import LegalPage, { LegalSection } from "../components/LegalPage";
import { heyMarkhamLinks } from "../data/projects";

// Keep this accurate to what the site actually does. Update it (and `updated`) before adding analytics,
// cookies, a mailing list or any new third-party service (see also the CSP in vercel.json).
const Privacy = () => (
  <>
    <SEO
      title="Privacy policy - AydenAIT Solutions"
      description="How AydenAIT Solutions collects, uses, shares and protects personal information on aydenait.com and when you contact us, and how to use your privacy rights."
      keywords="AydenAIT privacy policy, personal information, PIPEDA, data protection"
      ogUrl="https://www.aydenait.com/privacy"
      canonical="https://www.aydenait.com/privacy"
    />
    <LegalPage
      label="Legal"
      title="Privacy policy"
      updated="2027-01-01"
      lead={<>
        This policy explains how AydenAIT Solutions Inc. (“AydenAIT”, “we”) collects, uses, shares and protects personal
        information through aydenait.com and when you contact us. We handle personal information in accordance with
        Canada’s <i>Personal Information Protection and Electronic Documents Act</i> (PIPEDA). Our product, Hey
        Markham, has its own <a href={heyMarkhamLinks.privacy}>privacy policy</a>, which covers the app and the
        assistant.
      </>}
    >
      <LegalSection id="summary" title="Summary">
        <ul>
          <li>We collect what you send us through our pilot request and careers forms, by email or by phone, plus basic technical data needed to run the website</li>
          <li>We use it to reply to you and to consider job applications, never to sell or advertise</li>
          <li>The website sets one cookie, only to remember whether you chose Day or Night, and uses no advertising trackers</li>
          <li>You can ask to see, correct or delete your information at any time</li>
        </ul>
      </LegalSection>

      <LegalSection id="accountability" title="Who is responsible">
        <p>
          AydenAIT Solutions Inc. is responsible for the personal information described in this policy. Our Privacy
          Officer oversees how we handle it and answers privacy questions and requests. You can reach the Privacy
          Officer at <a href="mailto:contact@aydenait.com?subject=Privacy%20request">contact@aydenait.com</a> (please
          put “Privacy” in the subject line).
        </p>
      </LegalSection>

      <LegalSection id="collect" title="Information we collect">
        <p><strong>Pilot requests.</strong> When you use the pilot request form, we collect:</p>
        <ul>
          <li>Your name, email address and message</li>
          <li>Your municipality or organization and phone number, if you choose to provide them</li>
        </ul>
        <p>We also receive whatever you include when you email or call us directly.</p>
        <p>
          <strong>Job applications.</strong> If you apply through our careers form, we receive your name, email, the role,
          your résumé, and your phone number, links and note if you add them. If you apply by email, we receive your
          résumé, cover letter and any other information you choose to send.
        </p>
        <p>
          <strong>Technical information.</strong> Our hosting provider automatically records standard information
          when you visit, such as your IP address, browser type, the page requested and the time of the request. It is
          used to deliver the website and protect it from abuse.
        </p>
        <p>
          <strong>Website analytics.</strong> We use Vercel Web Analytics to count visits and see which pages are
          useful. It records the page viewed, the referring website, your browser, operating system, device type and
          country. It does not use cookies or store your IP address, and it recognizes a returning visit only within
          the same day, using an anonymous identifier that is discarded after 24 hours. We cannot identify you from this
          data.
        </p>
        <p>
          <strong>Your theme choice.</strong> If you choose Day or Night, the website saves that choice in one cookie,
          named “theme”, so that aydenait.com and heymarkham.aydenait.com both open in the theme you chose. It holds
          only “light” or “dark”, is kept for up to a year, and is never used to identify or track you.
        </p>
        <p>This website uses no other cookies and no advertising trackers.</p>
      </LegalSection>

      <LegalSection id="use" title="How we use it">
        <ul>
          <li>To respond to your enquiry or pilot request</li>
          <li>To consider your job application and contact you about it</li>
          <li>To operate, maintain and protect the website</li>
          <li>To understand, in aggregate, how the website is used so we can improve it</li>
        </ul>
        <p>
          We do not send marketing messages without your consent, and we do not sell or rent personal information.
        </p>
      </LegalSection>

      <LegalSection id="consent" title="Consent">
        <p>
          By submitting a form, emailing or calling us, you consent to our use of your information for the purposes
          above. You may withdraw your consent at any time by contacting us, subject to legal or contractual
          obligations. If you withdraw consent, we may not be able to respond to your enquiry or continue with your
          application.
        </p>
      </LegalSection>

      <LegalSection id="sharing" title="Service providers">
        <p>
          We share personal information only with service providers that process it on our behalf, and only as much as
          they need to provide their service:
        </p>
        <ul>
          <li><strong>Vercel</strong> hosts the website, processes form submissions, stores applications sent through our careers form, in private storage, and provides our website analytics</li>
          <li><strong>Google Workspace</strong> provides our email and delivers form submissions to our inbox, including job applications with the résumé attached</li>
        </ul>
        <p>
          We require our service providers to protect personal information and use it only to provide their services
          to us. We may also disclose personal information where required by law.
        </p>
      </LegalSection>

      <LegalSection id="outside-canada" title="Storage outside Canada">
        <p>
          Our service providers may store or process personal information outside Canada, including in the United
          States. Information held in another country is subject to that country’s laws and may be accessible to its
          courts, law enforcement and national security authorities.
        </p>
      </LegalSection>

      <LegalSection id="retention" title="How long we keep it">
        <p>
          We keep enquiry information only as long as needed to respond to you and to manage any resulting business
          relationship, unless the law requires us to keep it longer. We then delete or anonymize it.
        </p>
        <p>
          Applications sent through our careers form, including résumés, are kept for 12 months from when you apply and
          then deleted automatically from our application storage. Other job application information, including
          applications sent by email, is kept only as long as needed to fill the position and any related positions,
          unless the law requires us to keep it longer.
        </p>
      </LegalSection>

      <LegalSection id="safeguards" title="How we protect it">
        <ul>
          <li>The website and its forms are served only over encrypted HTTPS connections</li>
          <li>Access to personal information is limited to the people who need it to respond to you</li>
          <li>We are happy to sign a non-disclosure agreement before you share confidential details</li>
        </ul>
        <p>
          If a breach of our safeguards creates a real risk of significant harm to you, we will notify you and the
          Office of the Privacy Commissioner of Canada as PIPEDA requires.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="Your rights">
        <p>
          You may ask to access the personal information we hold about you, to correct it, or to have it deleted. Email
          the Privacy Officer at <a href="mailto:contact@aydenait.com?subject=Privacy%20request">contact@aydenait.com</a> and
          tell us what you would like. We may ask you to confirm your identity before we act on a request, and we will
          respond within 30 days.
        </p>
        <p>
          If you are not satisfied with our response, you may contact the{" "}
          <a href="https://www.priv.gc.ca" target="_blank" rel="noopener noreferrer">
            Office of the Privacy Commissioner of Canada<span className="sr-only"> (opens in a new tab)</span>
          </a>.
        </p>
      </LegalSection>

      <LegalSection id="children" title="Children">
        <p>
          This website is intended for organizations and job applicants, not children. We do not knowingly collect
          personal information from children under 13.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="Changes to this policy">
        <p>
          We will update this policy when our practices change. The date at the top shows when it was last revised. If
          we make a significant change to how we use information you have already given us, we will ask for your
          consent first.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contact">
        <p>
          Privacy Officer, AydenAIT Solutions Inc.
          <br />
          <a href="mailto:contact@aydenait.com?subject=Privacy%20request">contact@aydenait.com</a> ·{" "}
          <a href="tel:+12898599523" className="whitespace-nowrap">(289) 859-9523</a>
          <br />
          Toronto, Ontario, Canada
        </p>
      </LegalSection>
    </LegalPage>
  </>
);

export default Privacy;
