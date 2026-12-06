"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Chip } from "@/components/chip";
import { MockupPair } from "@/components/mockup-pair";
import type { ImageAsset, ProjectTag } from "@/lib/types";

export type ProjectCard = {
  slug: string;
  name: string;
  tags: ProjectTag[];
  summary: string;
  desktop?: ImageAsset;
  mobile?: ImageAsset;
};

const FILTERS: { id: "all" | ProjectTag; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web apps" },
  { id: "mobile", label: "Mobile" },
];

const TAG_LABELS: Record<ProjectTag, string> = { web: "Web app", mobile: "Mobile" };

export function ProjectsExplorer({ projects }: { projects: ProjectCard[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const shown = projects.filter((project) => filter === "all" || project.tags.includes(filter));

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mt-3 flex flex-wrap gap-2">
        {FILTERS.map((item) => {
          const count = item.id === "all" ? projects.length : projects.filter((p) => p.tags.includes(item.id as ProjectTag)).length;
          const active = item.id === filter;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.id)}
              className={`h-10 cursor-pointer rounded-full border px-[18px] text-sm font-semibold transition-colors ${
                active ? "border-ink bg-ink text-white" : "border-[#d4d4d4] bg-white text-ink hover:border-ink"
              }`}
            >
              {item.label} · {count}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-6">
        {shown.map((project, index) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="flex flex-col gap-3.5 rounded-[28px] border border-line bg-white p-8 transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_14px_34px_rgba(18,18,18,0.08)]"
          >
            <div className="flex h-[220px] items-center justify-center">
              <div className="w-[min(100%,300px)]">
                <MockupPair label={project.name} desktop={project.desktop} mobile={project.mobile} sizes="300px" priority={index === 0} />
              </div>
            </div>
            <h2 className="font-display text-[28px] font-semibold">{project.name}</h2>
            <p className="text-base leading-normal text-body">{project.summary}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => <Chip key={tag}>{TAG_LABELS[tag]}</Chip>)}
            </div>
            <span className="mt-auto inline-flex items-center gap-2 pt-1 text-[15px] font-semibold">
              View case study
              <ArrowRight className="size-4" aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
