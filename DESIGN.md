# Design system

A quiet, near-black page with one landscape as its only colour. Restraint is the point: when in doubt, remove.

## Colour

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0e0e0e` | Flat page background, everywhere |
| `--raised` | `#171717` | Row hover |
| `--control` | `#262626` | Secondary button |
| `--hairline` | `rgba(255,255,255,.08)` | Row separators |
| `--text` / `--text-2` / `--text-3` | `#ededed` / `#a1a1a1` / `#858585` | Primary, secondary, tertiary |

There is no accent colour. Project covers are shown in greyscale. Focus is a 2px `--text` ring with offset.

## Type

- **Geist** for everything. Weights 400 and 500 only.
- **Geist Mono** for dates, step numbers and the app window title.
- **Geist Pixel Square** for one word of the home headline, and nowhere else (except the social image).
- h1 `clamp(34px, 4.4vw, 52px)`, line-height 1.1, tracking -0.035em. h2 24–28px, -0.02em. Body 16px/1.6, small 14px.
- Sentence case. No uppercase labels.

Fonts are self-hosted in `public/fonts/` (OFL).

## Layout

- Shell up to 1440px with 32px gutters (20px on mobile).
- `.split` is the two-column grid. Every section uses it, so left edges line up down the page.
- Sections are 140–168px apart (92px on mobile). Text columns stay near 60ch.
- Rows are separated by hairlines. No cards, boxes, badges or decorative borders.

## Components

- Buttons: 40px (44px on touch), radius 4px, no border or shadow. Primary is `#fafafa` on dark text; secondary is `--control`.
- Text links: underlined, 44px tall.
- Landscape: full shell width, square top, 8px bottom radius, with the dark app window low enough that the peaks stay visible.

## Motion

150ms colour transitions and a slow parallax of the landscape (`animation-timeline: view()`, only without reduced-motion). Nothing is hidden until it animates; the site reads fully without JavaScript.

## Code

Tokens and shared primitives live in `src/styles/{tokens,base}.css`. Component styles are scoped in each `.astro` file.
