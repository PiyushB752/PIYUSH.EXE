"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { Command, Search, X, ArrowUpRight } from "lucide-react";
import { unlockAchievement } from "./EasterEgg";

type PaletteAction = {
  label: string;
  detail: string;
  number: string;
  href?: string;
  secret?: {
    title: string;
    message: string;
    code: string;
  };
};

const actions: PaletteAction[] = [
  {
    label: "Go to Home",
    detail: "Introduction",
    href: "#home",
    number: "00",
  },
  {
    label: "Go to About",
    detail: "Who am I?",
    href: "#about",
    number: "01",
  },
  {
    label: "Go to Projects",
    detail: "Selected work",
    href: "#projects",
    number: "02",
  },
  {
    label: "Go to Skills",
    detail: "Technical toolkit",
    href: "#skills",
    number: "03",
  },
  {
    label: "Go to Contact",
    detail: "Get in touch",
    href: "#contact",
    number: "04",
  },
];

const secretActions: PaletteAction[] = [
  {
    label: "Coffee protocol",
    detail: "A developer's fuel",
    number: "??",
    secret: {
      title: "Coffee protocol activated.",
      message:
        "The developer has been refueled. Bugs should be concerned.",
      code: "COFFEE.EXE // RUNNING",
    },
  },
  {
    label: "Enter the Matrix",
    detail: "Follow the white rabbit",
    number: "??",
    secret: {
      title: "Welcome to the Matrix.",
      message:
        "You found the hidden route. Reality is just another debugging session.",
      code: "MATRIX // REALITY_BYPASS",
    },
  },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const visibleActions = normalizedQuery
    ? [
        ...actions,
        ...secretActions.filter((action) =>
          `${action.label} ${action.detail}`.toLowerCase().includes(normalizedQuery)
        ),
      ]
    : actions;

  const filteredActions = visibleActions.filter((action) =>
    `${action.label} ${action.detail} ${action.number}`
      .toLowerCase()
      .includes(normalizedQuery)
  );

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setOpen((previous) => !previous);
      }

      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);

      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [open]);

  useEffect(() => {
    setSelected((previous) =>
      Math.min(previous, Math.max(filteredActions.length - 1, 0))
    );
  }, [filteredActions.length]);

  function executeAction(action: PaletteAction) {
    setOpen(false);

    if (action.secret) {
      unlockAchievement(action.secret);
      return;
    }

    if (action.href) {
      window.location.hash = action.href.slice(1);
    }
  }

  function handleInputKeyDown(
    event: ReactKeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (filteredActions.length === 0) return;

      setSelected((previous) =>
        Math.min(previous + 1, filteredActions.length - 1)
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (filteredActions.length === 0) return;

      setSelected((previous) => Math.max(previous - 1, 0));
    }

    if (event.key === "Enter" && filteredActions[selected]) {
      event.preventDefault();
      executeAction(filteredActions[selected]);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-[#08090c]/80 px-4 pt-[15vh] backdrop-blur-sm sm:pt-[18vh]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          setOpen(false);
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[#343741] bg-[#1B1E26] shadow-[0_24px_80px_rgba(0,0,0,0.5)]"
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 border-b border-[#343741] px-4">
          <Search size={18} className="shrink-0 text-[#06EFB1]" />

          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Where do you want to go?"
            aria-label="Search navigation commands"
            className="h-14 min-w-0 flex-1 bg-transparent text-sm text-[#F5F1E9] outline-none placeholder:text-[#686D79]"
          />

          <button
            onClick={() => setOpen(false)}
            aria-label="Close command palette"
            className="rounded-md p-1.5 text-[#A6A8B2] transition-colors hover:bg-[#242834] hover:text-[#EB1E4E]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Results */}
        <div className="p-2 sm:p-3">
          <p className="px-3 py-3 font-mono text-[10px] tracking-[0.2em] text-[#06EFB1]">
            {normalizedQuery ? "SEARCH / RESULTS" : "NAVIGATION / COMMANDS"}
          </p>

          {filteredActions.length > 0 ? (
            <div className="space-y-1">
              {filteredActions.map((action, index) => (
                <button
                  key={action.href ?? action.label}
                  onClick={() => executeAction(action)}
                  onMouseEnter={() => setSelected(index)}
                  aria-current={selected === index ? "true" : undefined}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-3 text-left transition-colors ${
                    selected === index
                      ? "bg-[#26547C]/25 text-[#F5F1E9]"
                      : "text-[#A6A8B2] hover:bg-[#242834]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className={`font-mono text-[10px] ${
                        selected === index
                          ? "text-[#FFB60A]"
                          : "text-[#686D79]"
                      }`}
                    >
                      {action.number}
                    </span>

                    <Command
                      size={15}
                      className={
                        selected === index
                          ? "shrink-0 text-[#06EFB1]"
                          : "shrink-0 text-[#686D79]"
                      }
                    />

                    <span className="truncate text-sm font-medium">
                      {action.label}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="hidden text-xs text-[#686D79] sm:inline">
                      {action.detail}
                    </span>

                    <ArrowUpRight
                      size={14}
                      className={
                        selected === index
                          ? "text-[#06EFB1]"
                          : "text-[#686D79]"
                      }
                    />
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="px-3 py-10 text-center">
              <p className="font-mono text-xs text-[#FFB870]">
                ERROR: NO_MATCH_FOUND
              </p>

              <p className="mt-2 text-sm text-[#A6A8B2]">
                No matching commands. Try another search.
              </p>
            </div>
          )}
        </div>

        {/* Keyboard Shortcuts */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#343741] bg-[#242834]/60 px-4 py-3 font-mono text-[9px] tracking-wider text-[#686D79] sm:text-[10px]">
          <span>
            <kbd className="text-[#FFB870]">↑↓</kbd> NAVIGATE
          </span>

          <span>
            <kbd className="text-[#FFB870]">↵</kbd> SELECT
          </span>

          <span>
            <kbd className="text-[#FFB870]">ESC</kbd> CLOSE
          </span>

          <span className="ml-auto text-[#06EFB1]">
            {normalizedQuery ? "SECRET HUNT?" : "PIYUSH.EXE"}
          </span>
        </div>
      </div>
    </div>
  );
}