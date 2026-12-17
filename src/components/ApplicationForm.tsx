import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import { inputClass, labelClass } from "./formStyles";
import { sendApplication } from "../lib/sendApplication";
import { GENERAL_APPLICATION } from "../data/careers";

// Kept in step with api/apply.ts, which checks the same limits (and the file's contents) on the server
const MAX_RESUME_BYTES = 4 * 1024 * 1024;
const RESUME_TYPES = [".pdf", ".doc", ".docx"];

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

// What is wrong with a chosen résumé, or "" when it is fine
const resumeProblem = (file: File) => {
  const ext = `.${file.name.toLowerCase().split(".").pop() ?? ""}`;
  if (!RESUME_TYPES.includes(ext)) return "Please choose a PDF or Word file (.pdf, .doc or .docx).";
  if (file.size > MAX_RESUME_BYTES) return `This file is ${formatSize(file.size)}. Please choose one under 4 MB.`;
  if (file.size === 0) return "This file is empty. Please choose another.";
  return "";
};

// The Careers page's application form: contact details, the role, a résumé and an optional note, sent to
// api/apply.ts. The role can be chosen here or set by an "Apply for this role" button (role / onRoleChange).
const ApplicationForm = ({ roles, role, onRoleChange }: {
  roles: string[];
  role: string;
  onRoleChange: (role: string) => void;
}) => {
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // The button can't send until the page's script has loaded; say so rather than look greyed out
  const [isReady, setIsReady] = useState(false);
  useEffect(() => setIsReady(true), []);

  // Move to the outcome so screen-reader and keyboard users hear it
  useEffect(() => {
    if (!submitted && !error) return;
    resultRef.current?.scrollIntoView({ block: "center" });
    resultRef.current?.focus({ preventScroll: true });
  }, [submitted, error]);

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const chosen = e.target.files?.[0] ?? null;
    const problem = chosen ? resumeProblem(chosen) : "";
    // The browser's own check then stops the form from sending a file the server would refuse
    e.target.setCustomValidity(problem);
    setFileError(problem);
    setFile(chosen);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSubmitting(true);
    setError(null);
    setSubmitted(false);
    try {
      await sendApplication(new FormData(form));
      setSubmitted(true);
      form.reset();
      setFile(null);
      setFileError("");
      onRoleChange(GENERAL_APPLICATION);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn’t send your application. Please email it to contact@aydenait.com.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {submitted && (
        <div ref={resultRef} tabIndex={-1} role="status" className="mb-6 p-4 bg-live/10 border border-live/40 rounded-xl text-ink">
          <span className="tag text-live mr-2">Sent</span>Thanks, we’ve received your application. We’ll reply by email.
        </div>
      )}
      {error && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="mb-6 p-4 bg-warning/10 border border-warning/40 rounded-xl text-ink">
          <span className="tag text-warning mr-2">Not sent</span>{error}
        </div>
      )}
      <div className="form-frame">
        <form ref={formRef} method="post" encType="multipart/form-data" onSubmit={onSubmit} className="form-grid is-split">
          <div>
            <label htmlFor="apply-name" className={labelClass}>Name<span className="text-warning" aria-hidden="true"> *</span></label>
            <input type="text" id="apply-name" name="name" autoComplete="name" maxLength={200} required className={inputClass} />
          </div>
          <div>
            <label htmlFor="apply-email" className={labelClass}>Email<span className="text-warning" aria-hidden="true"> *</span></label>
            <input type="email" id="apply-email" name="email" autoComplete="email" maxLength={254} required className={inputClass} />
          </div>
          <div>
            <label htmlFor="apply-phone" className={labelClass}>Phone <span className="font-normal text-muted">(optional)</span></label>
            <input type="tel" id="apply-phone" name="phone" autoComplete="tel" maxLength={50} className={inputClass} />
          </div>
          <div>
            <label htmlFor="apply-position" className={labelClass}>Role</label>
            <div className="relative">
              <select
                id="apply-position"
                name="position"
                value={role}
                onChange={(e) => onRoleChange(e.target.value)}
                className={`${inputClass} appearance-none pr-11 cursor-pointer`}
              >
                {roles.map((title) => <option key={title} value={title}>{title}</option>)}
                <option value={GENERAL_APPLICATION}>{GENERAL_APPLICATION}</option>
              </select>
              <Icon name="chevronDown" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            </div>
          </div>
          <div className="form-wide">
            <label htmlFor="apply-links" className={labelClass}>Links <span className="font-normal text-muted">(optional)</span></label>
            <input type="text" id="apply-links" name="links" maxLength={500} placeholder="LinkedIn, GitHub or portfolio" className={inputClass} />
          </div>

          {/* The native file input stays in place (keyboard, screen readers, the browser's own validation); it is
              styled as a ghost pill, with the chosen file and the rules beside it */}
          <div className="form-wide">
            <label htmlFor="apply-resume" className={labelClass}>Résumé<span className="text-warning" aria-hidden="true"> *</span></label>
            <div className={`rounded-xl border border-dashed px-4 py-4 transition-colors ${fileError ? "border-warning" : "border-field hover:border-muted"}`}>
              <input
                type="file"
                id="apply-resume"
                name="resume"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                required
                onChange={onFile}
                aria-describedby="apply-resume-hint"
                aria-invalid={fileError ? true : undefined}
                className="block w-full text-sm text-muted cursor-pointer file:mr-4 file:cursor-pointer file:rounded-full file:border file:border-solid file:border-field file:bg-transparent file:px-4 file:py-2 file:text-sm file:font-semibold file:text-ink hover:file:border-ink file:transition-colors"
              />
              <p id="apply-resume-hint" className={`mt-3 flex items-center gap-2 text-sm ${fileError ? "text-warning" : "text-muted"}`}>
                <Icon name="paperClip" className="w-4 h-4 shrink-0" />
                {fileError || (file ? `${file.name} · ${formatSize(file.size)}` : "PDF or Word, up to 4 MB")}
              </p>
            </div>
          </div>

          <div className="form-wide">
            <label htmlFor="apply-note" className={labelClass}>A short note <span className="font-normal text-muted">(optional)</span></label>
            <textarea id="apply-note" name="note" rows={4} maxLength={3000} placeholder="Why this role, and anything you’d like us to know" className={inputClass}></textarea>
          </div>

          {/* "website" is a honeypot: hidden from people, but spam bots tend to fill it in */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="apply-website">Leave this field empty</label>
            <input type="text" id="apply-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="form-wide form-foot gap-4 mt-1">
            <p className="text-xs text-muted">
              Applications are confidential and kept for 12 months. See our <Link to="/privacy" className="link">privacy policy</Link>.
            </p>
            <button
              type="submit"
              disabled={isSubmitting || !isReady}
              className="key shrink-0 whitespace-nowrap px-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {!isReady ? "Loading…" : isSubmitting ? "Sending…" : "Send application"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default ApplicationForm;
