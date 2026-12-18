import type { GlyphName } from "../components/ProductGlyph";

// The product collection: every product AydenAIT sells, in collection order (the array position also picks the
// product's collection hue). Shared by the Home and Products pages and each product page.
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
  // Public live site or demo, linked from the card and product page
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
  // Optional detail page at /products/<slug> (also add the URL to public/sitemap.xml, and run
  // scripts/og-images.mjs to make its share image, public/og/products/<slug>.png).
  // Sections left out are not shown, so only fill in what has been approved for publication.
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
    // Measured outcomes only, e.g. { value: "40%", label: "less time per review" }
    results?: { value: string; label: string }[];
    // For the organizations that would adopt it (a city, a school): a short pitch and its reasons, as titles
    forOrganizations?: { title: string; lead: string; points: string[] };
    // Only with the person's written approval
    quote?: { text: string; name: string; role: string };
  };
};

// Products in the collection. The Products page shows this many slots; the ones not yet in the list below
// appear as "Next in the collection" until their entries (and approval to publish) are added.
export const TOTAL_SYSTEMS = 9;

export const projects: Project[] = [
  {
    // From the cms-workload repo (README, docs/PRD.md, routes and services) and the AWMS product site. Workload maths
    // is deterministic rules; the AI features (policy reading, assistant) are optional and off until an admin sets a
    // provider. No measured figures. Captures are from the app with faculty names and the photo replaced by fictional ones.
    title: "Faculty Workload Management System",
    glyph: "workload",
    sector: "Higher education",
    summary: "Workload policy applied the same way to every faculty member, from course assignments to year-end sign-off.",
    desc: "It replaces the department’s workload spreadsheet with one system. The workload policy and collective agreement become versioned, readable rules; course data comes in from the registrar’s system; and Fall, Winter and Summer roll up into one annual figure for each faculty member, with every line explained. Each year closes with a statement that faculty acknowledge and the chair signs off.",
    highlights: ["Policy as readable, versioned rules", "Every total explained line by line", "Year-end statements and sign-off"],
    screenshots: [
      { src: "/projects/faculty-workload-faculty-1440.webp", srcSet: "/projects/faculty-workload-faculty-800.webp 800w, /projects/faculty-workload-faculty-1440.webp 1440w", alt: "Faculty Workload Management System: one faculty member’s annual workload (fictional name), with totals for teaching, service, supervision, releases, research and adjustments, a load bar against the expected load, the enrolment bonuses applied by policy and a two-year rolling window", label: "Faculty workload", caption: "One faculty member’s year, with the policy effects behind it" },
      { src: "/projects/faculty-workload-calculation-1440.webp", srcSet: "/projects/faculty-workload-calculation-800.webp 800w, /projects/faculty-workload-calculation-1440.webp 1440w", alt: "Workload calculation window: the term total written as teaching plus policy, each course section and each large-enrolment bonus listed as its own line, and the annual capacity used so far", label: "Calculation", caption: "Every total broken down line by line" },
      { src: "/projects/faculty-workload-dashboard-1440.webp", srcSet: "/projects/faculty-workload-dashboard-800.webp 800w, /projects/faculty-workload-dashboard-1440.webp 1440w", alt: "Workload summary dashboard: the term’s progress from registrar data to term lock in eight steps, an overload alert, counts of items needing attention, section assignment progress and a list of faculty eligible for leave (fictional names)", label: "Term dashboard", caption: "The term at a glance, from data sync to term lock" },
      { src: "/projects/faculty-workload-reports-1440.webp", srcSet: "/projects/faculty-workload-reports-800.webp 800w, /projects/faculty-workload-reports-1440.webp 1440w", alt: "Reports and analytics: department totals for faculty, sections and average workload, a workload trend chart, the split of faculty who are underloaded, balanced or overloaded, faculty by discipline and a list of overloaded faculty (fictional names)", label: "Reports", caption: "Department reports by term and discipline" },
      { src: "/projects/faculty-workload-history-1440.webp", srcSet: "/projects/faculty-workload-history-800.webp 800w, /projects/faculty-workload-history-1440.webp 1440w", alt: "Academic history window for one faculty member (fictional name): appointment details and a bar chart of annual workload for two academic years", label: "History", caption: "Workload history across academic years" },
      { src: "/projects/faculty-workload-settings-1440.webp", srcSet: "/projects/faculty-workload-settings-800.webp 800w, /projects/faculty-workload-settings-1440.webp 1440w", alt: "Settings: recalculate workload for an academic year, and the department’s overload, underload and default workload thresholds in FCE per year", label: "Settings", caption: "Department thresholds, and recalculation that leaves locked terms alone" },
    ],
    productPage: {
      slug: "faculty-workload",
      challenge: [
        "Every term, academic departments have to assign courses, record service roles, releases and supervision, and keep each faculty member’s load in line with workload policy.",
        "When that work lives in a spreadsheet copied from term to term, formulas are hard to check, enrolment bonuses and course releases are applied a little differently by each person, and there is no record of who changed what. Judged one term at a time, someone with a release or a heavy Winter term looks over- or underloaded. Disagreements are settled by email, and the official numbers don’t always change.",
      ],
      approach: [
        { title: "Course data stays in step", text: "Courses, sections and enrolment sync from the registrar’s system as read-only data, or come in from a spreadsheet, so nothing is retyped and nothing is written back." },
        { title: "Policy as readable rules", text: "The workload policy and collective agreement are written as rules that say when they apply and what they add or remove, using enrolment, rank, FTE, role and release history. Rules are versioned for each term, so past years keep their own, and a simulator shows who a change affects before it is published." },
        { title: "Assign and plan", text: "Staff assign instructors to sections, split co-taught courses and try staffing options in what-if scenarios. Every save is checked against the person’s annual load, term locks, leave and overload rules." },
        { title: "One annual figure, explained", text: "Teaching, service, supervision, releases, leave and credits combine into one annual figure for each person. Releases and leave lower the target rather than counting as work, and every total opens to the line-by-line breakdown behind it." },
        { title: "Approvals and term lock", text: "Assignments move from draft to submitted to approved, and only approved work counts. When a term is final, the chair locks it and its figures are kept as a snapshot." },
        { title: "Year-end sign-off", text: "Each faculty member gets a statement of their year and acknowledges it or flags the exact line they disagree with. Staff correct it and say what changed. The chair can’t sign off while a problem is open, and later changes become a new revision with the earlier ones kept." },
        { title: "Reports and letters", text: "Staff produce the dean’s office report, teaching letters in PDF or Word, and data exports, and every publication, sign-off and change is recorded in an audit log." },
      ],
      humanReview: "The system calculates; people decide. Workload totals come from the department’s own published rules, assignments need the chair’s approval, and each faculty member reviews their own statement before the year is signed off. When AI is switched on, staff check every rule it reads from a policy document before saving it.",
      checkpoint: { computes: "When switched on, reads a policy document into draft workload rules and answers staff questions about the department’s data.", decides: "Staff review and save every rule; assignments, approvals and sign-off stay with the department." },
    },
  },
  {
    // From the CodeProvenance repo (README, docs/BENCHMARK_WORK.md, docs/HUMAN_FP_BASELINE.md, the fusion model file).
    // AI-authorship screening is off by default and modest outside its training data, so it is presented as optional.
    // Captures are from the app; its working name in two lines of screen text was changed to CodeProvenance.
    title: "CodeProvenance",
    glyph: "provenance",
    sector: "Higher education",
    summary: "Code similarity and AI-authorship screening for programming courses, with evidence, not just a score.",
    desc: "Built for programming courses at colleges and universities. It compares every pair of submissions in a class, ranks the pairs worth a closer look and shows faculty why each one scored as it did. A flagged case becomes a per-student evidence file with follow-up questions, ready for the institution’s integrity process.",
    highlights: ["Eight similarity signals combined by a learned model", "An explanation behind every score", "Evidence file and follow-up questions for each case"],
    screenshots: [
      { src: "/projects/codeprovenance-evidence-1440.webp", srcSet: "/projects/codeprovenance-evidence-800.webp 800w, /projects/codeprovenance-evidence-1440.webp 1440w", alt: "CodeProvenance pair review: two files compared, with the verdict, similarity score and cohort rank, a review status and a button to open a case, and matching code blocks shown side by side with an explanation of why each block matched", label: "Pair review", caption: "Matching blocks side by side, with why each one scored" },
      { src: "/projects/codeprovenance-results-1440.webp", srcSet: "/projects/codeprovenance-results-800.webp 800w, /projects/codeprovenance-results-1440.webp 1440w", alt: "Assignment results: totals of submissions and of high, medium and low similarity checks, and a table of checks ranked by highest similarity, with risk level, high-risk pairs and review status", label: "Results", caption: "Checks ranked by highest similarity, with what still needs review" },
      { src: "/projects/codeprovenance-dashboard-1440.webp", srcSet: "/projects/codeprovenance-dashboard-800.webp 800w, /projects/codeprovenance-dashboard-1440.webp 1440w", alt: "Professor workspace: start a new check or open the latest result, counts of checks and flagged pairs to review, the most recent finished check and recent checks", label: "Workspace", caption: "The professor’s workspace: start a check, see what needs review" },
      { src: "/projects/codeprovenance-upload-1440.webp", srcSet: "/projects/codeprovenance-upload-800.webp 800w, /projects/codeprovenance-upload-1440.webp 1440w", alt: "Upload page: choose the course and assignment, then drop in student submissions and, optionally, starter code to leave out of the comparison", label: "Upload", caption: "Upload submissions, and starter code to set aside" },
      { src: "/projects/codeprovenance-analytics-1440.webp", srcSet: "/projects/codeprovenance-analytics-800.webp 800w, /projects/codeprovenance-analytics-1440.webp 1440w", alt: "Department integrity overview: total cases, repeat patterns and the high-risk trend, notes on where flagged cases cluster, and charts of cases by course and risk over terms", label: "Department view", caption: "Department view of where cases cluster" },
    ],
    productPage: {
      slug: "codeprovenance",
      descriptor: "code integrity screening",
      challenge: [
        "Programming courses now face two integrity questions at once: whether students copied from each other, and whether code was written by AI.",
        "A single similarity number answers neither. Classmates solving the same short exercise often write near-identical code, and AI detectors can misread novice code as machine-written. Faculty need evidence they can check, and a committee needs a case it can defend.",
      ],
      approach: [
        { title: "Every pair, compared eight ways", text: "Each pair of submissions is compared on eight signals, from shared program structure and matched lines to logic flow and code embeddings. A learned model combines them into one score." },
        { title: "Shared code set aside", text: "Starter code, and code most of the class has in common, is left out before scoring. Very small files and pairs that overlap mostly on boilerplate are held for review with a stated reason." },
        { title: "A review workspace for faculty", text: "Faculty work through pairs in order of risk, with side-by-side code, matched blocks and the signals that raised each score, strongest first." },
        { title: "Optional AI-authorship screening", text: "When a department turns it on, a detector reports AI likelihood in bands, with its confidence and the signals behind it. It does not score files under 15 lines." },
        { title: "Evidence a committee can use", text: "A flagged pair becomes a case with a per-student evidence file, questions for an oral follow-up and a record of the outcome. A printable report sets out the evidence chain for the institution’s integrity process." },
      ],
      results: [
        { value: "1.5%", label: "of independently written code pairs flagged as highly similar (911 hand-labelled pairs, internal benchmark)" },
        { value: "2.9%", label: "of human-written student code flagged as likely AI-written (174 files, internal benchmark)" },
      ],
      humanReview: "CodeProvenance flags pairs for a closer look; people decide. A faculty member reviews the evidence and hears the student’s explanation before anything goes further, and the outcome rests with the instructor and the institution’s own integrity process. Thresholds change only from reviewed cases, never automatically.",
      checkpoint: { computes: "Scores every pair and shows the evidence behind each flag.", decides: "A faculty member reviews the evidence; the outcome rests with the instructor." },
    },
  },
  {
    // From the DeepRubric repo (PRODUCT.md, routes and services). Grades homework and paper exams; the programming
    // autograder is planned, not built. AI is opt-in and only suggests. No measured figures exist.
    // Captures are from the app with its demo accounts (Alice Student, Dr. Jane Professor); no real names or photos.
    title: "DeepRubric",
    glyph: "rubric",
    sector: "Higher education",
    summary: "Rubric-based grading for homework and paper exams, where AI suggests marks and the teaching team decides.",
    desc: "Professors build the rubric, students hand in work as a PDF or phone photos, and scanned exam pages are sorted to the right student and question on their own. Graders mark one question at a time while AI suggests marks, answer groups and feedback for them to accept or override. It is built to run on the university’s own servers, storage and AI model, so student work stays in-house.",
    highlights: ["AI suggests, people decide", "Homework and paper exams in one course", "Built to keep student work in-house"],
    screenshots: [
      { src: "/projects/deeprubric-overview-1440.webp", srcSet: "/projects/deeprubric-overview-800.webp 800w, /projects/deeprubric-overview-1440.webp 1440w", alt: "DeepRubric course overview for a professor: one student who may need support and why, based on missing work, late submissions and low grades, with buttons to open students or draft outreach emails, plus open submissions, regrade requests, grade distribution and what is due in the next two weeks", label: "Course overview", caption: "The course at a glance: who may need support, and what to look at next" },
      { src: "/projects/deeprubric-insights-1440.webp", srcSet: "/projects/deeprubric-insights-800.webp 800w, /projects/deeprubric-insights-1440.webp 1440w", alt: "Course insights: course average, submissions received, share graded and at-risk students, notes on what stands out, the grade distribution, each assignment’s submissions and average, and the students flagged for follow-up", label: "Insights", caption: "How the course is going, and what stands out" },
      { src: "/projects/deeprubric-gradebook-1440.webp", srcSet: "/projects/deeprubric-gradebook-800.webp 800w, /projects/deeprubric-gradebook-1440.webp 1440w", alt: "Gradebook: each student’s average and mark on every assignment, with filters for at-risk students, a button to message them, CSV export and open regrade requests", label: "Gradebook", caption: "Gradebook, with regrade requests underneath" },
      { src: "/projects/deeprubric-settings-1440.webp", srcSet: "/projects/deeprubric-settings-800.webp 800w, /projects/deeprubric-settings-1440.webp 1440w", alt: "Course settings: course details managed by administrators, copying from another course, archiving, enrolment and what students see, with tabs for grading, submissions, AI and integrity, accessibility and notifications", label: "Course settings", caption: "Course settings, including what AI may do" },
      { src: "/projects/deeprubric-compliance-1440.webp", srcSet: "/projects/deeprubric-compliance-800.webp 800w, /projects/deeprubric-compliance-1440.webp 1440w", alt: "Administrator compliance page: privacy settings and five retention policies, each saying how long a kind of record is kept while active and after completion, and what a retention run does with it", label: "Compliance", caption: "Retention policies for every kind of record" },
    ],
    productPage: {
      slug: "deeprubric",
      descriptor: "rubric grading with AI suggestions",
      challenge: [
        "Marking a large course means many graders applying the same rubric to hundreds of submissions, and homework and paper exams often live in two separate vendor tools.",
        "Those tools send student work to an outside company, and an AI mark nobody has checked is not one a professor can stand behind.",
      ],
      approach: [
        { title: "Professors set the rubric", text: "Professors write the rubric items and question outline for each homework or exam. AI can draft a rubric for them to edit." },
        { title: "Work arrives sorted", text: "Students upload a PDF or phone photos and tag pages to questions. Exam booklets carry a code on every page, so scans in any order land on the right student and question." },
        { title: "AI drafts, where the professor allows it", text: "The AI suggests a mark, how sure it is and why, groups alike answers and drafts feedback. It sees the work and the rubric, not the student’s record." },
        { title: "Graders mark by question", text: "Graders mark one question across every student, applying rubric items from the keyboard, marking whole answer groups at once and reusing saved comments. Grading is anonymous by default." },
        { title: "Regrades and release", text: "Students ask for a regrade per question and the professor decides. Released marks and graded pages go back to students, and exam marks can be sent to the course gradebook." },
        { title: "Similarity checks and exam insight", text: "Code and text similarity checks flag pairs for staff to review, even with renamed variables. Exam analytics show how each question performed." },
      ],
      humanReview: "Every AI suggestion is a draft. A suggested mark, answer group or comment counts only when a grader or the professor accepts it, every one can be overridden, and the professor decides every regrade request.",
      checkpoint: { computes: "Suggests marks, answer groups and feedback against the rubric.", decides: "Graders and the professor accept or override; the professor decides regrades." },
    },
  },
  {
    // From the ExamFlow repo (README, PRODUCT.md, CHANGELOG, docs/crowdmark-integration.md). Seating and stamping are
    // rule-based automation, not AI, so there is no computes/decides checkpoint. No measured client figures exist.
    // Captures are from the app with its demo account (Dev Admin) and demo exams; no real names or photos.
    title: "ExamFlow",
    glyph: "seating",
    sector: "Higher education",
    summary: "Exam administration: class lists, seating and a paper for every student stamped with their room and seat.",
    desc: "ExamFlow turns a class list, the exam rooms and the exam PDF into a paper for every student, printed with their room and seat, plus everything the rooms need on exam day. When a student moves or the paper changes late, it remakes only the papers affected. It works alongside Crowdmark rather than replacing it.",
    highlights: ["Automatic seating by the exam’s rules", "Papers stamped with room, seat and a QR code", "Exam-day lists, maps, check-in and reports"],
    screenshots: [
      { src: "/projects/examflow-dashboard-1440.webp", srcSet: "/projects/examflow-dashboard-800.webp 800w, /projects/examflow-dashboard-1440.webp 1440w", alt: "ExamFlow exam dashboard: the exams coming up this week with what each still needs, counts of upcoming exams, exams with students, exams ready for exam day and students without a seat, a list of exams that need attention and the exam pipeline", label: "Exam dashboard", caption: "Every upcoming exam, and what each still needs" },
      { src: "/projects/examflow-seating-1440.webp", srcSet: "/projects/examflow-seating-800.webp 800w, /projects/examflow-seating-1440.webp 1440w", alt: "Seat map for one exam room, HUM 205: 100 seats in ten rows of ten with one aisle, the front of the room marked, seats used by past exams flagged, and buttons to print, download as PDF or JPG and edit the layout", label: "Room seating map", caption: "Each room’s seats, rows and aisles, ready to print" },
      { src: "/projects/examflow-reports-1440.webp", srcSet: "/projects/examflow-reports-800.webp 800w, /projects/examflow-reports-1440.webp 1440w", alt: "Term reports: share of students seated, attendance, papers collected and invigilating hours, a chart of students sitting each day, where the term’s exams stand and students by discipline, with CSV download", label: "Reports", caption: "Term reports, from seating to papers collected" },
      { src: "/projects/examflow-overview-1440.webp", srcSet: "/projects/examflow-overview-800.webp 800w, /projects/examflow-overview-1440.webp 1440w", alt: "Administrator overview: exam office staff, instructors, sign-ins this week and refused sign-ins, a system health check of sign-in, database, paper generation and file storage, and recent changes from the activity log", label: "Administrator overview", caption: "System health and recent changes, for administrators" },
    ],
    productPage: {
      slug: "examflow",
      descriptor: "exam seating and stamped papers",
      challenge: [
        "Before every exam, the office has to give each student a room and a seat, put that seat on the student’s paper, and print signature lists, seating maps and door signs for every room.",
        "Done by hand, seats get double-booked and rooms overfill. When a student moves or the paper changes late, someone has to find and pull the old copies, and afterwards it is hard to say who changed what.",
      ],
      approach: [
        { title: "Class lists and rooms", text: "Import the class list, record accommodations such as extra time, and choose the exam’s rooms from their floor plans, with accessible, left-handed and tablet-arm seats marked." },
        { title: "Seating by rules", text: "ExamFlow seats every student by the rules staff set: order, spacing, an empty front row, an accommodation room. Two exams at the same time never share a seat, and any seat can be changed on the map." },
        { title: "Stamped papers", text: "Upload the exam PDF exported from Crowdmark, with up to four versions that alternate by seat. Each paper gets the student’s room, seat and a QR code, placed clear of the exam content and Crowdmark’s own codes." },
        { title: "Late changes", text: "When a student moves or a new PDF arrives, only the affected papers are marked out of date and remade, with a list of printed copies to pull." },
        { title: "Exam day", text: "Signature lists, seating maps, door signs, a projector chart and a print-ready file come room by room. Scanning a paper’s QR code checks the student in and catches any out-of-date copy." },
        { title: "After the exam", text: "Attendance by room, an incident log and an after-exam report give the office a record of every sitting." },
      ],
      humanReview: "ExamFlow does the seating and stamping; the exam office approves a stamped proof of each paper version before any papers are made, and seating can be locked so nothing printed shifts. Access follows four roles, from the exam office to view-only instructors and room-only invigilators, and an activity log records changes, sign-ins and document downloads.",
    },
  },
  {
    // From the HeyMarkham-website repo (README, PRODUCT.md, release notes). Keep claims to what a release note or
    // the app supports, and keep the independence disclaimer wherever the product appears.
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
    disclaimer: "Independent project, not affiliated with or endorsed by the City of Markham.",
    liveUrl: "https://heymarkham.vercel.app/",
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
        "City information is spread across many pages and documents. Residents often don’t know where to look for a simple answer, or that the answer belongs to someone else altogether, such as the region, the transit agency or the waste collection contractor.",
        "A general-purpose chatbot can sound confident and still be wrong. Residents need answers they can check, in the language they are most comfortable with.",
      ],
      approach: [
        { title: "Ask in your own words and language", text: "Residents ask by voice or text, the way they would ask a person, in English, French, Mandarin or Cantonese. Answers can be read aloud in the language they asked in." },
        { title: "Every answer shows its sources", text: "Answers come from official City of Markham pages, not the model’s general knowledge, and list every page used. Answers published on the website are checked by a person against the official page and show when they were last verified." },
        { title: "Honest limits, and the right place", text: "When it doesn’t know, it says so instead of guessing. When something isn’t run by the City, such as York Region, YRT or waste collection, it names who handles it and how to reach them." },
        { title: "Knows your Markham", text: "With a home address set once in the app, answers are personal: the resident’s pickup day, their ward and councillors, and the nearest facilities." },
        { title: "Helps get it done", text: "Pickup reminders, City and York Region updates in an inbox, and problem reports sent to the City from the resident’s own email, with photo location data removed first." },
        { title: "In the browser or the app", text: "Anyone can ask in the browser, with nothing to install and no account needed. The iPhone and Android app adds reminders, photos, My Markham and reports." },
      ],
      results: [
        { value: "41", label: "answers checked against official sources in the public demo, and growing" },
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
  {
    // From the AlphOpt repo after PR #15 (16 Nov 2026), which removed the news and sentiment signal features. It is now
    // options analysis for scenarios the member enters, on delayed data, with an optional AI explainer. No results:
    // no figure is measured product performance, and AlphOpt's own rules forbid return claims.
    title: "AlphOpt",
    glyph: "payoff",
    sector: "Financial services",
    summary: "Options analysis and risk tools for the scenarios you enter, with a plain-language AI explainer.",
    desc: "AlphOpt shows how an option or a multi-leg strategy could behave as the stock, time and volatility move, with the risks first. An AI explainer puts the figures in plain language. It never tells anyone what or when to trade, and it does not execute trades.",
    highlights: ["Greeks lab and strategy builder", "Stress tests and model probability estimates", "AI explainer that never gives trade advice"],
    disclaimer: "Educational analysis only; not investment advice or a recommendation to buy or sell any security.",
    productPage: {
      slug: "alphopt",
      descriptor: "options analysis with an AI explainer",
      challenge: [
        "An option’s price depends on the stock, the clock and volatility all at once, and it can lose its whole value quickly. Most people learn that the expensive way.",
        "Tools that tell people what to trade hide the reasoning and the risk. A cautious trader needs to see what could happen to their own idea before they act on it.",
      ],
      approach: [
        { title: "Market events, stated as facts", text: "Delayed prices, implied volatility, earnings and ex-dividend dates and recent headlines for ten heavily traded U.S. names. Moves are described, never explained away or predicted." },
        { title: "Greeks lab", text: "Price a listed contract or your own, then move the stock, time and volatility. Stress tests and the chance of a profit or loss at expiry show the downside alongside the upside." },
        { title: "Strategy builder and compare", text: "Build spreads, straddles, covered calls and cash-secured puts from listed quotes, with payoff, break-evens and worst case. Compare up to three side by side." },
        { title: "Income goals and your own plan", text: "See what a yearly income goal would take with covered calls or cash-secured puts, and the chance of assignment. Record your own rules and positions and get a reminder when a rule is met." },
        { title: "Ask AlphOpt", text: "An AI explainer answers questions about the contract on screen in plain language. Answers that drift into trade advice are replaced with a plain refusal." },
        { title: "Alerts on your conditions", text: "Price and daily-move alerts fire only on levels the member sets, in the app and by email." },
      ],
      humanReview: "AlphOpt analyses only the scenarios the member enters. It never outputs buy, sell or hold calls, signals or timing, and its AI explainer is limited to explaining the figures. Every trading decision stays with the person using it.",
      checkpoint: { computes: "Explains the figures on screen in plain language, never as trade advice.", decides: "The member chooses every scenario and every trade." },
    },
  },
  {
    // From the product's own README and PRODUCT.md. It has no AI component, so no computes/decides checkpoint, and
    // no usage figures or pilot results exist yet, so no results. Captures are from the portal; the test account's
    // name on the dashboard was replaced with a fictional one.
    title: "TA Onboarding & Training",
    glyph: "path",
    sector: "Higher education",
    summary: "Onboarding, training and day-to-day support for teaching assistants, in one place.",
    desc: "Built for academic departments that welcome new teaching assistants every term. Each TA gets a guided path from accepting the offer to the end of term, their assigned training, and answers to “who do I ask?” and “can I decide this?” without chasing anyone by email. Department staff run all of the content themselves.",
    highlights: ["Five-stage onboarding checklist with saved progress", "Assigned training and a printable training record", "Contacts, question routing and step-by-step guidance"],
    screenshots: [
      { src: "/projects/ta-onboarding-dashboard-1440.webp", srcSet: "/projects/ta-onboarding-dashboard-800.webp 800w, /projects/ta-onboarding-dashboard-1440.webp 1440w", alt: "TA Onboarding & Training dashboard for a fictional TA: a welcome banner with overall progress, counts of tasks completed, required tasks left, the current stage and required training, the five-stage roadmap with progress bars, and the next required tasks", label: "Dashboard", caption: "The TA’s dashboard: progress, the roadmap and what to do next" },
      { src: "/projects/ta-onboarding-roadmap-1440.webp", srcSet: "/projects/ta-onboarding-roadmap-800.webp 800w, /projects/ta-onboarding-roadmap-1440.webp 1440w", alt: "Getting Started roadmap: the TA’s path drawn as a road through five stages, with the first two stages complete, the third marked as where the TA is, and its required tasks listed with time estimates", label: "Roadmap", caption: "Five stages, from accepting the position to the end of term" },
      { src: "/projects/ta-onboarding-training-1440.webp", srcSet: "/projects/ta-onboarding-training-800.webp 800w, /projects/ta-onboarding-training-1440.webp 1440w", alt: "My Training page: the share of required training complete, counts of assigned, required, completed and remaining modules, a link to print the training record, and training modules with their status, format and length", label: "Training", caption: "Assigned training, with progress and a printable record" },
      { src: "/projects/ta-onboarding-support-1440.webp", srcSet: "/projects/ta-onboarding-support-800.webp 800w, /projects/ta-onboarding-support-1440.webp 1440w", alt: "Support Requests page: a form to send a request by topic, with guidance not to include a Social Insurance Number or banking details, and a panel saying who to ask about the course and about IT accounts", label: "Support", caption: "Support requests, and who to ask about what" },
    ],
    productPage: {
      slug: "ta-onboarding",
      challenge: [
        "Every term, a department brings in new teaching assistants, many of them graduate students new to the university. Before their first tutorial they need to accept the position, agree on duties and hours, finish required training and learn the systems they will use.",
        "When that information is spread across email threads, web pages and documents, TAs don’t know who to ask or what they can decide on their own, and staff can’t see who is ready and who is falling behind.",
      ],
      approach: [
        { title: "A guided onboarding checklist", text: "Five stages, from accepting the position to end-of-term wrap-up. Each task says why it matters, the steps, who can help and how long it takes, and progress is saved so TAs can pick up where they left off." },
        { title: "Training that is tracked", text: "Staff assign training by term, course or person, with due dates. A module counts as complete only when the TA confirms it, and each TA can print a record of the training they have done." },
        { title: "Who decides, and who to ask", text: "Each area of TA work sets out what the TA does, what the instructor does, and what to check first. A contacts directory routes “I have a question about…” to the right person." },
        { title: "What to do when…", text: "Step-by-step guidance for common situations, such as mark challenges or suspected plagiarism, including what not to do and who to involve." },
        { title: "Hours, support and feedback", text: "TAs log hours against their agreed duties, with a warning before they go over. They can send support requests and follow their status, and answer an anonymous end-of-term survey." },
        { title: "Run by staff, no developer needed", text: "Department staff manage every page, task, module and contact from an administration console, see where each TA stands, and every change is recorded in an audit log." },
      ],
      humanReview: "The portal keeps track; people decide. Staff choose what TAs see and which training is required, a module is complete only when the TA confirms it, and each TA’s hours log is visible to that TA alone.",
    },
  },
  {
    // From the cms-starthere repo (README, PRODUCT.md, routes). The TA portal was adapted from it. No AI, so no
    // computes/decides checkpoint; no usage figures exist. Screenshots still to come (its page shows slots).
    title: "Faculty Welcome Portal",
    glyph: "welcome",
    mark: "WP",
    sector: "Higher education",
    summary: "A guided welcome and onboarding checklist for new faculty, from before their first day to their first term.",
    desc: "Built for academic departments welcoming new faculty, postdocs and instructors. Each newcomer gets a staged checklist that explains why each task matters and who can help, with progress saved so they can pick up where they left off, and a version they can print. Department staff keep every task, contact and date current themselves.",
    highlights: ["Staged onboarding checklist with saved progress", "“Who do I ask?” contacts and question routing", "Printable checklist, run by department staff"],
    productPage: {
      slug: "faculty-onboarding",
      descriptor: "onboarding new faculty",
      challenge: [
        "A new faculty member has a long list to work through before and after they arrive: employment paperwork, a university account, IT and email, an office and keys, course assignments, research funding and ethics, and key academic dates.",
        "When that information is scattered across web pages, emails and the people who happen to know, newcomers spend their first weeks asking around for who handles what, and the department has no clear view of who is set up and who is stuck.",
      ],
      approach: [
        { title: "A staged checklist", text: "Stages run from before the first day to the first 30–90 days. Each task is marked required or recommended and shows why it matters, the steps, who can help and roughly how long it takes." },
        { title: "Progress that keeps", text: "Task ticks, step ticks and private notes are saved for each person, so newcomers can come back over days or weeks and carry on. The dashboard always shows the next required tasks and upcoming dates." },
        { title: "Who to ask", text: "A searchable contacts directory, and an “I have a question about…” list that routes each kind of question to the right staff member." },
        { title: "Everything in one place", text: "IT and systems, teaching and research, department information, important dates and an FAQ, each entry with access notes and links." },
        { title: "A checklist on paper", text: "A print-ready A4 checklist, either the full list or only what is left, with tick boxes and lines for notes. It saves to PDF from the browser." },
        { title: "Run by staff", text: "Department staff edit, reorder, draft and publish all content from an administration console, see how far each newcomer has got, and can turn access off without losing anyone’s progress." },
      ],
      humanReview: "The portal keeps track; people decide. Staff choose what newcomers see and review new topics as drafts before publishing them, and each person’s notes stay private to them.",
    },
  },
  {
    // From the ExamSlot repo (README, docs/ARCHITECTURE.md, the scheduling engine). Ranking is deterministic rules by
    // design, with no AI, so no computes/decides checkpoint. No measured figures; the design doc has targets only.
    title: "ExamSlot",
    glyph: "slot",
    sector: "Higher education",
    summary: "Finds and ranks clash-free times for a makeup or resit exam, and explains each one.",
    desc: "Staff import the class list and timetable exports, set the date range, exam length and allowed hours, and get a ranked shortlist of slots. Each slot shows how many students are free, who has a conflict and with what, and who has no schedule on file. Choices are recorded with a reason, and the shortlist, matrix, final schedule and audit trail export to CSV.",
    highlights: ["Ranked slots with a reason for each", "Missing schedules never count as free", "Audit trail and CSV exports"],
    productPage: {
      slug: "examslot",
      descriptor: "clash-free makeup exam times",
      challenge: [
        "When students miss an exam, someone has to find a time for the makeup. It is usually done by hand: export the timetable, read it against a calendar, email the students who are busy, then check again.",
        "Big timetabling systems are built to fill a whole exam period with rooms and invigilators. A single resit turns on a different question, whether each student is actually free, and the answer has to hold up if a student disputes it.",
      ],
      approach: [
        { title: "Import the schedules", text: "Upload the class list and timetable as CSV or Excel. Common column names are recognised, and problems are reported row by row instead of failing the whole file." },
        { title: "Describe the exam", text: "Set the dates, length, allowed days and hours, a buffer around other commitments, how to treat tentative entries, and the minimum number of students who must be able to attend." },
        { title: "Check every student", text: "Each possible slot is tested against each student’s classes, labs and exams. A student is marked available, in conflict, or unknown when no schedule was found. Unknown is never treated as free." },
        { title: "Rank by fixed rules", text: "Slots are ordered by hard requirements, then fewest conflicts, then fewest unknowns, then preferences such as time of day. The same inputs always give the same order." },
        { title: "Explain and compare", text: "Every slot has a plain-language explanation, and an availability matrix lays out every student against every slot." },
        { title: "Record and export", text: "Staff mark slots recommended, selected, approved or confirmed with a reason, and export the shortlist, matrix, final schedule and audit trail as CSV." },
      ],
      humanReview: "ExamSlot never books an exam. It ranks options and shows its reasoning; staff choose the slot and record why. Students with missing schedules are flagged rather than assumed free, roles separate who schedules, approves and views, and every action is kept in the audit trail. Student numbers are stored only as a one-way code.",
    },
  },
];
