import { SectionHeader } from "@/components/section-header";
import { experience } from "@/lib/site";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="exp-title"
      className="mx-auto flex max-w-[1200px] flex-col gap-8 px-8 pb-[120px] pt-24"
    >
      <SectionHeader id="exp-title" label="04 — Experience" title="Where I've worked" />
      <ol className="flex flex-col border-b border-line">
        {experience.map((item) => (
          <li
            key={`${item.role}-${item.company}`}
            className="flex flex-wrap gap-x-10 gap-y-3 border-t border-line py-7"
          >
            <div className="flex-[1_1_200px] text-[15px] leading-normal text-muted">
              {item.period}
              <br />
              {item.place}
            </div>
            <div className="flex flex-[3_1_520px] flex-col gap-2">
              <h3 className="text-xl font-semibold">
                {item.role} <span className="font-normal text-muted">· {item.company}</span>
              </h3>
              <ul className="flex list-disc flex-col gap-1 pl-5 text-base leading-[1.6] text-body">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
