// People shown in the About page's "Our team" section. The section is hidden while this list is empty.
// Only add people who have agreed to appear, under their real names, with a photo they've approved (in public/team/).
// Team members who have not agreed to be named are counted in `teamNote` by role, never under an invented name.
export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
  linkedin?: string;
};

export const team: TeamMember[] = [
  { name: "Tianze Sun", role: "Co-founder and CEO", bio: "Tianze co-founded AydenAIT Solutions in 2025 to build Hey Markham, and leads the company and the product’s direction, from which questions it answers to how it earns the trust of residents and city staff." },
  { name: "Wendy Yuan", role: "Co-founder, Marketing", bio: "Leads marketing and outreach, bringing Hey Markham to residents and municipalities." },
];

// The rest of the team, by role, shown under the list
export const teamNote = "Two engineers build Hey Markham’s answers, its apps and the website.";
