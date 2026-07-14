import type { Skill } from "@/types";

/**
 * Add a new skill by pushing another object into this array.
 * "icon" must be a valid lucide-react icon name (see Skills.tsx for the map).
 */
export const skills: Skill[] = [
  // Programming Languages
  { id: "python", name: "Python", category: "Programming Languages", level: 80, icon: "Code2" },
  { id: "cpp", name: "C++", category: "Programming Languages", level: 70, icon: "Code2" },
  { id: "c", name: "C", category: "Programming Languages", level: 70, icon: "Code2" },
  { id: "java", name: "Java (Basics)", category: "Programming Languages", level: 55, icon: "Coffee" },

  // Frontend
  { id: "html", name: "HTML", category: "Frontend", level: 85, icon: "FileCode" },
  { id: "css", name: "CSS", category: "Frontend", level: 80, icon: "Palette" },
  { id: "javascript", name: "JavaScript", category: "Frontend", level: 75, icon: "FileJson" },
  { id: "react", name: "React.js", category: "Frontend", level: 75, icon: "Atom" },

  // Backend
  { id: "springboot", name: "Spring Boot", category: "Backend", level: 55, icon: "Server" },

  // Databases
  { id: "sql", name: "SQL", category: "Databases", level: 65, icon: "Database" },

  // AI/ML
  { id: "genai", name: "Generative AI Fundamentals", category: "AI/ML", level: 50, icon: "BrainCircuit" },

  // Tools
  { id: "git", name: "Git & GitHub", category: "Tools", level: 70, icon: "GitBranch" },

  // Soft Skills
  { id: "problem-solving", name: "Problem Solving (DSA)", category: "Soft Skills", level: 80, icon: "Puzzle" },
  { id: "oops", name: "Object-Oriented Programming", category: "Soft Skills", level: 75, icon: "Boxes" },
];
