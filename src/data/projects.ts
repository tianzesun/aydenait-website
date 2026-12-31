import type { GlyphName } from "../components/ProductGlyph";

// AydenAIT's product. The company makes one product, Hey Markham, and this site is its company page: it shows the
// product and sends visitors to the product's own site (heymarkham.aydenait.com, the HeyMarkham-website repo) to try
// it, request a pilot or apply for a job. The array position picks the product's hue.
// Keep claims here to what has been approved for public use. Products carry no release status on the site
// (no "In use", "Pilot" or "Beta" labels): they are all products for sale.
export type Project = {
  title: string;
  // The product's mark (ProductMark), in order of preference: its own app icon (`logo`, WebP in public/projects/,
  // supplied by the product team), a drawn symbol of what it does (`glyph`, src/components/ProductGlyph.tsx), or a
  // two-letter monogram, derived from the title unless set in `mark`
  logo?: { src: string; srcSet?: string };
  glyph?: GlyphName;
  mark?: string;
  sector: "Higher education" | "Civic services" | "Financial services";
  summary: string;
  desc: string;
  // Key features, shown on the carousel and the product page's overview. Leave empty until approved.
  highlights: string[];
  // A line that must travel with the product wherever it is shown, e.g. that it is independent of a public body
  disclaimer?: string;
  // The product's own website, where every "Visit" link on this site goes
  liveUrl?: string;
  // The collection's featured product: Home and Products give it a showcase of its own. One product at a time.
  featured?: boolean;
  // Images live in public/projects/. Use demo data only: no real student, staff or client details.
  // srcSet: the same image at other widths (WebP in public/projects/), so phones download a smaller file
  // The first desktop capture is the product's cover: the carousel slide, its card and the product page hero.
  // Every capture (desktop and phone, in this order) is in the product page's screen gallery and its lightbox;
  // give each a short caption, and a label of a word or two for the product page's screen tabs. Desktop captures are shown at 16:10 (1440 x 900); phone captures need their
  // pixel size (width, height).
  // illustration: true marks a drawn mock-up standing in until a real capture is supplied. It is captioned
  // "Illustration" (not "Demo data") everywhere it appears, and its alt text says it is not a real screen.
  // proof: true marks the one real capture Home's hero shows as proof that people can check the AI (a phone
  // capture whose top shows a result and its evidence). Only one capture in the collection should carry it.
  screenshots?: { src: string; srcSet?: string; alt: string; device?: "phone"; width?: number; height?: number; caption?: string; label?: string; illustration?: boolean; proof?: boolean }[];
  // What the product does and where people decide, shown on Home and About (the full product page lives on the
  // product's own site). Sections left out are not shown, so only fill in what has been approved for publication.
  productPage?: {
    slug: string;
    // A few words on what it is, for the page title in search results ("DeepRubric - rubric grading with AI
    // suggestions | AydenAIT"). Keep the whole title under 60 characters; leave it out when the name says it.
    descriptor?: string;
    // Why it was built: the problem, one paragraph each ("Why we built it")
    challenge?: string[];
    // How it works, step by step
    approach?: { title: string; text: string }[];
    // Where people check and decide ("People decide" panel)
    humanReview?: string;
    // The two halves of humanReview, one line each: what the system computes (magenta) and what people
    // decide (cyan). Restate humanReview; add no new claims.
    checkpoint?: { computes: string; decides: string };
    // What it helps with, and for whom, one row each (Home's "Why we built it"). Restate approved facts only.
    helps?: { title: string; text: string }[];
    // Measured outcomes only, e.g. { value: "40%", label: "less time per review" }
    results?: { value: string; label: string }[];
    // For the organizations that would adopt it (a city, a school): a short pitch and its reasons, as titles
    forOrganizations?: { title: string; lead: string; points: string[] };
    // Only with the person's written approval
    quote?: { text: string; name: string; role: string };
  };
};

