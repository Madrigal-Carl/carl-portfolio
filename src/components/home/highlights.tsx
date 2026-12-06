import { highlights } from "@/lib/site";

export function Highlights() {
  return (
    <section aria-label="Highlights" className="mx-auto max-w-[1200px] px-8 pb-24">
      <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-4">
        {highlights.map((item) => (
          <div key={item.label} className="flex min-w-0 flex-col gap-1.5 bg-white px-[clamp(16px,2.5vw,24px)] py-[clamp(20px,3vw,28px)]">
            <span className="font-display text-[clamp(30px,5vw,56px)] font-semibold leading-none tracking-[-0.03em]">
              {item.value}
            </span>
            <span className="mt-1.5 text-base font-semibold">{item.label}</span>
            <span className="text-sm leading-[1.45] text-muted">{item.detail}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
