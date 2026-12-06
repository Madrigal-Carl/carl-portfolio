import Image from "next/image";
import type { ImageAsset } from "@/lib/types";

type MockupPairProps = {
  label: string;
  desktop?: ImageAsset;
  mobile?: ImageAsset;
  /** Rendered width hint for next/image, e.g. "(max-width: 768px) 90vw, 760px". */
  sizes?: string;
  priority?: boolean;
};

/**
 * Laptop + phone mockups overlapping in one 5:3 frame. Everything is sized in
 * percentages, so the group scales as one piece on every screen size. Missing
 * images show dashed placeholders in the same layout.
 */
export function MockupPair({ label, desktop, mobile, sizes = "(max-width: 768px) 90vw, 760px", priority }: MockupPairProps) {
  return (
    <figure role="group" aria-label={`${label} on desktop and mobile`} className="relative m-0 aspect-[5/3] w-full">
      {desktop ? (
        <Image
          src={desktop.src}
          width={desktop.width}
          height={desktop.height}
          alt={`${label} on a laptop`}
          sizes={sizes}
          preload={priority}
          className="absolute left-0 top-0 h-auto w-[86%]"
        />
      ) : (
        <div
          aria-hidden
          className="absolute left-[2%] top-[2%] flex aspect-[16/10] w-[82%] items-center justify-center rounded-[4%/6%] border-2 border-dashed border-[#b8bdc4] bg-[#f8f9fa] text-[clamp(10px,1.6vw,14px)] font-semibold text-[#6b7079]"
        >
          {label}
        </div>
      )}
      {mobile ? (
        <Image
          src={mobile.src}
          width={mobile.width}
          height={mobile.height}
          alt={`${label} on a phone`}
          sizes="(max-width: 768px) 25vw, 240px"
          preload={priority}
          className="absolute bottom-0 right-0 h-auto w-[26%] drop-shadow-[0_12px_24px_rgba(0,0,0,0.18)]"
        />
      ) : (
        <div
          aria-hidden
          className="absolute bottom-0 right-[2%] aspect-[9/19] w-[22%] rounded-[16%/8%] border-2 border-dashed border-[#b8bdc4] bg-white"
        />
      )}
    </figure>
  );
}
