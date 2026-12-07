export type ContactSource = "contact" | "assessment";

export interface ContactPayload {
  name: string;
  email: string;
  organization?: string;
  phone?: string;
  message: string;
  website?: string;
  source: ContactSource;
  topic?: string;
}

const FALLBACK_ERROR = "We couldn't send your message. Please try again, email contact@aydenait.com or call (289) 859-9523.";
const TIMEOUT_ERROR = "Sending is taking too long, so we stopped. Your message is still in the form: please try again, email contact@aydenait.com or call (289) 859-9523.";

// A stalled connection would otherwise leave the button on "Sending..." indefinitely
export const SEND_TIMEOUT_MS = 20_000;

// Posts to the contact function (api/contact.ts). Throws an Error with a user-safe message on failure.
export async function sendContact(payload: ContactPayload, timeoutMs = SEND_TIMEOUT_MS): Promise<void> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let response: Response;
  try {
    response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch {
    throw new Error(controller.signal.aborted ? TIMEOUT_ERROR : FALLBACK_ERROR);
  } finally {
    clearTimeout(timer);
  }

  if (response.ok) return;
  // The Vercel Firewall rate limit answers 429 without a JSON body
  if (response.status === 429) {
    throw new Error("Too many messages in a short time. Please wait a minute and try again, email contact@aydenait.com or call (289) 859-9523.");
  }

  // The function returns JSON errors, but a proxy or 404 page may not
  const result = await response.json().catch(() => null);
  throw new Error(result?.error || FALLBACK_ERROR);
}
