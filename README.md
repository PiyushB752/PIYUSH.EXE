# PIYUSH.EXE — Personal Developer Portfolio

> `Hello, world!` I'm Piyush Bachani — a software engineering student who builds backend systems, experiments with Generative AI, and occasionally spends more time debugging than coding.

A personal portfolio built to showcase my projects, technical skills, engineering interests, and developer journey. Designed with a dark terminal-inspired aesthetic, subtle animations, and a few developer memes.

**Live Portfolio:** https://piyush-exe.vercel.app/

---

## About

PIYUSH.EXE is my personal developer portfolio, built to present my work and technical experience in an interactive way.

My primary interests include:

- **Backend Engineering:** Building APIs, server-side applications, and scalable backend systems.
- **Generative AI:** Integrating LLMs into practical applications using Gemini and Groq.
- **Software Quality:** Exploring functional testing, automation, and performance testing.
- **Full-Stack Development:** Turning ideas into functional products.

## Features

- **Terminal-inspired interface** — An interactive terminal with custom commands.
- **Animated hero section** — Typing role animation and staggered entrance effects.
- **Project showcase** — Dedicated project cards and individual case study pages.
- **Technical toolkit** — Organized overview of programming languages and technologies.
- **Command palette** — Quick navigation using `Ctrl + K` / `Cmd + K`.
- **Easter eggs** — Hidden interactions, achievements, and the Konami Code.
- **Developer memes** — Carefully placed programming humor throughout the portfolio.
- **Responsive design** — Optimized for desktop, tablet, and mobile.
- **Resume download** — Direct access to my resume.
- **Accessibility-conscious animations** — Motion preferences and reduced-motion support.

## Tech Stack

| Category | Technologies |
|---|---|
| Framework | Next.js, React |
| Language | TypeScript, JavaScript |
| Styling | Tailwind CSS |
| Animations | Motion |
| Icons | Lucide React |
| Deployment | Vercel |

## Featured Projects

| Project | Description |
|---|---|
| **GreatNotes** | AI-powered note-taking application with rich content blocks and intelligent summarization. |
| **Campusly** | Student productivity platform for managing attendance, assignments, tasks, and events. |
| **Life.exe** | LLM-powered life simulation exploring AI-generated events, memories, and decisions. |
| **Unstuck AI** | AI-powered application that transforms overwhelming thoughts into actionable next steps. |
| **Paperly** | Document editor featuring rich text editing, dynamic pagination, and PDF printing. |

Explore the individual project pages on the portfolio for more details.

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone <YOUR_REPOSITORY_URL>
```

**2. Navigate to the project directory**

```bash
cd client
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open in your browser**

```text
http://localhost:3000
```

## Project Structure

```text
client/
├── public/
│   ├── memes/
│   ├── projects/
│   └── Piyush_Bachani_Resume.pdf
│
├── src/
│   ├── app/
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── icon.svg
│   │   └── not-found.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   └── Navbar.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Skills.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       ├── Window.tsx
│   │       ├── Terminal.tsx
│   │       ├── ProjectCard.tsx
│   │       ├── CommandPalette.tsx
│   │       └── EasterEgg.tsx
│   │
│   └── data/
│       ├── projects.ts
│       └── projectDetails.ts
│
└── package.json
```

## Design Philosophy

The portfolio follows a **Meme Terminal / Developer Brainrot** visual direction.

The goal is to balance personality with professionalism:

- Dark, terminal-inspired interface.
- Bold typography and clean layouts.
- Carefully placed developer humor.
- Subtle motion instead of excessive visual effects.
- A consistent color palette.

### Color Palette

| Color | Hex |
|---|---|
| Deep Blue | `#26547C` |
| Hot Pink | `#EB1E4E` |
| Amber | `#FFB60A` |
| Mint Green | `#06EFB1` |
| Soft Orange | `#FFB870` |
| Background | `#111318` |

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Connect With Me

**Piyush Bachani**

- GitHub: [github.com/PiyushB752](https://github.com/PiyushB752)
- LinkedIn: [linkedin.com/in/piyush-bachani-081b54288](https://www.linkedin.com/in/piyush-bachani-081b54288/)
- Email: [bachanipiyush211@gmail.com](mailto:bachanipiyush211@gmail.com)

---

<div align="center">

**BUILT WITH CODE & QUESTIONABLE DECISIONS.**

`404: WORK-LIFE BALANCE NOT FOUND.`

</div>