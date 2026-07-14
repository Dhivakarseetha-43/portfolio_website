import { useState } from "react";
import { BadgeCheck, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { certificates } from "@/data/certificates";
import type { Certificate } from "@/types";
import { cn } from "@/utils/cn";

const CATEGORIES: Array<Certificate["category"] | "All"> = [
  "All",
  "Cloud",
  "Programming",
  "AI",
  "Web",
  "Cybersecurity",
  "Other",
];

export function Certificates() {
  const [filter, setFilter] = useState<Certificate["category"] | "All">("All");

  const filtered = certificates.filter(
    (c) => filter === "All" || c.category === filter
  );

  const activeCategories = CATEGORIES.filter(
    (cat) => cat === "All" || certificates.some((c) => c.category === cat)
  );

  return (
    <section id="certificates" className="relative py-24">
      <div className="section-container">
        <Reveal>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-light">
            Certificates
          </p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Certifications &amp; Courses
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8 flex flex-wrap gap-2">
            {activeCategories.map((cat) => (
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
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, i) => (
            <Reveal key={cert.id} delay={i * 0.05}>
              <Card className="card-hover h-full overflow-hidden">
                <div className="h-36 w-full bg-surface2">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.opacity = "0";
                    }}
                  />
                </div>
                <CardContent className="pt-4">
                  <div className="mb-1 flex items-center gap-2">
                    <BadgeCheck size={16} className="text-accent-light" />
                    <h3 className="font-display text-base font-semibold text-white">
                      {cert.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-400">{cert.issuer}</p>
                  <p className="mt-1 text-xs text-slate-500">{cert.date}</p>
                  {cert.credentialId && (
                    <p className="mt-1 text-xs text-slate-500">
                      Credential ID: {cert.credentialId}
                    </p>
                  )}
                  {cert.verifyUrl && (
                    <Button
                      variant="subtle"
                      size="sm"
                      className="mt-4"
                      onClick={() => window.open(cert.verifyUrl, "_blank")}
                    >
                      <ExternalLink size={14} className="mr-1" /> Verify
                    </Button>
                  )}
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
