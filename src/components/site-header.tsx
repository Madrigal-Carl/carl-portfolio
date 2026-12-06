"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { CvButton } from "@/components/cv-button";
import { homeNav, profile } from "@/lib/site";

type SiteHeaderProps = {
  /** Sub-pages show a back link on the left instead of the home navigation. */
  back?: { href: string; label: string };
};

export function SiteHeader({ back }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="sticky top-0 z-40 border-b border-hairline bg-white/90 backdrop-blur-md">
      <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-8 py-[18px]">
        {back ? (
          <Link
            href={back.href}
            className="inline-flex items-center gap-2 text-[15px] font-semibold transition-colors hover:text-muted"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {back.label}
          </Link>
        ) : (
          <a href="#top" className="font-display text-xl font-bold tracking-[-0.01em]">
            {profile.name}
          </a>
        )}

        {back ? (
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/" className="font-display text-xl font-bold transition-colors hover:text-muted">
              {profile.name}
            </Link>
            <CvButton />
          </div>
        ) : (
          <>
            <div className="hidden flex-wrap items-center gap-7 md:flex">
              <nav aria-label="Main" className="flex flex-wrap gap-6 text-[15px] font-medium">
                {homeNav.map((item) => (
                  <a key={item.href} href={item.href} className="transition-colors hover:text-muted">
                    {item.label}
                  </a>
                ))}
              </nav>
              <CvButton />
            </div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex size-11 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-xl border border-[#d4d4d4] bg-white md:hidden"
            >
              <span
                className={`h-0.5 w-[18px] rounded bg-ink transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`}
              />
              <span className={`h-0.5 w-[18px] rounded bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span
                className={`h-0.5 w-[18px] rounded bg-ink transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
              />
            </button>
          </>
        )}
      </header>

      {!back && (
        <div
          id="mobile-menu"
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity,transform] duration-300 ease-out md:hidden ${
            open ? "grid-rows-[1fr] translate-y-0 opacity-100" : "grid-rows-[0fr] -translate-y-2 opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <nav aria-label="Mobile" className="flex flex-col px-6 pb-6 pt-1">
              {homeNav.map((item) => (
                <a key={item.href} href={item.href} onClick={close} className="border-b border-hairline py-3.5 text-[17px] font-semibold">
                  {item.label}
                </a>
              ))}
              <CvButton variant="solid" onClick={close} className="mt-5 w-full" />
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
