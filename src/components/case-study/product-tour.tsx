"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { TourScreen } from "@/lib/types";

type ProductTourProps = {
  projectName: string;
  title: string;
  screens: TourScreen[];
};

const SWIPE_THRESHOLD = 50;

/**
 * Centre-stage carousel: the current screen sits in the middle while its neighbours
 * peek in at the edges. Clicking the centre screen opens a full-screen view.
 */
export function ProductTour({ projectName, title, screens }: ProductTourProps) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const swipe = useRef({ startX: 0, swiped: false });
  const closeRef = useRef<HTMLButtonElement>(null);

  const count = screens.length;
  const current = screens[index];
  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);
  const prev = useCallback(() => go(index - 1), [go, index]);
  const next = useCallback(() => go(index + 1), [go, index]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, prev, next]);

  if (count === 0) return null;

  const onPointerDown = (event: PointerEvent) => {
    swipe.current.startX = event.clientX;
  };
  const onPointerUp = (event: PointerEvent) => {
    const dx = event.clientX - swipe.current.startX;
    if (Math.abs(dx) > SWIPE_THRESHOLD) {
      swipe.current.swiped = true;
      if (dx < 0) next();
      else prev();
    }
  };
  const onSlideClick = (slide: number) => {
    if (swipe.current.swiped) {
      swipe.current.swiped = false;
      return;
    }
    if (slide !== index) go(slide);
    else if (screens[slide].image) setOpen(true);
  };

  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <section aria-labelledby="tour-title" className="overflow-hidden bg-brand pb-24 pt-28 text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex flex-col gap-3">
            <span className="font-display text-base font-semibold text-white/70">Product tour</span>
            <h2 id="tour-title" className="font-display text-[40px] font-semibold leading-[1.1] tracking-[-0.02em]">
              {title}
            </h2>
          </div>
          <div className="flex items-baseline gap-3 tabular-nums" aria-live="polite">
            <span className="font-display text-[32px] font-semibold tracking-[-0.02em]">{pad(index + 1)}</span>
            <span className="text-[15px] text-white/60">/ {pad(count)}</span>
          </div>
        </div>

        <div className="relative touch-pan-y" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <div
            className="tour-track flex w-full gap-6 transition-transform duration-[600ms] ease-[cubic-bezier(.22,.61,.36,1)]"
            style={{ transform: `translateX(calc((100% - var(--w)) / 2 - ${index} * (var(--w) + 24px)))` }}
          >
            {screens.map((screen, slide) => {
              const active = slide === index;
              return (
                <button
                  key={screen.name}
                  type="button"
                  tabIndex={active ? 0 : -1}
                  onClick={() => onSlideClick(slide)}
                  aria-label={
                    active
                      ? screen.image
                        ? `View the ${screen.name} screen larger`
                        : `${screen.name} screen, screenshot coming soon`
                      : `Go to the ${screen.name} screen`
                  }
                  className={`tour-slide relative aspect-[1600/919] transition-[opacity,transform] duration-500 ${
                    active ? "scale-100 cursor-zoom-in opacity-100" : "scale-[.94] cursor-pointer opacity-35"
                  }`}
                >
                  {screen.image ? (
                    <Image
                      src={screen.image.src}
                      alt={`${projectName} ${screen.name} screen`}
                      fill
                      draggable={false}
                      sizes="(max-width: 640px) 88vw, 920px"
                      // drop-shadow follows the screenshot, not the transparent letterbox around it
                      className={`select-none object-contain transition-[filter] duration-500 ${
                        active ? "drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]" : ""
                      }`}
                    />
                  ) : (
                    <span className="flex size-full items-center justify-center rounded-[14px] border-2 border-dashed border-[#bdbdbd] text-[15px] font-medium text-muted">
                      [Add screenshot · {screen.name}]
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <TourButton side="left" label="Previous screen" onClick={prev} />
          <TourButton side="right" label="Next screen" onClick={next} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <div className="flex items-center gap-2.5 text-[17px] font-semibold">
            {current.name}
            {current.image && (
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/60">
                <Maximize2 className="size-3.5" aria-hidden />
                Click the screen to enlarge
              </span>
            )}
          </div>
          <div className="flex max-w-[420px] flex-[1_1_280px] gap-1.5" role="group" aria-label="Choose a screen">
            {screens.map((screen, slide) => (
              <button
                key={screen.name}
                type="button"
                onClick={() => go(slide)}
                aria-label={`Show the ${screen.name} screen`}
                aria-current={slide === index}
                className={`h-1 flex-1 cursor-pointer rounded-sm transition-colors ${
                  slide === index ? "bg-white" : "bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {open && current.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.name} screen, enlarged`}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex animate-[fade-in_.25s_ease] items-center justify-center bg-[rgba(10,10,10,0.9)] px-3 pb-[88px] pt-[72px] sm:px-[88px] sm:pb-[72px]"
        >
          <span className="absolute left-6 top-7 text-sm font-medium text-[#e5e5e5]">
            {index + 1} / {count} · {current.name}
          </span>
          <div className="relative size-full" onClick={(event) => event.stopPropagation()}>
            <Image
              src={current.image.src}
              alt={`${projectName} ${current.name} screen`}
              fill
              sizes="100vw"
              className="rounded-[10px] object-contain"
            />
          </div>
          <LightboxButton className="left-5 max-sm:bottom-5 sm:top-1/2 sm:-translate-y-1/2" label="Previous screen" onClick={prev}>
            <ChevronLeft className="size-6" aria-hidden />
          </LightboxButton>
          <LightboxButton className="right-5 max-sm:bottom-5 sm:top-1/2 sm:-translate-y-1/2" label="Next screen" onClick={next}>
            <ChevronRight className="size-6" aria-hidden />
          </LightboxButton>
          <LightboxButton ref={closeRef} className="right-4 top-4" label="Close" onClick={() => setOpen(false)}>
            <X className="size-6" aria-hidden />
          </LightboxButton>
        </div>
      )}
    </section>
  );
}

function TourButton({ side, label, onClick }: { side: "left" | "right"; label: string; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-transform hover:scale-105 sm:size-[52px] ${
        side === "left" ? "left-0 sm:left-[4%]" : "right-0 sm:right-[4%]"
      }`}
    >
      <Icon className="size-[22px]" aria-hidden />
    </button>
  );
}

function LightboxButton({
  className,
  label,
  onClick,
  children,
  ref,
}: {
  className: string;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  ref?: React.Ref<HTMLButtonElement>;
}) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      className={`absolute flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 ${className}`}
    >
      {children}
    </button>
  );
}
