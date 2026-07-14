import {
  Linkedin,
  Github,
  Mail,
  Code2,
  ChefHat,
  Trophy,
  BookOpen,
  type LucideIcon,
} from "lucide-react";
import { socials } from "@/data/socials";

const ICON_MAP: Record<string, LucideIcon> = {
  Linkedin,
  Github,
  Mail,
  Code2,
  ChefHat,
  Trophy,
  BookOpen,
};

export function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socials.map((social) => {
        const Icon = ICON_MAP[social.icon] ?? Mail;
        return (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            aria-label={social.platform}
            title={social.platform}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:text-accent-light hover:shadow-glow"
          >
            <Icon size={17} />
          </a>
        );
      })}
    </div>
  );
}
