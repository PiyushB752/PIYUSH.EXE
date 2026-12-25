
import {
  Server,
  Database,
  Braces,
  BrainCircuit,
  TestTube2,
  PanelsTopLeft,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    icon: Server,
    title: "Backend & APIs",
    description: "Building server-side applications, APIs and services.",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "JWT Authentication",
      "OAuth",
      "CRUD Operations",
      "API Integration",
    ],
    accent: "#26547C",
  },
  {
    icon: Database,
    title: "Databases",
    description: "Data modeling, querying and database management.",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "SQL",
      "Database Design",
      "SQL Queries",
    ],
    accent: "#06EFB1",
  },
  {
    icon: Braces,
    title: "Programming Languages",
    description: "Languages used for software development and problem solving.",
    skills: [
      "Python",
      "JavaScript",
      "TypeScript",
      "Java",
      "C++",
    ],
    accent: "#FFB60A",
  },
  {
    icon: BrainCircuit,
    title: "Generative AI",
    description: "Integrating language models into practical applications.",
    skills: [
      "Google Gemini API",
      "LLM Integration",
      "Prompt Engineering",
    ],
    accent: "#EB1E4E",
  },
  {
    icon: TestTube2,
    title: "Software Quality",
    description: "Testing application behavior, functionality and reliability.",
    skills: [
      "Selenium",
      "Functional Testing",
      "Test Automation",
      "Load Testing",
      "Performance Testing",
    ],
    accent: "#FFB870",
  },
  {
    icon: PanelsTopLeft,
    title: "Frontend",
    description: "Building responsive user interfaces and web experiences.",
    skills: [
      "React.js",
      "Vite",
      "HTML5",
      "CSS3",
    ],
    accent: "#26547C",
  },
  {
    icon: Wrench,
    title: "Developer Tools",
    description: "Tools and services used to build and manage applications.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Cloudinary",
    ],
    accent: "#06EFB1",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-[#343741] py-16 sm:py-20 md:py-24"
    >
      {/* Section Heading */}
      <div className="mb-10">
        <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#06EFB1] sm:text-xs">
          03 / TOOLKIT
        </p>

        <h2 className="font-[var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          Tools of the
          <span className="text-[#EB1E4E]"> trade.</span>
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-7 text-[#A6A8B2] sm:text-base">
          Technologies I use to build applications, solve problems and
          explore new possibilities in software engineering.
        </p>
      </div>

      {/* Skill Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <article
              key={group.title}
              className="group rounded-xl border border-[#343741] bg-[#1B1E26] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#26547C]"
            >
              <div className="mb-5 flex items-center justify-between">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-lg border"
                  style={{
                    borderColor: `${group.accent}55`,
                    backgroundColor: `${group.accent}15`,
                  }}
                >
                  <Icon size={21} style={{ color: group.accent }} />
                </div>

                <span className="font-mono text-xs text-[#686D79]">
                  MODULE_{String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="text-base font-semibold text-[#F5F1E9]">
                {group.title}
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#A6A8B2]">
                {group.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[#343741] bg-[#242834] px-2.5 py-1.5 font-mono text-[10px] text-[#C5C8D0] transition-colors hover:border-[#26547C] hover:text-[#F5F1E9]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-8 font-mono text-[10px] text-[#686D79] sm:text-xs">
        {"//"} SKILL TREE: ALWAYS EXPANDING...
      </p>
    </section>
  );
}