# iibdaei Design System Reference

This repo is a curated **design-system reference only** — extracted from the iibdaei
marketing site so design tools and collaborators can see the real visual language
without access to the application's backend, database schema, or business content.

**What's here:** design tokens (colors, type, spacing, motion), a set of representative
pattern components showing how those tokens compose into real UI, and brand assets.

**What's deliberately NOT here:** API routes, database schema/queries, real business
copy (translations), contact/office data, environment config. Several pattern
components import from `@/lib/constants` or `next-intl` translation keys that aren't
included here — those imports are left in place so the component *structure* and
*Tailwind class usage* stay intact for reference, but the files won't compile
standalone. Treat this as a mood-board of real code, not a runnable app.

---

## Brand identity

**Company:** iibdaei (Arabic: إبداعي, "creative") — a Saudi deep-tech engineering
company based in Dammam, part of Rax-Tech International. Designs, builds and
manufactures connected industrial hardware (IoT sensors, embedded controllers,
automation panels) plus the software/mobile/AI layers around them.

**Tone:** serious engineering firm, not a consumer SaaS startup. Think Teenage
Engineering datasheet meets Linear's editorial restraint — not "AI startup"
gradients-and-glass. Bilingual EN/AR site with full RTL mirroring.

---

## Style archetype

Editorial industrial — a blend of **Swiss Minimal** (restraint, grid discipline,
generous whitespace) and **Dark Cinematic** (deep atmospheric dark sections with a
single warm accent). Motion is deliberate and technical, not flashy: GSAP
scroll-triggers, stroke-draw SVG reveals, line-wipe text masks — never confetti,
never bounce-heavy easing.

Design variance / motion intensity / visual density (rough dial reads, 1–10 scale):
- **Design variance: 6** — asymmetric grids, full-bleed numbered sections instead of
  card grids, but grounded by a consistent max-width container and predictable rhythm.
- **Motion intensity: 5** — scroll-triggered reveals, SVG trace draw-ins, GSAP text
  masks; deliberate/slow, never bouncy or playful.
- **Visual density: 4** — generous whitespace, one idea per section, spec tables are
  the one place density goes up (deliberately, to read as "real engineering data").

---

## Color tokens

| Token | Hex (approx) | Use |
|---|---|---|
| `--ink` | `#0E1A14` | Dark section background (hero, full-bleed narrative sections) |
| `--ink-foreground` | `#EDE9DD` | Text on dark backgrounds (warm off-white, never pure white) |
| `--sand` / `--background` | `#F5EFE3` | Light section background (warm off-white, never pure white) |
| `--card` | `#FAF8F3` | Card/surface fill on light backgrounds |
| `--primary` | `#0B5C45` | Brand deep green — buttons, links, primary accents |
| `--brand-gold` | `#C9A227` | Eyebrow labels, italic taglines, small emphasis, spec highlights |
| `--border` | `#DDD6C7` | Borders/dividers on light backgrounds |
| `--muted` | slightly darker than card | Muted surface fill (form fields, secondary buttons) |

Full token definitions with exact OKLCH values are in `styles/globals.css`.

**Hard rule:** no pure white (`#FFFFFF`), no pure black. Every light surface has a
warm sand undertone; every dark surface has a deep green undertone. No purple, no
generic Tailwind `gray-*`/`slate-*` scales — always the named tokens above.

---

## Typography

| Role | Font | Notes |
|---|---|---|
| Display/headings | **Bricolage Grotesque** | Bold, geometric sans for big headlines |
| Body | **IBM Plex Sans** | |
| Editorial accent | **Fraunces** | Serif, used **italic** for short punchy taglines ("The hardware that survives the field.") |
| Mono | **IBM Plex Mono** | Eyebrow labels, model numbers, spec-sheet tables — uppercase, letter-spaced |
| Arabic | **IBM Plex Sans Arabic** | RTL-safe throughout |

Variable fonts loaded via `next/font/google` in the app (not included here — see
`styles/globals.css` for the CSS custom property names: `--font-plex-sans`,
`--font-plex-mono`, `--font-display`, `--font-fraunces`, `--font-plex-arabic`).

---

## Established patterns (see `components/patterns/`)

- **`hero-circuit-bg.tsx`** — the current hero atmospheric background: an animated
  PCB-trace network (GSAP `strokeDashoffset` "signal flow" animation), gold lines on
  the dark ink background, full-bleed behind a vertically-centered hero.
- **`signature-showcase.tsx`** / **`service-dossier.tsx`** — the core content pattern:
  full-bleed numbered sections (01, 02, 03...) instead of card grids. Each section has
  a giant low-opacity number watermark, a sticky click-to-jump index rail on the side,
  a real spec-sheet/capability list, and a bespoke line-art illustration that draws
  itself in via GSAP the moment it scrolls into view.
- **`service-schematics.tsx`** — the hand-drawn technical illustration language: PCB
  traces, architecture flow diagrams, device frames, neural-net node diagrams — all
  gold line-art (`currentColor` + `text-brand-gold`), animated stroke-draw reveals.
- **`home-hero.tsx`** — the reveal-line text-mask pattern (see `.reveal-line` /
  `.fade-rise` classes in `globals.css`) used for every major heading site-wide.
- **`page-scroll-reveals.tsx`** — the single global scroll-reveal orchestrator; mounted
  once per page, animates every `.reveal-line` and `.fade-rise` element automatically.
- **`navbar.tsx`** — dark/light theming logic: the nav flips between light-text and
  dark-text depending on which section id is currently behind it (dark sections vs.
  light sand sections), via `getBoundingClientRect` probing, not a scroll-position hack.
- **`grain-overlay.tsx`** — the subtle film-grain texture applied over every atmospheric
  section for depth (`.grain-texture` class in `globals.css`).

## Explicit bans

- No card grids / bento grids / icon+title+description 3-column feature sections
- No badge-above-headline hero pattern ("Now in Beta", version pills, etc.)
- No purple, no pure white/black, no generic Tailwind gray scale
- No stock photography — illustrations are always bespoke line-art matching the
  schematic language above
