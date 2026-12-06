import Image from "next/image";
import { Chip } from "@/components/chip";
import { SectionHeader } from "@/components/section-header";
import { techStack } from "@/lib/site";

export function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="bg-panel pb-[120px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-8 pt-24">
        <SectionHeader
          id="stack-title"
          label="03 — Tech stack"
          title="Tools I build with"
          description="The languages, databases and tools I use to take apps from idea to production."
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-5">
          {techStack.map((group) => (
            <div key={group.title} className="flex flex-col gap-[18px] rounded-3xl bg-white p-7">
              <h3 className="text-lg font-semibold">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Chip key={item.name}>
                      {item.logo ? (
                        <Image src={`/icons/tech/${item.logo}`} alt="" width={18} height={18} className="size-[18px]" />
                      ) : Icon ? (
                        <Icon className="size-[18px] text-body" strokeWidth={1.8} aria-hidden />
                      ) : null}
                      {item.name}
                    </Chip>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
