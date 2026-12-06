import type { Metadata } from "next";
import { Suspense, type CSSProperties } from "react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { ProductTour } from "@/components/case-study/product-tour";
import {
  CaseIntro,
  FloatingCta,
  MockupPanel,
  NextProjectFooter,
  ProblemSection,
  ResultSection,
  SolutionSection,
} from "@/components/case-study/sections";
import { getNextProject, getProject, projects } from "@/lib/projects";

/** One page per project in src/lib/projects.ts, prerendered at build time. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — Case study`,
    description: project.lead,
    openGraph: {
      title: `${project.name} — Case study`,
      description: project.lead,
      images: project.mockup?.desktop ? [{ url: project.mockup.desktop.src }] : undefined,
    },
  };
}

// Header stays in the shared App Shell; the slug is read inside Suspense. The wrapping div (not the sticky header) is the scroll-to-top target.
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <div>
      <SiteHeader back={{ href: "/projects", label: "All projects" }} />
      <Suspense fallback={<main id="main" className="min-h-dvh" />}>
        <ProjectContent params={params} />
      </Suspense>
    </div>
  );
}

async function ProjectContent({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const theme = {
    "--brand": project.theme.brand,
    "--accent": project.theme.accent,
    "--tint": project.theme.tint,
  } as CSSProperties;

  return (
    <div style={theme}>
      <main id="main">
        <CaseIntro project={project} />
        <MockupPanel project={project} />
        <ProductTour projectName={project.name} title={project.tour.title} screens={project.tour.screens} />
        <ProblemSection project={project} />
        <SolutionSection project={project} />
        <ResultSection project={project} />
      </main>
      <NextProjectFooter next={getNextProject(project.slug)} />
      <FloatingCta project={project} />
    </div>
  );
}
