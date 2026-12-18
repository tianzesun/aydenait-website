import { randomUUID } from "node:crypto";

// Job applications from the Careers page (src/components/ApplicationForm.tsx). Each one is saved as a private
// Vercel Blob (the résumé and a JSON record of the form) that deletes itself after a year, then emailed to the team
// through Gmail with the résumé attached. Résumés are personal information: the blobs are private (readable only with the store's
// credentials, never through a public URL), the file is checked by its contents as well as its name, and visitors only
// ever see generic errors with a reference.

// Applications and résumés are kept for 12 months (see the privacy policy), then deleted by the store
const RETENTION_DAYS = 365;

// Vercel functions accept request bodies up to 4.5 MB; the form says 4 MB so the whole request fits
export const MAX_RESUME_BYTES = 4 * 1024 * 1024;

const MAX_LENGTHS = { name: 200, email: 254, phone: 50, position: 150, links: 500, note: 3000 };

// Accepted résumé formats, each checked by the bytes the file starts with, not just its extension
const FORMATS = [
  { ext: "pdf", type: "application/pdf", magic: [0x25, 0x50, 0x44, 0x46, 0x2d] }, // %PDF-
  { ext: "docx", type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", magic: [0x50, 0x4b, 0x03, 0x04] }, // zip
  { ext: "doc", type: "application/msword", magic: [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1] }, // OLE2
];

const FALLBACK = "Please try again, or email your application to contact@aydenait.com.";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

const json = (status: number, body: unknown, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...extra } });

const field = (form: FormData, key: string) => {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
};

// The format a file really is, from its first bytes and its extension together, or undefined
export const detectFormat = (bytes: Uint8Array, filename: string) => {
  const ext = filename.toLowerCase().split(".").pop() ?? "";
  return FORMATS.find((f) => f.ext === ext && f.magic.every((b, i) => bytes[i] === b));
};

const handler = async (req: Request) => {
  if (req.method !== "POST") return json(405, { error: "Method not allowed" }, { Allow: "POST" });

  const correlationId = randomUUID();

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json(400, { error: "We couldn’t read the form. Please try again." });
  }

  // Honeypot filled in: almost certainly a bot. Report success so it doesn't retry, but save and send nothing.
  if (field(form, "website")) {
    console.warn(`[${correlationId}] Application honeypot triggered; dropped.`);
    return json(200, { success: true });
  }

  const data = {
    name: field(form, "name"),
    email: field(form, "email"),
    phone: field(form, "phone"),
    position: oneLine(field(form, "position")) || "General application",
    links: field(form, "links"),
    note: field(form, "note"),
  };
  if (!data.name || !data.email) return json(400, { error: "Please fill in your name and email." });
  for (const [key, max] of Object.entries(MAX_LENGTHS)) {
    if (data[key as keyof typeof data].length > max) return json(400, { error: `The ${key} field is too long.` });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return json(400, { error: "Please enter a valid email address." });

  const resume = form.get("resume");
  if (!(resume instanceof File) || resume.size === 0) return json(400, { error: "Please attach your résumé." });
  if (resume.size > MAX_RESUME_BYTES) return json(413, { error: "Your résumé is over 4 MB. Please attach a smaller file." });
  const bytes = new Uint8Array(await resume.arrayBuffer());
  const format = detectFormat(bytes, resume.name);
  if (!format) return json(415, { error: "Please attach your résumé as a PDF or Word file (.pdf, .doc or .docx)." });

  // A safe name for the stored file and the attachment: the applicant's name, never their original filename
  const slug = data.name.normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "applicant";
  const filename = `resume-${slug}.${format.ext}`;
  const month = new Date().toISOString().slice(0, 7);
  const folder = `applications/${month}/${correlationId}`;

  // 1. Save: the résumé and the form, private, deleted after RETENTION_DAYS. Without storage, fail rather than
  //    tell the applicant it was received.
  try {
    const { put } = await import("@vercel/blob");
    const common = { access: "private" as const, ttlDays: RETENTION_DAYS, addRandomSuffix: false };
    await put(`${folder}/${filename}`, Buffer.from(bytes), { ...common, contentType: format.type });
    const record = { ...data, resume: `${folder}/${filename}`, receivedAt: new Date().toISOString(), reference: correlationId };
    await put(`${folder}/application.json`, JSON.stringify(record, null, 2), { ...common, contentType: "application/json" });
  } catch (error) {
    console.error(`[${correlationId}] Application storage failed:`, error);
    return json(503, { error: `We couldn’t receive your application. ${FALLBACK} (Ref: ${correlationId})` });
  }

  // 2. Notify the team, with the résumé attached. The application is already saved, so a failed email is logged
  //    for follow-up rather than reported to the applicant as a failure.
  //    Sent through Gmail with an app password: from the Gmail account, to CAREERS_EMAIL or that same account.
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    console.error(`[${correlationId}] Application saved at ${folder} but no email service is configured (GMAIL_USER, GMAIL_APP_PASSWORD).`);
  } else {
    try {
      const { default: nodemailer } = await import("nodemailer");
      // Port 465 with implicit TLS; certificates are verified (nodemailer's default, never turned off)
      const transport = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user, pass } });
      const to = process.env.CAREERS_EMAIL || user;
      const rows: [string, string][] = [
        ["Role", data.position],
        ["Name", data.name],
        ["Email", data.email],
        ["Phone", data.phone || "Not provided"],
        ["Links", data.links || "Not provided"],
      ];
      await transport.sendMail({
        to,
        from: { name: "AydenAIT Careers", address: user },
        replyTo: data.email,
        subject: `Application: ${data.position} from ${oneLine(data.name)}`,
        text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nNote:\n${data.note || "None"}\n\nSaved in Vercel Blob at ${folder} (deleted automatically after 12 months). Reference: ${correlationId}\n`,
        html: `<h2>New application: ${escapeHtml(data.position)}</h2>${rows.map(([k, v]) => `<p><strong>${k}:</strong> ${escapeHtml(v)}</p>`).join("")}<p><strong>Note:</strong></p><p>${escapeHtml(data.note || "None").replace(/\n/g, "<br>")}</p><p style="color:#60666F">Saved in Vercel Blob at ${escapeHtml(folder)} (deleted automatically after 12 months). Reference: ${correlationId}</p>`,
        attachments: [{ content: Buffer.from(bytes), filename, contentType: format.type }],
      });
    } catch (error) {
      console.error(`[${correlationId}] Application saved at ${folder} but the notification email failed:`, error);
    }
  }

  return json(200, { success: true, reference: correlationId });
};

// Vercel serves this file at /api/apply. Add a Vercel Firewall rate-limit rule for it, as for /api/contact.
export default { fetch: handler };
