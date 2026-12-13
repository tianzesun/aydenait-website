// The product collection: every product AydenAIT sells, in collection order (the array position is the product's
// number, "No. 01" onwards). Shared by the Home and Products pages and each product page.
// Keep claims here to what has been approved for public use. Products carry no release status on the site
// (no "In use", "Pilot" or "Beta" labels): they are all products for sale.
export type Project = {
  title: string;
  // Label for the collection picker, when the title is too long for one (e.g. "Faculty Workload")
  shortTitle?: string;
  sector: "Higher education" | "Civic services" | "Financial services";
  summary: string;
  desc: string;
  // Key features, shown on the carousel and the product page's overview. Leave empty until approved.
  highlights: string[];
  // Counted in Home's "platforms in daily use in higher education" figure. Only with approval to say so.
  inDailyUse?: boolean;
  // A line that must travel with the product wherever it is shown, e.g. that it is independent of a public body
  disclaimer?: string;
  // Public live site or demo, linked from the card and product page
  liveUrl?: string;
  // Images live in public/projects/. Use demo data only: no real student, staff or client details.
  // srcSet: the same image at other widths (WebP in public/projects/), so phones download a smaller file
  // The first desktop capture is the product's cover: the carousel slide, its card and the product page hero.
  // Every capture (desktop and phone, in this order) is in the product page's screen gallery and its lightbox;
  // give each a short caption. Desktop captures are shown at 16:10 (1440 x 900); phone captures need their
  // pixel size (width, height).
  // illustration: true marks a drawn mock-up standing in until a real capture is supplied. It is captioned
  // "Illustration" (not "Demo data") everywhere it appears, and its alt text says it is not a real screen.
  screenshots?: { src: string; srcSet?: string; alt: string; device?: "phone"; width?: number; height?: number; caption?: string; illustration?: boolean }[];
  // Optional detail page at /products/<slug> (also add the URL to public/sitemap.xml, and run
  // scripts/og-images.mjs to make its share image, public/og/products/<slug>.png).
  // Sections left out are not shown, so only fill in what has been approved for publication.
  productPage?: {
    slug: string;
    // Why it was built: the problem, one paragraph each ("Why we built it")
    challenge?: string[];
    // How it works, step by step
    approach?: { title: string; text: string }[];
    // Where people check and decide ("People decide" panel)
    humanReview?: string;
    // The two halves of humanReview, one line each: what the system computes (magenta) and what people
    // decide (cyan). Restate humanReview; add no new claims.
    checkpoint?: { computes: string; decides: string };
    // Measured outcomes only, e.g. { value: "40%", label: "less time per review" }
    results?: { value: string; label: string }[];
    // Only with the person's written approval
    quote?: { text: string; name: string; role: string };
  };
};

// Products in the collection. The Products page shows this many slots; the ones not yet in the list below
// appear as "Next in the collection" until their entries (and approval to publish) are added.
export const TOTAL_SYSTEMS = 8;

