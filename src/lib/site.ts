import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  Database,
  Infinity as InfinityIcon,
  Layers,
  RefreshCw,
  ServerCog,
} from "lucide-react";

export const profile = {
  name: "Carl Madrigal",
  fullName: "Carl Salido Madrigal",
  role: "Full-Stack Developer · MERN · Laravel · Flutter",
  headline: "I build web and mobile apps that solve real problems.",
  intro:
    "I'm Carl, a full-stack developer who turns real-world problems into reliable web and mobile applications — taking each product from first idea to production, and building it to last.",
  email: "carlsalido.madrigal@gmail.com",
  linkedin: "https://www.linkedin.com/in/carl-madrigal-60b2063b2/",
  github: "https://github.com/Madrigal-Carl",
  cv: { href: "/cv/Carl-Madrigal-CV.pdf", fileName: "Carl-Madrigal-CV.pdf" },
};

/** Set NEXT_PUBLIC_SITE_URL to your deployed domain so link previews use absolute URLs. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const homeNav = [
  { href: "#work", label: "Projects" },
  { href: "#stack", label: "Tech stack" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

/** Check these before publishing: recruiters may ask about them. */
export const highlights = [
  { value: "₱100K+", label: "Earned from client projects", detail: "Freelance and client work since 2024" },
  { value: "20+", label: "Projects built", detail: "Web platforms, mobile apps and AI tools" },
  { value: "3 yrs", label: "Building software", detail: "Shipping full-stack apps since Jan 2024" },
  { value: "40+", label: "Technologies", detail: "Across frontend, backend, databases and DevOps" },
];

export type TechItem = {
  name: string;
  /** File name in /public/icons/tech (brand logo), or a Lucide icon for concepts. */
  logo?: string;
  icon?: LucideIcon;
};

export const techStack: { title: string; items: TechItem[] }[] = [
  {
    title: "Languages & frameworks",
    items: [
      { name: "HTML", logo: "html5.svg" },
      { name: "CSS", logo: "css3.svg" },
      { name: "JavaScript", logo: "javascript.svg" },
      { name: "TypeScript", logo: "typescript.svg" },
      { name: "PHP", logo: "php.svg" },
      { name: "React", logo: "react.svg" },
      { name: "Node.js", logo: "nodejs.svg" },
      { name: "Express", logo: "express.svg" },
      { name: "Laravel", logo: "laravel.svg" },
      { name: "Inertia", logo: "inertiajs.svg" },
      { name: "Livewire", logo: "livewire.svg" },
      { name: "Flutter", logo: "flutter.svg" },
      { name: "Dart", logo: "dart.svg" },
      { name: "Tailwind CSS", logo: "tailwindcss.svg" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "MySQL", logo: "mysql.svg" },
      { name: "PostgreSQL", logo: "postgresql.svg" },
      { name: "SQLite", logo: "sqlite.svg" },
      { name: "MongoDB", logo: "mongodb.svg" },
      { name: "Mongoose", logo: "mongoose.svg" },
      { name: "Sequelize ORM", logo: "sequelize.svg" },
      { name: "Supabase", logo: "supabase.svg" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", logo: "git.svg" },
      { name: "GitHub", logo: "github.svg" },
      { name: "GitHub Actions", logo: "githubactions.svg" },
      { name: "Docker", logo: "docker.svg" },
      { name: "Postman", logo: "postman.svg" },
      { name: "VS Code", logo: "vscode.svg" },
      { name: "Android Studio", logo: "androidstudio.svg" },
      { name: "Trello", logo: "trello.svg" },
      { name: "Vercel", logo: "vercel.svg" },
      { name: "Render", logo: "render.svg" },
      { name: "Claude", logo: "claude.svg" },
      { name: "Opencode", logo: "opencode.svg" },
    ],
  },
  {
    title: "Concepts",
    items: [
      { name: "REST APIs", icon: ArrowLeftRight },
      { name: "Database design", icon: Database },
      { name: "MVC", icon: Layers },
      { name: "Agile / Scrum", icon: RefreshCw },
      { name: "Redis", logo: "redis.svg" },
      { name: "TanStack Query", logo: "tanstack.svg" },
      { name: "AWS S3", logo: "amazonwebservices.svg" },
      { name: "CI/CD", icon: InfinityIcon },
      { name: "DevOps", icon: ServerCog },
    ],
  },
];

export const experience = [
  {
    period: "Sep 2026 — Present",
    place: "Makati, Metro Manila",
    role: "Application Developer",
    company: "Regray Stones & Furnitures",
    description:
      "Developed and deployed a CRM for client onboarding, quotation tracking and bookings. Set up a centralized file server for departmental storage, and provide IT support and staff training.",
  },
  {
    period: "Sep 2026 — Present",
    place: "Ermita, Metro Manila · Part-time",
    role: "Tech Lead",
    company: "Overseas Placement Association of the Philippines",
    description:
      "Leading development of an AI-integrated job board for recruitment agencies and applicants, coordinating code reviews and feature integration.",
  },
  {
    period: "Jan 2026 — Apr 2026",
    place: "Recto, Manila",
    role: "OJT Intern / Full-Stack Developer",
    company: "Informatics College",
    description:
      "Led a student team that delivered two web applications and two Power Automate solutions, working across frontend, backend, testing and deployment.",
  },
  {
    period: "Jan 2024 — Aug 2026",
    place: "Marinduque",
    role: "Freelance Full-Stack Developer",
    company: "Self-employed",
    description:
      "Delivered web and mobile apps with Laravel, React, Flutter and MySQL — from requirements and prototyping to database and API design, testing and deployment.",
  },
];

export const education = [
  {
    period: "2022 — 2026",
    title: "BS Information Technology, major in Software Development",
    school: "Marinduque State University",
    honor: "Cum Laude",
  },
  {
    period: "2020 — 2022",
    title: "Information and Communications Technology (ICT) strand",
    school: "Marinduque Midwest College",
    honor: "With Honor",
  },
];
