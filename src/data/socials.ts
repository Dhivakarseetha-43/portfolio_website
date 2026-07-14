import type { SocialLink } from "@/types";

/**
 * Add/remove social platforms here. "icon" must match a lucide-react
 * icon name mapped in SocialIcons.tsx.
 */
export const socials: SocialLink[] = [
  {
    id: "linkedin",
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/dhivakar-b-282301369",
    icon: "Linkedin",
  },
  {
    id: "github",
    platform: "GitHub",
    url: "https://github.com/dhivakarseetha43",
    icon: "Github",
  },
  {
    id: "email",
    platform: "Email",
    url: "mailto:baludhiva22@gmail.com",
    icon: "Mail",
  },
  {
    id: "leetcode",
    platform: "LeetCode",
    url: "https://leetcode.com/",
    icon: "Code2",
  },
  {
    id: "codechef",
    platform: "CodeChef",
    url: "https://www.codechef.com/",
    icon: "ChefHat",
  },
  {
    id: "hackerrank",
    platform: "HackerRank",
    url: "https://www.hackerrank.com/",
    icon: "Trophy",
  },
  {
    id: "medium",
    platform: "Medium",
    url: "https://medium.com/",
    icon: "BookOpen",
  },
];
