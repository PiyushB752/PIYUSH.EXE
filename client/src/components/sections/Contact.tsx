
import {
  ArrowUpRight,
  Mail,
  Code2,
} from "lucide-react";

const contacts = [
  {
    label: "EMAIL",
    value: "bachanipiyush211@gmail.com",
    href: "mailto:bachanipiyush211@gmail.com",
    icon: Mail,
    mark: "01",
    accent: "#EB1E4E",
  },
  {
    label: "GITHUB",
    value: "github.com/PiyushB752",
    href: "https://github.com/PiyushB752",
    icon: Code2,
    mark: "02",
    accent: "#06EFB1",
  },
  {
    label: "LINKEDIN",
    value: "linkedin.com/in/piyush-bachani-081b54288",
    href: "https://www.linkedin.com/in/piyush-bachani-081b54288/",
    icon: null,
    mark: "03",
    accent: "#26547C",
  },
];

function LinkedInMark({ color }: { color: string }) {
  return (
    <span
      className="text-xl font-bold leading-none"
      style={{ color }}
      aria-hidden="true"
    >
      in
    </span>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-[#343741] py-16 sm:py-20 md:py-24"
    >
      <div className="mb-10">
        <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#06EFB1] sm:text-xs">
          04 / CONTACT
        </p>

        <h2 className="font-[var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          Let&apos;s build
          <span className="text-[#EB1E4E]"> something.</span>
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-7 text-[#A6A8B2] sm:text-base">
          Interested in Software Engineering, Backend Engineering, Data
          Systems, and Generative AI opportunities? Let&apos;s connect.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {contacts.map((contact) => {
          const Icon = contact.icon;

          return (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.label === "EMAIL" ? undefined : "_blank"}
              rel={contact.label === "EMAIL" ? undefined : "noreferrer"}
              className="group rounded-xl border border-[#343741] bg-[#1B1E26] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#26547C]"
            >
              <div className="mb-7 flex items-center justify-between">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-lg border"
                  style={{
                    borderColor: `${contact.accent}55`,
                    backgroundColor: `${contact.accent}15`,
                  }}
                >
                  {Icon ? (
                    <Icon size={20} style={{ color: contact.accent }} />
                  ) : (
                    <LinkedInMark color={contact.accent} />
                  )}
                </div>

                <span className="font-mono text-[10px] text-[#686D79]">
                  LINK_{contact.mark}
                </span>

                <ArrowUpRight
                  size={17}
                  className="text-[#686D79] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FFB870]"
                />
              </div>

              <p className="mb-2 font-mono text-[10px] tracking-[0.15em] text-[#FFB870]">
                {contact.label}
              </p>

              <p className="break-all text-sm font-medium text-[#F5F1E9] transition-colors group-hover:text-[#06EFB1]">
                {contact.value}
              </p>
            </a>
          );
        })}
      </div>

      <div className="mt-8 rounded-xl border border-[#343741] bg-[#1B1E26] p-5 sm:p-6">
        <p className="font-mono text-[10px] tracking-widest text-[#06EFB1]">
          {"$"} echo $NEXT_CHAPTER
        </p>

        <p className="mt-3 text-sm leading-7 text-[#A6A8B2]">
          Always open to interesting engineering problems, collaborative
          projects and opportunities to build something meaningful.
        </p>

        <a
          href="mailto:bachanipiyush211@gmail.com"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#EB1E4E] transition-colors hover:text-[#FFB870]"
        >
          Say hello
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
