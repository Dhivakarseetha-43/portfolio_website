import type { Project } from "@/types";

/**
 * Add a new project by pushing another object into this array.
 * The Projects section will automatically render a new card — no
 * component code needs to change.
 */
export const projects: Project[] = [
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    description:
      "A personal portfolio built to showcase projects, skills, and achievements with a clean, responsive UI.",
    image: "/assets/projects/portfolio.jpg",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    features: [
      "Fully responsive across devices",
      "Dark mode premium UI",
      "Deployed with CI on Vercel",
    ],
    challenges:
      "Balancing a visually rich design with fast load times and accessibility on smaller devices.",
    outcome:
      "Live, production-ready site deployed on Vercel with continuous delivery on every push.",
    githubUrl: "https://github.com/dhivakarseetha43",
    liveUrl: "https://your-portfolio.vercel.app",
    category: "React",
    featured: true,
  },
  {
    id: "code-complexity-analyzer",
    title: "Code Time & Complexity Analyzer",
    description:
      "A web application that analyzes submitted source code and estimates its time and space complexity.",
    image: "/assets/projects/complexity-analyzer.jpg",
    techStack: ["Java", "Spring Boot", "React", "JavaScript"],
    features: [
      "Backend logic parses and evaluates code structure",
      "React frontend for submitting code and viewing results",
      "Clear complexity breakdown (Big-O estimate)",
    ],
    challenges:
      "Designing a backend evaluation engine general enough to reason about varied code patterns.",
    outcome:
      "A working full-stack tool connecting a Java/Spring Boot backend to a React frontend end-to-end.",
    githubUrl: "https://github.com/dhivakarseetha43",
    category: "Java",
    featured: true,
  },
];
