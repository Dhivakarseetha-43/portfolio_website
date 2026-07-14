import { motion } from "framer-motion";
import {
  Code2,
  Coffee,
  FileCode,
  Palette,
  FileJson,
  Atom,
  Server,
  Database,
  BrainCircuit,
  GitBranch,
  Puzzle,
  Boxes,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { skills } from "@/data/skills";
import type { SkillCategory } from "@/types";

const ICON_MAP: Record<string, LucideIcon> = {
  Code2,
  Coffee,
  FileCode,
  Palette,
  FileJson,
  Atom,
  Server,
  Database,
  BrainCircuit,
  GitBranch,
  Puzzle,
  Boxes,
};

const CATEGORY_ORDER: SkillCategory[] = [
  "Programming Languages",
  "Frontend",
  "Backend",
  "Databases",
  "AI/ML",
  "Cloud",
  "DevOps",
  "Tools",
  "Soft Skills",
];

export function Skills() {
  const categories = CATEGORY_ORDER.filter((cat) =>
    skills.some((s) => s.category === cat)
  );

  return (
    <section id="skills" className="relative py-24">
      <div className="section-container">
        <Reveal>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-light">
            Skills
          </p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            What I work with
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {categories.map((category, catIndex) => (
            <Reveal key={category} delay={catIndex * 0.05}>
              <div className="rounded-2xl border border-white/10 bg-surface/50 p-6">
                <h3 className="mb-5 font-display text-base font-semibold text-white">
                  {category}
                </h3>
                <div className="space-y-5">
                  {skills
                    .filter((s) => s.category === category)
                    .map((skill) => {
                      const Icon = ICON_MAP[skill.icon] ?? Code2;
                      return (
                        <div key={skill.id} className="group">
                          <div className="mb-1.5 flex items-center justify-between">
                            <span className="flex items-center gap-2 text-sm text-slate-200">
                              <Icon
                                size={15}
                                className="text-accent-light transition-transform group-hover:scale-110"
                              />
                              {skill.name}
                            </span>
                            <span className="text-xs text-slate-500">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className="h-full rounded-full bg-gradient-to-r from-accent to-sky-400"
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
