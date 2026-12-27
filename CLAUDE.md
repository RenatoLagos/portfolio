# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website for Renato Lagos, built with Astro 5 as a static site. Filón comes first.

**Live Site**: https://porfolio-renatolagos-projects.vercel.app/

## Development Commands

```bash
npm run dev      # development server (also: npm start)
npm run build    # astro check + astro build (sitemap via @astrojs/sitemap)
npm run preview  # serve the production build
```

## Architecture

- **Pages** ([src/pages/](src/pages/)): `index`, `projects`, `about`, `contact`
- **Components** ([src/components/](src/components/)): the live ones are `.astro` files: `SiteNav`, `Hero`, `Landscape`, `FilonSection`, `WorkList`, `ProjectList`, `About`, `Experience`, `Background`, `Contact`, `SiteFooter`. No client framework is hydrated; the only scripts are the mobile menu and "Copy email".
- **Projects**: Markdown content collection in `src/content/projects/`, schema in `src/content.config.ts`
- **Data** ([src/data/](src/data/)): contact details, experience and project helpers
- **Styling**: `src/styles/{tokens,base}.css` plus scoped styles per component. Read [DESIGN.md](DESIGN.md) before changing the look.
- **Assets**: `public/` (fonts, images, project covers, CV)

### Legacy code

`src/modules/`, the `.tsx`/`styled.ts` components, `src/static/`, `src/utils/` and `src/styles/{colors,fonts,mediaQuery,normalize}` are an older React and Emotion version of the site. No page imports them.

### Path Aliases

Configured in [tsconfig.json](tsconfig.json): `@components/*`, `@modules/*`, `@styles/*`, `@layouts/*`, `@pages/*`, `@static/*`, `@utils/*`, `@data/*`.
