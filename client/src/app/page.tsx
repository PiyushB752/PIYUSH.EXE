import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import CommandPalette from "@/components/ui/CommandPalette";
import EasterEgg from "@/components/ui/EasterEgg";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#111318] text-[#F5F1E9]">
      <EasterEgg />

      <div className="mx-auto w-[min(1100px,calc(100%-32px))] sm:w-[min(1100px,calc(100%-48px))] lg:w-[min(1100px,calc(100%-64px))]">
        <Navbar />
        <CommandPalette />

        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />

        <footer className="flex flex-col justify-between gap-3 border-t border-[#343741] py-7 font-mono text-[10px] tracking-[0.12em] text-[#A6A8B2] sm:flex-row sm:items-center sm:text-xs">
          <span>© {new Date().getFullYear()} PIYUSH.EXE</span>

          <div className="flex flex-col gap-2 sm:items-end">
            <span className="text-[#FFB870]">
              BUILT WITH CODE & QUESTIONABLE DECISIONS.
            </span>
            <span className="text-[9px] tracking-wider text-[#686D79]">
              404: WORK-LIFE BALANCE NOT FOUND.
            </span>
          </div>
        </footer>
      </div>
    </main>
  );
}