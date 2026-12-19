import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { projects } from "@/lib/projects";
import { profile } from "@/lib/site";

export const metadata: Metadata = {
  title: "Selected projects",
  description: "Web platforms, mobile apps and AI tools by Carl Madrigal.",
};

export default function ProjectsPage() {
  const cards = projects.map((project) => ({
    slug: project.slug,
    name: project.name,
    tags: project.tags,
    summary: project.summary,
    desktop: project.mockup?.desktop,
    mobile: project.mockup?.mobile,
  }));

  return (
    <div>
      <SiteHeader back={{ href: "/", label: "Home" }} />
      <main id="main" className="mx-auto max-w-[1200px] px-8 pb-[120px] pt-16">
        <div className="flex flex-col gap-5">
          <span className="font-display text-[15px] font-semibold text-muted">Projects</span>
          <h1 className="font-display text-[clamp(40px,6vw,72px)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Selected projects
          </h1>
          <p className="max-w-[640px] text-[19px] leading-[1.55] text-muted">
            Web platforms, mobile apps and AI tools I&apos;ve designed, built and shipped — from client systems to school and
            side projects.
          </p>
        </div>
        <ProjectsExplorer projects={cards} />
      </main>
      <footer className="bg-ink text-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6 px-8 py-[72px]">
          <h2 className="font-display text-[clamp(28px,4vw,44px)] font-semibold tracking-[-0.02em]">Have a project in mind?</h2>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-12 items-center rounded-full bg-white px-[22px] text-[15px] font-semibold text-ink transition-colors hover:bg-white/85"
          >
            {profile.email}
          </a>
        </div>
      </footer>
    </div>
  );
}
