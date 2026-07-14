import { Trophy, Award, Users, GraduationCap } from "lucide-react";
import type { ElementType } from "react";
import { Reveal } from "@/components/Reveal";
import { experience } from "@/data/experience";
import type { ExperienceItem } from "@/types";

const TYPE_ICON: Record<ExperienceItem["type"], ElementType> = {
  achievement: Trophy,
  internship: Award,
  leadership: Users,
  education: GraduationCap,
};

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24">
      <div className="section-container">
        <Reveal>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-light">
            Achievements
          </p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Milestones so far
          </h2>
        </Reveal>

        <div className="relative mt-12 border-l-2 border-white/10 pl-8">
          {experience.map((item, i) => {
            const Icon = TYPE_ICON[item.type];
            return (
              <Reveal key={item.id} delay={i * 0.08} className="relative mb-10 last:mb-0">
                <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full border border-accent/40 bg-surface text-accent-light">
                  <Icon size={15} />
                </span>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.role}
                    </h3>
                    <span className="text-xs text-slate-500">
                      {item.startDate} — {item.endDate}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-accent-light">
                    {item.organization}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
