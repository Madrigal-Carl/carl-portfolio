import type { Metadata } from "next";
import { profile, siteUrl } from "@/lib/site";
import "./globals.css";

/** The whole portfolio is static: every page, including each case study, is prerendered at build time. */
export const ensureStatic = "navigation";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Full-Stack Developer`,
    template: `%s — ${profile.name}`,
  },
  description: profile.intro,
  openGraph: {
    type: "website",
    title: `${profile.name} — Full-Stack Developer`,
    description: profile.intro,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
