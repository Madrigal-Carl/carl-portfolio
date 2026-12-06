"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import type { ImageAsset } from "@/lib/types";

export type ShowcaseItem = {
  slug: string;
  name: string;
  category: string;
  desktop?: ImageAsset;
  mobile?: ImageAsset;
};

type RowState = {
  offset: number | null;
  dragging: boolean;
  moved: boolean;
  hovering: boolean;
  startX: number;
  startOffset: number;
  pointerId: number;
};

const DRAG_THRESHOLD = 6;

/**
 * Two auto-scrolling rows: desktops move left-to-right, phones right-to-left.
 * Rows pause on hover, can be dragged or swiped, and each mockup links to its case study.
 */
export function Showcase({ items }: { items: ShowcaseItem[] }) {
  // Repeat the list so each half of the track is wider than the screen, then double it for a seamless loop.
  const deskHalf = [...items, ...items];
  const mobHalf = [...items, ...items, ...items];

  return (
    <div className="flex flex-col gap-6">
      <MarqueeRow direction={1} speed={40}>
          {[...deskHalf, ...deskHalf].map((item, index) => (
            <Link
              key={`${item.slug}-d-${index}`}
              href={`/projects/${item.slug}`}
              draggable={false}
              tabIndex={index < deskHalf.length ? 0 : -1}
              aria-hidden={index >= deskHalf.length}
              className="group flex w-[380px] flex-none flex-col gap-3 md:w-[560px]"
            >
              <div className="flex h-[260px] items-center md:h-[380px] justify-center transition-transform duration-300 group-hover:-translate-y-1.5">
                {item.desktop ? (
                  <Image
                    src={item.desktop.src}
                    width={item.desktop.width}
                    height={item.desktop.height}
                    alt={`${item.name} desktop mockup`}
                    draggable={false}
                    sizes="(max-width: 767px) 380px, 560px"
                    className="pointer-events-none max-h-full w-auto max-w-full object-contain"
                  />
                ) : (
                  <div className="flex h-[82%] w-[86%] items-center justify-center rounded-xl border-2 border-dashed border-[#bdbdbd] text-sm text-muted">
                    {item.name} · desktop mockup
                  </div>
                )}
              </div>
              <span className="flex justify-between text-sm text-muted">
                <span className="font-semibold text-ink">{item.name}</span>
                <span>{item.category}</span>
              </span>
            </Link>
          ))}
      </MarqueeRow>

      <MarqueeRow direction={-1} speed={45}>
          {[...mobHalf, ...mobHalf].map((item, index) => (
            <Link
              key={`${item.slug}-m-${index}`}
              href={`/projects/${item.slug}`}
              draggable={false}
              tabIndex={index < mobHalf.length ? 0 : -1}
              aria-hidden={index >= mobHalf.length}
              aria-label={item.name}
              className="group block w-[160px] flex-none md:w-[240px]"
            >
              <div className="flex h-[310px] items-center md:h-[460px] justify-center transition-transform duration-300 group-hover:-translate-y-1.5">
                {item.mobile ? (
                  <Image
                    src={item.mobile.src}
                    width={item.mobile.width}
                    height={item.mobile.height}
                    alt={`${item.name} mobile mockup`}
                    draggable={false}
                    sizes="(max-width: 767px) 160px, 240px"
                    className="pointer-events-none max-h-full w-auto max-w-full object-contain"
                  />
                ) : (
                  <div className="flex h-[86%] w-[70%] items-center justify-center rounded-[28px] border-2 border-dashed border-[#bdbdbd] p-3 text-center text-[13px] text-muted">
                    {item.name} · mobile
                  </div>
                )}
              </div>
            </Link>
          ))}
      </MarqueeRow>
    </div>
  );
}

function MarqueeRow({ direction, speed, children }: { direction: 1 | -1; speed: number; children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const state = useRef<RowState>({
    offset: null,
    dragging: false,
    moved: false,
    hovering: false,
    startX: 0,
    startOffset: 0,
    pointerId: 0,
  });

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = 0;

    const tick = (time: number) => {
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      const track = trackRef.current;
      const row = state.current;
      if (track) {
        const half = track.scrollWidth / 2;
        if (half > 0) {
          if (row.offset === null) row.offset = direction > 0 ? -half : 0;
          if (!row.dragging && !row.hovering && !still) row.offset += direction * speed * dt;
          row.offset = ((row.offset % half) - half) % half;
          track.style.transform = `translate3d(${row.offset}px, 0, 0)`;
        }
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [direction, speed]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const row = state.current;
    row.dragging = true;
    row.moved = false;
    row.startX = event.clientX;
    row.startOffset = row.offset ?? 0;
    row.pointerId = event.pointerId;
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const row = state.current;
    if (!row.dragging) return;
    const dx = event.clientX - row.startX;
    if (!row.moved && Math.abs(dx) > DRAG_THRESHOLD) {
      row.moved = true;
      event.currentTarget.setPointerCapture(row.pointerId);
    }
    if (row.moved) row.offset = row.startOffset + dx;
  };
  const stopDrag = () => {
    state.current.dragging = false;
  };
  const onPointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") state.current.hovering = true;
  };
  const onPointerLeave = () => {
    state.current.hovering = false;
    state.current.dragging = false;
  };
  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    // A drag should never count as a click on a mockup.
    if (state.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      state.current.moved = false;
    }
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onClickCapture={onClickCapture}
      className="cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing"
    >
      <div ref={trackRef} className="flex w-max select-none gap-6 pr-6 will-change-transform">
        {children}
      </div>
    </div>
  );
}
