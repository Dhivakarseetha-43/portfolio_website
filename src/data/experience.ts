import type { ExperienceItem } from "@/types";

/**
 * Add a new timeline entry (internship, achievement, leadership, etc.)
 * by pushing another object into this array.
 */
export const experience: ExperienceItem[] = [
  {
    id: "leetcode-200",
    role: "Solved 200+ DSA Problems",
    organization: "LeetCode",
    startDate: "2024",
    endDate: "Present",
    description:
      "Consistently practiced data structures and algorithms, strengthening problem-solving across arrays, strings, trees, graphs, and dynamic programming.",
    type: "achievement",
  },
  {
    id: "cisco-python",
    role: "Python Essentials 1 & 2",
    organization: "Cisco",
    startDate: "2025",
    endDate: "2025",
    description:
      "Completed two professional certifications covering Python fundamentals, data structures, and object-oriented programming.",
    type: "achievement",
  },
  {
    id: "google-genai",
    role: "Introduction to Generative AI",
    organization: "Google",
    startDate: "2025",
    endDate: "2025",
    description:
      "Covered the fundamentals of generative AI, its applications, and how it differs from traditional machine learning.",
    type: "achievement",
  },
];
