import { Award } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { education } from "@/lib/site";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="edu-title"
      className="mx-auto flex max-w-[1200px] flex-col gap-8 px-8 pb-[120px]"
    >
      <SectionHeader id="edu-title" label="05 — Education" title="Education" divider />
      <ol className="flex flex-col border-b border-line">
        {education.map((item) => (
          <li key={item.title} className="flex flex-wrap gap-x-10 gap-y-3 border-t border-line py-7">
            <div className="flex-[1_1_200px] text-[15px] leading-normal text-muted">{item.period}</div>
            <div className="flex flex-[3_1_520px] flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col gap-1.5">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <span className="text-base text-body">{item.school}</span>
              </div>
              <span className="inline-flex h-[34px] items-center gap-1.5 rounded-full bg-ink px-3.5 text-sm font-semibold text-white">
                <Award className="size-4" aria-hidden />
                {item.honor}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
