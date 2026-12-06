# Carl Madrigal — Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4** and **lucide-react**.
Every page is prerendered at build time, so the site is fully static and fast.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (all pages prerendered)
npm start          # serve the production build
npm run lint
```

Requires Node.js 20.9 or newer.

## Pages

| Route | File | What it shows |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Hero, highlights, draggable showcase, selected projects, tech stack, experience, education, contact |
| `/projects` | `src/app/projects/page.tsx` | Every project with All / Web apps / Mobile filters |
| `/projects/[slug]` | `src/app/projects/[slug]/page.tsx` | **One dynamic case study page used by every project** |

## Where the content lives

All text and images come from two data files — you rarely need to touch the components.

- **`src/lib/projects.ts`** — every project. One entry drives:
  - its card on the All projects page,
  - its card and showcase mockups on the home page (when it has `featured`),
  - its case study at `/projects/<slug>` (theme colours, problem, solution, result, product tour, live site or "Request a demo").
- **`src/lib/site.ts`** — your profile, links, CV, highlight numbers, tech stack, experience and education.

The shape of a project is documented in `src/lib/types.ts`.

### Add a new project

1. Put its images in `public/images/projects/<slug>/` (e.g. `mockup-desktop.webp`, `mockup-mobile.webp`, `screens/*.webp`).
2. Add an entry to the `projects` array in `src/lib/projects.ts` (copy an existing one).
3. That's it — `/projects/<slug>` is generated automatically at build time, and the project appears on the All projects page.
   Add `featured: { order, description, stack }` to also show it on the home page.

Tips:

- `liveUrl` set → the page shows "Live site" and a floating **Visit live site** button. Left out → "Demo on request" and a **Request a demo** email button.
- `theme.brand` / `accent` / `tint` recolour the whole case study (panel, labels, chips, stat cards, product tour, footer). Pick a `brand` dark enough for white text.
- Leave out `mockup` or a tour screen's `image` and the page shows dashed placeholders in the same layout.
- `solution.items[n]` is labelled "Answers problem n + 1", so keep them in the same order as `problem.items`.

## Still to fill in

Text in `[brackets]` inside `src/lib/projects.ts` is placeholder copy, for example:

- result numbers and "What I learned" for each project,
- CarScanAI's problem cards,
- Regray's problem cards (drafted from the resume — please confirm),
- mockups and product tour screenshots for every project except AgriCentral,
- theme colours for projects other than AgriCentral (currently stand-ins).

Also double-check the highlight numbers in `src/lib/site.ts` (`₱100K+`, `20+` projects).

## Deploy

Deploys to Vercel with no configuration. Set `NEXT_PUBLIC_SITE_URL` to your final domain (see `.env.example`) so link previews use absolute URLs.

## Credits

- Fonts: Inter and Space Grotesk, self-hosted from Fontsource (SIL Open Font License — see `src/app/fonts/`).
- Tech logos: Devicon and Simple Icons. UI icons: Lucide.
