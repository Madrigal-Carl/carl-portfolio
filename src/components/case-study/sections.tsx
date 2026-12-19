import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { MockupPair } from "@/components/mockup-pair";
import { profile } from "@/lib/site";
import type { Project } from "@/lib/types";

const sectionLabel = "font-display text-base font-semibold text-accent";
const sectionTitle = "font-display text-[40px] font-semibold leading-[1.1] tracking-[-0.02em]";
const introText = "text-lg leading-[1.6] text-body";

export function CaseIntro({ project }: { project: Project }) {
  const meta = [
    { label: "Role", value: project.meta.role },
    { label: "Timeline", value: project.meta.timeline },
    { label: "Platform", value: project.meta.platform },
  ];

  return (
    <section className="mx-auto flex max-w-[1200px] flex-col gap-6 px-8 pb-12 pt-14">
      <p className="text-sm font-semibold uppercase tracking-[0.08em] text-muted">Case study · {project.eyebrow}</p>
      <h1 className="font-display text-[clamp(48px,7vw,88px)] font-semibold leading-none tracking-[-0.03em]">
        {project.name}
      </h1>
      <p className="max-w-[760px] text-[21px] leading-normal text-body">{project.lead}</p>
      <dl className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 border-t border-line pt-7">
        {meta.map((item) => (
          <div key={item.label}>
            <dt className="mb-1.5 text-[13px] text-muted">{item.label}</dt>
            <dd className="font-semibold">{item.value}</dd>
          </div>
        ))}
        <div>
          <dt className="mb-1.5 text-[13px] text-muted">{project.liveUrl ? "Live site" : "Availability"}</dt>
          <dd className="whitespace-nowrap font-semibold">
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="underline transition-colors hover:text-muted">
                {project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </a>
            ) : (
              "Demo on request"
            )}
          </dd>
        </div>
        {project.repos && (
          <div>
            <dt className="mb-1.5 text-[13px] text-muted">Source code</dt>
            <dd className="flex flex-col gap-1 font-semibold">
              {project.repos.map((repo) => (
                <a key={repo} href={repo} target="_blank" rel="noopener noreferrer" className="underline transition-colors hover:text-muted">
                  {repo.split("/").pop()}
                </a>
              ))}
            </dd>
          </div>
        )}
      </dl>
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-2 text-[13px] text-muted">Built with</span>
        {project.stack.map((item) => (
          <span key={item} className="rounded-full bg-tint px-3 py-1.5 text-sm font-medium text-brand">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

export function MockupPanel({ project }: { project: Project }) {
  return (
    <section aria-label="Project mockups" className="mx-auto max-w-[1264px] px-8 pb-28">
      <div className="flex justify-center rounded-[32px] bg-brand p-[clamp(24px,6vw,72px)]">
        <div className="w-full max-w-[920px]">
          <MockupPair
            label={project.name}
            desktop={project.mockup?.desktop}
            mobile={project.mockup?.mobile}
            sizes="(max-width: 1024px) 85vw, 790px"
            priority
          />
        </div>
      </div>
    </section>
  );
}

export function ProblemSection({ project }: { project: Project }) {
  const { problem } = project;
  return (
    <section className="mx-auto flex max-w-[1200px] flex-wrap gap-10 px-8 py-28">
      <div className="flex flex-[1_1_280px] flex-col gap-3">
        <span className={sectionLabel}>01 — Main problems to solve</span>
        <h2 className={sectionTitle}>{problem.title}</h2>
      </div>
      <div className="flex min-w-0 flex-[2_1_520px] flex-col gap-6">
        <p className={introText}>{problem.intro}</p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
          {problem.items.map((item) => (
            <div key={item.title} className="flex flex-col gap-2 rounded-[20px] bg-tint p-6">
              <h3 className="text-[17px] font-semibold">{item.title}</h3>
              <p className="text-[15px] leading-normal text-body">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SolutionSection({ project }: { project: Project }) {
  const { solution } = project;
  return (
    <section className="bg-tint py-28">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-8">
        <div className="flex flex-wrap gap-10">
          <div className="flex flex-[1_1_280px] flex-col gap-3">
            <span className={sectionLabel}>02 — The solution</span>
            <h2 className={sectionTitle}>{solution.title}</h2>
          </div>
          <p className={`flex-[2_1_520px] ${introText}`}>{solution.intro}</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
          {solution.items.map((item, index) => (
            <div key={item.title} className="flex flex-col gap-2.5 rounded-[20px] bg-white px-6 py-7">
              <span className="font-display text-[15px] font-semibold text-accent">Answers problem {index + 1}</span>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-[15px] leading-normal text-body">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-5 rounded-3xl bg-white p-8">
          <h3 className="font-display text-[22px] font-semibold">Key features</h3>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-x-8 gap-y-3">
            {solution.features.map((feature) => (
              <li key={feature} className="flex items-baseline gap-2.5 text-base leading-normal text-body">
                <span aria-hidden className="size-1.5 flex-none -translate-y-0.5 rounded-full bg-accent" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ResultSection({ project }: { project: Project }) {
  const { result } = project;
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col gap-10 px-8 py-28">
      <div className="flex flex-wrap gap-10">
        <div className="flex flex-[1_1_280px] flex-col gap-3">
          <span className={sectionLabel}>03 — The result</span>
          <h2 className={sectionTitle}>{result.title}</h2>
        </div>
        <p className={`flex-[2_1_520px] ${introText}`}>{result.summary}</p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-4">
        {result.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-2 rounded-3xl bg-tint p-8">
            <span className="font-display text-[52px] font-semibold tracking-[-0.02em] text-accent">{stat.value}</span>
            <span className="text-[15px] text-muted">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function NextProjectFooter({ next }: { next?: Project }) {
  return (
    <footer className="border-t border-white/12 bg-[color-mix(in_srgb,var(--brand)_72%,#000)] text-white">
      <Link
        href={next ? `/projects/${next.slug}` : "/projects"}
        className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-8 py-[72px] transition-opacity hover:opacity-85"
      >
        <span className="flex flex-col gap-2">
          <span className="text-sm text-white/70">{next ? "Next project" : "Keep exploring"}</span>
          <span className="font-display text-[44px] font-semibold tracking-[-0.02em]">{next ? next.name : "All projects"}</span>
        </span>
        <ArrowRight className="size-10" strokeWidth={1.6} aria-hidden />
      </Link>
    </footer>
  );
}

export function FloatingCta({ project }: { project: Project }) {
  const className =
    "fixed bottom-6 right-6 z-50 inline-flex h-[52px] items-center gap-2.5 rounded-full border border-white/30 bg-brand pl-6 pr-[22px] text-[15px] font-semibold text-white shadow-[0_10px_30px_rgba(0,0,0,0.28)] transition-transform hover:-translate-y-0.5";

  if (project.liveUrl) {
    return (
      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={className}>
        Visit live site
        <ArrowUpRight className="size-[18px]" aria-hidden />
      </a>
    );
  }

  const subject = encodeURIComponent(`${project.name} demo request`);
  return (
    <a href={`mailto:${profile.email}?subject=${subject}`} className={className}>
      <Mail className="size-[18px]" aria-hidden />
      Request a demo
    </a>
  );
}
