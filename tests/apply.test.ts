import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Capture what would be stored and sent instead of calling Vercel Blob and Gmail
const put = vi.fn();
const send = vi.fn();
vi.mock("@vercel/blob", () => ({ put }));
vi.mock("nodemailer", () => ({ default: { createTransport: () => ({ sendMail: send }) } }));

const { default: apply, detectFormat, MAX_RESUME_BYTES } = await import("../api/apply");

const PDF = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x37, 0x0a]);
const DOCX = new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00]);
const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const formWith = (overrides: Record<string, string | File | null> = {}) => {
  const fields: Record<string, string | File | null> = {
    name: "Alex Example",
    email: "alex@example.com",
    position: "AI/RAG Engineer",
    note: "I’d like to help.",
    resume: new File([PDF], "Alex CV.pdf", { type: "application/pdf" }),
    ...overrides,
  };
  const form = new FormData();
  for (const [key, value] of Object.entries(fields)) if (value !== null) form.append(key, value);
  return form;
};

const post = (form: FormData) => apply.fetch(new Request("https://aydenait.com/api/apply", { method: "POST", body: form }));

describe("apply function", () => {
  beforeEach(() => {
    vi.stubEnv("GMAIL_USER", "careers@example.com");
    vi.stubEnv("GMAIL_APP_PASSWORD", "test-password");
    vi.stubEnv("CAREERS_EMAIL", "");
    put.mockReset().mockResolvedValue({ pathname: "x" });
    send.mockReset().mockResolvedValue({ messageId: "x" });
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("only accepts POST", async () => {
    expect((await apply.fetch(new Request("https://aydenait.com/api/apply"))).status).toBe(405);
  });

  it("requires a name, a valid email and a résumé", async () => {
    expect((await post(formWith({ name: " " }))).status).toBe(400);
    expect((await post(formWith({ email: "not-an-email" }))).status).toBe(400);
    expect((await post(formWith({ resume: null }))).status).toBe(400);
    expect(put).not.toHaveBeenCalled();
    expect(send).not.toHaveBeenCalled();
  });

  it("checks the résumé by its contents, not just its name", async () => {
    const renamed = new File([PNG], "cv.pdf", { type: "application/pdf" });
    expect((await post(formWith({ resume: renamed }))).status).toBe(415);
    const wrongExt = new File([PDF], "cv.exe");
    expect((await post(formWith({ resume: wrongExt }))).status).toBe(415);
    expect(detectFormat(DOCX, "cv.docx")?.ext).toBe("docx");
    expect(put).not.toHaveBeenCalled();
  });

  it("refuses a résumé over the size limit", async () => {
    const big = new Uint8Array(MAX_RESUME_BYTES + 1);
    big.set(PDF);
    expect((await post(formWith({ resume: new File([big], "cv.pdf") }))).status).toBe(413);
    expect(put).not.toHaveBeenCalled();
  });

  it("silently drops honeypot submissions", async () => {
    const res = await post(formWith({ website: "spam.example" }));
    expect(res.status).toBe(200);
    expect(put).not.toHaveBeenCalled();
    expect(send).not.toHaveBeenCalled();
  });

  it("saves the résumé and the application privately, deleted after a year, then emails it", async () => {
    const res = await post(formWith());
    expect(res.status).toBe(200);
    expect(put).toHaveBeenCalledTimes(2);
    for (const [, , options] of put.mock.calls) {
      expect(options).toMatchObject({ access: "private", ttlDays: 365 });
    }
    const [resumePath] = put.mock.calls[0];
    expect(resumePath).toMatch(/^applications\/\d{4}-\d{2}\/[0-9a-f-]{36}\/resume-Alex-Example\.pdf$/);
    const record = JSON.parse(put.mock.calls[1][1]);
    expect(record).toMatchObject({ name: "Alex Example", email: "alex@example.com", position: "AI/RAG Engineer" });

    const mail = send.mock.calls[0][0];
    expect(mail.subject).toBe("Application: AI/RAG Engineer from Alex Example");
    expect(mail.replyTo).toBe("alex@example.com");
    expect(mail.to).toBe("careers@example.com");
    expect(mail.from).toMatchObject({ address: "careers@example.com" });
    expect(mail.attachments[0]).toMatchObject({ filename: "resume-Alex-Example.pdf", contentType: "application/pdf" });
  });

  it("escapes what the applicant typed in the email", async () => {
    await post(formWith({ note: "<script>alert(1)</script>" }));
    expect(send.mock.calls[0][0].html).not.toContain("<script>");
  });

  it("reports a generic error with a reference when storage fails, and sends nothing", async () => {
    put.mockRejectedValueOnce(new Error("store down"));
    const res = await post(formWith());
    expect(res.status).toBe(503);
    const body = await res.json();
    expect(body.error).toMatch(/Ref: [0-9a-f-]{36}/);
    expect(body.error).not.toContain("store down");
    expect(send).not.toHaveBeenCalled();
  });

  it("saves but sends nothing when Gmail isn’t configured", async () => {
    vi.stubEnv("GMAIL_APP_PASSWORD", "");
    expect((await post(formWith())).status).toBe(200);
    expect(put).toHaveBeenCalledTimes(2);
    expect(send).not.toHaveBeenCalled();
  });

  it("still confirms a saved application when only the email fails", async () => {
    send.mockRejectedValueOnce(new Error("smtp down"));
    expect((await post(formWith())).status).toBe(200);
    expect(put).toHaveBeenCalledTimes(2);
  });
});