export const projects: Project[] = [
  {
    title: "Faculty Workload Management System",
    shortTitle: "Faculty Workload",
    sector: "Higher education",
    inDailyUse: true,
    summary: "Course assignments, workload tracking and term planning for academic departments.",
    desc: "Built for a department covering Computer Science, Mathematics and Statistics, it replaces spreadsheets and manual steps with one system, from planning next term to the dean's office paperwork.",
    highlights: ["Course assignments and term planning", "Faculty workload and service-role tracking", "Policy-based workload calculations"],
    screenshots: [
      { src: "/projects/mock/faculty-workload.svg", alt: "Illustrative mock-up of Faculty Workload Management System (sample data, not a real screen): term planning: a faculty workload table with load bars against the department norm, and a policy-check panel of three flags waiting for the chair", caption: "Term planning: workload against the department norm", illustration: true },
    ],
    productPage: {
      slug: "faculty-workload",
      challenge: [
        "Every term, academic departments have to assign courses, track service roles and keep each faculty member's teaching load in line with workload policy.",
        "When that work lives in spreadsheets and manual steps, it is slow to update and hard to check, and a mistake affects real people's workloads.",
      ],
      approach: [
        { title: "Course assignments and term planning", text: "Departments plan each term and assign courses in one system instead of separate spreadsheets." },
        { title: "Workload and service-role tracking", text: "Teaching and service roles are tracked for each faculty member, so current workloads are always visible." },
        { title: "Policy-based calculations", text: "Workloads are calculated from the department's own policy rules, including releases, bonuses and overload checks, so every result can be traced back to the rule behind it." },
        { title: "What-if planning", text: "Chairs can model future terms before committing, and see the effect on every faculty member's workload." },
        { title: "Approvals and reports", text: "Assignments move from draft to submitted to approved, and the system produces the reports and letters a dean's office needs." },
      ],
      humanReview: "The system does the calculations; people make the decisions. Course assignments and workload decisions stay with the department.",
      checkpoint: { computes: "Calculates workloads and plans the term.", decides: "Course assignments and workload decisions stay with the department." },
    },
  },
  {
    title: "CodeProvenance",
    sector: "Higher education",
    inDailyUse: true,
    summary: "Code similarity and AI-authorship detection that produces evidence, not just a score.",
    desc: "Built for programming courses at schools and universities. Faculty review the riskiest cases first, and each case comes with the evidence an academic-integrity committee needs.",
    highlights: ["Multiple similarity engines combined by a learned fusion model", "AI-generated code detector", "Professor-facing review workspace"],
    screenshots: [
      { src: "/projects/mock/codeprovenance.svg", alt: "Illustrative mock-up of CodeProvenance (sample data, not a real screen): ranked similarity cases, two submissions side by side with matching structure highlighted, the signal scores, and the instructor decision still pending", caption: "Ranked cases with the evidence side by side", illustration: true },
    ],
    productPage: {
      slug: "codeprovenance",
      challenge: [
        "Programming courses now face two integrity questions at once: whether submissions were copied from each other, and whether they were written by AI.",
        "A similarity score on its own doesn't answer either question. Faculty need evidence they can act on, and an academic-integrity committee needs a case it can defend.",
      ],
      approach: [
        { title: "Several similarity engines, one result", text: "Eight similarity signals, from syntax-tree and code-flow comparison to fingerprints and code embeddings, are combined by a learned fusion model into a single result." },
        { title: "AI-authorship detection", text: "A dedicated detector flags code that is likely to be AI-generated, reported in likelihood bands with an honest confidence level." },
        { title: "A review workspace for professors", text: "Professors work through a risk-ordered queue with side-by-side comparison and an explanation of what each engine found." },
        { title: "Evidence a committee can use", text: "Each case produces a per-student evidence file and a printable report with a clear evidence chain, ready for the institution's integrity process." },
      ],
      results: [
        { value: "21.3% → 2.3%", label: "false positives on human-written student code, after retraining the AI detector (internal benchmark)" },
        { value: "8", label: "similarity signals combined into one evidence-backed result" },
      ],
      humanReview: "CodeProvenance flags cases; people decide them. A faculty member reviews the evidence before anything goes further, and the outcome rests with the instructor and the institution's own integrity process.",
      checkpoint: { computes: "Flags cases with similarity and AI-authorship evidence.", decides: "A faculty member reviews the evidence; the outcome rests with the instructor." },
    },
  },
  {
    title: "DeepRubric",
    sector: "Higher education",
    inDailyUse: true,
    summary: "AI-assisted, rubric-based grading for programming courses, with a human in the loop.",
    desc: "Professors build the rubric, students submit code, and an AI pipeline scores each submission against the professor's own criteria. The whole teaching team grades together, each in their own role.",
    highlights: ["Human-in-the-loop review of every score", "Academic-integrity checks", "Course and rubric analytics"],
    screenshots: [
      { src: "/projects/mock/deeprubric.svg", alt: "Illustrative mock-up of DeepRubric (sample data, not a real screen): a submission with its test results beside the rubric, AI-proposed scores next to the final scores a grader confirms", caption: "A submission scored against the professor's rubric", illustration: true },
    ],
    productPage: {
      slug: "deeprubric",
      challenge: [
        "Grading a large programming course fairly takes a great deal of time, and keeping marks consistent across many submissions and graders is hard.",
        "AI can speed up grading, but a score nobody has checked is not one a professor can stand behind.",
      ],
      approach: [
        { title: "Professors build the rubric", text: "Each assignment is graded against criteria the professor defines, not a generic model of good code." },
        { title: "AI scores every submission", text: "An AI pipeline scores each submission against the rubric criteria, with academic-integrity checks alongside." },
        { title: "Grading as a team", text: "Professors, teaching assistants and graders work on the same course at once, each with the access their role needs." },
        { title: "Course and rubric analytics", text: "Analytics show where students struggle and where grading is inconsistent, across the course and each rubric." },
      ],
      humanReview: "Every score is reviewed by a person. The AI proposes a score against the rubric; the professor and teaching team decide the grade.",
      checkpoint: { computes: "Proposes a score against the rubric.", decides: "The professor and teaching team decide the grade." },
    },
  },
  {
    title: "ExamFlow",
    sector: "Higher education",
    summary: "Exam administration: rosters, seating and personalized exam documents.",
    desc: "Built for courses large enough that preparing an exam by hand takes days. It handles everything from the roster to the exam-day package, and works alongside Crowdmark rather than replacing it.",
    highlights: ["Roster import and automatic seating", "Personalized exam PDFs with QR verification", "Seating maps, signature lists and exam-day packages"],
    screenshots: [
      { src: "/projects/mock/examflow.svg", alt: "Illustrative mock-up of ExamFlow (sample data, not a real screen): a room list, the seating map for one hall, and the generated exam documents waiting for staff approval", caption: "Room list, seating map and exam documents", illustration: true },
    ],
    productPage: {
      slug: "examflow",
      challenge: [
        "Before every exam, staff build rosters, assign seats, prepare a personalized paper for each student and print signature lists and room maps.",
        "Done by hand for large courses, that work takes days, and a single mismatch between a student, a seat and a paper causes problems on exam day.",
      ],
      approach: [
        { title: "Rosters and rooms", text: "Import the student roster, set up rooms and seats, and let ExamFlow assign seating automatically." },
        { title: "Personalized exam papers", text: "Generate a PDF for each student from the Crowdmark template, with a QR code that can be verified on the day." },
        { title: "Everything for exam day", text: "Seating maps, signature lists and a complete administration package are produced in one step." },
      ],
      humanReview: "ExamFlow prepares the documents; staff check and approve them. Access is limited by role, and every action is recorded in an audit log.",
      checkpoint: { computes: "Prepares rosters, seating and exam documents.", decides: "Staff check and approve them." },
    },
  },
  {
    title: "Hey Markham",
    sector: "Civic services",
    summary: "A conversational assistant that answers residents' questions from publicly available city data.",
    desc: "Residents ask by typing or by voice, on a phone or computer. When the assistant doesn't know an answer, it says so instead of guessing. An independent project, not affiliated with or endorsed by the City of Markham.",
    highlights: ["Conversational access to city information", "Answers grounded in published municipal data", "Source citations for every answer"],
    disclaimer: "Independent project, not affiliated with or endorsed by the City of Markham.",
    liveUrl: "https://heymarkham.vercel.app/",
    screenshots: [
      { src: "/projects/hey-markham-1440.webp", srcSet: "/projects/hey-markham-800.webp 800w, /projects/hey-markham-1440.webp 1440w", alt: "Hey Markham home page with the assistant chat window", caption: "Home page with the assistant" },
      {
        src: "/projects/hey-markham-phone-1080.webp",
        srcSet: "/projects/hey-markham-phone-576.webp 576w, /projects/hey-markham-phone-1080.webp 1080w",
        alt: "Hey Markham on a phone: today's weather, a curbside pickup reminder, a pool closure and two road notices, a local offer, and the question box with \"When is property tax due?\"",
        device: "phone",
        width: 1080,
        height: 2318,
        caption: "Home: today's pickup, local notices and the question box",
      },
      {
        src: "/projects/hey-markham-phone-my-markham-1080.webp",
        srcSet: "/projects/hey-markham-phone-my-markham-576.webp 576w, /projects/hey-markham-phone-my-markham-1080.webp 1080w",
        alt: "The My Markham screen on a phone: ward and pickup day, winter rules for snow plows and street parking, the ward councillor's contact buttons, and upcoming council meetings",
        device: "phone",
        width: 1080,
        height: 2312,
        caption: "My Markham: ward, pickup day, winter parking rules and council meetings",
      },
    ],
    productPage: {
      slug: "hey-markham",
      challenge: [
        "City information is spread across many pages and documents, and residents often don't know where to look for a simple answer.",
        "A general-purpose chatbot can sound confident and still be wrong. Residents need answers they can check.",
      ],
      approach: [
        { title: "Ask in plain language", text: "Residents ask questions the way they would ask a person, without knowing which page or department to search." },
        { title: "Grounded in published data", text: "Answers come from the City of Markham's publicly available data, not from the model's general knowledge." },
        { title: "A source for every answer", text: "Each answer cites where it came from, so residents can go to the original information." },
        { title: "Type or just say \"Hey Markham\"", text: "Residents can ask by voice in the browser on a phone or computer, with nothing to install and no account needed." },
        { title: "No guessing", text: "If the assistant doesn't know, it says so and points residents to the City's Contact Centre." },
      ],
      results: [
        { value: "41", label: "answers checked against official sources in the beta demo, and growing" },
      ],
      humanReview: "Every answer shows its source, so residents can check it for themselves. The city's own published information remains the authority.",
      checkpoint: { computes: "Answers from published city data, citing the source.", decides: "Residents check the source; the city's own information remains the authority." },
    },
  },
  {
    title: "AlphOpt",
    sector: "Financial services",
    summary: "Options-strategy analysis and risk management with news and sentiment AI.",
    desc: "Built for research and decision support. It combines market data, news and sentiment, and keeps the analysis behind each signal visible. It does not execute trades.",
    highlights: ["News-analysis AI agent", "Multimodal market-sentiment analyzer", "Real-time sentiment quantification for strategy analysis"],
    screenshots: [
      { src: "/projects/mock/alphopt.svg", alt: "Illustrative mock-up of AlphOpt (sample data, not a real screen): an iron-condor payoff chart, position risk, a market-sentiment gauge and news headlines scored by the news agent, under a research-only banner", caption: "Payoff, position risk and news sentiment", illustration: true },
    ],
    productPage: {
      slug: "alphopt",
      challenge: [
        "Options strategies depend on market data, news and sentiment that change by the minute, far faster than anyone can follow by hand.",
        "Signals are only useful for research if the analysis behind them is visible.",
      ],
      approach: [
        { title: "News-analysis AI agent", text: "An AI agent analyzes market news and pulls out the signals that matter for strategy analysis." },
        { title: "Multimodal sentiment analysis", text: "A market-sentiment analyzer works across multiple types of input, not only text." },
        { title: "Real-time sentiment for strategy analysis", text: "Sentiment is quantified in real time and combined with market data for options-strategy and risk analysis." },
      ],
      humanReview: "AlphOpt is for research and decision support; it does not execute trades. Every trading decision stays with the person using it.",
      checkpoint: { computes: "Analyzes news, sentiment and market data. It does not execute trades.", decides: "Every trading decision stays with the person using it." },
    },
  },
  {
    // TODO(materials): replace with the approved description, highlights, screenshots and product-page sections.
    // Until then it says only what the product is, and its page shows empty screen slots.
    title: "TA Onboarding & Training",
    shortTitle: "TA Training",
    sector: "Higher education",
    summary: "Onboarding and training for teaching assistants, in one system.",
    desc: "Brings a department's onboarding and training for new teaching assistants together in one place.",
    highlights: [],
    productPage: {
      slug: "ta-onboarding",
    },
  },
];
