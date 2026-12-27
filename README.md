# Portfolio

Personal portfolio of Renato Lagos, founder of Filón and AI engineer in Santiago, Chile.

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
  components/             Page sections (SiteNav, Hero, Landscape, FilonSection, ...)
  data/                   Contact details, experience and project helpers
  content/projects/       One Markdown file per project card
  layouts/Layout.astro    Head, SEO and social meta tags
  pages/                  Routes: /, /about, /projects, /contact
  styles/                 tokens.css and base.css (see DESIGN.md)
public/                   CV PDF, fonts, images, favicon, social image, robots.txt
```

## Editing content

- Projects: add or edit a file in `src/content/projects/`. `order` controls the position; `tagline` (max 70 characters) is the line shown on the home page.
- New cover image: also add its size to `coverSizes` in `src/components/ProjectList/index.astro`.
- Experience: `src/data/experience.ts`.
- CV: replace `public/Renato_Lagos_CV.pdf`.
- Site URL: set `site` in `astro.config.mjs` (canonical URLs, social tags and sitemap).

## Credits

Landscape photo by Marek Piwnicki. Geist fonts under the SIL Open Font License (`public/fonts/LICENSE.txt`).
