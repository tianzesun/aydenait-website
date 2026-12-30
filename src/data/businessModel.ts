// How Hey Markham is sold, shown on /municipalities. Decided by the founder on 2026-12-29: free for residents, an
// annual subscription for municipalities priced by population (usually after a paid pilot), and an optional premium
// tier for residents. No prices, customers, figures or partners: none is approved to publish.
// "covers" lists only what the product already does (see the Hey Markham entry in projects.ts and its release notes).

export const plans = [
  {
    who: "Residents",
    title: "Free to ask",
    text: "Residents ask Hey Markham their questions for free, in the browser, with no account needed.",
  },
  {
    who: "Municipalities",
    title: "Annual subscription",
    text: "A city subscribes to bring Hey Markham to its residents. The subscription is priced by population, and most cities start with a paid pilot on their own information.",
  },
  {
    who: "Residents who want more",
    title: "Optional premium",
    text: "An optional paid tier for residents who want more from the app. Asking questions stays free for everyone.",
  },
];

export const reasons = [
  { title: "Fewer calls in the wrong place", text: "Residents are sent to the department or public body that handles their request, including the ones that aren’t the city." },
  { title: "Answers you can audit", text: "Every answer traces back to the pages it came from, and staff review the answers to the most common questions." },
  { title: "Less load on staff", text: "Routine questions are answered around the clock, so staff can focus on the complex ones." },
  { title: "Privacy and accessibility first", text: "Designed around Canadian privacy law and accessibility standards." },
];

// Why the model holds up: each point follows from how the product is built and sold today
export const scale = [
  { title: "Recurring revenue", text: "Municipalities pay an annual subscription and renew it, rather than paying for a one-off project." },
  { title: "One product for every city", text: "Each city runs the same product on its own official information, so an improvement made once reaches every city." },
  { title: "Easy to start", text: "A pilot starts from the information already on the city’s public website, with no system to replace." },
  { title: "Free to residents", text: "Residents never pay to ask, so nothing holds back the use that cities subscribe for." },
];

export const covers = [
  "Answers from the city’s own official pages, with every source listed",
  "Questions by voice or text in English, French, Mandarin and Cantonese",
  "In the web browser with no account needed, with the iPhone and Android app coming soon",
  "Residents pointed to whoever handles it, including agencies that aren’t the city",
  "Problem reports with a photo, checked before they go to the city",
  "Service updates and city news in the app’s inbox",
  "Published answers verified by a person against the official page",
  "Hosting, maintenance and updates, run by us",
];

export const startSteps = [
  { title: "Talk to us", text: "Tell us about your city and your residents’ most common questions. We share pricing for your population." },
  { title: "Paid pilot", text: "Hey Markham is set up on the information already on your public website, with no system to replace. You see how residents use it." },
  { title: "Annual subscription", text: "If it works for your residents, continue on an annual subscription. Improvements to the product reach every city." },
];
