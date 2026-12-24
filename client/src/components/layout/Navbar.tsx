"use client";

import { Menu, X, Code2, Command } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { unlockAchievement } from "@/components/ui/EasterEgg";

const links = [
  { label: "About", href: "#about", number: "01" },
  { label: "Projects", href: "#projects", number: "02" },
  { label: "Skills", href: "#skills", number: "03" },
  { label: "Contact", href: "#contact", number: "04" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const logoClicks = useRef(0);
  const logoClickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (logoClickTimer.current) {
        clearTimeout(logoClickTimer.current);
      }
    };
  }, []);

  function handleLogoClick() {
    logoClicks.current += 1;

    if (logoClickTimer.current) {
      clearTimeout(logoClickTimer.current);
    }

    logoClickTimer.current = setTimeout(() => {
      logoClicks.current = 0;
    }, 1800);

    if (logoClicks.current >= 5) {
      logoClicks.current = 0;

      unlockAchievement({
        title: "You found the hidden entrance.",
        message:
          "Five clicks on the logo? Someone has been exploring. Welcome to the inner circle.",
        code: "LOGO.EXE // SECRET_FOUND",
      });
    }
  }

  function openCommandPalette() {
    const isMac = navigator.platform.toLowerCase().includes("mac");

    window.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "k",
        ctrlKey: !isMac,
        metaKey: isMac,
      })
    );
  }

  return (
    <header className="relative z-40 border-b border-[#343741]">
      <nav
        className="flex items-center justify-between py-5"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={handleLogoClick}
          className="group font-mono text-lg font-bold tracking-tight sm:text-xl"
          aria-label="PIYUSH.EXE - Home"
          title="PIYUSH.EXE"
        >
          <span className="text-[#F5F1E9]">PIYUSH</span>
          <span className="text-[#EB1E4E]">.EXE</span>
          <span className="ml-1 inline-block h-2 w-2 rounded-full bg-[#06EFB1] transition-transform group-hover:scale-125" />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex lg:gap-9">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group flex items-center gap-1.5 text-sm text-[#A6A8B2] transition-colors hover:text-[#F5F1E9]"
            >
              <span className="font-mono text-[10px] text-[#FFB870] opacity-0 transition-opacity group-hover:opacity-100">
                {link.number}
              </span>
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={openCommandPalette}
            className="hidden items-center gap-2 rounded-lg border border-[#343741] bg-[#1B1E26] px-3 py-2 font-mono text-xs text-[#A6A8B2] transition-colors hover:border-[#26547C] hover:text-[#F5F1E9] lg:flex"
            aria-label="Open command palette"
          >
            <Command size={13} />
            <span>Search</span>
            <kbd className="rounded border border-[#343741] bg-[#242834] px-1.5 py-0.5 text-[10px]">
              K
            </kbd>
          </button>

          <a
            href="https://github.com/PiyushB752"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-[#343741] px-4 py-2 text-sm text-[#F5F1E9] transition-all hover:border-[#06EFB1] hover:text-[#06EFB1]"
          >
            <Code2 size={15} />
            GitHub
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen((previous) => !previous)}
          className="rounded-lg border border-[#343741] bg-[#1B1E26] p-2 text-[#F5F1E9] transition-colors hover:border-[#EB1E4E] md:hidden"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#343741] py-5 md:hidden"
        >
          <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-[#06EFB1]">
            // NAVIGATION
          </p>

          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-4 rounded-lg px-3 py-3 text-sm text-[#A6A8B2] transition-colors hover:bg-[#1B1E26] hover:text-[#F5F1E9]"
              >
                <span className="font-mono text-xs text-[#FFB870]">
                  {link.number}
                </span>
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#343741] pt-5">
            <button
              onClick={() => {
                setMenuOpen(false);
                openCommandPalette();
              }}
              className="flex items-center gap-2 rounded-lg border border-[#343741] px-4 py-2.5 text-sm text-[#A6A8B2] transition-colors hover:border-[#26547C] hover:text-[#F5F1E9]"
            >
              <Command size={15} />
              Command Palette
            </button>

            <a
              href="https://github.com/PiyushB752"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-[#343741] px-4 py-2.5 text-sm text-[#A6A8B2] transition-colors hover:border-[#06EFB1] hover:text-[#06EFB1]"
            >
              <Code2 size={15} />
              GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
}