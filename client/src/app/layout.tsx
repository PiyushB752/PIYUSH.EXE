import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Piyush Bachani | Software Engineer",
    template: "%s | PIYUSH.EXE",
  },
  description:
    "Portfolio of Piyush Bachani — Software Engineering student building backend systems, full-stack applications and Generative AI projects.",
  applicationName: "PIYUSH.EXE",
  keywords: [
    "Piyush Bachani",
    "Software Engineer",
    "Backend Developer",
    "Generative AI",
    "Full Stack Developer",
    "Node.js",
    "React",
    "Next.js",
    "MongoDB",
    "PostgreSQL",
  ],
  authors: [{ name: "Piyush Bachani" }],
  creator: "Piyush Bachani",
  openGraph: {
    type: "website",
    title: "Piyush Bachani | Software Engineer",
    description:
      "Building backend systems, full-stack applications and AI-powered experiences.",
    siteName: "PIYUSH.EXE",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Piyush Bachani | Software Engineer",
    description:
      "Backend Engineering, Full Stack Development and Generative AI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}