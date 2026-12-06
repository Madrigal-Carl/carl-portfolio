import type { ReactNode } from "react";

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-[34px] items-center gap-2 rounded-full border border-line bg-white px-3.5 text-sm font-medium">
      {children}
    </span>
  );
}
