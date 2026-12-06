import { profile } from "@/lib/site";

export function ContactFooter() {
  const link = "text-[#c9c9c9] transition-colors hover:text-white hover:underline";

  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7 px-8 py-[88px]">
        <span className="font-display text-[15px] font-semibold text-[#c9c9c9]">06 — Contact</span>
        <h2 className="max-w-[760px] font-display text-[clamp(36px,5vw,60px)] font-semibold leading-tight tracking-[-0.02em]">
          Have a problem worth solving? Let&apos;s talk.
        </h2>
        <div className="flex flex-wrap gap-7 text-base">
          <a href={`mailto:${profile.email}`} className="text-white underline">
            {profile.email}
          </a>
          <a href={profile.cv.href} download={profile.cv.fileName} className={link}>
            Download CV
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
