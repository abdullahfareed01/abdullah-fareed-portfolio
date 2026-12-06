export const identity = {
  name: "Abdullah Fareed",
  role: "AI Engineer & Software Developer",
  location: "Karachi, Pakistan",
  email: "abdullahfareedssuet@gmail.com",
  linkedin: "https://www.linkedin.com/in/abdullahfareedeng",
  github: "https://github.com/abdullahfareed01",
  portfolio: "https://abdullah-fareed-portfolio.netlify.app",
  degree: "BS Software Engineering",
  school: "Sir Syed University of Engineering and Technology (SSUET), Karachi",
  period: "Oct 2022 to Oct 2026",
  summary:
    "Junior AI Engineer who builds LLM-powered applications and autonomous agents, with hands-on work in tool calling, agent workflow design and API integration. Takes projects from idea to deployed prototype using React, Next.js, Node.js and Supabase.",
  seeking: "a Junior AI Engineer role helping build production AI products",
  resume: "/Abdullah_Fareed_Resume.pdf",
} as const;

export const skillGroups = [
  { label: "Languages", items: ["Python", "JavaScript", "TypeScript"] },
  {
    label: "AI & LLMs",
    items: ["LLMs", "Prompt engineering", "AI agent development", "Tool calling", "OpenRouter APIs"],
  },
  { label: "Frameworks", items: ["Next.js", "React", "Node.js"] },
  { label: "Backend & data", items: ["Supabase", "REST API integration"] },
  { label: "Dev tools", items: ["Git", "GitHub", "Claude Code", "OpenAI Codex"] },
  { label: "Deployment", items: ["Netlify", "Render"] },
] as const;

export type Project = {
  slug: "beats-and-cuts" | "maze-agent" | "checkervia" | "neighbour-alerts" | "sports-arena";
  name: string;
  kind: string;
  tagline: string;
  stack: string[];
  points: string[];
  link?: { href: string; label: string };
  keywords: string[];
};

export const projects: Project[] = [
  {
    slug: "beats-and-cuts",
    name: "Beats & Cuts",
    kind: "Salon booking platform + AI chatbot",
    tagline: "A grooming salon booking and management system with its own admin dashboard and a dedicated AI chatbot.",
    stack: ["Next.js", "Supabase", "OpenRouter", "Framer Motion"],
    points: [
      "Customer booking flow for a men's grooming and vinyl lounge.",
      "Dedicated dashboard for the salon team to manage bookings and operations.",
      "Dedicated AI chatbot built on the OpenRouter API to help clients.",
    ],
    link: { href: "https://beats-and-cuts.netlify.app", label: "beats-and-cuts.netlify.app" },
    keywords: ["beats", "cuts", "salon", "barber", "hair", "haircut", "grooming", "hairdresser", "booking", "dashboard", "appointment"],
  },
  {
    slug: "maze-agent",
    name: "Maze Agent",
    kind: "Autonomous AI agent",
    tagline: "An agent that explores a multi-room maze by calling a custom tool, and recovers from dead ends.",
    stack: ["Python", "GPT OSS 120B", "OpenRouter", "Tool calling"],
    points: [
      "Uses GPT OSS 120B through OpenRouter, calling a custom open_webpage tool to move between rooms.",
      "Observe, decide, act and evaluate loop with backtracking, so it escapes dead ends and finds the exit.",
      "Tracks room visits, navigation steps and token usage per run to measure efficiency.",
    ],
    link: { href: "https://github.com/abdullahfareed01/maze-agent", label: "github.com/abdullahfareed01/maze-agent" },
    keywords: ["maze", "agent", "agents", "autonomous", "tool", "backtracking", "open_webpage", "gpt"],
  },
  {
    slug: "checkervia",
    name: "Checkervia",
    kind: "AI strategy game",
    tagline: "A browser-based American checkers game with a search-based AI opponent and LLM commentary.",
    stack: ["TypeScript", "Supabase", "LLM APIs", "Netlify"],
    points: [
      "AI opponent looks six moves ahead and chooses from its three strongest candidate moves.",
      "Four difficulty levels, starting with a friendly easy mode, plus LLM-generated chat reactions that explain key moves.",
      "Player profiles and win/loss tracking with Supabase.",
    ],
    link: { href: "https://checkervia.netlify.app", label: "checkervia.netlify.app" },
    keywords: ["checkers", "checkervia", "game", "games", "minimax", "chess", "opponent", "strategy"],
  },
  {
    slug: "neighbour-alerts",
    name: "Neighbour Alerts",
    kind: "Community safety web app",
    tagline: "A location-based crime reporting app with an interactive incident map and live analytics.",
    stack: ["React", "Vite", "React Leaflet", "Tailwind CSS", "OSRM"],
    points: [
      "Frontend of a location-based crime reporting web app with OSRM routing.",
      "Interactive incident map with animated route display, sidebar incident selection and a mobile-responsive layout.",
      "Analytics panel with incident type breakdowns, time distribution and danger level categories.",
    ],
    link: { href: "https://neighbouralerts.netlify.app", label: "neighbouralerts.netlify.app" },
    keywords: ["neighbour", "neighbor", "alerts", "crime", "safety", "map", "leaflet", "community", "osrm", "incident"],
  },
  {
    slug: "sports-arena",
    name: "Sports Arena",
    kind: "Booking & management system",
    tagline: "A booking and admin dashboard for a sports facility: reservations, ground availability and operations.",
    stack: ["Booking workflows", "Role-based access", "Admin dashboard"],
    points: [
      "Manages customer reservations, ground availability and facility operations.",
      "Manual JazzCash and Easypaisa payment verification built into the booking workflow.",
      "Role-based access for administrators and ground managers.",
    ],
    keywords: ["sports", "arena", "ground", "facility", "jazzcash", "easypaisa", "payment", "payments", "reservation", "cricket", "futsal"],
  },
];

