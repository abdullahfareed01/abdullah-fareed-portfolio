import { courses, identity, projects, skillGroups, type Project } from "../data/profile";

export type ChatTurn = { role: "user" | "assistant"; content: string };

const norm = (s: string) =>
  ` ${s.toLowerCase().replace(/[^a-z0-9&+#. ]+/g, " ").replace(/\s+/g, " ").trim()} `;

// Short words (<=3 chars) must match whole words; longer ones match as word prefixes.
const has = (text: string, words: string[]) =>
  words.some((w) => text.includes(` ${w} `) || (w.length > 3 && text.includes(` ${w}`)));

function projectBlurb(p: Project) {
  return `${p.name} (${p.kind}): ${p.tagline} Built with ${p.stack.join(", ")}. ${p.points[1] ?? ""}${p.link ? ` See it at ${p.link.href}.` : " It's a private client-style build with no public link."}`;
}

const projectList = () =>
  `Abdullah has built five projects: ${projects.map((p) => p.name).join(", ")}. Ask about any of them for details.`;

const contactLine = () => `You can reach Abdullah at ${identity.email}, or on LinkedIn (${identity.linkedin}) and GitHub (${identity.github}).`;

type Intent = { name: string; test: (t: string) => number; answer: (t: string) => string };

const intents: Intent[] = [
  {
    name: "greeting",
    test: (t) => (/^ (hi|hello|hey|salam|assalam|yo|good (morning|evening|afternoon))\b/.test(t) && t.length < 40 ? 3 : 0),
    answer: () => `Hi! I'm Abdullah's AI profile. Ask me about his AI agents, projects like Beats & Cuts and Maze Agent, his skills, or the role he's looking for.`,
  },
  {
    name: "identity",
    test: (t) => (has(t, ["who are you", "are you real", "are you ai", "are you a bot", "digital twin", "are you abdullah", "who is abdullah", "who is this", "introduce"]) ? 4 : 0),
    answer: () => `I'm Abdullah's AI profile, not Abdullah live. ${identity.summary}`,
  },
  {
    name: "react",
    test: (t) => (has(t, ["react", "frontend", "front end", "front-end", "ui developer", "css", "tailwind", "mern", "firebase", "material ui"]) ? 4 : 0),
    answer: () =>
      `Abdullah is an AI engineer first. He uses React and Next.js as tools to ship his AI products (Beats & Cuts runs on Next.js, Neighbour Alerts on React, Vite and Leaflet), but his focus is LLMs, agents and tool calling.`,
  },
  {
    name: "ai",
    test: (t) => (has(t, ["ai", "llm", "llms", "agent", "agents", "openrouter", "prompt", "prompting", "tool calling", "machine learning", "ml", "gpt", "chatbot", "claude"]) ? 3 : 0),
    answer: () =>
      `Abdullah builds LLM-powered apps and autonomous agents. Maze Agent is a tool-calling agent with an observe, decide, act, evaluate loop and backtracking; Checkervia uses LLM commentary; Beats & Cuts ships a dedicated AI chatbot via OpenRouter. He also completed two Ed Donner courses on Claude Code and agents, and on LLM engineering, RAG and QLoRA.`,
  },
  {
    name: "skills",
    test: (t) => (has(t, ["skill", "skills", "tech", "technologies", "stack", "tools", "languages", "language", "python", "typescript", "javascript", "supabase", "node", "next", "nextjs", "know", "use"]) ? 3 : 0),
    answer: () => `Here's his toolkit: ${skillGroups.map((g) => `${g.label} (${g.items.join(", ")})`).join("; ")}.`,
  },
  {
    name: "projects",
    test: (t) => (has(t, ["project", "projects", "portfolio", "built", "build", "work", "made", "showcase", "built so far", "experience with"]) ? 2 : 0),
    answer: () => projectList(),
  },
  {
    name: "education",
    test: (t) => (has(t, ["education", "degree", "university", "ssuet", "study", "studies", "student", "graduate", "graduation", "college", "bs ", "bachelor", "sir syed"]) ? 4 : 0),
    answer: () => `Abdullah is pursuing a ${identity.degree} at ${identity.school}, from ${identity.period}. He hasn't graduated yet.`,
  },
  {
    name: "experience",
    test: (t) => (has(t, ["experience", "employment", "job history", "worked", "company", "companies", "intern", "internship", "years", "client", "clients", "certification", "certifications", "awards"]) ? 3 : 0),
    answer: () =>
      `His resume doesn't list paid employment, clients or certifications, so I won't claim any. His experience is in the projects he's built and deployed: ${projects.map((p) => p.name).join(", ")}. Email ${identity.email} for anything more.`,
  },
  {
    name: "hiring",
    test: (t) => (has(t, ["hire", "hiring", "available", "availability", "opportunity", "opportunities", "role", "roles", "looking for", "job", "jobs", "open to", "position", "salary", "remote", "relocate"]) ? 4 : 0),
    answer: () => `Abdullah is looking for ${identity.seeking}. ${contactLine()}`,
  },
  {
    name: "contact",
    test: (t) => (has(t, ["contact", "email", "reach", "linkedin", "github", "phone", "talk to", "message", "connect", "social"]) ? 4 : 0),
    answer: () => contactLine(),
  },
  {
    name: "resume",
    test: (t) => (has(t, ["resume", "cv", "curriculum"]) ? 5 : 0),
    answer: () => `You can download his resume from the Contact section of this page (${identity.resume}).`,
  },
  {
    name: "location",
    test: (t) => (has(t, ["where", "location", "based", "live", "city", "country", "pakistan", "karachi", "timezone"]) ? 3 : 0),
    answer: () => `Abdullah is based in ${identity.location}.`,
  },
  {
    name: "learning",
    test: (t) => (has(t, ["learning", "course", "learn", "learning now", "edward", "donner", "upskill", "studying"]) ? 3 : 0),
    answer: () => `He completed ${courses.length} Udemy courses by Ed Donner, a top-rated instructor: ${courses.map((c) => `"${c.title}" (${c.detail})`).join(" and ")}`,
  },
  {
    name: "thanks",
    test: (t) => (has(t, ["thanks", "thank you", "thx", "cool", "great", "nice", "awesome"]) && t.length < 40 ? 3 : 0),
    answer: () => `Glad to help! Anything else about Abdullah's projects, skills or availability?`,
  },
];

