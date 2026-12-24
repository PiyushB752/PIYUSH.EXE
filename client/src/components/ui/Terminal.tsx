"use client";

import { useState, type FormEvent } from "react";
import Window from "./Window";
import { unlockAchievement } from "./EasterEgg";

const commands: Record<string, string> = {
  help: "Available commands: help, whoami, about, skills, projects, contact, focus, status, coffee, matrix, sudo hire-piyush, clear",

  whoami:
    "Piyush Bachani — Software Engineering student at RV University.",

  about:
    "I build backend systems, full-stack applications and LLM-powered tools.",

  skills:
    "Backend: Node.js, Express | Databases: MongoDB, PostgreSQL | AI: Gemini, Groq | Testing: Selenium",

  projects:
    "Featured projects: GreatNotes, Campusly, Life.exe, Unstuck AI. Explore the Projects section below.",

  contact:
    "Email: bachanipiyush211@gmail.com | GitHub: github.com/PiyushB752",

  focus: "Backend Engineering + Generative AI",

  status: "Open to opportunities. Currently building and learning.",

  coffee:
    "☕ Coffee.exe initialized. Productivity increased by approximately 0.0001%.",

  matrix:
    "Wake up, developer...\nThe bug you are chasing is probably in your own code.\nFollow the white rabbit. 🐇",
};

interface TerminalEntry {
  command: string;
  output: string;
}

export default function Terminal() {
  const [input, setInput] = useState("");

  const [history, setHistory] = useState<TerminalEntry[]>([
    { command: "whoami", output: commands.whoami },
    { command: "focus", output: commands.focus },
    { command: "status", output: commands.status },
  ]);

  function handleCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const command = input.trim().toLowerCase();

    if (!command) return;

    if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    let output =
      commands[command] ??
      `Command not found: ${command}. Type "help" for commands.`;

    if (command === "sudo hire-piyush") {
      output =
        "Authenticating...\nChecking developer credentials...\nSkills: LOADED\nProjects: DEPLOYED\nCoffee dependency: DETECTED\n\nACCESS GRANTED.\nHiring recommendation: STRONGLY SUGGESTED.";

      unlockAchievement({
        title: "Recruiter mode activated.",
        message:
          "You just ran the most important command in this terminal. The hiring manager has entered the chat.",
        code: "SUDO // AUTHORIZATION_GRANTED",
      });
    }

    if (command === "matrix") {
      unlockAchievement({
        title: "Welcome to the Matrix.",
        message:
          "You took the red pill. There is no turning back from debugging now.",
        code: "MATRIX // REALITY_BYPASS",
      });
    }

    if (command === "coffee") {
      unlockAchievement({
        title: "Coffee protocol activated.",
        message:
          "The developer has been refueled. Bugs should be concerned.",
        code: "COFFEE.EXE // RUNNING",
      });
    }

    setHistory((previous) => [
      ...previous.slice(-19),
      { command, output },
    ]);

    setInput("");
  }

  return (
    <Window title="piyush@developer: ~" className="font-mono">
      <div className="space-y-5 text-xs sm:text-sm">
        <div
          className="max-h-64 space-y-4 overflow-y-auto pr-1"
          aria-live="polite"
          aria-label="Terminal output"
        >
          {history.map((entry, index) => (
            <div key={`${entry.command}-${index}`}>
              <p className="break-all text-[#06EFB1]">
                <span className="text-[#FFB870]">$</span>{" "}
                {entry.command}
              </p>

              <p className="mt-1 whitespace-pre-wrap break-words leading-6 text-[#A6A8B2]">
                {entry.output}
              </p>
            </div>
          ))}

          {history.length === 0 && (
            <p className="font-mono text-xs text-[#686D79]">
              Terminal cleared. Type help to get started.
            </p>
          )}
        </div>

        <form
          onSubmit={handleCommand}
          className="flex min-w-0 items-center gap-2 border-t border-[#343741] pt-4"
        >
          <label
            htmlFor="terminal-input"
            className="shrink-0 font-bold text-[#06EFB1]"
          >
            $
          </label>

          <input
            id="terminal-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="type help..."
            autoComplete="off"
            spellCheck={false}
            aria-label="Enter terminal command"
            className="min-w-0 flex-1 bg-transparent text-[#F5F1E9] outline-none placeholder:text-[#686D79]"
          />

          <button
            type="submit"
            className="shrink-0 rounded-md px-2 py-1 font-mono text-[10px] font-bold tracking-wider text-[#FFB870] transition-colors hover:bg-[#FFB870]/10 hover:text-[#F5F1E9] sm:text-xs"
          >
            RUN ↵
          </button>
        </form>

        <div className="flex items-center justify-between border-t border-[#343741] pt-3 text-[9px] tracking-wider text-[#686D79]">
          <span>INTERACTIVE SHELL</span>
          <span className="text-[#06EFB1]">● ONLINE</span>
        </div>
      </div>
    </Window>
  );
}