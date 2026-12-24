export interface Project {
  slug: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  github: string;
  demo: string;
  featured: boolean;
  number: string;
}

export const projects: Project[] = [
  {
    slug: "greatnotes",
    name: "GreatNotes",
    category: "FULL STACK / AI",
    description:
      "An AI-powered note-taking application with rich content blocks, media support and intelligent summarization.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Gemini"],
    github: "https://github.com/PiyushB752/GreatNotes",
    demo: "https://great-notes-steel.vercel.app/",
    featured: true,
    number: "01",
  },
  {
    slug: "campusly",
    name: "Campusly",
    category: "FULL STACK / PRODUCTIVITY",
    description:
      "A student productivity platform for organizing attendance, assignments, tasks, events and announcements.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Groq"],
    github: "https://github.com/PiyushB752/Campusly",
    demo: "https://campusly-peach.vercel.app/",
    featured: true,
    number: "02",
  },
  {
    slug: "life-exe",
    name: "Life.exe",
    category: "GENERATIVE AI / SIMULATION",
    description:
      "An LLM-powered life simulation exploring how AI-generated events, memories and decisions shape a virtual life.",
    stack: ["React", "Node.js", "MongoDB", "Groq", "Gemini"],
    github: "https://github.com/PiyushB752/life_exe",
    demo: "https://life-exe-rose.vercel.app/",
    featured: true,
    number: "03",
  },
  {
    slug: "unstuck-ai",
    name: "Unstuck AI",
    category: "GENERATIVE AI / PRODUCTIVITY",
    description:
      "Transforms overwhelming thoughts into practical next steps using AI-generated suggestions and blocker analysis.",
    stack: ["Next.js", "TypeScript", "Groq", "MongoDB", "Zod"],
    github: "https://github.com/PiyushB752/unstuck-ai",
    demo: "https://unstuck-ai-theta.vercel.app/",
    featured: true,
    number: "04",
  },
  {
    slug: "paperly",
    name: "Paperly",
    category: "FRONTEND / DOCUMENT EDITOR",
    description:
      "A document editor focused on rich text editing, dynamic page measurement, pagination previews and PDF printing.",
    stack: ["React", "Vite", "Tiptap", "CSS"],
    github: "https://github.com/PiyushB752/Paperly_Application",
    demo: "https://paperly-application.vercel.app/",
    featured: false,
    number: "05",
  },
];