function matchProject(t: string): Project | undefined {
  let best: { p: Project; score: number } | undefined;
  for (const p of projects) {
    let score = 0;
    if (t.includes(` ${p.name.toLowerCase()}`)) score += 6;
    for (const k of p.keywords) if (t.includes(` ${k} `) || t.includes(` ${k}s `)) score += 1;
    if (score > 0 && (!best || score > best.score)) best = { p, score };
  }
  return best && best.score >= 1 ? best.p : undefined;
}

/**
 * Deterministic, offline-safe answer built entirely from profile data.
 * Used whenever the LLM call fails for any reason.
 */
export function getFallbackAnswer(messages: ChatTurn[]): string {
  const users = messages.filter((m) => m.role === "user");
  const last = norm(users[users.length - 1]?.content ?? "");
  const prev = norm(users[users.length - 2]?.content ?? "");

  const direct = matchProject(last);
  if (direct) return projectBlurb(direct);

  let best: { intent: Intent; score: number } | undefined;
  for (const intent of intents) {
    const score = intent.test(last);
    if (score > 0 && (!best || score > best.score)) best = { intent, score };
  }
  if (best) return best.intent.answer(last);

  // Follow-ups like "tell me more" / "and that one?" inherit the previous topic.
  if (/ (more|elaborate|details|detail|explain|that|it|why|how) /.test(last) && prev) {
    const prevProject = matchProject(prev);
    if (prevProject) return `${prevProject.points.join(" ")} Stack: ${prevProject.stack.join(", ")}.`;
    for (const intent of intents) if (intent.test(prev) > 0) return intent.answer(prev);
  }

  return `I can't reach my full AI brain right now, but I can still help with questions about Abdullah's projects (${projects.map((p) => p.name).join(", ")}), his AI and agent skills, education, the role he's after, or how to contact him (${identity.email}).`;
}
