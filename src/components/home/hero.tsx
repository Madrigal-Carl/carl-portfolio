import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { profile } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[min(calc(100dvh-81px),960px)] max-w-[1200px] flex-col justify-center gap-6 px-8 pb-20 pt-[72px]"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.08em] text-muted">{profile.role}</p>
      <h1 className="max-w-[960px] font-display text-[clamp(40px,6vw,76px)] font-semibold leading-[1.02] tracking-[-0.03em]">
        {profile.headline}
      </h1>
      <p className="max-w-[680px] text-[19px] leading-[1.55] text-muted">{profile.intro}</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <a
          href="#work"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-[22px] text-[15px] font-semibold text-white transition-colors hover:bg-ink/85"
        >
          View projects
          <ArrowDown className="size-4" aria-hidden />
        </a>
        <a
          href="#contact"
          className="inline-flex h-12 items-center px-[22px] text-[15px] font-semibold underline transition-colors hover:text-muted"
        >
          Get in touch
        </a>
        <SocialIcon href={profile.linkedin} src="/icons/tech/linkedin.svg" label={`${profile.name} on LinkedIn`} />
        <SocialIcon href={profile.github} src="/icons/tech/github.svg" label={`${profile.name} on GitHub`} />
      </div>
    </section>
  );
}

function SocialIcon({ href, src, label }: { href: string; src: string; label: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex size-12 items-center justify-center rounded-full border border-[#d4d4d4] transition-colors hover:border-ink"
    >
      <Image src={src} alt="" width={22} height={22} />
    </a>
  );
}
