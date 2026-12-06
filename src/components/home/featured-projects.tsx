import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Chip } from "@/components/chip";
import { MockupPair } from "@/components/mockup-pair";
import { SectionHeader } from "@/components/section-header";
import type { Project } from "@/lib/types";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto flex max-w-[1200px] flex-col gap-8 px-8 pb-[120px]">
      <SectionHeader
        id="work-title"
        label="02 — Projects"
        title="Selected projects"
        description="Problem, solution and result, project by project."
        divider
      />

      {lead && (
        <Link
          href={`/projects/${lead.slug}`}
          className="group flex flex-wrap items-center gap-8 rounded-[28px] bg-surface p-10"
        >
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
            <span className="font-display text-[15px] font-semibold tracking-[0.02em] text-muted">{lead.category}</span>
            <h3 className="font-display text-[40px] font-semibold leading-tight tracking-[-0.02em]">{lead.name}</h3>
            <p className="text-[17px] leading-[1.55] text-body">{lead.featured?.description}</p>
            <div className="flex flex-wrap gap-2">
              {lead.featured?.stack.map((item) => <Chip key={item}>{item}</Chip>)}
            </div>
            <CaseStudyCta />
          </div>
          <div className="min-w-0 flex-[2_1_460px]">
            <MockupPair label={lead.name} desktop={lead.mockup?.desktop} mobile={lead.mockup?.mobile} />
          </div>
        </Link>
      )}

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6">
        {rest.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex flex-col gap-3.5 rounded-[28px] border border-line p-8"
          >
            <div className="flex h-[220px] items-center justify-center rounded-2xl bg-surface p-5">
              <div className="w-[min(100%,300px)]">
                <MockupPair
                  label={project.name}
                  desktop={project.mockup?.desktop}
                  mobile={project.mockup?.mobile}
                  sizes="300px"
                />
              </div>
            </div>
            <span className="font-display text-[15px] font-semibold tracking-[0.02em] text-muted">{project.category}</span>
            <h3 className="font-display text-[28px] font-semibold">{project.name}</h3>
            <p className="text-base leading-normal text-body">{project.featured?.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.featured?.stack.map((item) => <Chip key={item}>{item}</Chip>)}
            </div>
            <CaseStudyCta />
          </Link>
        ))}
      </div>

      <Link
        href="/projects"
        className="mt-2 inline-flex h-12 items-center gap-2 self-center rounded-full border border-[#d4d4d4] px-6 text-[15px] font-semibold transition-colors hover:border-ink"
      >
        View all projects
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </section>
  );
}

function CaseStudyCta() {
  return (
    <span className="mt-1 inline-flex items-center gap-2 text-[15px] font-semibold underline-offset-4 group-hover:underline">
      View case study
      <ArrowRight className="size-4" aria-hidden />
    </span>
  );
}
