import { motion } from "framer-motion";
import { Download, FolderGit2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SocialIcons } from "@/components/SocialIcons";
import { projects } from "@/data/projects";
import { certificates } from "@/data/certificates";
import { skills } from "@/data/skills";
import { useEffect, useState } from "react";

const ROLES = [
  "AI/ML Engineer",
  "Full Stack Developer",
  "Problem Solver",
];

function useTypingEffect(words: string[], speed = 90, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setText(current.slice(0, text.length + 1));
          if (text.length + 1 === current.length) {
            setTimeout(() => setDeleting(true), pause);
          }
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length === 0) {
            setDeleting(false);
            setWordIndex((i) => i + 1);
          }
        }
      },
      deleting ? speed / 2 : speed
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

const STATS = [
  { label: "Projects", value: projects.length, suffix: "+" },
  { label: "Certificates", value: certificates.length },
  { label: "Skills", value: skills.length, suffix: "+" },
  { label: "LeetCode Problems", value: 200, suffix: "+" },
];

export function Hero() {
  const typed = useTypingEffect(ROLES);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-hero-glow pt-28"
    >
      {/* background grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid opacity-40" />

      <div className="section-container relative grid grid-cols-1 items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
        {/* Text column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-4 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300">
            👋 Welcome to my portfolio
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I'm <span className="gradient-text">Dhivakar B</span>
          </h1>
          <div className="mt-3 h-9 text-xl font-semibold text-accent-light sm:text-2xl">
            {typed}
            <span className="animate-pulse">|</span>
          </div>
          <p className="mt-5 max-w-xl text-base text-slate-400 sm:text-lg">
            Computer Science (AI &amp; ML) student who builds clean,
            production-minded web apps and explores machine learning —
            currently sharpening problem-solving skills through 200+ DSA
            problems and hands-on full-stack projects.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" onClick={() => window.open("/resume.pdf", "_blank")}>
              <Download size={18} className="mr-1" /> Download Resume
            </Button>
            <Button variant="outline" size="lg" onClick={() => scrollTo("projects")}>
              <FolderGit2 size={18} className="mr-1" /> View Projects
            </Button>
            <Button variant="ghost" size="lg" onClick={() => scrollTo("contact")}>
              <Mail size={18} className="mr-1" /> Contact Me
            </Button>
          </div>

          <div className="mt-8">
            <SocialIcons />
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center"
              >
                <div className="font-display text-2xl font-bold text-white">
                  {stat.value}
                  {stat.suffix}
                </div>
                <div className="mt-1 text-xs text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Photo column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80"
        >
          <div className="absolute inset-0 animate-pulse-slow rounded-full bg-accent/20 blur-3xl" />
          <div className="relative h-full w-full animate-float overflow-hidden rounded-full border-2 border-accent/30 bg-surface shadow-glow">
            <img
              src="/assets/profile.jpg"
              alt="Dhivakar B"
              className="h-full w-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
