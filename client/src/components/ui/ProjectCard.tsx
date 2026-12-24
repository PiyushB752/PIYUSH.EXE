import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  FileText,
} from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#343741] bg-[#1B1E26] transition-all duration-300 hover:-translate-y-1 hover:border-[#26547C]">
      {/* Card Header */}
      <div className="flex items-center justify-between border-b border-[#343741] bg-[#242834]/60 px-5 py-3">
        <span className="font-mono text-[10px] tracking-wider text-[#686D79]">
          PROJECT_{project.number}
        </span>

        {project.featured ? (
          <span className="rounded-full border border-[#FFB60A]/30 bg-[#FFB60A]/10 px-2.5 py-1 font-mono text-[9px] tracking-wider text-[#FFB60A]">
            FEATURED
          </span>
        ) : (
          <span className="font-mono text-[9px] tracking-wider text-[#686D79]">
            SIDE PROJECT
          </span>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="mb-3 font-mono text-[9px] leading-5 tracking-[0.15em] text-[#06EFB1] sm:text-[10px]">
          {project.category}
        </p>

        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="font-[var(--font-heading)] text-2xl font-bold tracking-tight text-[#F5F1E9] transition-colors group-hover:text-[#FFB870]">
            {project.name}
          </h3>

          <ArrowUpRight
            size={21}
            className="shrink-0 text-[#686D79] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#EB1E4E]"
          />
        </div>

        <p className="text-sm leading-7 text-[#A6A8B2]">
          {project.description}
        </p>

        {/* Technology Stack */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#343741] bg-[#242834] px-2.5 py-1.5 font-mono text-[9px] text-[#C5C8D0] transition-colors hover:border-[#26547C] hover:text-[#F5F1E9] sm:text-[10px]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Card Actions */}
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#343741] pt-5 mt-7">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#FFB870] transition-colors hover:text-[#F5F1E9]"
          >
            <FileText size={14} />
            Case Study
          </Link>

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs text-[#A6A8B2] transition-colors hover:text-[#06EFB1]"
          >
            <span className="font-mono text-[10px] font-bold">GH</span>
            GitHub
          </a>

          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs text-[#A6A8B2] transition-colors hover:text-[#06EFB1]"
          >
            <ExternalLink size={13} />
            Live Demo
          </a>
        </div>
      </div>
    </article>
  );
}