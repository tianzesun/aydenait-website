import { afterEach, describe, expect, it, vi } from "vitest";
import { sendContact } from "../src/lib/sendContact";

const payload = { name: "Alex Example", email: "alex@example.com", message: "We'd like a demo.", source: "contact" as const };
const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

describe("sendContact (browser side of the enquiry form)", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("resolves when the function accepts the enquiry", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(json({ success: true }, 200)));
    await expect(sendContact(payload)).resolves.toBeUndefined();
  });

  it("passes the function's own error message through", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(json({ error: "Please enter a valid email address." }, 400)));
    await expect(sendContact(payload)).rejects.toThrow("Please enter a valid email address.");
  });

  it("explains the rate limit, which answers without a JSON body", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Too Many Requests", { status: 429 })));
    await expect(sendContact(payload)).rejects.toThrow(/Too many messages/);
  });

  it("falls back to a generic message for a non-JSON error page", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("<html>Bad gateway</html>", { status: 502 })));
    await expect(sendContact(payload)).rejects.toThrow(/couldn't send your message/);
  });

  it("falls back to a generic message when the network is down", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    await expect(sendContact(payload)).rejects.toThrow(/couldn't send your message/);
  });

  it("gives up on a stalled request instead of waiting forever", async () => {
    vi.useFakeTimers();
    // Never answers, but rejects once aborted, as fetch does
    vi.stubGlobal("fetch", vi.fn((_url: string, init: RequestInit) =>
      new Promise((_resolve, reject) => init.signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError"))))));
    const sending = sendContact(payload, 1000);
    const assertion = expect(sending).rejects.toThrow(/taking too long/);
    await vi.advanceTimersByTimeAsync(1000);
    await assertion;
  });
});
