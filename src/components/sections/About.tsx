import { GraduationCap, Target, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { education } from "@/data/education";
import { Card, CardContent } from "@/components/ui/card";

const INTERESTS = [
  "Machine Learning",
  "Web Development",
  "Competitive Programming",
  "Open Source",
  "System Design Basics",
  "UI/UX",
];

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="section-container">
        <Reveal>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-light">
            About Me
          </p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Get to know me
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <Card className="h-full">
              <CardContent className="pt-5">
                <div className="mb-4 flex items-center gap-3">
                  <Sparkles className="text-accent-light" size={20} />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Professional Summary
                  </h3>
                </div>
                <p className="leading-relaxed text-slate-400">
                  I'm a Computer Science (AI &amp; ML) student who enjoys
                  building things end-to-end — from designing a clean UI in
                  React to writing the backend logic that powers it in Java
                  and Spring Boot. I'm currently deepening my foundations in
                  data structures, algorithms, and machine learning while
                  shipping small, real projects rather than just following
                  tutorials.
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <Target className="text-accent-light" size={20} />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Career Goals
                  </h3>
                </div>
                <p className="mt-2 leading-relaxed text-slate-400">
                  Looking to grow as a full-stack / AI-ML engineer through
                  internships and impactful projects, with a long-term goal
                  of working on products that combine solid engineering with
                  applied machine learning.
                </p>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="h-full">
              <CardContent className="pt-5">
                <div className="mb-4 flex items-center gap-3">
                  <GraduationCap className="text-accent-light" size={20} />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Education
                  </h3>
                </div>
                {education.map((edu) => (
                  <div key={edu.id} className="border-l-2 border-accent/40 pl-4">
                    <p className="font-semibold text-white">{edu.degree}</p>
                    <p className="text-sm text-slate-400">{edu.institution}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {edu.startYear} — {edu.endYear} &middot; {edu.score}
                    </p>
                    {edu.description && (
                      <p className="mt-2 text-sm text-slate-400">
                        {edu.description}
                      </p>
                    )}
                  </div>
                ))}

                <div className="mt-6">
                  <h4 className="mb-3 text-sm font-semibold text-white">
                    Interests
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {INTERESTS.map((interest) => (
                      <span
                        key={interest}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-300"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
