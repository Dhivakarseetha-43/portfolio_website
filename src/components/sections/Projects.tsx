import { useMemo, useState } from "react";
import { Github, ExternalLink, FileText, Search } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import { cn } from "@/utils/cn";

export function Projects() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  const filtered = projects.filter((p) => {
    const matchesFilter = filter === "All" || p.category === filter;
    const matchesQuery =
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.techStack.some((t) => t.toLowerCase().includes(query.toLowerCase()));
    return matchesFilter && matchesQuery;
  });

  return (
    <section id="projects" className="relative py-24">
      <div className="section-container">
        <Reveal>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-light">
            Projects
          </p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Things I've built
          </h2>
        </Reveal>

        {/* Search + Filter */}
        <Reveal delay={0.05}>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or tech..."
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-2.5 pl-9 pr-3 text-sm text-slate-200 placeholder:text-slate-500 focus:border-accent/50 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
                    filter === cat
                      ? "border-accent/50 bg-accent/10 text-accent-light"
                      : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.05}>
              <Card className="card-hover group flex h-full flex-col overflow-hidden">
                <div className="relative h-44 w-full overflow-hidden bg-surface2">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.opacity = "0";
                    }}
                  />
                  {project.featured && (
                    <Badge className="absolute right-3 top-3">Featured</Badge>
                  )}
                </div>
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex-wrap">
                  {project.githubUrl && (
                    <Button variant="subtle" size="sm" onClick={() => window.open(project.githubUrl, "_blank")}>
                      <Github size={15} className="mr-1" /> GitHub
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button variant="subtle" size="sm" onClick={() => window.open(project.liveUrl, "_blank")}>
                      <ExternalLink size={15} className="mr-1" /> Live Demo
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => setActiveProject(project)}>
                    <FileText size={15} className="mr-1" /> Case Study
                  </Button>
                </CardFooter>
              </Card>
            </Reveal>
          ))}

          {filtered.length === 0 && (
            <p className="col-span-full py-10 text-center text-slate-500">
              No projects match your search.
            </p>
          )}
        </div>
      </div>

      {/* Project detail modal */}
      <Modal open={!!activeProject} onClose={() => setActiveProject(null)}>
        {activeProject && (
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              {activeProject.title}
            </h3>
            <p className="mt-3 text-slate-400">{activeProject.description}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {activeProject.techStack.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>

            <div className="mt-6">
              <h4 className="mb-2 font-semibold text-white">Key Features</h4>
              <ul className="list-inside list-disc space-y-1 text-sm text-slate-400">
                {activeProject.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="mb-2 font-semibold text-white">Challenges</h4>
              <p className="text-sm text-slate-400">{activeProject.challenges}</p>
            </div>

            <div className="mt-6">
              <h4 className="mb-2 font-semibold text-white">Outcome</h4>
              <p className="text-sm text-slate-400">{activeProject.outcome}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {activeProject.githubUrl && (
                <Button variant="outline" onClick={() => window.open(activeProject.githubUrl, "_blank")}>
                  <Github size={16} className="mr-1" /> GitHub
                </Button>
              )}
              {activeProject.liveUrl && (
                <Button onClick={() => window.open(activeProject.liveUrl, "_blank")}>
                  <ExternalLink size={16} className="mr-1" /> Live Demo
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
