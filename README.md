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
npm run cv         # rebuild public/cv/Carl-Madrigal-CV.pdf from the site data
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

### The resume is generated from the site

`scripts/resume.mts` builds a one-page resume from `site.ts` (summary, skills, experience, education) and three projects from `projects.ts` (`resumeProjects` at the top of the script), and prints it to PDF with Microsoft Edge. Edit the site data, then:

```bash
npm run cv                                             # the CV the site links to
node scripts/resume.mts ~/Downloads/RESUME_PHOTO.pdf path/to/photo.jpg   # a copy with a photo
```

The script fails if the resume no longer fits on one page.

The shape of a project is documented in `src/lib/types.ts`.

### Add a new project

1. Put its images in `public/images/projects/<slug>/` (e.g. `mockup-desktop.webp`, `mockup-mobile.webp`, `screens/*.webp`).
2. Add an entry to the `projects` array in `src/lib/projects.ts` (copy an existing one).
3. That's it — `/projects/<slug>` is generated automatically at build time, and the project appears on the All projects page.
   Add `featured: { order, description, stack }` to also show it on the home page.

Tips:

- `repos` lists public GitHub repos, shown as "Source code" links. Leave it out for private client code.
- `liveUrl` set → the page shows "Live site" and a floating **Visit live site** button. Left out → "Demo on request" and a **Request a demo** email button.
- `theme.brand` / `accent` / `tint` recolour the whole case study (panel, labels, chips, stat cards, product tour, footer). Pick a `brand` dark enough for white text.
- Leave out `mockup` or a tour screen's `image` and the page shows dashed placeholders in the same layout.
- `solution.items[n]` is labelled "Answers problem n + 1", so keep them in the same order as `problem.items`.

## Deploy

Deploys to Vercel with no configuration. URLs in link previews, `sitemap.xml` and `robots.txt` default to `https://carl-madrigal.vercel.app`; set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) if the domain changes.

The downloadable CV is `public/cv/Carl-Madrigal-CV.pdf` — run `npm run cv` after changing the site data, and commit the new PDF.

## Credits

- Fonts: Inter and Space Grotesk, self-hosted from Fontsource (SIL Open Font License — see `src/app/fonts/`). The resume uses Poppins and Figtree (`scripts/fonts/`, also SIL OFL).
- Tech logos: Devicon and Simple Icons. UI icons: Lucide.
