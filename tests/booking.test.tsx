import { afterEach, describe, expect, it, vi } from "vitest";

const CALENDLY = "https://calendly.com/example/consultation";

// BOOKING_URL is a module constant, so each case re-imports the app with the value it needs
const renderWith = async (bookingUrl: string, route: string) => {
  vi.resetModules();
  vi.doMock("../src/data/booking", () => ({ BOOKING_URL: bookingUrl }));
  const { render } = await import("../src/entry-server");
  return render(route).html;
};

afterEach(() => {
  vi.doUnmock("../src/data/booking");
});

// Each case re-imports the whole app from scratch (see renderWith), and the first, cold import takes 2-3s
// alone and about 5s while the other test files run in parallel, just over Vitest's 5s default
describe("consultation booking", { timeout: 15_000 }, () => {
  it("sends booking buttons to the Contact page while no Calendly link is set", async () => {
    const html = await renderWith("", "/services");
    expect(html).not.toContain("calendly.com");
    expect(html).toMatch(/<a[^>]*href="\/contact"[^>]*>Book a free consultation/);
  });

  it("opens Calendly in a new tab once a link is set", async () => {
    const html = await renderWith(CALENDLY, "/services");
    expect(html).toContain(`href="${CALENDLY}" target="_blank" rel="noopener noreferrer"`);
    expect(html).toContain("opens Calendly in a new tab");
  });

  it("lists Calendly in the privacy policy only once it is used", async () => {
    expect(await renderWith("", "/privacy")).not.toContain("Calendly");
    expect(await renderWith(CALENDLY, "/privacy")).toContain("Calendly</strong>, our scheduling service");
  });

  it("offers booking on the Contact and Home pages once a link is set", async () => {
    expect(await renderWith(CALENDLY, "/contact")).toContain("Book a 30-minute call");
    const home = await renderWith(CALENDLY, "/");
    // Navbar, hero, process and lead-capture buttons all open Calendly, under one label
    const booking = new RegExp(`<a[^>]*href="${CALENDLY}"[^>]*>Book a free consultation`, "g");
    expect(home.match(booking)).toHaveLength(4);
  });

  it("keeps Home's booking buttons working while no Calendly link is set", async () => {
    const home = await renderWith("", "/");
    expect(home).not.toContain("calendly.com");
    // Navbar, hero and process buttons go to Contact; the lead capture has no separate booking button when
    // there is nothing to book through (its form is right beside it)
    expect(home.match(/<a[^>]*href="\/contact"[^>]*>Book a free consultation/g)).toHaveLength(3);
  });
});
