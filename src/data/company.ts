// Company facts and the procurement answers shown on Home, About and For municipalities. Every line here restates
// something already approved elsewhere: the product entry (projects.ts), the business model (businessModel.ts) and
// the policy pages (Security, Privacy, Accessibility). Keep them in step; add nothing that isn't approved.
// Absent on purpose: customers, partners and figures (see PRODUCT.md "Evidence on Hand").

// About: the company in a few facts
export const atAGlance: { term: string; detail: string }[] = [
  { term: "Legal name", detail: "AydenAIT Solutions Inc." },
  { term: "Founded", detail: "2025" },
  { term: "Headquarters", detail: "Toronto, Ontario, Canada" },
  { term: "What we make", detail: "Hey Markham, an AI assistant for city services" },
  { term: "Business model", detail: "Software as a service: an annual subscription for municipalities, free for residents" },
  { term: "Languages", detail: "English, French, Mandarin and Cantonese, by voice or text" },
  { term: "Team", detail: "Four people: two co-founders and two engineers" },
  { term: "How we work", detail: "A hybrid team in Markham and the GTA" },
];

// About: how we build. Principles, not steps, so they carry no numbers
export const principles: { title: string; text: string }[] = [
  { title: "Answers people can check", text: "Every answer shows where it came from, so residents and city staff can verify it for themselves." },
  { title: "Honest about limits", text: "When the product doesn’t know, it says so, and it points to whoever does." },
  { title: "A person stays the authority", text: "Answers published on the website are verified by a person, and the city’s own information remains the authority." },
  { title: "Built for everyone in the city", text: "Several languages, voice or text, and accessibility designed in from the start." },
  { title: "Private by default", text: "Residents can ask with no account, the app asks only for what its features need, and photo location data is removed before a report is sent." },
  { title: "One product, improved for every city", text: "Each city runs the same software on its own official information, so an improvement made once reaches every city." },
];

// Home: what a cautious buyer checks before a pilot, each with the page that says more
export const trust: { title: string; text: string; href: string; link: string }[] = [
  {
    title: "Confidential from the first conversation",
    text: "We offer a non-disclosure agreement before any detailed discussion with a municipality, and use your information only to provide Hey Markham to you.",
    href: "/security#confidentiality",
    link: "Security & privacy",
  },
  {
    title: "Vendor security reviews",
    text: "If your municipality reviews new vendors, we work through it with you, including questionnaires and an architecture review of Hey Markham.",
    href: "/security#reviews",
    link: "How we protect information",
  },
  {
    title: "Canadian privacy law",
    text: "We handle personal information under PIPEDA. This website uses no advertising trackers and no cookies beyond one that remembers Day or Night.",
    href: "/privacy",
    link: "Privacy policy",
  },
  {
    title: "Accessibility",
    text: "We aim to meet WCAG 2.1 AA in line with the AODA, and provide product accessibility information on request for procurement.",
    href: "/accessibility",
    link: "Accessibility statement",
  },
];

// For municipalities: questions a city asks before a pilot, answered from the facts above
export const faqs: { q: string; a: string }[] = [
  {
    q: "Do residents need an account or an app?",
    a: "No. Anyone can ask in the browser, with nothing to install and no account needed. Asking is free for every resident.",
  },
  {
    q: "Which languages does it speak?",
    a: "English, French, Mandarin and Cantonese, by voice or text. Answers can be read aloud in the language the resident asked in.",
  },
  {
    q: "How do we know the answers are right?",
    a: "Answers come from your official pages, not the model’s general knowledge, and every answer lists the pages it used. Answers published on the website are verified by a person against the official page, and your own published information remains the authority.",
  },
  {
    q: "What happens when it doesn’t know?",
    a: "It says so instead of guessing. When a request belongs to someone else, such as the region, the transit system or the waste collection contractor, it names who handles it and how to reach them.",
  },
  {
    q: "What does a pilot need from us?",
    a: "A conversation about your city and your residents’ most common questions. Hey Markham is set up on the information already on your public website, with no system to replace.",
  },
  {
    q: "Who hosts and maintains it?",
    a: "We do. AydenAIT Solutions hosts, maintains and updates Hey Markham as part of the subscription, and every improvement reaches every city.",
  },
  {
    q: "How is it priced?",
    a: "By population, as an annual subscription, usually after a paid pilot. We don’t publish prices: tell us about your city and we’ll send pricing for both.",
  },
  {
    q: "Can we sign an NDA or run a security review first?",
    a: "Yes. We offer a non-disclosure agreement before any detailed discussion, and we work through your vendor security and privacy review, including questionnaires and an architecture review.",
  },
];
