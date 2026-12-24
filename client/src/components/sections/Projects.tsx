"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";

const reveal = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const staggerContainer = (stagger = 0.12) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
    },
  },
});

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-[#343741] py-16 sm:py-20 md:py-24"
    >
      {/* Section Heading */}
      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-8 sm:mb-10"
      >
        <motion.p
          variants={reveal}
          className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#06EFB1] sm:text-xs"
        >
          02 / SELECTED WORK
        </motion.p>

        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <motion.h2
              variants={reveal}
              className="font-[var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
            >
              Things I&apos;ve
              <span className="text-[#EB1E4E]"> built.</span>
            </motion.h2>

            <motion.p
              variants={reveal}
              className="mt-3 max-w-lg text-sm leading-7 text-[#A6A8B2] sm:text-base"
            >
              Experiments, ideas and products that escaped localhost.
            </motion.p>
          </div>

          <motion.a
            variants={reveal}
            href="https://github.com/PiyushB752"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#FFB870] transition-all duration-200 hover:translate-x-1 hover:text-[#F5F1E9]"
          >
            More on GitHub

            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </motion.a>
        </div>
      </motion.div>

      {/* Project Cards */}
      <motion.div
        variants={staggerContainer(0.16)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2"
      >
        {projects.map((project) => (
          <motion.div
            key={project.slug}
            variants={reveal}
            className="min-w-0 transition-transform duration-300 hover:-translate-y-1"
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>

      {/* Meme Strip */}
      <motion.div
        variants={staggerContainer(0.15)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-8 grid gap-3 sm:grid-cols-2"
      >
        <motion.div
          variants={reveal}
          className="flex items-start gap-3 rounded-lg border border-[#343741] bg-[#1B1E26] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#FFB60A]"
        >
          <span className="font-mono text-lg text-[#FFB60A]">
            01
          </span>

          <div>
            <p className="text-sm font-semibold text-[#F5F1E9]">
              Me: This is the final feature.
            </p>

            <p className="mt-1 text-xs text-[#A6A8B2]">
              Also me, 20 minutes later: one more thing...
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={reveal}
          className="flex items-start gap-3 rounded-lg border border-[#343741] bg-[#1B1E26] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#EB1E4E]"
        >
          <span className="font-mono text-lg text-[#EB1E4E]">
            02
          </span>

          <div>
            <p className="text-sm font-semibold text-[#F5F1E9]">
              It works on localhost.
            </p>

            <p className="mt-1 text-xs text-[#A6A8B2]">
              Production: interesting development.
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Footer Caption */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 font-mono text-[10px] leading-6 text-[#686D79] sm:text-xs"
      >
        {"//"} SOME BUGS WERE FEATURES. MOST WERE NOT.
      </motion.p>
    </section>
  );
}