// The product's own site, for residents. The business model, pilot requests and careers are on this site.
export const HEY_MARKHAM_URL = "https://heymarkham.aydenait.com";
export const heyMarkhamLinks = {
  site: HEY_MARKHAM_URL,
  municipalities: "/municipalities",
  pilot: "/municipalities#pilot",
  careers: "/careers",
  privacy: `${HEY_MARKHAM_URL}/app/privacy`,
  releases: `${HEY_MARKHAM_URL}/app/releases`,
};

export const projects: Project[] = [
  {
    // From the HeyMarkham-website repo (README, PRODUCT.md, release notes). Keep claims to what a release note or
    // the app supports. It carries no "not affiliated with the City of Markham" notice (removed 2026-12-29: in a pilot).
    title: "Hey Markham",
    logo: { src: "/projects/hey-markham-icon-96.webp", srcSet: "/projects/hey-markham-icon-96.webp 96w, /projects/hey-markham-icon-192.webp 192w" },
    sector: "Civic services",
    summary: "A city life assistant: residents ask by voice or text, and it answers from official city information, with its sources.",
    desc: "Residents say what they need, by voice or text, in English, French, Mandarin or Cantonese. Hey Markham finds the answer in official City of Markham information and lists every page it used, points residents to whoever handles it, including agencies that aren’t the City, and helps them get it done. When it doesn’t know, it says so instead of guessing.",
    highlights: [
      "Answers from official city pages, with every source listed",
      "Voice or text in English, French, Mandarin and Cantonese",
      "Points residents to whoever handles it, and helps them get it done",
    ],
    liveUrl: HEY_MARKHAM_URL,
    featured: true,
    screenshots: [
      { src: "/projects/hey-markham-1440.webp", srcSet: "/projects/hey-markham-800.webp 800w, /projects/hey-markham-1440.webp 1440w", alt: "Hey Markham home page with the assistant chat window", caption: "Home page with the assistant" },
      {
        src: "/projects/hey-markham-home-1080.webp",
        srcSet: "/projects/hey-markham-home-576.webp 576w, /projects/hey-markham-home-1080.webp 1080w",
        alt: "The Hey Markham app’s home screen: a greeting, “What would you like to know?”, a suggested question about paying property tax, a large microphone button and a question box",
        device: "phone",
        width: 1080,
        height: 2424,
        caption: "Ask by voice or text",
      },
      {
        src: "/projects/hey-markham-answer-1080.webp",
        srcSet: "/projects/hey-markham-answer-576.webp 576w, /projects/hey-markham-answer-1080.webp 1080w",
        alt: "An answer in the Hey Markham app to “When is yard waste picked up?”, with numbered citations, a Listen button, five official markham.ca sources and a suggested next question",
        device: "phone",
        width: 1080,
        height: 2424,
        caption: "An answer with its five official sources",
        proof: true,
      },
      {
        src: "/projects/hey-markham-services-1080.webp",
        srcSet: "/projects/hey-markham-services-576.webp 576w, /projects/hey-markham-services-1080.webp 1080w",
        alt: "The Services screen in dark mode: Contact the City with the Contact Centre number, then tiles for waste and recycling, property tax, parking, recreation, building permits, pets, roads and snow, water and sewer, emergencies and events",
        device: "phone",
        width: 1080,
        height: 2424,
        caption: "Services, with the City’s Contact Centre first",
      },
      {
        src: "/projects/hey-markham-events-1080.webp",
        srcSet: "/projects/hey-markham-events-576.webp 576w, /projects/hey-markham-events-1080.webp 1080w",
        alt: "The Events screen: upcoming Markham events with dates, times and places, from a Committee of Adjustment meeting to a guided walk in Rouge National Urban Park",
        device: "phone",
        width: 1080,
        height: 2424,
        caption: "What’s on around the city",
      },
      {
        src: "/projects/hey-markham-inbox-1080.webp",
        srcSet: "/projects/hey-markham-inbox-576.webp 576w, /projects/hey-markham-inbox-1080.webp 1080w",
        alt: "The Inbox: City service updates, such as a fitness centre closure and Highway 7 road work, and City news about the 2026 municipal election",
        device: "phone",
        width: 1080,
        height: 2424,
        caption: "Service updates and City news in one inbox",
      },
      {
        src: "/projects/hey-markham-report-1080.webp",
        srcSet: "/projects/hey-markham-report-576.webp 576w, /projects/hey-markham-report-1080.webp 1080w",
        alt: "The Report a problem form: take or choose a photo, which fills in the rest, then the problem type, details, location and contact details, checked before it goes to the City",
        device: "phone",
        width: 1080,
        height: 2424,
        caption: "Report a problem from a photo",
      },
    ],
    productPage: {
      slug: "hey-markham",
      descriptor: "city assistant with sourced answers",
      challenge: [
        "City information is spread across many pages and documents. Residents often don’t know where to look for a simple answer, or that the answer belongs to someone else altogether, such as the region, the transit system or the waste collection contractor.",
        "A general-purpose chatbot can sound confident and still be wrong. Residents need answers they can check, in the language they are most comfortable with.",
        "So we built an assistant that does one job well: a resident asks once, in their own words and language, and gets an answer from the City’s own information, the pages it came from, and a clear next step.",
      ],
      helps: [
        { title: "Everyday city questions", text: "Garbage and yard waste pickup, property tax, parking, recreation, building permits, pets, roads and snow, water and sewer: asked in plain words, answered from official City of Markham pages, with every source listed." },
        { title: "Answers about your own home", text: "With a home address set once in the app, residents get their own pickup day, their ward and councillors, and the nearest facilities, not a general answer they have to work out." },
        { title: "The right place, even when it isn’t the City", text: "Many questions belong to someone else, such as York Region, YRT or the waste collection contractor. Hey Markham names who handles it and how to reach them, instead of sending residents in circles." },
        { title: "Getting it done", text: "Pickup reminders, City and York Region updates in one inbox, what’s on around the city, and problem reports sent to the City from a photo, with the photo’s location data removed first." },
        { title: "In the language people are most at home in", text: "Newcomers, seniors and families can ask by voice or text in English, French, Mandarin or Cantonese, and hear the answer read aloud in the language they asked in." },
        { title: "For anyone, with nothing to install", text: "Anyone can ask in the browser, free, with no account. The iPhone and Android app adds reminders, photos, My Markham and reports." },
        { title: "For City staff and other municipalities", text: "Answers staff can audit, fewer calls in the wrong place, and the same assistant for other cities’ residents, starting with a pilot." },
      ],
      approach: [
        { title: "Ask in your own words and language", text: "Residents ask by voice or text, the way they would ask a person, in English, French, Mandarin or Cantonese. Answers can be read aloud in the language they asked in." },
        { title: "Every answer shows its sources", text: "Answers come from official City of Markham pages, not the model’s general knowledge, and list every page used. Answers published on the website are checked by a person against the official page and show when they were last verified." },
        { title: "Honest limits, and the right place", text: "When it doesn’t know, it says so instead of guessing. When something isn’t run by the City, such as York Region, YRT or waste collection, it names who handles it and how to reach them." },
        { title: "Knows your Markham", text: "With a home address set once in the app, answers are personal: the resident’s pickup day, their ward and councillors, and the nearest facilities." },
        { title: "Helps get it done", text: "Pickup reminders, City and York Region updates in an inbox, and problem reports sent to the City from the resident’s own email, with photo location data removed first." },
        { title: "In the browser or the app", text: "Anyone can ask in the browser, with nothing to install and no account needed. The iPhone and Android app adds reminders, photos, My Markham and reports." },
      ],
      humanReview: "Every answer shows its sources, so residents can check it for themselves, and answers published on the website are verified by a person against the official page first. The City’s own published information remains the authority.",
      checkpoint: { computes: "Answers from official city pages, listing every source.", decides: "People verify published answers; residents check the source, and the City’s information remains the authority." },
      forOrganizations: {
        title: "For municipalities",
        lead: "Bring Hey Markham to your residents. Start with a pilot, see the results, then decide.",
        points: ["Quick implementation", "Fewer calls in the wrong place", "Answers you can audit", "Ease the load on staff", "Privacy and accessibility first"],
      },
    },
  },
];
