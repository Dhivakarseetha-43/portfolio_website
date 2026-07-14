# Dhivakar B — Developer Portfolio

A premium, dark-mode, fully responsive developer portfolio built with
React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Deploying

This is a static Vite app — deploy the `dist/` folder (after `npm run build`)
to **Vercel**, **Netlify**, or **GitHub Pages** in a few clicks. On Vercel:
just import the repo, framework preset "Vite" is auto-detected.

## How to Edit Your Content

**You never need to touch component code to update your info.** Everything
lives in `src/data/`:

| File                        | Controls                                  |
|------------------------------|--------------------------------------------|
| `src/data/projects.ts`      | Project cards (add a new object = new card)|
| `src/data/certificates.ts`  | Certificate gallery                        |
| `src/data/skills.ts`        | Skills + progress bars, grouped by category |
| `src/data/experience.ts`    | Achievements / timeline section            |
| `src/data/education.ts`     | Education block in the About section       |
| `src/data/socials.ts`       | Social icons (Hero, Contact, Footer)       |

Example — adding a new project:

```ts
// src/data/projects.ts
{
  id: "my-new-project",
  title: "My New Project",
  description: "One-line summary of what it does.",
  image: "/assets/projects/my-new-project.jpg",
  techStack: ["React", "Node.js"],
  features: ["Feature one", "Feature two"],
  challenges: "What was hard about building it.",
  outcome: "What you shipped / learned.",
  githubUrl: "https://github.com/you/repo",
  liveUrl: "https://your-live-demo.com",
  category: "React",
}
```

That's it — the Projects section will render a new card, include it in the
filter dropdown, and wire up the case-study modal automatically.

## Replacing Images

- **Profile photo:** replace `public/assets/profile.jpg` with your own photo
  (keep the same filename, or update the path in `src/components/sections/Hero.tsx`).
- **Project images:** drop images into `public/assets/projects/` and reference
  them from `src/data/projects.ts`.
- **Certificate images:** same pattern under `public/assets/certs/`.
- **Resume:** place your PDF at `public/resume.pdf` — the "Download Resume"
  button in the Hero section already points there.

## Folder Structure

```
src/
  components/       Reusable UI (Navbar, Footer, Reveal animation, etc.)
    ui/              Low-level primitives (Button, Card, Badge, Modal)
    sections/        One component per homepage section
  data/              <-- Edit these files to update content
  hooks/             Custom hooks (scroll progress, active nav section)
  pages/             Standalone routes (404 page)
  types/             Shared TypeScript interfaces
  utils/             Small helpers (className merging)
```

## Contact Form

The contact form in `src/components/sections/Contact.tsx` currently
simulates sending. To make it functional, wire the `handleSubmit` function
to a service like [Formspree](https://formspree.io), [EmailJS](https://www.emailjs.com/),
or your own backend endpoint.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion (animations)
- Lucide Icons
- class-variance-authority + tailwind-merge (shadcn-style component variants)

## Notes

- Dark mode is the default and only theme in this build. A theme-toggle
  button can be added by storing a `light`/`dark` class on `<html>` and
  extending `tailwind.config.ts` — the color tokens are already centralized
  there to make this easy later.
- Placeholder images are included in `public/assets/` so the site looks
  correct out of the box — swap them for your real photos/screenshots.
