# Portfolio

Personal portfolio of Renato Lagos, a product engineer based in Berlin.

Live: https://porfolio-renatolagos-projects.vercel.app

## Stack

- Astro 5 with TypeScript (static output)
- Content collection for projects (`src/content/projects/*.md`)
- `@astrojs/sitemap` for `sitemap-index.xml`
- Hosted on Vercel

## Run locally

```bash
npm install
npm run dev      # dev server at http://localhost:4321
npm run build    # type check (astro check) + static build into dist/
npm run preview  # serve the production build
```

## Structure

```
src/
  components/Marathon*/   Page sections (hero, about, experience, skills, projects, contact)
  content/projects/       One Markdown file per project card
  layouts/Layout.astro    Head, SEO and social meta tags
  pages/                  Routes: /, /about, /projects, /contact
  styles/marathon/        Design tokens and base styles
public/                   CV PDF, favicon, social image, robots.txt
```

## Editing content

- Projects: add or edit a file in `src/content/projects/`. `order` controls the position.
- CV: replace `public/Renato_Lagos_CV.pdf`.
- Site URL: set `site` in `astro.config.mjs` (canonical URLs, social tags and sitemap).
