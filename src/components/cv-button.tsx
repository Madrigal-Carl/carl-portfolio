import { Download } from "lucide-react";
import { profile } from "@/lib/site";

type CvButtonProps = {
  variant?: "outline" | "solid";
  className?: string;
  onClick?: () => void;
  tabIndex?: number;
};

export function CvButton({ variant = "outline", className = "", onClick, tabIndex }: CvButtonProps) {
  const styles =
    variant === "solid"
      ? "h-12 bg-ink text-white hover:bg-ink/85"
      : "h-11 border border-[#d4d4d4] text-ink hover:border-ink";

  return (
    <a
      href={profile.cv.href}
      download={profile.cv.fileName}
      onClick={onClick}
      tabIndex={tabIndex}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-[18px] text-sm font-semibold transition-colors ${styles} ${className}`}
    >
      <Download className="size-4" aria-hidden />
      Download CV
    </a>
  );
}
