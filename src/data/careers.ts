// Open roles, taken from the Hey Markham website's careers page (HeyMarkham-website repo,
// apps/frontend/src/components/pages/CareersPage.tsx). Keep the two in step: change a role there, change it here.
// Every role works on Hey Markham, AydenAIT's assistant for Markham residents.

export type Role = {
  title: string;
  team: string;
  type: "Full-time" | "Internship" | "Contract";
  summary: string;
  about: string;
  // Term, number of positions, travel and similar, shown as short tags
  details: string[];
  duties: { heading: string; items: string[] }[];
  qualifications: string[];
  assets: string[];
  success: string[];
};

export const ROLE_LOCATION = "Hybrid, Markham/GTA";

// The application form's choice for someone not applying to a listed role
export const GENERAL_APPLICATION = "General application";

export const roles: Role[] = [
  {
    title: "Data Quality Intern, Answer Verification",
    team: "Data quality",
    type: "Internship",
    summary: "Hey Markham is only useful if its answers are right. When a resident asks when yard waste is picked up or what a deck permit costs, the answer has to match what the City has published, down to the date and the dollar. As our data quality intern, you’ll check answers against official sources, correct what’s wrong and help decide what Hey Markham should learn next.",
    about: "You’ll work with our engineers and use the same review tool they do. Your corrections go into the answers residents see, and into the test sets we run before every release. It’s a good fit if you like research and getting details exactly right, and want to see how an AI product is built and tested from the inside.",
    details: ["Several positions", "4-month term, with the option to extend to 8 months", "Co-op placements welcome"],
    duties: [
      { heading: "Verify answers", items: [
        "Review answers to real resident questions and check each fact against markham.ca and other official sources: fees, dates, eligibility, phone numbers and links",
        "Flag answers that are wrong, out of date or missing a condition, such as a fee that changed in the new budget or a rule that only applies to some properties",
        "Write corrected answers in plain language, with the source each one comes from",
        "Recheck answers when the City updates a page, a bylaw or its fees",
      ] },
      { heading: "Grow what Hey Markham can answer", items: [
        "Sort the questions residents ask by topic, and group ones that ask the same thing in different words",
        "Find questions Hey Markham can’t answer well yet, and research the official source for each",
        "Spot questions that belong to another organization, such as York Region or a provincial ministry, and record who handles them",
      ] },
      { heading: "Test and document", items: [
        "Test answers in English, and in Mandarin, Cantonese or French if you speak them",
        "Add reviewed questions and answers to the test sets engineering runs before each release",
        "Keep clear notes on what you checked, what you changed and why",
      ] },
    ],
    qualifications: [
      "Enrolled in a college or university program, or graduated in the last 12 months, in any field",
      "Close attention to detail: you notice when a date, fee or condition doesn’t match the source",
      "Excellent reading and writing in English, and the ability to explain complicated rules simply",
      "Comfort reading bylaws, policies and government websites",
      "Good judgement about when something is unclear and needs a second opinion",
      "Comfort with spreadsheets and picking up new tools",
    ],
    assets: [
      "Mandarin, Cantonese or French",
      "Studies in public policy, political science, information science, linguistics or journalism",
      "Familiarity with Markham and the City services residents use most",
      "Curiosity about how AI language models work",
    ],
    success: [
      "You’ve reviewed several hundred answers across waste, parking, permits, taxes and recreation",
      "The topics you covered have fewer errors, and every correction is documented with its source",
      "You’ve added new questions to our test sets, so the gaps you found stay fixed",
    ],
  },
  {
    title: "Community and Growth Intern",
    team: "Community and growth",
    type: "Internship",
    summary: "Help get Hey Markham into the hands of the residents who need it, in the places they already go and the languages they speak. You’ll help plan and run outreach, create content, and measure which efforts bring residents who keep using the app.",
    about: "Markham is one of the most diverse cities in Canada, and most residents don’t find City information by browsing markham.ca. They hear about it from neighbours, community groups, WeChat groups and local media. You’ll work on earning trust in those places, alongside the product team, so what residents tell you shapes the app. You’ll leave with campaigns and results you can point to.",
    details: ["4-month term, with the option to extend to 8 months", "Co-op placements welcome", "Some evenings and weekends for community events"],
    duties: [
      { heading: "Community outreach", items: [
        "Reach out to ratepayer and community associations, libraries, seniors’ centres, cultural organizations and school councils, and keep track of each conversation",
        "Help run demos and information sessions, including sessions for seniors and newcomers",
        "Staff the Hey Markham table at community events and festivals",
      ] },
      { heading: "Content and campaigns", items: [
        "Create posts, short videos and flyers for social media, WeChat, Xiaohongshu (RedNote) and local multicultural media",
        "Help adapt content for different communities, working with translators where needed",
        "Help time campaigns to moments residents care about, such as property tax due dates, the start of yard waste season or winter parking rules",
      ] },
      { heading: "Measurement and feedback", items: [
        "Track installs, active users and retention by channel in a simple weekly report",
        "Collect residents’ feedback and questions at events and online, and share patterns with the product team",
        "Research local organizations and events worth partnering with next",
      ] },
    ],
    qualifications: [
      "Enrolled in a college or university program, or graduated in the last 12 months, in marketing, communications, business, public policy or a related field",
      "Comfort talking with people you don’t know, in person and in groups, including people who aren’t confident with technology",
      "Clear writing in English, and an eye for content that people actually read and share",
      "Organization and follow-through: you keep track of contacts, dates and next steps",
      "Comfort with spreadsheets and basic numbers",
      "Availability for some evening and weekend events",
    ],
    assets: [
      "Mandarin or Cantonese; Tamil, Urdu, Farsi, Gujarati and other languages spoken in Markham are also valued",
      "Experience volunteering or organizing in a Markham community group, club or student association",
      "Experience running social media accounts, including WeChat or Xiaohongshu",
      "Basic photo or video editing",
    ],
    success: [
      "You’ve helped run outreach with several community organizations, and kept clear notes for whoever follows up",
      "You’ve run at least one campaign from start to finish, and reported what it brought in",
      "We know more about which channels bring residents who keep using the app",
    ],
  },
  {
    title: "Business Development Manager, Municipal Partnerships",
    team: "Business development",
    type: "Full-time",
    summary: "Hey Markham answers residents’ questions about City services, from garbage day to building permits, using official City of Markham information. We want municipalities to offer it to residents as an official channel. You’ll lead that work: open conversations with the City of Markham and other Ontario municipalities, run pilots, and close the agreements that follow.",
    about: "You’ll work closely with the people who build the product and help shape how we sell: pricing, packaging and which cities we approach first. Municipal sales take time. Decisions depend on budget cycles, council approval and procurement rules, and several departments have a say. We’re looking for someone who’s patient with that and knows how to keep a deal moving.",
    details: ["Travel within the GTA and Ontario, about 20% of the time"],
    duties: [
      { heading: "Pipeline and relationships", items: [
        "Identify and qualify prospects across Ontario, starting with the City of Markham and other York Region municipalities",
        "Work out who has a say in each decision (customer service, communications, IT, the clerk’s office and council) and build relationships with each",
        "Run discovery meetings and demos tailored to each city’s services, languages and current contact centre or 311 setup",
        "Track every opportunity in our CRM and keep an accurate forecast",
      ] },
      { heading: "Pilots and agreements", items: [
        "Scope pilots with success measures both sides agree on, such as answer accuracy, resident adoption or fewer repeat calls",
        "Coordinate pilots with our product and engineering team, and report results to city staff",
        "Negotiate pricing, terms and service levels, working with our legal advisors on contracts",
      ] },
      { heading: "Procurement", items: [
        "Watch for opportunities on bids&tenders, MERX and municipal procurement portals",
        "Lead responses to RFIs, RFPs and RFQs, bringing in the team for privacy, security and accessibility answers",
        "Know each municipality’s purchasing bylaw, including its thresholds for pilots and non-competitive purchases",
      ] },
      { heading: "In the sector", items: [
        "Represent Hey Markham at events such as the AMO annual conference and MISA Ontario",
        "Bring what you hear from cities back to the product team, and help decide what we build next",
      ] },
    ],
    qualifications: [
      "5+ years in B2G or B2B sales, partnerships or business development, including at least 2 years selling software or technology services to the public sector",
      "A track record of closing deals with long sales cycles and several decision-makers",
      "Working knowledge of how Ontario municipalities budget and buy: staff reports, council approvals, budget cycles and RFx processes",
      "Excellent written English: your proposals and RFP responses will be read closely and scored",
      "Confidence presenting to senior staff and elected officials",
      "A post-secondary degree or diploma, or equivalent experience",
    ],
    assets: [
      "Existing relationships with municipal staff in York Region, Durham, Peel or the City of Toronto",
      "Experience selling contact centre, 311, CRM or digital service tools to government",
      "Familiarity with the trade agreements that apply to Canadian public procurement, such as CFTA and CETA",
      "Mandarin, Cantonese or French",
    ],
    success: [
      "You’ve met decision-makers at a dozen or more Ontario municipalities, and know which ones to pursue first",
      "At least one pilot is under way or agreed, with its success measures in writing",
      "We have a proposal template, pricing and a library of RFP answers we can reuse",
    ],
  },
  {
    title: "AI/RAG Engineer",
    team: "Engineering",
    type: "Full-time",
    summary: "Hey Markham answers questions by retrieving official City of Markham pages and documents, then writing a short answer that lists its sources. You’ll own the quality of that pipeline: retrieval, reranking, answer generation and the checks that catch mistakes before a resident sees them.",
    about: "The bar is high because the answers are about real fees, deadlines and rules. A wrong collection date or permit fee costs residents time and money, and costs us the City’s trust. You’ll work with full-stack engineers and a data quality team who review answers every day, so you’ll have real data on what’s working and what isn’t.",
    details: [],
    duties: [
      { heading: "Retrieval and answers", items: [
        "Improve retrieval over markham.ca pages and PDFs: crawling and parsing, chunking, hybrid keyword and vector search, and reranking",
        "Keep the index current as the City updates its pages, fees and bylaws",
        "Improve answer generation so answers stay short, cited and in plain language",
        "Route each question to the right answer layer: reviewed answers, retrieval, structured data such as pickup schedules, or a referral to another organization",
      ] },
      { heading: "Accuracy and evaluation", items: [
        "Build checks that keep fees, dates, phone numbers and links true to the source page",
        "Build evaluation sets from real resident questions, and track metrics such as retrieval recall, faithfulness and citation accuracy",
        "Make evaluation part of every change, so regressions are caught before release",
      ] },
      { heading: "Speed, cost and languages", items: [
        "Cut latency and cost with caching, smaller models where they’re good enough, and better routing",
        "Improve answers in English, French, Mandarin and Cantonese, including questions that mix languages",
        "Monitor answer quality in production and dig into failures",
      ] },
    ],
    qualifications: [
      "3+ years of professional software engineering experience, mostly in Python",
      "At least one LLM or RAG feature shipped to production, and kept running",
      "Hands-on experience with embeddings, vector search and rerankers, and a sense of when keyword search does better",
      "Experience building evaluation sets and using metrics to make decisions, rather than spot checks",
      "Experience with FastAPI or a similar framework, PostgreSQL and automated testing",
      "A degree in computer science, engineering or a related field, or equivalent experience",
    ],
    assets: [
      "Experience with pgvector",
      "Running open-weight models yourself, for example with Ollama or vLLM",
      "Experience with LlamaIndex, LangChain or similar, and knowing when not to use them",
      "Multilingual NLP, especially Chinese in both Simplified and Traditional characters",
      "Document parsing experience, especially PDFs and tables",
    ],
    success: [
      "Our evaluation set covers the topics residents ask about most, and runs on every change",
      "You’ve shipped measurable improvements to retrieval and answer accuracy",
      "Answers are faster and cheaper, with the numbers to show it",
    ],
  },
  {
    title: "Full-Stack Engineer, Mobile and Web",
    team: "Engineering",
    type: "Full-time",
    summary: "Build the parts of Hey Markham that residents touch: the iPhone and Android app, the website, and the tools our team uses to review answers. Recent app work includes pickup reminders, reporting a problem with a photo, and having answers read aloud.",
    about: "We’re a small team, so you’ll work across the stack, from a React Native screen to a FastAPI endpoint, and take features from design to the app stores. You’ll work with our AI engineers on how answers are shown, and use residents’ feedback to decide what to build next. Every feature has to work with a screen reader and in every language the app supports.",
    details: [],
    duties: [
      { heading: "Mobile app", items: [
        "Build and improve the app for iPhone and Android with React Native and Expo",
        "Work on features such as address-based pickup schedules, reminders, photo reports with location, and voice questions",
        "Ship releases to the App Store and Google Play, including builds, store review and staged rollouts",
      ] },
      { heading: "Website and staff tools", items: [
        "Build pages and features on the website (Next.js)",
        "Improve the staff tools used to review and correct answers (React)",
      ] },
      { heading: "API, quality and privacy", items: [
        "Add and maintain endpoints in the Python API (FastAPI) backed by PostgreSQL",
        "Write automated tests, and keep the app fast and stable on older phones",
        "Make sure every screen works with VoiceOver, TalkBack and larger text sizes",
        "Handle residents’ data with care: their home address stays on their phone, and photo location data is removed before a report is sent",
      ] },
    ],
    qualifications: [
      "3+ years of professional experience building web or mobile apps",
      "Strong TypeScript and React, and at least one React Native app shipped to the App Store or Google Play",
      "Comfort working in a Python backend, or willingness to learn it quickly",
      "Experience writing automated tests and reviewing other people’s code",
      "Working knowledge of mobile accessibility: screen readers, dynamic type and colour contrast",
      "A degree in computer science or a related field, or equivalent experience",
    ],
    assets: [
      "Experience with Expo, EAS builds and over-the-air updates",
      "Next.js experience",
      "Building apps in several languages, including Chinese",
      "Push notifications, background tasks or location features on mobile",
      "Familiarity with WCAG 2.1",
    ],
    success: [
      "You’ve shipped features in at least two app releases",
      "You know your way around the app, website, staff tools and API",
      "You’ve improved something residents notice, such as speed, stability or accessibility",
    ],
  },
  {
    title: "Privacy, Security and Accessibility Advisor",
    team: "Trust and compliance",
    type: "Contract",
    summary: "Before a city signs on, it needs to know how Hey Markham handles residents’ personal information, how it’s secured, and whether it meets Ontario’s accessibility standards. You’ll review our practices, tell us what to fix first, and help us answer cities’ questions accurately.",
    about: "This is a part-time contract for an experienced practitioner. We’re a small team building for the public sector, so we need advice that’s practical and prioritized: what a municipality will ask for, what the law requires, and what can wait.",
    details: ["Part-time, about 1 to 2 days a week to start", "6-month contract, with the option to renew"],
    duties: [
      { heading: "Privacy", items: [
        "Review how the app, website and API collect, use, disclose, keep and delete personal information",
        "Lead privacy impact assessments, and help us prepare for the ones cities run",
        "Advise on MFIPPA when we act as a service provider to a municipality, and on PIPEDA for our own operations",
        "Help write privacy notices, retention schedules and data protection terms for contracts",
      ] },
      { heading: "Security", items: [
        "Review our security practices against recognized baselines, such as the Canadian Centre for Cyber Security’s baseline controls, SOC 2 or ISO 27001",
        "Help complete the security questionnaires cities send during procurement",
        "Advise on incident response and breach notification",
      ] },
      { heading: "Accessibility", items: [
        "Assess the app and website against the AODA and WCAG 2.0 Level AA, and against WCAG 2.1 AA where a city asks for it",
        "Plan accessibility testing, including testing with people who use assistive technology",
        "Help us write an accessibility statement and a process for accessibility feedback",
      ] },
    ],
    qualifications: [
      "5+ years in privacy, information security or accessibility compliance, including work with Ontario public-sector organizations",
      "In-depth knowledge of MFIPPA and PIPEDA, and working knowledge of the AODA and its Integrated Accessibility Standards",
      "Experience leading privacy impact assessments or threat and risk assessments",
      "Clear, practical writing for both technical and non-technical readers",
      "Ability to work independently and set priorities for a small team",
    ],
    assets: [
      "A certification such as CIPP/C, CIPM, CISSP, CISM, or IAAP’s CPACC or WAS",
      "Experience with AI products, including the privacy questions specific to language models",
      "Experience on the municipal side of procurement",
    ],
    success: [
      "We have a prioritized list of privacy, security and accessibility fixes, and the top items are done",
      "A privacy impact assessment of the app is complete",
      "We can answer a city’s privacy, security and accessibility questionnaire accurately and quickly",
    ],
  },
];

// How the team works, also from the Hey Markham careers page
export const howWeWork = [
  { title: "Official sources first", text: "We’d rather say “I don’t know” than guess. Everyone on the team helps keep answers accurate and traceable." },
  { title: "Close to residents", text: "What residents ask, and what city staff tell us, decides what we build next." },
  { title: "Hybrid in Markham", text: "Some days together in Markham or the GTA, the rest remote. We plan in-person time around the work." },
];
