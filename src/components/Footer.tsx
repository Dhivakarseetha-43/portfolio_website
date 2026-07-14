import { SocialIcons } from "@/components/SocialIcons";

const QUICK_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export function Footer() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/10 bg-surface/40 py-12">
      <div className="section-container flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
        <div>
          <p className="font-display text-lg font-bold text-white">
            Dhivakar<span className="text-accent">.</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-slate-400">
            AI/ML student &amp; full-stack developer building clean,
            production-minded projects.
          </p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-white">Quick Links</p>
          <div className="flex flex-col gap-2">
            {QUICK_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-sm text-slate-400 transition-colors hover:text-accent-light"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-white">Connect</p>
          <SocialIcons />
        </div>
      </div>

      <div className="section-container mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-slate-500 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Dhivakar B. All rights reserved.</p>
        <p>Built with React, TypeScript &amp; Tailwind CSS.</p>
      </div>
    </footer>
  );
}
