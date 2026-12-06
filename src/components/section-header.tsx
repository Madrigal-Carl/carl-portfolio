type SectionHeaderProps = {
  id?: string;
  label: string;
  title: string;
  description?: string;
  /** Adds the thin divider line used between home sections. */
  divider?: boolean;
};

export function SectionHeader({ id, label, title, description, divider = false }: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-4 ${divider ? "border-t border-line pt-6" : ""}`}
    >
      <div className="flex flex-col gap-2.5">
        <span className="font-display text-[15px] font-semibold tracking-[0.02em] text-muted">{label}</span>
        <h2 id={id} className="font-display text-[44px] font-semibold leading-tight tracking-[-0.02em]">
          {title}
        </h2>
      </div>
      {description && <p className="max-w-[420px] text-base text-muted">{description}</p>}
    </div>
  );
}
