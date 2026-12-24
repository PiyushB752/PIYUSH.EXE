export interface ProjectDetails {
  overview: string;
  problem: string;
  solution: string;
  engineering: string[];
  learnings: string[];
}

export const projectDetails: Record<string, ProjectDetails> = {
  greatnotes: {
    overview:
      "GreatNotes is an AI-powered note-taking application designed to bring different kinds of notes and content into one organized workspace.",
    problem:
      "Traditional note-taking workflows can become fragmented when text, media, voice notes and external resources live in separate places.",
    solution:
      "Built a full-stack note-taking experience with rich content blocks, media support and AI-powered summarization.",
    engineering: [
      "Designed a React frontend connected to a Node.js and Express backend.",
      "Implemented authentication using JWT.",
      "Used MongoDB to persist notes and their content.",
      "Integrated Cloudinary for media storage.",
      "Connected the Gemini API for intelligent note summarization.",
      "Explored support for voice notes, image notes and embedded YouTube content.",
    ],
    learnings: [
      "Structuring flexible note content for persistence.",
      "Integrating external media storage into a full-stack application.",
      "Connecting LLM capabilities to an existing product workflow.",
    ],
  },

  campusly: {
    overview:
      "Campusly is a student productivity platform that brings academic organization and campus information into one application.",
    problem:
      "Students often need to track attendance, assignments, tasks, events and announcements across disconnected tools.",
    solution:
      "Developed a platform that brings these academic and productivity workflows together, with AI integration.",
    engineering: [
      "Built a separate frontend and backend application structure.",
      "Developed REST APIs using Node.js and Express.",
      "Used MongoDB for application data.",
      "Integrated Groq-powered AI functionality.",
      "Organized student workflows around attendance, assignments, tasks, events and announcements.",
    ],
    learnings: [
      "Organizing multiple product features in a full-stack application.",
      "Connecting frontend workflows to backend APIs.",
      "Managing data across different student productivity features.",
    ],
  },

  "life-exe": {
    overview:
      "Life.exe is an LLM-powered life simulation where generated events, memories and decisions shape a virtual character's journey.",
    problem:
      "A long-running AI simulation needs more than isolated prompts: it needs continuity, structured decisions and a way to retrieve relevant past experiences.",
    solution:
      "Built a simulation that combines language-model-generated events with persistent memory and retrieval-oriented context.",
    engineering: [
      "Integrated Groq and Gemini into the AI workflow.",
      "Used MongoDB to persist simulation data and memories.",
      "Explored MongoDB Atlas Vector Search for memory retrieval.",
      "Used retrieval-augmented generation to bring relevant memories into context.",
      "Added structured JSON validation and fallback handling for model responses.",
      "Designed an AI Autopilot workflow for bounded decision-making.",
    ],
    learnings: [
      "Managing context across a continuing LLM-driven experience.",
      "Combining persistent storage with vector-based retrieval.",
      "Handling structured model outputs and failure cases.",
    ],
  },

  "unstuck-ai": {
    overview:
      "Unstuck AI helps turn overwhelming thoughts into smaller, actionable next steps using AI-generated suggestions.",
    problem:
      "When a task feels unclear or overwhelming, it can be difficult to identify the actual blocker and decide what to do next.",
    solution:
      "Built an AI-assisted productivity tool that analyzes blockers and suggests practical alternative actions.",
    engineering: [
      "Built the application with Next.js and TypeScript.",
      "Integrated Groq for AI-generated suggestions.",
      "Used Zod to validate structured data.",
      "Used MongoDB to persist sessions and action history.",
      "Designed workflows for blocker analysis and alternative action generation.",
    ],
    learnings: [
      "Validating data at application boundaries.",
      "Integrating LLM responses into a typed application.",
      "Designing AI features around a focused user problem.",
    ],
  },

  paperly: {
    overview:
      "Paperly is a browser-based document editor focused on rich-text editing and predictable page layout.",
    problem:
      "A document can look different in an editor and in its printed or exported form, especially when content flows across pages.",
    solution:
      "Built a document editing experience with pagination previews, dynamic page measurement and PDF printing.",
    engineering: [
      "Used React and Vite for the application.",
      "Integrated Tiptap for rich-text editing.",
      "Implemented DOM-based layout measurement for page calculations.",
      "Developed pagination previews for document content.",
      "Worked on print styling and PDF output fidelity.",
    ],
    learnings: [
      "Working with browser layout and DOM measurements.",
      "Handling content that flows across page boundaries.",
      "Bridging the gap between on-screen editing and printed output.",
    ],
  },
};