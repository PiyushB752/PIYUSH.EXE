"use client";

import { motion } from "motion/react";
import {
  Code2,
  BrainCircuit,
  ShieldCheck,
} from "lucide-react";

const focusAreas = [
  {
    icon: Code2,
    number: "01",
    title: "Backend Engineering",
    description:
      "Developing backend-driven applications, RESTful APIs, authentication workflows and database-driven services.",
    tools: "NODE.JS · EXPRESS.JS · MONGODB · POSTGRESQL",
    accent: "#26547C",
  },
  {
    icon: BrainCircuit,
    number: "02",
    title: "Generative AI & Integration",
    description:
      "Integrating LLM APIs into applications through prompt engineering, AI-powered workflows and practical use cases.",
    tools: "GOOGLE GEMINI · GROQ · LLM INTEGRATION",
    accent: "#EB1E4E",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Software Quality",
    description:
      "Building reliable applications through functional testing, test automation and performance-focused validation.",
    tools: "SELENIUM · TEST AUTOMATION · FUNCTIONAL TESTING",
    accent: "#06EFB1",
  },
];

const reveal = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-[#343741] py-16 sm:py-20 md:py-24"
    >
      {/* Section Heading */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={stagger}
        className="mb-10"
      >
        <motion.p
          variants={reveal}
          className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#06EFB1] sm:text-xs"
        >
          01 / WHOAMI
        </motion.p>

        <motion.h2
          variants={reveal}
          className="font-[var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
        >
          The human behind
          <span className="text-[#EB1E4E]"> the code.</span>
        </motion.h2>
      </motion.div>

      <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
        {/* Left: Personal Introduction */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={{
            ...stagger,
            visible: {
              transition: { staggerChildren: 0.14 },
            },
          }}
          className="min-w-0"
        >
          <motion.p
            variants={reveal}
            className="text-lg leading-8 text-[#F5F1E9]"
          >
            I&apos;m Piyush Bachani, a Software Engineer and BCA
            (Hons.) Software Product Engineering student at RV University.
          </motion.p>

          <motion.p
            variants={reveal}
            className="mt-5 text-sm leading-8 text-[#A6A8B2] sm:text-base"
          >
            My primary focus is Backend Engineering and System Integration.
            I build backend-driven applications using Node.js, Express.js
            and MongoDB, with experience designing RESTful APIs,
            implementing JWT-based authentication and developing
            database-driven workflows.
          </motion.p>

          <motion.p
            variants={reveal}
            className="mt-5 text-sm leading-8 text-[#A6A8B2] sm:text-base"
          >
            I also work with Generative AI, integrating services such as
            Google Gemini into applications to build useful AI-powered
            features. I'm interested in software quality, reliable
            application design and solving practical engineering problems.
          </motion.p>

          {/* Developer Note */}
          <motion.div
            variants={reveal}
            whileHover={{ y: -3, borderColor: "#26547C" }}
            className="mt-8 overflow-hidden rounded-xl border border-[#343741] bg-[#1B1E26] transition-colors"
          >
            <div className="flex items-center justify-between border-b border-[#343741] bg-[#242834] px-4 py-3">
              <span className="font-mono text-xs text-[#FFB870]">
                DEVELOPER_NOTE.txt
              </span>

              <span className="font-mono text-[10px] text-[#686D79]">
                READ ONLY
              </span>
            </div>

            <div className="p-5">
              <p className="text-sm leading-7 text-[#A6A8B2]">
                I enjoy turning everyday problems into practical software
                solutions, learning new technologies and building products
                that are genuinely useful.
              </p>

              <p className="mt-4 font-mono text-[10px] leading-6 text-[#06EFB1]">
                {"//"} Still learning. Still shipping. Still debugging.
              </p>
            </div>
          </motion.div>

          {/* Developer Meme */}
          <motion.div
            variants={reveal}
            whileHover={{ y: -3, borderColor: "#FFB60A" }}
            className="mt-4 rounded-xl border border-[#FFB60A]/20 bg-[#FFB60A]/5 p-5 transition-colors"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] tracking-widest text-[#FFB60A]">
                THE DEVELOPER EXPERIENCE
              </span>

              <span className="font-mono text-[10px] text-[#686D79]">
                MEME_002
              </span>
            </div>

            <p className="mt-4 text-sm font-semibold leading-7 text-[#F5F1E9] sm:text-base">
              10% writing code.
              <br />
              20% reading documentation.
              <br />
              70% wondering why it worked yesterday.
            </p>

            <p className="mt-4 font-mono text-[10px] text-[#FFB870]">
              {"//"} percentages may vary depending on the bug.
            </p>
          </motion.div>
        </motion.div>

        {/* Right: Focus Areas */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={{
            ...stagger,
            visible: {
              transition: { staggerChildren: 0.17 },
            },
          }}
          className="space-y-4"
        >
          {focusAreas.map((area) => {
            const Icon = area.icon;

            return (
              <motion.article
                key={area.number}
                variants={reveal}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.25 },
                }}
                className="group rounded-xl border border-[#343741] bg-[#1B1E26] p-5 transition-colors duration-300 hover:border-[#26547C]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <motion.div
                    whileHover={{ rotate: -10, scale: 1.08 }}
                    transition={{ duration: 0.2 }}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border"
                    style={{
                      borderColor: `${area.accent}55`,
                      backgroundColor: `${area.accent}15`,
                    }}
                  >
                    <Icon size={20} style={{ color: area.accent }} />
                  </motion.div>

                  <span className="font-mono text-xs text-[#686D79]">
                    FOCUS_{area.number}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[#F5F1E9]">
                  {area.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#A6A8B2]">
                  {area.description}
                </p>

                <p className="mt-5 break-words font-mono text-[9px] leading-5 tracking-wide text-[#FFB870] sm:text-[10px]">
                  {area.tools}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}