export const courses = [
  {
    title: "AI Coder: Complete Claude Code and Coding Agents Course",
    by: "Ed Donner",
    detail: "Hands-on study of AI agents, sub-agents, tool use, coding workflows and agent orchestration.",
  },
  {
    title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents",
    by: "Ed Donner",
    detail: "LLM engineering, retrieval-augmented generation, QLoRA fine-tuning and agents.",
  },
];

export const timeline = [
  { when: "Oct 2022", title: "Software Engineering at SSUET", text: "Started the BS in Software Engineering in Karachi, building the engineering foundation." },
  { when: "Projects", title: "Shipping real builds", text: "Neighbour Alerts and the Sports Arena booking system: maps, dashboards, payments and role-based access." },
  { when: "Agents", title: "LLMs and agents", text: "Maze Agent and Checkervia: tool calling, backtracking loops, search AI and LLM commentary." },
  { when: "Latest", title: "Beats & Cuts", text: "A salon booking platform with an admin dashboard and its own AI chatbot, built on Next.js, Supabase and OpenRouter." },
  { when: "Oct 2026", title: "Graduation and the next role", text: "Finishing the degree and looking for a Junior AI Engineer role." },
] as const;

/** Compact facts block used as the LLM system-prompt grounding. */
export function profileForPrompt(): string {
  const lines = [
    `- ${identity.name} is an ${identity.role} based in ${identity.location}.`,
    `- ${identity.summary}`,
    `- Education: ${identity.degree} at ${identity.school}, ${identity.period}. He has not graduated yet.`,
    `- Seeking ${identity.seeking}.`,
    ...skillGroups.map((g) => `- ${g.label}: ${g.items.join(", ")}.`),
    ...projects.map(
      (p) =>
        `- Project "${p.name}" (${p.kind}): ${p.tagline} Stack: ${p.stack.join(", ")}. ${p.points.join(" ")}${p.link ? ` Link: ${p.link.href}` : " No public link."}`,
    ),
    `- Completed Udemy courses by Ed Donner (a top-rated Udemy instructor): ${courses.map((c) => `${c.title} (${c.detail})`).join("; ")}.`,
    `- Contact: ${identity.email}, LinkedIn ${identity.linkedin}, GitHub ${identity.github}.`,
    "- His resume lists no paid employment history, awards, clients or certifications. Do not invent any. He uses React and Next.js as tools to ship AI products; his focus is AI engineering, not pure frontend work.",
  ];
  return lines.join("\n");
}
