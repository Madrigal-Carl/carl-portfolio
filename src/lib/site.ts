import type { LucideIcon } from "lucide-react";
import { ArrowLeftRight, Database, Infinity as InfinityIcon, Layers, Radio, RefreshCw } from "lucide-react";

export const profile = {
  name: "Carl Madrigal",
  fullName: "Carl Salido Madrigal",
  role: "Full-Stack Developer · Laravel · React · Node.js",
  headline: "I build web and mobile apps that businesses run on.",
  intro:
    "I'm Carl, a full-stack developer who turns real-world problems into reliable web and mobile applications — taking each product from first idea to production, and building it to last.",
  /** Resume only (scripts/resume.mts): the site itself never shows it. */
  summary:
    "Full-stack developer who builds and deploys web and mobile apps with Laravel, React, Node.js and Flutter. Skilled in RESTful APIs, database design, real-time features, CI/CD and production deployment.",
  /** Resume only, like summary. It is in the downloadable CV, not on the pages. */
  phone: "0964 178 7140",
  email: "carlsalido.madrigal@gmail.com",
  linkedin: "https://www.linkedin.com/in/carl-madrigal-60b2063b2/",
  github: "https://github.com/Madrigal-Carl",
  cv: { href: "/cv/Carl-Madrigal-CV.pdf", fileName: "Carl-Madrigal-CV.pdf" },
};

/** Absolute base for link previews and the sitemap; override with NEXT_PUBLIC_SITE_URL if the domain changes. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://carl-madrigal.vercel.app";

export const homeNav = [
  { href: "#work", label: "Projects" },
  { href: "#stack", label: "Tech stack" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

/** Check these before publishing: recruiters may ask about them. */
export const highlights = [
  { value: "4", label: "Live apps", detail: "Regray, KapeKonek, AgriCentral and CarScanAI — open them today" },
  { value: "20+", label: "Projects built", detail: "Nine of them shown here as case studies" },
  { value: "3 yrs", label: "Building software", detail: "Shipping full-stack apps since Jan 2024" },
  { value: "BSIT", label: "Cum Laude graduate", detail: "Software Development, Marinduque State University, 2026" },
];

export type TechItem = {
  name: string;
  /** File name in /public/icons/tech (brand logo), or a Lucide icon for concepts. */
  logo?: string;
  icon?: LucideIcon;
};

/** Also the resume's Technical skills section, in this order. */
export const techStack: { title: string; items: TechItem[] }[] = [
  {
    title: "Languages & frameworks",
    items: [
      { name: "JavaScript", logo: "javascript.svg" },
      { name: "TypeScript", logo: "typescript.svg" },
      { name: "PHP", logo: "php.svg" },
      { name: "Python", logo: "python.svg" },
      { name: "React", logo: "react.svg" },
      { name: "Node.js", logo: "nodejs.svg" },
      { name: "Express", logo: "express.svg" },
      { name: "Laravel", logo: "laravel.svg" },
      { name: "Inertia", logo: "inertiajs.svg" },
      { name: "Livewire", logo: "livewire.svg" },
      { name: "TanStack Query", logo: "tanstack.svg" },
      { name: "Tailwind CSS", logo: "tailwindcss.svg" },
      { name: "Flutter", logo: "flutter.svg" },
      { name: "Dart", logo: "dart.svg" },
      { name: "FastAPI", logo: "fastapi.svg" },
      { name: "PyTorch", logo: "pytorch.svg" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "PostgreSQL", logo: "postgresql.svg" },
      { name: "MySQL", logo: "mysql.svg" },
      { name: "MongoDB", logo: "mongodb.svg" },
      { name: "SQLite", logo: "sqlite.svg" },
      { name: "Redis", logo: "redis.svg" },
      { name: "Mongoose", logo: "mongoose.svg" },
      { name: "Sequelize ORM", logo: "sequelize.svg" },
      { name: "Supabase", logo: "supabase.svg" },
    ],
  },
  {
    title: "Tools & cloud",
    items: [
      { name: "Git", logo: "git.svg" },
      { name: "GitHub", logo: "github.svg" },
      { name: "GitHub Actions", logo: "githubactions.svg" },
      { name: "Docker", logo: "docker.svg" },
      { name: "AWS S3", logo: "amazonwebservices.svg" },
      { name: "Vercel", logo: "vercel.svg" },
      { name: "Render", logo: "render.svg" },
      { name: "Postman", logo: "postman.svg" },
      { name: "Android Studio", logo: "androidstudio.svg" },
      { name: "Claude", logo: "claude.svg" },
    ],
  },
  {
    title: "Concepts",
    items: [
      { name: "REST APIs", icon: ArrowLeftRight },
      { name: "Real-time (WebSockets)", icon: Radio },
      { name: "Database design", icon: Database },
      { name: "MVC", icon: Layers },
      { name: "CI/CD", icon: InfinityIcon },
      { name: "Agile / Scrum", icon: RefreshCw },
    ],
  },
];

/** Also the resume's Experience section: each point is one bullet. */
export const experience = [
  {
    period: "Sep 2026 — Present",
    place: "Makati, Metro Manila",
    role: "Application Developer",
    company: "Regray Stones & Furnitures",
    points: [
      "Developed and deployed a CRM for client onboarding, quotation tracking and bookings.",
      "Set up and manage a centralized file server for departmental storage and file sharing.",
      "Provide IT support, system troubleshooting and staff training.",
    ],
  },
  {
    period: "Sep 2026 — Present",
    place: "Marinduque · Part-time",
    role: "Tech Lead",
    company: "Overseas Placement Association of the Philippines",
    points: [
      "Leading development of an AI-integrated job board for recruitment agencies and applicants.",
      "Coordinating development, code reviews and feature integration to keep quality high.",
    ],
  },
  {
    period: "Jan 2026 — Apr 2026",
    place: "Recto, Manila",
    role: "OJT Intern / Full-Stack Developer",
    company: "Informatics College",
    points: [
      "Led a student team that delivered two web applications and two Power Automate solutions.",
      "Worked across frontend, backend, testing and deployment for the whole development lifecycle.",
    ],
  },
  {
    period: "Jan 2024 — Aug 2026",
    place: "Marinduque",
    role: "Freelance Full-Stack Developer",
    company: "Self-employed",
    points: [
      "Delivered web and mobile apps with Laravel, React, Flutter and MySQL.",
      "Designed and optimized database structures and RESTful APIs.",
      "Worked with clients from requirements and prototyping to testing and deployment.",
    ],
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
