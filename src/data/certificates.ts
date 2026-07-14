import type { Certificate } from "@/types";

/**
 * Add a new certificate by pushing another object into this array.
 */
export const certificates: Certificate[] = [
  {
    id: "python-essentials",
    title: "Python Essentials 1 & 2",
    issuer: "Cisco",
    date: "2025",
    credentialId: "",
    verifyUrl: "",
    image: "/assets/certs/python-essentials.jpg",
    category: "Programming",
  },
  {
    id: "intro-generative-ai",
    title: "Introduction to Generative AI",
    issuer: "Google",
    date: "2025",
    credentialId: "",
    verifyUrl: "",
    image: "/assets/certs/generative-ai.jpg",
    category: "AI",
  },
];
