import { SiteHeader } from "@/components/site-header";
import { SectionHeader } from "@/components/section-header";
import { Hero } from "@/components/home/hero";
import { Highlights } from "@/components/home/highlights";
import { Showcase } from "@/components/home/showcase";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { TechStack } from "@/components/home/tech-stack";
import { Experience } from "@/components/home/experience";
import { Education } from "@/components/home/education";
import { ContactFooter } from "@/components/home/contact-footer";
import { getCaseStudyOrder, getFeaturedProjects } from "@/lib/projects";

export default function HomePage() {
  const featured = getFeaturedProjects();
  const showcase = getCaseStudyOrder().map((project) => ({
    slug: project.slug,
    name: project.name,
    category: project.category,
    desktop: project.mockup?.desktop,
    mobile: project.mockup?.mobile,
  }));

  return (
    <div>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Highlights />
        <section aria-labelledby="showcase-title" className="flex flex-col gap-8 overflow-hidden pb-[120px]">
          <div className="mx-auto w-full max-w-[1200px] px-8 pt-6">
            <SectionHeader id="showcase-title" label="01 — Showcase" title="Work at a glance" />
          </div>
          <Showcase items={showcase} />
        </section>
        <FeaturedProjects projects={featured} />
        <TechStack />
        <Experience />
        <Education />
      </main>
      <ContactFooter />
    </div>
  );
}
