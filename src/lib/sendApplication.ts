// Posts a job application (form fields and the résumé) to the apply function (api/apply.ts).
// Throws an Error with a message that is safe to show the applicant.

const FALLBACK_ERROR = "We couldn’t send your application. Please try again, or email it to contact@aydenait.com.";
const TIMEOUT_ERROR = "Sending is taking too long, so we stopped. Your details are still in the form: please try again, or email your application to contact@aydenait.com.";

// A résumé upload can take longer than a message on a slow connection
export const SEND_APPLICATION_TIMEOUT_MS = 60_000;

export async function sendApplication(form: FormData, timeoutMs = SEND_APPLICATION_TIMEOUT_MS): Promise<void> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let response: Response;
  try {
    response = await fetch("/api/apply", { method: "POST", body: form, signal: controller.signal });
  } catch {
    throw new Error(controller.signal.aborted ? TIMEOUT_ERROR : FALLBACK_ERROR);
  } finally {
    clearTimeout(timer);
  }

  if (response.ok) return;
  if (response.status === 429) {
    throw new Error("Too many applications in a short time. Please wait a minute and try again.");
  }
  // The platform answers 413 itself, without JSON, when the upload is over its limit
  if (response.status === 413) {
    throw new Error("Your résumé is too large. Please attach a file under 4 MB.");
  }
  const result = await response.json().catch(() => null);
  throw new Error(result?.error || FALLBACK_ERROR);
}
