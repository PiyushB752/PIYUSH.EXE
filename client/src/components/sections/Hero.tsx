"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { motion } from "motion/react";
import Terminal from "@/components/ui/Terminal";

const roles = [
  "Software Engineer",
  "Backend Engineer",
  "AI Application Developer",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    let delay = deleting ? 35 : 75;

    if (!deleting && displayedRole === currentRole) {
      delay = 1800;
    }

    if (deleting && displayedRole === "") {
      delay = 350;
    }

    const timeout = window.setTimeout(() => {
      if (!deleting && displayedRole === currentRole) {
        setDeleting(true);
        return;
      }

      if (deleting && displayedRole === "") {
        setDeleting(false);
        setRoleIndex((previous) => (previous + 1) % roles.length);
        return;
      }

      const nextLength = displayedRole.length + (deleting ? -1 : 1);

      setDisplayedRole(currentRole.slice(0, nextLength));
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [displayedRole, deleting, roleIndex]);

  return (
    <section
      id="home"
      className="grid items-center gap-12 py-16 sm:gap-14 sm:py-20 md:grid-cols-[1.15fr_0.85fr] md:py-28"
    >
      {/* Left: Introduction */}
      <motion.div
        className="min-w-0"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* System Status */}
        <motion.div
          variants={itemVariants}
          className="mb-7 flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-[#06EFB1] sm:text-xs"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#06EFB1] opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#06EFB1]" />
          </span>

          SYSTEM INITIALIZED

          <span className="text-[#343741]">/</span>

          <span className="text-[#A6A8B2]">
            VERSION 1.0.0
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="font-[var(--font-heading)] text-[clamp(2.8rem,8vw,5.8rem)] font-bold leading-[0.98] tracking-[-0.065em]"
        >
          HELLO,
          <br />
          WORLD.
          <br />

          <span className="text-[#EB1E4E]">
            I&apos;M PIYUSH.
          </span>
        </motion.h1>

        {/* Animated Role */}
        <motion.div
          variants={itemVariants}
          className="mt-7 flex min-h-7 flex-wrap items-center gap-x-3 gap-y-2"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFB60A]" />

          <p
            className="text-sm font-semibold text-[#F5F1E9] sm:text-base"
            aria-label={roles[roleIndex]}
          >
            <span aria-hidden="true">
              {displayedRole || roles[0]}
              <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-[#06EFB1]" />
            </span>
          </p>

          <span className="text-[#343741]">/</span>

          <p className="text-sm font-semibold text-[#A6A8B2] sm:text-base">
            Backend Engineering & AI
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.p
          variants={itemVariants}
          className="mt-5 max-w-lg text-sm leading-7 text-[#A6A8B2] sm:text-base sm:leading-8"
        >
          I build backend-driven applications, design RESTful APIs,
          work with databases, and integrate AI into practical
          software solutions. Currently exploring better ways to
          make software useful, reliable, and occasionally bug-free.
        </motion.p>

        {/* Actions */}
        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-wrap gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#EB1E4E] px-5 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-1 hover:bg-[#d51a45] active:scale-[0.97]"
          >
            Explore Projects

            <ArrowDown
              size={16}
              className="transition-transform group-hover:translate-y-1"
            />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#343741] bg-[#1B1E26] px-5 py-3 text-sm font-semibold text-[#F5F1E9] transition-all duration-200 hover:-translate-y-1 hover:border-[#26547C] active:scale-[0.97]"
          >
            Contact Me
            <ArrowUpRight size={16} />
          </a>

          <a
            href="/Piyush_Bachani_Resume.pdf"
            download="Piyush_Bachani_Resume.pdf"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#343741] px-5 py-3 text-sm font-semibold text-[#A6A8B2] transition-all duration-200 hover:-translate-y-1 hover:border-[#FFB870] hover:text-[#FFB870] active:scale-[0.97]"
          >
            Resume
            <Download size={15} />
          </a>
        </motion.div>

        {/* Availability */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <div className="flex items-center gap-2 rounded-full border border-[#06EFB1]/20 bg-[#06EFB1]/5 px-3 py-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#06EFB1]" />

            <span className="font-mono text-[10px] tracking-wider text-[#06EFB1]">
              OPEN TO OPPORTUNITIES
            </span>
          </div>

          <span className="font-mono text-[10px] text-[#686D79]">
            currently building things that work*
          </span>
        </motion.div>
      </motion.div>

      {/* Right: Terminal and Meme */}
      <motion.div
        className="min-w-0"
        initial={{ opacity: 0, x: 35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Terminal />

        <p className="mt-4 text-right font-mono text-[10px] tracking-wide text-[#686D79] sm:text-xs">
          {"//"} a glimpse inside my developer brain_
        </p>

        {/* Developer Meme */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.8,
          }}
          className="mt-8 overflow-hidden rounded-xl border border-[#343741] bg-[#1B1E26]"
        >
          <div className="flex items-center justify-between border-b border-[#343741] bg-[#242834] px-4 py-3">
            <span className="font-mono text-[10px] tracking-wider text-[#FFB870]">
              DEVELOPER.EXE / DAILY LIFE
            </span>

            <span className="font-mono text-[10px] text-[#686D79]">
              MEME_001
            </span>
          </div>

          <div className="grid grid-cols-2 divide-x divide-[#343741]">
            <div className="p-4">
              <p className="font-mono text-[9px] tracking-widest text-[#686D79]">
                EXPECTATION
              </p>

              <p className="mt-3 text-sm font-semibold text-[#F5F1E9]">
                Just a quick bug fix.
              </p>

              <p className="mt-2 text-xs text-[#06EFB1]">
                5 minutes. Easy.
              </p>
            </div>

            <div className="bg-[#EB1E4E]/5 p-4">
              <p className="font-mono text-[9px] tracking-widest text-[#EB1E4E]">
                REALITY
              </p>

              <p className="mt-3 text-sm font-semibold text-[#F5F1E9]">
                Found 7 more bugs.
              </p>

              <p className="mt-2 text-xs text-[#FFB870]">
                It&apos;s a feature now.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
