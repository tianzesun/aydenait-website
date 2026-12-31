import SEO from "../components/SEO";
import LegalPage, { LegalSection } from "../components/LegalPage";

// Only state what the website actually does. It hasn't had an independent audit, so this says "aim to meet",
// not "conforms". Product accessibility is answered on request, not claimed here.
const Accessibility = () => (
  <>
    <SEO
      title="Accessibility - AydenAIT Solutions"
      description="How this website supports keyboard, screen-reader and reduced-motion users, its known limitations, and how to request information in another format."
      keywords="AydenAIT accessibility, accessibility statement, WCAG 2.1 AA, AODA"
      ogUrl="https://www.aydenait.com/accessibility"
      canonical="https://www.aydenait.com/accessibility"
    />
    <LegalPage
      label="Trust"
      title="Accessibility"
      updated="2026-12-29"
      lead={<>
        We want everyone to be able to use this website, including people who use a keyboard, a screen reader,
        magnification or other assistive technology.
      </>}
    >
      <LegalSection id="standard" title="Our standard">
        <p>
          We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA, in line with the
          <i> Accessibility for Ontarians with Disabilities Act</i> (AODA). We check pages with automated accessibility
          tests and by hand with a keyboard. The site has not yet had an independent accessibility
          audit.
        </p>
      </LegalSection>

      <LegalSection id="features" title="What this website does">
        <ul>
          <li>Every page can be used with a keyboard, with a visible focus outline and a “Skip to main content” link</li>
          <li>Pages use headings, landmarks and labelled form fields so screen readers can navigate them</li>
          <li>Images that carry information have text alternatives</li>
          <li>Text and controls meet WCAG AA colour contrast, and links within text are underlined</li>
          <li>Animations and smooth scrolling are turned off if you set “reduce motion” in your device settings</li>
          <li>Pages can be zoomed to 200% and read on small screens without losing content</li>
          <li>Policy pages print cleanly, without the site’s navigation</li>
        </ul>
      </LegalSection>

      <LegalSection id="limitations" title="Known limitations">
        <ul>
          <li>Product screenshots are images of the Hey Markham app; each is described in text, but the image itself isn’t accessible</li>
        </ul>
      </LegalSection>

      <LegalSection id="products" title="Our product">
        <p>
          If you need accessibility information about Hey Markham, for example for a procurement review, contact us and
          we’ll provide what we have.
        </p>
      </LegalSection>

      <LegalSection id="feedback" title="Feedback and other formats">
        <p>
          If something on this website is hard to use, or you need information in another format, contact us by email at{" "}
          <a href="mailto:contact@aydenait.com?subject=Accessibility">contact@aydenait.com</a>, or by phone at{" "}
          <a href="tel:+12898599523" className="whitespace-nowrap">(289) 859-9523</a>.
        </p>
        <p>
          Tell us the page and the problem. We’ll reply, fix the problem where we can, and provide the information in a
          format that works for you.
        </p>
      </LegalSection>
    </LegalPage>
  </>
);

export default Accessibility;
