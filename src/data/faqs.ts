// Questions on the FAQ page (/faq), in groups. Each question's `id` is its link: /faq#<id>.
// Answers are plain text so they can also go into the page's FAQPage structured data. `more` adds a link under the answer.
export interface Faq {
  id: string;
  q: string;
  a: string;
  more?: { to: string; label: string };
}

export const faqGroups: { title: string; items: Faq[] }[] = [
  {
    title: "About AydenAIT",
    items: [
      {
        id: "services",
        q: "What services does AydenAIT provide?",
        a: "We advise organizations on AI (strategy, readiness assessments, responsible-AI governance and vendor selection), and we design, build and support custom AI solutions: AI assistants and chatbots, AI-assisted review and scoring, detection and risk analysis, planning and workflow automation, analytics and decision support, and AI integration with your existing systems. Each engagement can begin with a complimentary AI readiness assessment.",
        more: { to: "/services", label: "See our services" },
      },
      {
        id: "consulting",
        q: "Can we get advice without committing to a build?",
        a: "Yes. Advice can be the whole engagement: an AI readiness assessment, a strategy and roadmap, the governance and review requirements your AI projects should meet, or help comparing vendors and models. If you later decide to build, we can do that too, but there is no obligation.",
        more: { to: "/services/ai-consulting", label: "AI strategy & consulting" },
      },
      {
        id: "sectors",
        q: "Which sectors do you work in?",
        a: "Higher education is our primary focus: we have built grading, academic-integrity, exam and faculty workload platforms for universities and colleges. We also build for civic services (an AI assistant built on the City of Markham’s publicly available data) and financial services (options analysis tools), and we work with businesses that want AI integrated into their existing systems.",
        more: { to: "/products", label: "See our products" },
      },
      {
        id: "size",
        q: "Do you work with organizations of all sizes?",
        a: "Yes. We work with university departments, public-sector teams and businesses of varying sizes. Many engagements begin with a single department or process and expand once the first system has proven its value. We size the team and scope to your actual needs.",
      },
      {
        id: "remote",
        q: "Do you work remotely or on site?",
        a: "Both. Day-to-day work is usually remote, with on-site sessions for workshops, key milestones and stakeholder meetings where they add value.",
      },
    ],
  },
  {
    title: "Projects and pricing",
    items: [
      {
        id: "engagement",
        q: "How does a typical engagement work?",
        a: "Most projects follow four stages: an initial 30-minute consultation; an assessment and written proposal covering scope, timeline, cost and risks; a pilot on your own use case; and production launch with ongoing support. You decide at each stage whether to proceed.",
      },
      {
        id: "timeline",
        q: "How long does a project take?",
        a: "It depends on scope. An assessment typically takes one to two weeks, and a pilot typically runs four to eight weeks. A full production build is scheduled in the proposal once requirements are clear. We confirm timelines in writing before work begins.",
      },
      {
        id: "pricing",
        q: "How is pricing structured?",
        a: "The initial consultation and AI readiness assessment are complimentary. Pilots and full builds are quoted on a fixed-scope basis or on time and materials, depending on how well defined the requirements are. Ongoing support is billed monthly. You receive a detailed estimate before any paid work begins.",
      },
      {
        id: "pilot",
        q: "Can we start with a small pilot?",
        a: "Yes, and we generally recommend it. A pilot applies the solution to one real use case with agreed success criteria, so you can evaluate results and build internal support before a larger investment.",
      },
      {
        id: "existing-systems",
        q: "Can you work with our existing systems?",
        a: "Yes. We integrate with the platforms you already use, such as learning management systems, identity providers, CRMs, websites and internal applications, and we can deploy in the cloud or on premises. We recommend changes to your technology stack only where there is a clear reason.",
      },
      {
        id: "after-enquiry",
        q: "What happens after I submit an enquiry?",
        a: "We will reply by email to arrange an initial call. If you would like to share confidential details, we can sign an NDA first. Following the call, we propose next steps, typically an assessment or a pilot, with a clear scope and estimate.",
      },
    ],
  },
  {
    title: "Data and accountability",
    items: [
      {
        id: "security",
        q: "How do you handle data security and confidentiality?",
        a: "We offer an NDA before detailed discussions, limit access to the people working on your project, and design data handling around your organization’s privacy, security and retention requirements. AI-assisted decisions include human review and an audit trail. Where required, we work within your institution’s existing security and policy frameworks.",
        more: { to: "/security", label: "Read about our security and privacy practices" },
      },
      {
        id: "accuracy",
        q: "How do you keep AI results accurate and accountable?",
        a: "Our systems are designed so that people make the final decision. Assistants cite the sources behind each answer, scores are accompanied by the reasoning behind them, and every system includes a clear point where a person reviews the result before it takes effect.",
      },
      {
        id: "ownership",
        q: "Who owns what you build for us?",
        a: "You do. We provide documentation and knowledge transfer so that your team can operate and extend the system without depending on us.",
      },
    ],
  },
  {
    title: "Support",
    items: [
      {
        id: "support",
        q: "Do you provide support after launch?",
        a: "Yes. Ongoing support covers monitoring, improvements, new features and assistance for your staff. We also provide documentation and knowledge transfer so that your team can operate and extend the system independently if you prefer.",
      },
      {
        id: "accessibility",
        q: "Can you provide accessibility information for procurement?",
        a: "Yes. If you need accessibility information about one of our products for a procurement review, contact us and we’ll provide what we have.",
        more: { to: "/accessibility", label: "Read our accessibility statement" },
      },
    ],
  },
];

export const faqs = faqGroups.flatMap((g) => g.items);
