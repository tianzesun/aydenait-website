// Open roles. This site is where careers live (heymarkham.aydenait.com links here). Each role has its own page at
// /careers/<slug>, listed in public/sitemap.xml so it is prerendered; add a role here and its URL there.
// Write roles the way a person on the team would explain the job: plain, specific, no filler. Role pages don’t show pay,
// start dates or the hiring process.

export type Role = {
  slug: string;
  title: string;
  team: string;
  type: "Full-time" | "Internship" | "Contract";
  // One sentence for the list of roles and the page’s description (50 to 160 characters)
  summary: string;
  // What the job is, why it matters and who you work with: two or three short paragraphs
  intro: string[];
  // Term, number of positions, travel and similar
  details: string[];
  // The duties, grouped by what you own: a short heading, then concrete tasks
  work: { heading: string; items: string[] }[];
  lookingFor: string[];
};

export const ROLE_LOCATION = "Hybrid, Markham/GTA";

// The application form’s choice for someone not applying to a listed role
export const GENERAL_APPLICATION = "General application";

export const CAREERS_EMAIL = "contact@aydenait.com";

export const roles: Role[] = [
  {
    slug: "data-quality-intern",
    title: "Data Quality Intern, Answer Verification",
    team: "Data quality",
    type: "Internship",
    summary: "Check Hey Markham’s answers against the City’s own pages, fix what’s wrong, and find the questions it can’t answer yet.",
    intro: [
      "Hey Markham answers residents’ questions about City services: when yard waste goes out, what a deck permit costs, how to pay a parking ticket. An answer is only useful if it matches what the City has published, down to the date and the dollar. Checking that is this job.",
      "Most of your time goes into reading answers to real resident questions and comparing them, line by line, with markham.ca and the City’s bylaws and fee schedules. When something is off, you fix it and record where the right answer came from. When a question has no good answer yet, you find the source so one can be written.",
      "You’ll work with our engineers and use the same review tool they do. Your corrections go straight into the answers residents see, and into the tests we run before every release.",
    ],
    details: ["Several positions", "4 months, can extend to 8", "Co-op placements welcome"],
    work: [
      { heading: "Check answers", items: [
        "Review answers to real resident questions, topic by topic: waste, parking, permits, property tax, recreation",
        "Check every fact against the official source: fees, dates, who’s eligible, phone numbers, addresses and links",
        "Catch the subtle errors: a fee that changed with the new budget, a rule that only applies to some properties, a link that now points somewhere else",
      ] },
      { heading: "Fix and record", items: [
        "Rewrite wrong or incomplete answers in plain language, with the source for each fact",
        "Keep a log of what you checked, what you changed and why, so anyone can pick up where you left off",
        "Recheck a topic when the City updates a page, a bylaw or its fees",
      ] },
      { heading: "Find the gaps", items: [
        "Sort the questions residents ask by topic, and group the ones that ask the same thing in different words",
        "Flag questions Hey Markham handles badly, and research the official answer for each",
        "Spot questions that belong to York Region or the Province, and note who handles them",
        "Add reviewed questions to the test sets engineering runs before each release",
        "If you speak Mandarin, Cantonese or French, check answers in those languages too",
      ] },
    ],
    lookingFor: [
      "You’re in a college or university program, or graduated in the last year. Any field is fine.",
      "You notice when a date or a fee doesn’t match the source, and it bothers you",
      "You write clear English and can explain a complicated rule in a sentence or two",
      "You’re comfortable reading bylaws and government websites, and you ask when something is unclear rather than guess",
      "You’re at ease with spreadsheets and picking up new tools",
    ],
  },
  {
    slug: "community-growth-intern",
    title: "Community and Growth Intern",
    team: "Community and growth",
    type: "Internship",
    summary: "Bring Hey Markham to residents through community groups, local events and the channels they already use, and find out what works.",
    intro: [
      "Most Markham residents don’t find City information by browsing markham.ca. They hear it from neighbours, community groups, WeChat groups and local media. This role is about earning a place in those conversations.",
      "You’ll split your time between people and content. Some weeks that means calling a seniors’ centre to set up a demo, or standing at our table at a community festival. Other weeks it means making a short video for property tax season in two languages, then checking whether it brought anyone in.",
      "What you hear from residents goes straight back to the people building the app, so it shapes what we fix and add next. You’ll finish with campaigns and results you can point to.",
    ],
    details: ["4 months, can extend to 8", "Co-op placements welcome", "Some evenings and weekends"],
    work: [
      { heading: "Outreach", items: [
        "Contact ratepayer associations, libraries, seniors’ centres, cultural groups and school councils, and keep track of every conversation",
        "Set up and help run demos and information sessions, including ones for seniors and newcomers",
        "Staff our table at community events and festivals, and help people install and try the app",
      ] },
      { heading: "Content and campaigns", items: [
        "Make posts, short videos and flyers for social media, WeChat, Xiaohongshu (RedNote) and local multicultural media",
        "Adapt content for different communities, working with translators where needed",
        "Time campaigns to moments residents care about: property tax due dates, the start of yard waste season, winter parking rules",
      ] },
      { heading: "Results and feedback", items: [
        "Track installs and how many people keep using the app, by channel, in a short weekly report",
        "Collect residents’ questions and complaints at events and online, and pass the patterns on to the product team",
        "Find local organizations and events worth working with next",
      ] },
    ],
    lookingFor: [
      "You’re in a college or university program, or graduated in the last year, in marketing, communications, business, public policy or something close",
      "You’re comfortable starting a conversation with a stranger, including people who aren’t confident with technology",
      "You write clearly and know what people actually read and share",
      "You keep track of contacts, dates and next steps without being reminded",
      "You’re available for some evening and weekend events",
      "Mandarin or Cantonese helps a lot here; Tamil, Urdu, Farsi, Gujarati and other languages spoken in Markham help too",
    ],
  },
  {
    slug: "business-development-manager",
    title: "Business Development Manager, Municipal Partnerships",
    team: "Business development",
    type: "Full-time",
    summary: "Open conversations with Ontario municipalities, run Hey Markham pilots with them, and close the agreements that follow.",
    intro: [
      "Municipalities subscribe to Hey Markham to give their residents answers from official City information. You’ll lead that work, from the first conversation to a signed agreement.",
      "Municipal sales are slow. Budgets run on a yearly cycle, council has to approve, procurement rules apply, and customer service, communications, IT and the clerk’s office all get a say. We need someone who knows that and can keep a deal moving anyway.",
      "You’ll be the first person in this role, working directly with the people who build the product. That means you’ll also help decide pricing, packaging and which cities we approach first, and what you hear from cities will shape what we build.",
    ],
    details: ["About 20% travel in the GTA and Ontario"],
    work: [
      { heading: "Build the pipeline", items: [
        "Find and qualify prospects across Ontario, starting in York Region",
        "Work out who decides in each city, and build a relationship with each of them",
        "Run discovery meetings and demos shaped around each city’s services, languages and 311 or contact centre setup",
        "Keep every opportunity in our CRM, with a forecast you’d stand behind",
      ] },
      { heading: "Run pilots", items: [
        "Scope pilots with success measures both sides sign off on, such as answer accuracy, resident adoption or fewer repeat calls",
        "Coordinate each pilot with our product and engineering team, and report results to city staff",
        "Turn a successful pilot into a subscription: pricing, terms and service levels, with our legal advisors on the contract",
      ] },
      { heading: "Handle procurement", items: [
        "Watch bids&tenders, MERX and municipal procurement portals",
        "Lead our responses to RFIs, RFPs and RFQs, pulling in the team for privacy, security and accessibility answers",
        "Know each city’s purchasing bylaw, including its limits for pilots and non-competitive purchases",
      ] },
      { heading: "Be our voice in the sector", items: [
        "Represent Hey Markham at the AMO conference and MISA Ontario events",
        "Build the proposal template, pricing sheet and library of RFP answers we’ll reuse",
      ] },
    ],
    lookingFor: [
      "5+ years in B2G or B2B sales or partnerships, with at least 2 selling software or technology services to the public sector",
      "Deals you’ve closed with long cycles and several decision-makers",
      "You know how Ontario municipalities budget and buy: staff reports, council approvals, RFx processes and purchasing bylaw thresholds",
      "Strong written English. Proposals and RFP responses get read closely and scored.",
      "You’re comfortable presenting to senior staff and councillors",
      "Relationships with municipal staff in York, Durham, Peel or Toronto are a real advantage",
    ],
  },
  {
    slug: "ai-rag-engineer",
    title: "AI/RAG Engineer",
    team: "Engineering",
    type: "Full-time",
    summary: "Own Hey Markham’s answer pipeline: what gets retrieved, what gets written, and what gets caught before a resident sees it.",
    intro: [
      "Hey Markham answers a question by retrieving official City of Markham pages and documents, then writing a short answer that cites them. You’ll own that pipeline end to end: crawling and parsing, retrieval and reranking, generation, and the checks in between.",
      "The answers are about real fees, deadlines and rules. A wrong pickup date or permit fee costs a resident time and money, and costs us the City’s trust. So a lot of the job is measurement: building the evaluation sets, finding where answers go wrong, and proving a change made them better before it ships.",
      "You won’t be guessing at quality. People review answers every day, and their corrections come back to you as data. You’ll work with the full-stack engineer on how answers are shown, and with the reviewers on what counts as right.",
    ],
    details: [],
    work: [
      { heading: "Retrieval", items: [
        "Improve crawling and parsing of markham.ca pages and PDFs, including tables",
        "Tune chunking, hybrid keyword and vector search, and reranking",
        "Keep the index current as the City changes its pages, fees and bylaws",
      ] },
      { heading: "Answers", items: [
        "Keep answers short, cited and in plain language",
        "Send each question to the right source: a reviewed answer, retrieval, structured data like pickup schedules, or a referral to someone else",
        "Build checks that keep fees, dates, phone numbers and links true to the source page",
        "Improve answers in English, French, Mandarin and Cantonese, including questions that mix languages",
      ] },
      { heading: "Evaluation and production", items: [
        "Build evaluation sets from real resident questions, and track recall, faithfulness and citation accuracy",
        "Run evaluation on every change, so regressions are caught before release",
        "Bring down latency and cost with caching, smaller models where they’re good enough, and better routing",
        "Watch answer quality in production and dig into failures",
      ] },
    ],
    lookingFor: [
      "3+ years writing software professionally, mostly in Python",
      "You’ve shipped an LLM or RAG feature to production and kept it running",
      "Hands-on with embeddings, vector search and rerankers, and you know when plain keyword search does better",
      "You make decisions from evaluation sets, not spot checks",
      "FastAPI or similar, PostgreSQL and automated tests",
    ],
  },
  {
    slug: "full-stack-engineer",
    title: "Full-Stack Engineer, Mobile and Web",
    team: "Engineering",
    type: "Full-time",
    summary: "Build what residents touch: the Hey Markham app for iPhone and Android, the website, and the tools we use to review answers.",
    intro: [
      "You’ll build the parts of Hey Markham people actually use: the app for iPhone and Android, the website, and the staff tools our reviewers use to check and correct answers. Recent work includes pickup reminders, reporting a problem with a photo, and having answers read aloud.",
      "You’ll work across the stack, from a React Native screen to a FastAPI endpoint, and take a feature from design all the way through store review and a staged rollout. We’re small, so you’ll have a real say in how things get built.",
      "You’ll work with the AI engineer on how answers are shown, and use what residents tell us to pick what’s next. Every feature has to work with a screen reader and in every language the app supports.",
    ],
    details: [],
    work: [
      { heading: "The app", items: [
        "Build features in React Native and Expo: address-based pickup schedules, reminders, photo reports, voice questions",
        "Ship releases to the App Store and Google Play, including store review and staged rollouts",
        "Keep the app fast and stable on older phones",
      ] },
      { heading: "The website and staff tools", items: [
        "Build pages and features on the website (Next.js)",
        "Improve the staff tools for reviewing and correcting answers (React), so reviewers get through more with fewer clicks",
      ] },
      { heading: "The API", items: [
        "Add and maintain endpoints in the Python API (FastAPI and PostgreSQL)",
        "Write automated tests, and review other people’s code",
      ] },
      { heading: "Accessibility and privacy", items: [
        "Make every screen work with VoiceOver, TalkBack and large text",
        "Handle residents’ data with care: home addresses stay on the phone, and photo location data is removed before a report is sent",
      ] },
    ],
    lookingFor: [
      "3+ years building web or mobile apps professionally",
      "Strong TypeScript and React, and at least one React Native app shipped to the App Store or Google Play",
      "Comfortable in a Python backend, or keen to get there quickly",
      "You write tests and review other people’s code",
      "You know the basics of mobile accessibility: screen readers, dynamic type and contrast",
    ],
  },
  {
    slug: "privacy-security-accessibility-advisor",
    title: "Privacy, Security and Accessibility Advisor",
    team: "Trust and compliance",
    type: "Contract",
    summary: "A part-time contract: review how we handle privacy, security and accessibility, tell us what to fix first, and help us answer cities.",
    intro: [
      "Before a city signs on, it wants to know how Hey Markham handles residents’ personal information, how it’s secured, and whether it meets Ontario’s accessibility standards. We need an experienced practitioner to check our work and tell us plainly what to fix.",
      "You’ll start by reviewing the app, website and API, and giving us a ranked list of what to fix. From there, you’ll lead a privacy impact assessment of the app, and help us answer the questionnaires cities send during procurement.",
      "We’re a small team selling to the public sector, so we need advice that’s practical and in order of priority: what a municipality will ask for, what the law requires, and what can wait.",
    ],
    details: ["Part-time, 1 to 2 days a week to start", "6 months, renewable"],
    work: [
      { heading: "Privacy", items: [
        "Review how the app, website and API collect, use, share, keep and delete personal information",
        "Lead a privacy impact assessment of the app, and help us prepare for the ones cities run",
        "Advise on MFIPPA when we act as a municipality’s service provider, and on PIPEDA for our own operations",
        "Help write privacy notices, retention schedules and data protection terms for contracts",
      ] },
      { heading: "Security", items: [
        "Review our security against a recognized baseline, such as the Canadian Centre for Cyber Security’s baseline controls, SOC 2 or ISO 27001",
        "Help complete the security questionnaires cities send during procurement",
        "Advise on incident response and breach notification",
      ] },
      { heading: "Accessibility", items: [
        "Assess the app and website against the AODA and WCAG 2.0 AA, and 2.1 AA where a city asks for it",
        "Plan testing with people who use assistive technology",
        "Help write an accessibility statement and a process for accessibility feedback",
      ] },
    ],
    lookingFor: [
      "5+ years in privacy, security or accessibility compliance, including work with Ontario public-sector organizations",
      "Deep knowledge of MFIPPA and PIPEDA, and working knowledge of the AODA’s Integrated Accessibility Standards",
      "You’ve led privacy impact assessments or threat and risk assessments",
      "You write clearly for engineers and city staff alike, and can set your own priorities",
    ],
  },
];

export const roleBySlug = (slug: string | undefined) => roles.find((r) => r.slug === slug);

// How the team works
export const howWeWork = [
  { title: "Official sources first", text: "We’d rather say “I don’t know” than guess. Everyone on the team helps keep answers accurate and traceable." },
  { title: "Close to residents", text: "What residents ask, and what city staff tell us, decides what we build next." },
  { title: "Hybrid in Markham", text: "Some days together in Markham or the GTA, the rest remote. We plan in-person time around the work." },
];
