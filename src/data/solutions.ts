// What we offer: AI consulting first (shown as a wide card above the rest, `consulting: true`), then the AI solutions
// we build. Shared by the Home and Services pages, the service pages and the footer.
import type { IconName } from "../components/Icon";

export type Solution = {
  icon: IconName;
  title: string;
  desc: string;
  proof: string;
  // Detail page at /services/<slug> (also add the URL to public/sitemap.xml)
  slug: string;
  useCases: { title: string; text: string }[];
  // Slug of the product in src/data/projects.ts that shows this work, if there is one
  relatedProduct?: string;
  // Heading over `proof` on the service page when there is no related product (default "Built to fit")
  proofTitle?: string;
  // The advisory service: shown as the wide card above the build services
  consulting?: true;
};

export const solutions: Solution[] = [
  {
    icon: "presentationChart",
    title: "AI strategy & consulting",
    desc: "Independent advice on where AI fits in your organization, what it will take and how to adopt it responsibly, before you build or buy anything.",
    proof: "Our advice comes from designing, building and supporting our own AI products, so it rests on what it takes to ship and run AI, not on theory.",
    proofTitle: "Grounded in building",
    slug: "ai-consulting",
    consulting: true,
    useCases: [
      { title: "AI readiness assessment", text: "We review your goals, processes and data, and give you a written view of where AI can help, with realistic effort, cost and risk for each option." },
      { title: "Strategy and roadmap", text: "Prioritize use cases, decide what to build, buy or leave alone, and plan the steps from a first pilot to production." },
      { title: "Responsible AI and governance", text: "Set the human-review points, privacy, security and accessibility requirements that AI projects in your organization must meet." },
      { title: "Vendor and model selection", text: "Compare AI tools, platforms and models against your requirements, so procurement decisions rest on evidence." },
    ],
  },
  {
    icon: "chat",
    title: "AI assistants & chatbots",
    desc: "Assistants that answer questions from your documents, policies or data, and show the source for every answer.",
    proof: "Hey Markham answers residents’ questions from publicly available city data.",
    slug: "ai-assistants",
    relatedProduct: "hey-markham",
    useCases: [
      { title: "Student and staff assistants", text: "Answer questions from your official policies and course material, with the source shown for every answer." },
      { title: "Resident and public information", text: "Help residents find accurate answers in official public data, without replacing the sources they rely on." },
      { title: "Internal knowledge assistants", text: "Help your staff find answers in your own documents, policies and data instead of searching by hand." },
      { title: "On the tools you already use", text: "Add the assistant to your website, learning platform or internal applications." },
    ],
  },
  {
    icon: "clipboardCheck",
    title: "AI-assisted review & scoring",
    desc: "Score, grade or triage submissions against your own criteria, with a person approving every result.",
    proof: "DeepRubric suggests marks against a professor’s rubric for homework and paper exams, and graders accept or override every one.",
    slug: "ai-review-scoring",
    relatedProduct: "deeprubric",
    useCases: [
      { title: "Grading against your rubric", text: "Rubric-based marking for homework and exams, with AI suggestions that graders accept or override before any mark is released." },
      { title: "Triage against your criteria", text: "Score or sort incoming submissions against criteria you define, so staff see what needs attention first." },
      { title: "Alike answers marked together", text: "Group answers that say the same thing, so a reviewer marks them once and consistently." },
      { title: "A person approves every result", text: "The AI proposes a score with its reasoning; your staff decide the outcome." },
    ],
  },
  {
    icon: "search",
    title: "Detection & risk analysis",
    desc: "Find similarities, anomalies and risks hidden in large volumes of documents, code or records.",
    proof: "CodeProvenance flags similar code, and optionally likely AI-written code, with the evidence behind every flag.",
    slug: "detection-risk-analysis",
    relatedProduct: "codeprovenance",
    useCases: [
      { title: "Academic integrity", text: "Code similarity and AI-authorship screening that produces reviewable evidence, not just a percentage." },
      { title: "Similarity across large collections", text: "Find matching or closely related content across large volumes of documents, code or records." },
      { title: "Anomaly and risk flags", text: "Highlight unusual items for a person to review, instead of leaving them buried in the data." },
      { title: "Evidence you can defend", text: "Every flag comes with the evidence behind it, so decisions can be explained and reviewed." },
    ],
  },
  {
    icon: "automation",
    title: "Planning & workflow automation",
    desc: "Replace spreadsheets and manual steps with rule-driven systems your staff can trust.",
    proof: "Our workload platform runs course assignments and workload policy, ExamFlow seats every student and stamps their paper, and ExamSlot finds clash-free makeup exam times.",
    slug: "workflow-automation",
    relatedProduct: "faculty-workload",
    useCases: [
      { title: "Workload and term planning", text: "Course assignments, service roles and policy-based workload calculations in one place." },
      { title: "Exams, seating and scheduling", text: "Seat every student by your rules, prepare their papers and find clash-free times, with staff approving the result." },
      { title: "Rules from your own policies", text: "Calculations follow your organization’s rules, so every result can be traced back to the rule behind it." },
      { title: "Decisions stay with your staff", text: "The system does the calculations and paperwork; people make the decisions." },
    ],
  },
  {
    icon: "chartBar",
    title: "Analytics & decision support",
    desc: "Turn your data into analysis your team can act on, with the reasoning and the risks visible.",
    proof: "AlphOpt models how an options strategy could behave, stress-tests it and explains the figures in plain language.",
    slug: "analytics-decision-support",
    relatedProduct: "alphopt",
    useCases: [
      { title: "Scenario and risk analysis", text: "Model what could happen under different conditions, with the downside shown alongside the upside." },
      { title: "Learning analytics", text: "Exam and question analytics that show how each question performed and where students struggle." },
      { title: "Analysis of your own data", text: "Turn the data your organization already collects into analysis your team can act on." },
      { title: "Reasoning you can see", text: "Results show how they were reached, so your team can check them before acting." },
    ],
  },
  {
    icon: "puzzle",
    title: "AI inside your existing systems",
    desc: "Add AI to the tools you already use, such as your website, learning platform, CRM or internal apps.",
    proof: "Cloud or on-premises, built to fit your stack and your policies.",
    slug: "ai-integration",
    useCases: [
      { title: "Websites and learning platforms", text: "Add AI features to your website or learning management system." },
      { title: "Identity and student systems", text: "Connect with the identity provider and student systems you already run, so staff sign in the way they do today." },
      { title: "CRMs and internal applications", text: "Bring AI into the CRM and internal tools your team already uses every day." },
      { title: "Privacy and policy first", text: "Designed around your organization’s privacy, security and policy requirements from day one." },
    ],
  },
];

// How an engagement runs. Shared by the Home page and the service pages.
export const consultingService = solutions.find((s) => s.consulting)!;
export const buildServices = solutions.filter((s) => !s.consulting);

export const engagementSteps = [
  { title: "Free consultation", desc: "A 30-minute conversation about your objectives, data and constraints." },
  { title: "Assessment & proposal", desc: "A written recommendation covering scope, timeline, cost and risks." },
  { title: "Pilot", desc: "A working prototype on your own use case, so results can be evaluated before further investment." },
  { title: "Launch & support", desc: "Production deployment, staff training, and ongoing monitoring and improvement." },
];
