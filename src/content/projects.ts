import { VERSION } from "@/app/brim/downloads";

export type ProjectAction = { label: string; href: string; external?: boolean };
export type Project = {
  title: string;
  description: string;
  tech: string[];
  pill?: string;
  /** Screenshot for the card. Only the four featured projects have one. */
  shot?: string;
  featured?: boolean;
  actions: ProjectAction[];
};

export const PROJECTS: Project[] = [
  {
    title: "Brim",
    featured: true,
    pill: `Shipped · ${VERSION}`,
    shot: "/brim/app.png",
    description:
      "A Mac app that turns a folder of stems into a ready session in your DAW.",
    tech: ["SwiftUI", "Python", "Ableton", "Logic Pro", "FL Studio", "Pro Tools"],
    actions: [
      { label: "Open Brim", href: "/brim" },
      { label: "Download ↓", href: "/brim#download" },
    ],
  },
  {
    title: "Changes HQ",
    featured: true,
    pill: "In daily use",
    shot: "/blog/agents-show-me/changes-hq.jpg",
    description:
      "One page that shows every change my agents made, with the proof for each.",
    tech: ["Local-first", "JSON schema", "Excalidraw"],
    actions: [{ label: "Read write-up", href: "/posts/my-agents-say-done" }],
  },
  {
    title: "Agent Estate",
    featured: true,
    pill: "In daily use",
    shot: "/blog/harness-overview-light.png",
    description:
      "A dashboard for my agent setup: what the agents remember, which skills they have and what they can reach.",
    tech: ["Memory graph", "Evals", "Hooks"],
    actions: [
      { label: "Read write-up", href: "/posts/harness-observatory" },
      { label: "The reach map", href: "/posts/what-my-ai-agents-could-reach" },
    ],
  },
  {
    title: "Usage tracker",
    featured: true,
    pill: "In daily use",
    shot: "/blog/allowance-hud.png",
    description:
      "One panel that shows how much of each AI coding tool's limit I have used.",
    tech: ["Python", "Desktop HUD"],
    actions: [{ label: "Read write-up", href: "/posts/tracking-my-agents-usage-limits" }],
  },
  {
    title: "Screen Studio MCP",
    pill: "Open source",
    description:
      "Record and edit Screen Studio videos from Claude Code, Codex or any MCP client.",
    tech: ["TypeScript", "MCP", "npm"],
    actions: [{ label: "GitHub", href: "https://github.com/Dandiggas/screenstudio-mcp", external: true }],
  },
  {
    title: "CodeMap Studio",
    pill: "Open source",
    description:
      "Map how code, infrastructure and build jobs connect across Rust, Python, TypeScript and Go.",
    tech: ["Python", "Rust", "CI"],
    actions: [{ label: "GitHub", href: "https://github.com/Dandiggas/codemap", external: true }],
  },
  {
    title: "three-tests",
    pill: "Open source",
    description:
      "A Claude Code skill that makes agents prove code changes with end-to-end, property or parity tests.",
    tech: ["Agent skill", "Testing"],
    actions: [{ label: "GitHub", href: "https://github.com/Dandiggas/three-tests", external: true }],
  },
  {
    title: "Nord Stage 3 MCP",
    pill: "Open source",
    description:
      "Control a Nord Stage 3 keyboard over USB from an AI agent for gig prep and backup restore.",
    tech: ["Python", "USB", "MCP"],
    actions: [{ label: "GitHub", href: "https://github.com/Dandiggas/nord-stage3-mcp", external: true }],
  },
  {
    title: "Recruiter Due Diligence",
    pill: "Open source",
    description:
      "Check if a recruiter is real and read take-home code inside a locked Docker container.",
    tech: ["Agent skill", "Docker", "Security"],
    actions: [{ label: "GitHub", href: "https://github.com/Dandiggas/recruiter-due-diligence", external: true }],
  },
  {
    title: "ShadowScout",
    description:
      "An agent that checks a new AI tool against company policy before anyone adopts it.",
    tech: ["Python", "Streamlit", "Tavily", "Gemini", "ClickHouse"],
    actions: [
      { label: "Read write-up", href: "/posts/shadowscout-compliance-approval-agent" },
      { label: "Watch demo", href: "https://www.loom.com/share/50c79eb38158418e94ad1d94564655e4", external: true },
      { label: "GitHub", href: "https://github.com/Dandiggas/shadow-ai-scout", external: true },
    ],
  },
  {
    title: "Recruiter Risk Triage",
    description:
      "A dashboard that checks whether a recruiter message is real and safe to answer.",
    tech: ["Python", "Agent Graph", "DNS/RDAP", "Companies House", "Local UI"],
    actions: [
      { label: "Read write-up", href: "/posts/recruiter-risk-triage" },
      { label: "GitHub", href: "https://github.com/Dandiggas/recruiter-risk-triage-v1", external: true },
    ],
  },
  {
    title: "Keyboard Manual Assistant",
    description:
      "Ask a question about a keyboard and get the answer from its manual.",
    tech: ["FastAPI", "Qdrant", "LocalAI", "Langfuse"],
    actions: [
      { label: "Project page", href: "/tech/keyboard-manual-assistant" },
      { label: "Read write-up", href: "/posts/building-keyboard-manual-rag" },
      { label: "GitHub", href: "https://github.com/Dandiggas/keyboard-manual-assistant", external: true },
    ],
  },
  {
    title: "The Shed",
    description:
      "A practice app for musicians: timer, metronome, tuner and sheet music.",
    tech: ["Django", "Next.js", "PostgreSQL", "Railway"],
    actions: [{ label: "GitHub", href: "https://github.com/Dandiggas/MusiciansPracticeApp", external: true }],
  },
  {
    title: "AI Studio Agent",
    pill: "In progress",
    description:
      "Send a message from your phone and come back to an Ableton project with the stems loaded.",
    tech: ["Python", "MCP", "Gmail API", "Ableton"],
    actions: [{ label: "Ableton MCP repo", href: "https://github.com/Dandiggas/ableton-mcp", external: true }],
  },
  {
    title: "Threat Intel Daily Brief",
    pill: "In progress",
    description:
      "A morning email of security threat news from sources I trust.",
    tech: ["Python", "LLM", "RSS", "SMTP"],
    actions: [],
  },
];
