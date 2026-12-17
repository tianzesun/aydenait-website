import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { sendContact, type ContactSource } from "../lib/sendContact";
import { BOOKING_URL } from "../data/booking";

interface ContactFormProps {
  source: ContactSource;
  submitLabel?: string;
  messagePlaceholder?: string;
  // "split" puts name/email and organization/phone side by side on wider screens
  layout?: "split" | "stacked";
  // What the enquiry is about, added to the email subject (see Contact page)
  topic?: string;
}

// "website" is a honeypot: hidden from people, but spam bots tend to fill it in
const emptyForm = { name: "", email: "", organization: "", phone: "", message: "", website: "" };

const inputClass =
  "w-full border bg-glass px-4 py-3 text-ink placeholder-muted border-field hover:border-muted rounded-xl focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/20 transition";
const labelClass = "block mb-2 text-sm font-semibold text-ink";

// The single enquiry form used on the Contact page and the Home page assessment section.
const ContactForm = ({
  source,
  submitLabel = "Send message",
  messagePlaceholder = "What would you like help with: advice, a build, or both?",
  layout = "split",
  topic,
}: ContactFormProps) => {
  const [formData, setFormData] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // False in the prerendered HTML: until JavaScript loads, a submit would be a plain browser form post
  // that never reaches us, so keep the button disabled until then
  const [isReady, setIsReady] = useState(false);
  useEffect(() => setIsReady(true), []);

  // The result message sits above the form, which on a phone is a screen away from the submit button.
  // Bring it into view and focus it, so the person sees what happened (scroll-behavior follows reduced motion).
  const resultRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!submitted && !error) return;
    resultRef.current?.scrollIntoView({ block: "center" });
    resultRef.current?.focus({ preventScroll: true });
  }, [submitted, error]);

  const id = (field: string) => `${source}-${field}`;
  // "split": fields in pairs once the form itself is wide enough (container query in src/index.css), so a form in a
  // narrow column never clips its inputs; otherwise one field per line

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSubmitted(false);

    try {
      await sendContact({ ...formData, source, topic });
      setSubmitted(true);
      setFormData(emptyForm);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't send your message. Please email contact@aydenait.com or call (289) 859-9523.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      {submitted && (
        <div ref={resultRef} tabIndex={-1} role="status" className="mb-6 p-4 bg-live/10 border border-live/40 rounded-xl text-ink">
          <span className="tag text-live mr-2">Sent</span>Thanks, we've received your message and will reply within 1 business day.
          {BOOKING_URL && (
            <>
              {" "}Want to pick a time now?{" "}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="link font-semibold">
                Book a call<span className="sr-only"> (opens Calendly in a new tab)</span>
              </a>
            </>
          )}
        </div>
      )}
      {error && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="mb-6 p-4 bg-warning/10 border border-warning/40 rounded-xl text-ink">
          <span className="tag text-warning mr-2">Not sent</span>{error}
        </div>
      )}
      <div className="form-frame">
        <form method="post" onSubmit={handleSubmit} className={`form-grid ${layout === "split" ? "is-split" : ""}`}>
          <div>
            <label htmlFor={id("name")} className={labelClass}>Name<span className="text-warning" aria-hidden="true"> *</span></label>
            <input type="text" id={id("name")} name="name" autoComplete="name" maxLength={200}
              value={formData.name} onChange={handleChange} required className={inputClass} />
          </div>
          <div>
            <label htmlFor={id("email")} className={labelClass}>Email<span className="text-warning" aria-hidden="true"> *</span></label>
            <input type="email" id={id("email")} name="email" autoComplete="email" maxLength={254}
              value={formData.email} onChange={handleChange} required className={inputClass} />
          </div>
          <div>
            <label htmlFor={id("organization")} className={labelClass}>Organization <span className="font-normal text-muted">(optional)</span></label>
            <input type="text" id={id("organization")} name="organization" autoComplete="organization" maxLength={200}
              placeholder="University, city or company"
              value={formData.organization} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label htmlFor={id("phone")} className={labelClass}>Phone <span className="font-normal text-muted">(optional)</span></label>
            <input type="tel" id={id("phone")} name="phone" autoComplete="tel" maxLength={50}
              value={formData.phone} onChange={handleChange} className={inputClass} />
          </div>
          <div className="sr-only" aria-hidden="true">
            <label htmlFor={id("website")}>Leave this field empty</label>
            <input type="text" id={id("website")} name="website" tabIndex={-1} autoComplete="off"
              value={formData.website} onChange={handleChange} />
          </div>
          <div className="form-wide">
            <label htmlFor={id("message")} className={labelClass}>Message<span className="text-warning" aria-hidden="true"> *</span></label>
            {/* The placeholder disappears once typing starts, so the guidance also lives here */}
            <p id={id("message-hint")} className="mb-2 text-sm text-muted">A sentence or two is enough: the task, who does it now, and any constraints.</p>
            <textarea id={id("message")} name="message" rows={layout === "split" ? 7 : 5} maxLength={5000}
              aria-describedby={id("message-hint")}
              placeholder={messagePlaceholder}
              value={formData.message} onChange={handleChange} required className={inputClass}></textarea>
          </div>
          <div className="form-wide form-foot gap-4 mt-1">
            <p className="text-xs text-muted">
              We reply within 1 business day. Your information is kept confidential and an NDA is available on request. See our <Link to="/privacy" className="link">privacy policy</Link> and <Link to="/security" className="link">security practices</Link>.
            </p>
            <button
              type="submit"
              disabled={isSubmitting || !isReady}
              className="key shrink-0 whitespace-nowrap px-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {/* Before the script loads the button can't send yet; say so instead of just looking greyed out */}
              {!isReady ? "Loading…" : isSubmitting ? "Sending…" : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default ContactForm;
