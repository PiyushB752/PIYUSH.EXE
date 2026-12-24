
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import { projects } from "@/data/projects";
import { projectDetails } from "@/data/projectDetails";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return {
    title: project ? `${project.name} | PIYUSH.EXE` : "Project Not Found",
    description: project?.description ?? "Project case study",
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);
  const details = projectDetails[slug];

  if (!project || !details) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#111318] text-[#F5F1E9]">
      <div className="mx-auto w-[min(900px,calc(100%-40px))]">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-[#343741] py-6">
          <Link
            href="/"
            className="font-mono text-lg font-bold tracking-tight"
          >
            PIYUSH<span className="text-[#EB1E4E]">.EXE</span>
          </Link>

          <Link
            href="/#projects"
            className="flex items-center gap-2 text-sm text-[#A6A8B2] transition-colors hover:text-[#06EFB1]"
          >
            <ArrowLeft size={15} />
            All projects
          </Link>
        </header>

        {/* Project intro */}
        <section className="border-b border-[#343741] py-16 sm:py-24">
          <p className="font-mono text-xs tracking-[0.2em] text-[#06EFB1]">
            PROJECT {project.number} / {project.category}
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
            {project.name}
            <span className="text-[#EB1E4E]">.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#A6A8B2]">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#06EFB1] px-5 py-3 text-sm font-semibold text-[#111318] transition-colors hover:bg-[#FFB870]"
            >
              Live application
              <ArrowUpRight size={16} />
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#343741] px-5 py-3 text-sm transition-colors hover:border-[#06EFB1] hover:text-[#06EFB1]"
            >
              <Code2 size={16} />
              Source code
            </a>
          </div>

          {/* Technology stack */}
          <div className="mt-12">
            <p className="mb-3 font-mono text-[10px] tracking-widest text-[#686D79]">
              TECHNOLOGY STACK
            </p>

            <div className="flex flex-wrap gap-2">
              {project.stack.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md border border-[#343741] bg-[#1B1E26] px-3 py-2 font-mono text-xs text-[#A6A8B2]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Case study */}
        <section className="space-y-12 py-16">
          <article>
            <p className="font-mono text-xs tracking-widest text-[#06EFB1]">
              01 / OVERVIEW
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              About the project
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-8 text-[#A6A8B2]">
              {details.overview}
            </p>
          </article>

          <article className="border-t border-[#343741] pt-10">
            <p className="font-mono text-xs tracking-widest text-[#06EFB1]">
              02 / THE PROBLEM
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              Why I built it
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-8 text-[#A6A8B2]">
              {details.problem}
            </p>
          </article>

          <article className="border-t border-[#343741] pt-10">
            <p className="font-mono text-xs tracking-widest text-[#06EFB1]">
              03 / THE APPROACH
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              The solution
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-8 text-[#A6A8B2]">
              {details.solution}
            </p>
          </article>

          <article className="border-t border-[#343741] pt-10">
            <p className="font-mono text-xs tracking-widest text-[#06EFB1]">
              04 / ENGINEERING
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              Under the hood
            </h2>

            <ul className="mt-6 space-y-4">
              {details.engineering.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-3 text-sm leading-7 text-[#A6A8B2]"
                >
                  <span className="mt-0.5 font-mono text-xs text-[#FFB60A]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="border-t border-[#343741] pt-10">
            <p className="font-mono text-xs tracking-widest text-[#06EFB1]">
              05 / TAKEAWAYS
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              What I learned
            </h2>

            <ul className="mt-6 space-y-3">
              {details.learnings.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-3 text-sm leading-7 text-[#A6A8B2]"
                >
                  <span className="text-[#EB1E4E]">↳</span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </section>

        {/* Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#343741] py-8">
          <Link
            href="/#projects"
            className="flex items-center gap-2 text-sm text-[#A6A8B2] transition-colors hover:text-[#06EFB1]"
          >
            <ArrowLeft size={15} />
            Back to selected work
          </Link>

          <span className="font-mono text-xs text-[#686D79]">
            PIYUSH.EXE // {project.number}
          </span>
        </footer>
      </div>
    </main>
  );
}