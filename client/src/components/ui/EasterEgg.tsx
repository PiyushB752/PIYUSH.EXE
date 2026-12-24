"use client";

import { useEffect, useRef, useState } from "react";
import {
  X,
  Trophy,
  Terminal,
  Coffee,
  Code2,
  ShieldCheck,
} from "lucide-react";

const sequence = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export type Achievement = {
  title: string;
  message: string;
  code: string;
};

const icons = {
  konami: Trophy,
  logo: Code2,
  terminal: Terminal,
  coffee: Coffee,
  developer: ShieldCheck,
};

type AchievementType = keyof typeof icons;

function getAchievementType(code: string): AchievementType {
  const normalized = code.toLowerCase();

  if (normalized.includes("coffee")) return "coffee";
  if (normalized.includes("konami")) return "konami";
  if (normalized.includes("logo")) return "logo";
  if (normalized.includes("terminal") || normalized.includes("console"))
    return "terminal";

  return "developer";
}

export function unlockAchievement(achievement: Achievement) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent<Achievement>("portfolio:achievement", {
      detail: achievement,
    })
  );
}

export default function EasterEgg() {
  const [achievement, setAchievement] = useState<Achievement | null>(null);
  const [progress, setProgress] = useState(0);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function showAchievement(event: Event) {
      const customEvent = event as CustomEvent<Achievement>;
      const detail = customEvent.detail;

      if (!detail?.title || !detail?.message || !detail?.code) return;

      setAchievement(detail);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setAchievement(null);
        timeoutRef.current = null;
      }, 6500);
    }

    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;

      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      // Developer console shortcut: Ctrl + Shift + P
      if (
        !isTyping &&
        event.ctrlKey &&
        event.shiftKey &&
        event.key.toLowerCase() === "p"
      ) {
        event.preventDefault();

        unlockAchievement({
          title: "Developer console unlocked.",
          message:
            "You found the developer shortcut. Curiosity is a pretty useful engineering skill.",
          code: "DEV_CONSOLE // SECRET_FOUND",
        });

        return;
      }

      // Don't trigger the Konami Code while someone is typing.
      if (isTyping || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      const key =
        event.key.length === 1 ? event.key.toLowerCase() : event.key;

      setProgress((current) => {
        const next =
          key === sequence[current]
            ? current + 1
            : key === sequence[0]
              ? 1
              : 0;

        if (next === sequence.length) {
          unlockAchievement({
            title: "You found the side quest.",
            message:
              "10/10 curiosity. 0/10 documentation. That's developer energy.",
            code: "KONAMI_CODE // SECRET_FOUND",
          });

          return 0;
        }

        return next;
      });
    }

    window.addEventListener("portfolio:achievement", showAchievement);
    window.addEventListener("keydown", handleKeyDown);

    // Developer console Easter egg.
    console.log(
      "%cPIYUSH.EXE",
      "color:#EB1E4E;font-size:24px;font-weight:bold;"
    );

    console.log(
      "%cHey, curious developer. You're looking under the hood.",
      "color:#06EFB1;font-size:13px;"
    );

    console.log(
      "%cTry the Konami Code, inspect the terminal, or press Ctrl + Shift + P.",
      "color:#FFB870;font-size:12px;"
    );

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      window.removeEventListener(
        "portfolio:achievement",
        showAchievement
      );

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (!achievement) return null;

  const Icon = icons[getAchievementType(achievement.code)] ?? Trophy;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[120] w-[min(360px,calc(100%-40px))] animate-in slide-in-from-bottom-3 rounded-xl border border-[#FFB60A]/40 bg-[#1B1E26] p-5 shadow-2xl shadow-black/30 duration-300"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-[#FFB60A]">
          <Icon size={18} />

          <span className="font-mono text-[10px] uppercase tracking-widest">
            Achievement unlocked
          </span>
        </div>

        <button
          onClick={() => {
            setAchievement(null);

            if (timeoutRef.current) {
              clearTimeout(timeoutRef.current);
              timeoutRef.current = null;
            }
          }}
          aria-label="Close achievement"
          className="text-[#A6A8B2] transition-colors hover:text-[#F5F1E9]"
        >
          <X size={17} />
        </button>
      </div>

      <h3 className="mt-4 text-lg font-semibold text-[#F5F1E9]">
        {achievement.title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-[#A6A8B2]">
        {achievement.message}
      </p>

      <p className="mt-4 font-mono text-[10px] tracking-widest text-[#06EFB1]">
        {achievement.code}
      </p>
    </div>
  );
}