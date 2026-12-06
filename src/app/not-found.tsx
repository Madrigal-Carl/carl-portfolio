import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-dvh max-w-[1200px] flex-col justify-center gap-6 px-8">
      <span className="font-display text-[15px] font-semibold text-muted">404</span>
      <h1 className="font-display text-[clamp(40px,6vw,72px)] font-semibold leading-[1.02] tracking-[-0.03em]">
        This page doesn&apos;t exist.
      </h1>
      <Link
        href="/projects"
        className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-ink px-[22px] text-[15px] font-semibold text-white"
      >
        <ArrowLeft className="size-4" aria-hidden />
        See all projects
      </Link>
    </main>
  );
}
